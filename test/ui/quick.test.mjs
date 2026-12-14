/**
 * 快速入口 + 偏好开关的 UI 验收 harness：在 jsdom 里真实挂载 lib/client.js 构建产物，
 * 用一个极小的 slot 运行时把注册的组件渲染出来，因此「设置里关掉开关 → 胶囊卸载」
 * 走的是真实链路（register → dispose → 组件 unmount），不是测试里手动拆组件。
 *
 * 覆盖：
 * - 胶囊计数 / 展开 / 勾掉 + 撤销 / 快速新建 + 撤销 / 空态 / 错误重试 / Esc / 打开完整面板；
 * - 设置 → 通用的开关：默认开、关掉后胶囊与清单一起卸载、再打开恢复；
 * - 偏好为关时首屏不挂载；读取失败 fail-open；写入失败不翻转并给出错误。
 *
 * 网络层全 mock（globalThis.fetch），不发真实 HTTP。
 *
 * 运行：node --test test/ui/quick.test.mjs
 */
import assert from 'node:assert/strict';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, before, test } from 'node:test';
import { JSDOM } from 'jsdom';
import React from 'react';

/** 构建产物：lib/client.js（浏览器模块，ESM 求值时调用 window.__ModuleLoader__.load）。 */
const CLIENT_ENTRY = fileURLToPath(new URL('../../lib/client.js', import.meta.url));
const BASE_URL = 'http://127.0.0.1:57951/';
const NOW = Date.now();

// react-dom 必须在 jsdom 全局装好之后再动态 import：它模块求值时用 `canUseDOM`
// 决定走真实的 input 事件还是 IE propertychange 兜底；先 import 会让 React 的
// onChange 退化成 attachEvent 路径（jsdom 没有该 API），输入事件就收不到了。
let createRoot = null;
let act = null;

const TODO_A = {
  id: 'todo-a',
  title: '写周报',
  project: '工作',
  files: [],
  priority: 'high',
  type: 'chore',
  status: 'pending',
  createdAt: new Date(NOW - 12 * 60e3).toISOString(),
  completedAt: null,
  updatedAt: new Date(NOW - 12 * 60e3).toISOString(),
};
const TODO_B = {
  id: 'todo-b',
  title: '修甘特图刻度',
  project: '',
  files: [],
  priority: '',
  type: 'bug',
  status: 'pending',
  createdAt: new Date(NOW - 90 * 60e3).toISOString(),
  completedAt: null,
  updatedAt: new Date(NOW - 90 * 60e3).toISOString(),
};

/** slot 运行时里要渲染的槽位：整个面板（设置卡在页头）+ 两个快速入口槽位。 */
const RENDERED_SLOTS = ['main', 'conversation.composer.dock', 'conversation.input.overlay'];
/** 这两个槽位的作用域是 `session`，宿主会把当前会话 id 作为 prop 传下来。 */
const SESSION_SCOPED_SLOTS = ['conversation.composer.dock', 'conversation.input.overlay'];
const SESSION_ID = 'session-under-test';

let dom = null;
let savedGlobals = {};
let importSeq = 0;

//#region jsdom 环境（与 test/ui/panel.test.mjs 同一套做法）
function polyfillBrowserApis(window) {
  if (typeof window.matchMedia !== 'function') {
    window.matchMedia = (query) => ({
      matches: false,
      media: String(query || ''),
      onchange: null,
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent() {
        return false;
      },
    });
  }
  if (typeof window.ResizeObserver !== 'function') {
    window.ResizeObserver = class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
  if (!window.navigator.clipboard) {
    Object.defineProperty(window.navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async () => {}, readText: async () => '' },
    });
  }
}

function overrideGlobal(key, value) {
  savedGlobals[key] = Object.getOwnPropertyDescriptor(globalThis, key) ?? null;
  Object.defineProperty(globalThis, key, {
    configurable: true,
    writable: true,
    enumerable: true,
    value,
  });
}

function installDom() {
  dom = new JSDOM('<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>', {
    url: BASE_URL,
    pretendToBeVisual: true,
  });
  const window = dom.window;
  polyfillBrowserApis(window);

  savedGlobals = {};
  const next = {
    window,
    document: window.document,
    navigator: window.navigator,
    HTMLElement: window.HTMLElement,
    HTMLInputElement: window.HTMLInputElement,
    Element: window.Element,
    Node: window.Node,
    Event: window.Event,
    MouseEvent: window.MouseEvent,
    KeyboardEvent: window.KeyboardEvent,
    CustomEvent: window.CustomEvent,
    localStorage: window.localStorage,
    ResizeObserver: window.ResizeObserver,
    getComputedStyle: (element, pseudo) => window.getComputedStyle(element, pseudo),
    requestAnimationFrame: (callback) => window.requestAnimationFrame(callback),
    cancelAnimationFrame: (id) => window.cancelAnimationFrame(id),
    matchMedia: (query) => window.matchMedia(query),
    IS_REACT_ACT_ENVIRONMENT: true,
  };
  for (const [key, value] of Object.entries(next)) overrideGlobal(key, value);
}

function restoreDom() {
  for (const [key, descriptor] of Object.entries(savedGlobals)) {
    if (descriptor === null) delete globalThis[key];
    else Object.defineProperty(globalThis, key, descriptor);
  }
  savedGlobals = {};
  if (dom !== null) {
    dom.window.close();
    dom = null;
  }
}
//#endregion

//#region fetch mock
const okReply = (value) => ({ ok: true, status: 200, payload: { ok: true, value } });
const failReply = (status, code, message) => ({
  ok: false,
  status,
  payload: { ok: false, error: { code, message } },
});

/** `/settings` 的完整返回体：新增偏好键必须一起出现，否则客户端会以为键丢了。 */
function settingsBody(world) {
  return {
    quickEntry: world.quickEntry,
    extractAuto: world.extractAuto,
    extractModel: world.extractModel,
  };
}

/** 可变数据源：/list 只返回未完成项；/settings 读写同一份偏好。 */
function createWorld() {
  const world = {
    todos: [{ ...TODO_A }, { ...TODO_B }],
    quickEntry: true,
    // 十八期提取偏好：默认关 + 跟随宿主默认模型。
    extractAuto: false,
    extractModel: '',
    extractAvailable: true,
    extractProvider: 'deepseek',
    extractDefaultModel: 'deepseek-v4',
    extractMessage: '',
    failExtract: false,
    usageTotal: { runs: 0, inputTokens: 0, outputTokens: 0 },
    failList: false,
    failSettingsRead: false,
    failSettingsWrite: false,
    calls: [],
  };
  world.pending = () => world.todos.filter((todo) => todo.status === 'pending');
  world.handler = (action, body) => {
    if (action === 'settings') {
      if (world.failSettingsRead) return failReply(500, 'INTERNAL', '设置读取失败');
      return okReply(settingsBody(world));
    }
    if (action === 'settings/update') {
      if (world.failSettingsWrite) return failReply(500, 'SETTINGS_WRITE_FAILED', '写入设置失败');
      if (typeof body.quickEntry === 'boolean') world.quickEntry = body.quickEntry;
      if (typeof body.extractAuto === 'boolean') world.extractAuto = body.extractAuto;
      if (typeof body.extractModel === 'string') world.extractModel = body.extractModel;
      return okReply(settingsBody(world));
    }
    // 十八期：只读能力探测。默认模型来自「宿主」，测试里由 world 决定。
    if (action === 'extract/state') {
      if (world.extractAvailable !== true) {
        return okReply({
          available: false,
          code: 'MODEL_UNAVAILABLE',
          message: world.extractMessage || '拿不到宿主当前默认模型',
          provider: '',
          model: '',
          source: '',
          setting: world.extractModel,
          auto: world.extractAuto,
          preferencesAvailable: true,
          usageTotal: world.usageTotal,
        });
      }
      return okReply({
        available: true,
        code: '',
        message: '',
        provider: world.extractProvider,
        model: world.extractDefaultModel,
        source: world.extractModel === '' ? 'default' : 'setting',
        setting: world.extractModel,
        auto: world.extractAuto,
        preferencesAvailable: true,
        usageTotal: world.usageTotal,
      });
    }
    if (action === 'extract/usage/reset') {
      world.usageTotal = { runs: 0, inputTokens: 0, outputTokens: 0 };
      return okReply({ usageTotal: world.usageTotal });
    }
    if (action === 'extract') {
      if (world.failExtract) return failReply(422, 'EXTRACT_RESPONSE_INVALID', '提取失败：模型没有返回可解析的 JSON');
      // 与生产一致：跑一次就记账，并把本次与累计一起回传。
      world.usageTotal = {
        runs: world.usageTotal.runs + 1,
        inputTokens: world.usageTotal.inputTokens + 1200,
        outputTokens: world.usageTotal.outputTokens + 80,
      };
      return okReply({
        provider: world.extractProvider,
        model: world.extractDefaultModel,
        modelSource: 'default',
        project: 'dsh-todo-time-log',
        created: [],
        createdCount: 0,
        duplicates: 0,
        rejected: 0,
        truncated: false,
        transcriptTruncated: false,
        errors: [],
        usage: { inputTokens: 1200, outputTokens: 80 },
        usageTotal: world.usageTotal,
        summary: '提取到 2 条；本次消耗 输入 1200 / 输出 80（共 1280）',
      });
    }
    if (action === 'list') {
      if (world.failList) return failReply(500, 'INTERNAL', '数据文件读取失败');
      const todos = world.pending();
      return okReply({
        todos,
        stats: { total: world.todos.length, pending: todos.length, completed: world.todos.length - todos.length },
        projects: [],
        filter: 'pending',
        sortBy: 'createdAt',
        direction: 'asc',
        notices: [],
        timeFormat: 'YYYY-MM-DD HH:mm:ss',
      });
    }
    if (action === 'complete') {
      const target = world.todos.find((todo) => todo.id === body.id);
      if (!target) return failReply(404, 'NOT_FOUND', '待办不存在');
      target.status = 'completed';
      target.completedAt = new Date().toISOString();
      return okReply({ todo: target });
    }
    if (action === 'uncomplete') {
      const target = world.todos.find((todo) => todo.id === body.id);
      if (!target) return failReply(404, 'NOT_FOUND', '待办不存在');
      target.status = 'pending';
      target.completedAt = null;
      return okReply({ todo: target });
    }
    if (action === 'quick-add') {
      const created = {
        id: 'todo-created',
        title: String(body.text || '').trim() || '新待办',
        project: '',
        files: [],
        priority: '',
        type: '',
        status: 'pending',
        createdAt: new Date().toISOString(),
        completedAt: null,
        updatedAt: new Date().toISOString(),
      };
      world.todos.push(created);
      return okReply({ created: [created], skipped: [], errors: [] });
    }
    if (action === 'delete') {
      world.todos = world.todos.filter((todo) => todo.id !== body.id);
      return okReply({ id: body.id });
    }
    return okReply({});
  };
  return world;
}

function installFetch(handler) {
  const original = globalThis.fetch;
  const calls = [];
  globalThis.fetch = (input, init = {}) => {
    const href = typeof input === 'string' ? input : String(input && input.url ? input.url : input);
    const pathname = new URL(href, BASE_URL).pathname;
    // 取路由前缀之后的部分：/settings/update 这类两段路径必须完整保留。
    const prefix = '/api/dsh-todo-time-log/';
    const prefixIndex = pathname.indexOf(prefix);
    const segments = pathname.split('/').filter((segment) => segment !== '');
    const action =
      prefixIndex >= 0
        ? pathname.slice(prefixIndex + prefix.length)
        : segments.length > 0
          ? segments[segments.length - 1]
          : '';
    let body = {};
    if (typeof init.body === 'string' && init.body !== '') {
      try {
        body = JSON.parse(init.body);
      } catch {
        body = {};
      }
    }
    calls.push({ action, body });
    return Promise.resolve()
      .then(() => handler(action, body, calls))
      .then((reply) => ({
        ok: reply.ok !== false,
        status: typeof reply.status === 'number' ? reply.status : reply.ok === false ? 500 : 200,
        async json() {
          return reply.payload;
        },
      }));
  };
  return {
    calls,
    restore() {
      globalThis.fetch = original;
    },
  };
}
//#endregion

//#region 模块加载与模拟 slot 运行时
async function loadClientModule() {
  let captured = null;
  globalThis.window.__ModuleLoader__ = {
    load(mod) {
      captured = mod;
    },
  };
  importSeq += 1;
  await import(`${pathToFileURL(CLIENT_ENTRY).href}?ui-harness=${importSeq}`);
  assert.ok(captured !== null, 'lib/client.js 应通过 window.__ModuleLoader__.load 注册模块');
  const module = captured.factory((name) => {
    if (name === 'react') return React;
    throw new Error(`【harness】意外的模块依赖：${name}`);
  });
  assert.equal(typeof module.apply, 'function', '客户端模块应暴露 apply(ctx)');
  return module;
}

/**
 * 极小的 slot 运行时：`inject` 立即执行回调并返回注册器的 disposer，
 * `register` 收集组件；注册/注销都会通知订阅者，因此「关掉开关 → 组件真的被卸载」
 * 在 DOM 上一眼可见。
 */
function createFakeSlots(layout) {
  let entries = [];
  const listeners = new Set();
  const emit = () => {
    entries = entries.slice();
    for (const listener of Array.from(listeners)) listener();
  };
  const ctx = {
    slots: {
      inject(name, callback) {
        const disposer = callback();
        return () => {
          if (typeof disposer === 'function') disposer();
        };
      },
      register(definition, component) {
        const entry = { definition, component };
        entries.push(entry);
        emit();
        return () => {
          const index = entries.indexOf(entry);
          if (index >= 0) {
            entries.splice(index, 1);
            emit();
          }
        };
      },
    },
    get(name) {
      return name === 'layout' ? layout : undefined;
    },
  };
  return {
    ctx,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot: () => entries,
    active(name) {
      return entries.filter((entry) => entry.definition && entry.definition.name === name);
    },
  };
}
//#endregion

//#region 渲染
async function settle(rounds = 4) {
  for (let index = 0; index < rounds; index += 1) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }
}

/** 把 slot 运行时里注册的组件画出来（按注册顺序；main / sidebar 跳过）。 */
function SlotHost(props) {
  const entries = React.useSyncExternalStore(props.runtime.subscribe, props.runtime.getSnapshot, props.runtime.getSnapshot);
  return React.createElement(
    React.Fragment,
    null,
    entries.map((entry, index) => {
      const name = entry.definition && entry.definition.name;
      if (!RENDERED_SLOTS.includes(name)) return null;
      const identity = entry.definition.id || entry.definition.key || String(index);
      // 会话作用域的槽位拿得到 sessionId（面板是 root 作用域，拿不到）。
      const sessionProps = SESSION_SCOPED_SLOTS.includes(name) ? { sessionId: SESSION_ID } : {};
      return React.createElement(entry.component, { key: `${name}:${identity}`, ...sessionProps });
    })
  );
}

async function mountApp(world) {
  const fetchMock = installFetch(world.handler);
  const module = await loadClientModule();
  const layout = {
    selected: [],
    selectPanel(id) {
      this.selected.push(id);
    },
  };
  const runtime = createFakeSlots(layout);
  await module.apply(runtime.ctx);

  const container = globalThis.document.createElement('div');
  globalThis.document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(React.createElement(SlotHost, { runtime }));
  });
  // 等 /settings 读取完成、快速入口挂载与 slot 重新渲染。
  await settle();

  const api = {
    world,
    layout,
    runtime,
    container,
    calls: fetchMock.calls,
    trigger: () => container.querySelector('.ttl-quick-trigger'),
    panel: () => container.querySelector('.ttl-quick-panel'),
    settingsTrigger: () => container.querySelector('.ttl-settings-trigger'),
    settingsCard: () => container.querySelector('#ttl-settings-panel'),
    // 十八期：设置卡里有两个开关，第一个是快速入口，第二个是自动提取。
    settingsSwitch: () => container.querySelector('.ttl-pref-switch'),
    switches: () => container.querySelectorAll('.ttl-pref-switch'),
    extractSwitch: () => container.querySelectorAll('.ttl-pref-switch')[1] || null,
    extractModelValue: () => container.querySelector('.ttl-extract-model-value'),
    extractAction: () => container.querySelector('.ttl-quick-extract-action'),
    extractUsage: () => container.querySelector('.ttl-extract-usage-value'),
    extractUsageReset: () => container.querySelector('.ttl-extract-usage-reset'),
    extractNote: () => container.querySelector('.ttl-quick-extract-note'),
    async click(element) {
      assert.ok(element, '【harness】待点击的元素不存在');
      await act(async () => {
        element.dispatchEvent(new globalThis.window.MouseEvent('click', { bubbles: true, cancelable: true }));
      });
      await settle();
    },
    async type(input, value) {
      const setter = Object.getOwnPropertyDescriptor(globalThis.window.HTMLInputElement.prototype, 'value').set;
      await act(async () => {
        setter.call(input, value);
        input.dispatchEvent(new globalThis.window.Event('input', { bubbles: true }));
      });
      await settle(1);
    },
    async submit(element) {
      await act(async () => {
        element.dispatchEvent(new globalThis.window.Event('submit', { bubbles: true, cancelable: true }));
      });
      await settle();
    },
    async keydown(element, key) {
      await act(async () => {
        element.dispatchEvent(
          new globalThis.window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
        );
      });
      await settle();
    },
    async unmount() {
      await act(async () => {
        root.unmount();
      });
      container.remove();
      fetchMock.restore();
    },
  };
  return api;
}

async function withApp(world, run) {
  const mounted = await mountApp(world);
  try {
    return await run(mounted);
  } finally {
    await mounted.unmount();
  }
}
//#endregion

//#region 断言工具
const textOf = (node) => (node && node.textContent ? node.textContent.trim() : '');
const rows = (root) => [...root.querySelectorAll('.ttl-quick-row')];
const rowTitle = (row) => textOf(row.querySelector('.ttl-quick-row-title'));
const findButton = (root, text) =>
  [...root.querySelectorAll('button')].find((button) => textOf(button) === text) || null;
//#endregion

before(async () => {
  installDom();
  // 见文件头说明：先装好 jsdom，再加载 react-dom。
  const client = await import('react-dom/client');
  const testUtils = await import('react-dom/test-utils');
  createRoot = client.createRoot;
  act = typeof React.act === 'function' ? React.act : testUtils.act;
});

after(() => {
  restoreDom();
});

test('a. 胶囊显示未完成条数，初始不渲染清单卡片', async () => {
  await withApp(createWorld(), async ({ trigger }) => {
    assert.ok(trigger(), '应渲染 .ttl-quick-trigger');
    assert.equal(textOf(trigger()), '待办2');
    assert.equal(trigger().getAttribute('aria-haspopup'), 'dialog');
    assert.equal(trigger().getAttribute('aria-expanded'), 'false');
    assert.equal(trigger().getAttribute('aria-label'), '2 条进行中，展开待办清单');
    assert.equal(textOf(trigger().querySelector('.ttl-quick-count')), '2');
  });
});

test('b. 点胶囊展开清单：进行中两行、用时、勾选圈与底部入口', async () => {
  await withApp(createWorld(), async ({ trigger, panel, click }) => {
    await click(trigger());
    const card = panel();
    assert.ok(card, '点胶囊后应渲染清单卡片');
    assert.equal(card.getAttribute('role'), 'dialog');
    assert.equal(card.getAttribute('aria-label'), '待办');
    assert.equal(trigger().getAttribute('aria-expanded'), 'true');
    assert.equal(textOf(card.querySelector('.ttl-quick-head-count')), '进行中 2');

    const items = rows(card);
    assert.equal(items.length, 2);
    assert.deepEqual(items.map(rowTitle), ['写周报', '修甘特图刻度']);
    assert.ok(textOf(items[0]).includes('已进行 12 分'), `第一行元信息应含已进行时长：${textOf(items[0])}`);
    assert.ok(textOf(items[0]).includes('工作'));
    const check = items[0].querySelector('.ttl-quick-check');
    assert.equal(check.getAttribute('role'), 'checkbox');
    assert.equal(check.getAttribute('aria-label'), '完成待办：写周报');
    assert.equal(findButton(card, '打开完整面板') !== null, true);
    assert.equal(textOf(card.querySelector('.ttl-quick-hint')), '勾选即完成');
  });
});

test('c. 勾选完成 + 撤销：调用 /complete、行即时移除、撤销走 /uncomplete 并刷新', async () => {
  const world = createWorld();
  await withApp(world, async ({ trigger, panel, click, calls }) => {
    await click(trigger());
    const first = rows(panel())[0];
    await click(first.querySelector('.ttl-quick-check'));

    assert.ok(
      calls.some((call) => call.action === 'complete' && call.body.id === 'todo-a'),
      '/complete 应收到被勾掉的 id'
    );
    assert.deepEqual(rows(panel()).map(rowTitle), ['修甘特图刻度']);
    assert.equal(textOf(panel().querySelector('.ttl-quick-head-count')), '进行中 1');
    assert.equal(textOf(trigger()), '待办1');

    const notice = panel().querySelector('.ttl-quick-notice');
    assert.ok(notice, '完成后应出现卡片内提示');
    assert.equal(notice.getAttribute('role'), 'status');
    assert.ok(textOf(notice).includes('已完成'), `提示文案：${textOf(notice)}`);
    assert.ok(textOf(notice).includes('用时'), '提示里应带用时');

    const undo = findButton(notice, '撤销');
    assert.ok(undo, '提示应带撤销按钮');
    await click(undo);
    assert.ok(
      calls.some((call) => call.action === 'uncomplete' && call.body.id === 'todo-a'),
      '撤销应调用 /uncomplete'
    );
    assert.deepEqual(rows(panel()).map(rowTitle), ['写周报', '修甘特图刻度']);
  });
});

test('d. 快速新建：Enter 提交 /quick-add，成功后刷新列表并带撤销', async () => {
  const world = createWorld();
  await withApp(world, async ({ trigger, panel, click, type, submit, calls }) => {
    await click(trigger());
    const input = panel().querySelector('.ttl-quick-add-input');
    assert.ok(input, '卡片里应有快速新建输入框');
    assert.equal(input.getAttribute('aria-label'), '快速新建待办');
    assert.equal(findButton(panel(), '添加').disabled, true, '空输入时添加按钮禁用');

    await type(input, '买牛奶 #生活');
    await submit(panel().querySelector('.ttl-quick-add'));
    assert.ok(
      calls.some((call) => call.action === 'quick-add' && call.body.text === '买牛奶 #生活'),
      '/quick-add 应收到原始文本'
    );
    assert.deepEqual(rows(panel()).map(rowTitle), ['写周报', '修甘特图刻度', '买牛奶 #生活']);
    const notice = panel().querySelector('.ttl-quick-notice');
    assert.ok(textOf(notice).includes('已添加 1 条待办'), `提示文案：${textOf(notice)}`);

    await click(findButton(notice, '撤销'));
    assert.ok(
      calls.some((call) => call.action === 'delete' && call.body.id === 'todo-created'),
      '新建撤销应删除刚创建的条目'
    );
    assert.deepEqual(rows(panel()).map(rowTitle), ['写周报', '修甘特图刻度']);
  });
});

test('e. 空态：没有未完成时胶囊不带计数、清单给出出口', async () => {
  const world = createWorld();
  world.todos = [];
  await withApp(world, async ({ trigger, panel, click }) => {
    assert.equal(textOf(trigger()), '待办');
    assert.equal(trigger().getAttribute('aria-label'), '展开待办清单');
    assert.equal(trigger().querySelector('.ttl-quick-count'), null);
    await click(trigger());
    assert.equal(textOf(panel().querySelector('.ttl-quick-state-title')), '没有进行中的待办');
    assert.equal(panel().querySelector('.ttl-quick-list'), null);
  });
});

test('f. 错误态与重试：/list 失败给出错误与重试，重试后恢复列表', async () => {
  const world = createWorld();
  world.failList = true;
  await withApp(world, async ({ trigger, panel, click }) => {
    await click(trigger());
    const alert = panel().querySelector('.ttl-quick-state[role="alert"]');
    assert.ok(alert, '失败时应渲染错误态');
    assert.equal(textOf(alert.querySelector('.ttl-quick-state-title')), '加载失败');
    assert.ok(textOf(alert).includes('数据文件读取失败'));

    world.failList = false;
    await click(findButton(alert, '重试'));
    assert.deepEqual(rows(panel()).map(rowTitle), ['写周报', '修甘特图刻度']);
  });
});

test('g. Esc 关闭：焦点还给胶囊（aria-expanded 回落）', async () => {
  await withApp(createWorld(), async ({ trigger, panel, click, keydown }) => {
    await click(trigger());
    assert.ok(panel());
    await keydown(panel(), 'Escape');
    assert.equal(panel(), null);
    assert.equal(trigger().getAttribute('aria-expanded'), 'false');
  });
});

test('h. 打开完整面板：调用 layout.selectPanel(dsh-todo-time-log) 并关闭卡片', async () => {
  await withApp(createWorld(), async ({ trigger, panel, click, layout }) => {
    await click(trigger());
    await click(findButton(panel(), '打开完整面板'));
    assert.deepEqual(layout.selected, ['dsh-todo-time-log']);
    assert.equal(panel(), null);
  });
});

test('i. 面板页头「设置」：默认收起，点开是设置卡；关掉后胶囊与清单一起卸载，再打开恢复', async () => {
  await withApp(createWorld(), async ({ trigger, panel, settingsTrigger, settingsCard, settingsSwitch, click, calls, runtime }) => {
    const openButton = settingsTrigger();
    assert.ok(openButton, '页头应有「设置」入口');
    assert.equal(openButton.getAttribute('aria-expanded'), 'false');
    assert.equal(settingsCard(), null, '默认收起');

    await click(openButton);
    assert.ok(settingsCard(), '点开后出现设置卡');
    assert.equal(openButton.getAttribute('aria-expanded'), 'true');
    assert.equal(textOf(settingsCard().querySelector('.ttl-settings-title')), '设置');
    assert.ok(textOf(settingsCard().querySelector('.ttl-settings-hint')).includes('本机'));
    assert.equal(textOf(settingsCard().querySelector('.ttl-pref-title')), '主输入框下方的待办快捷入口');

    const toggle = settingsSwitch();
    assert.equal(toggle.getAttribute('role'), 'switch');
    assert.equal(toggle.getAttribute('aria-checked'), 'true');
    assert.equal(toggle.getAttribute('aria-label'), '主输入框下方的待办快捷入口');

    await click(toggle);
    assert.ok(
      calls.some((call) => call.action === 'settings/update' && call.body.quickEntry === false),
      '关掉应写 /settings/update {quickEntry:false}'
    );
    assert.equal(trigger(), null, '关掉后胶囊应消失');
    assert.equal(panel(), null);
    assert.equal(runtime.active('conversation.composer.dock').length, 0);
    assert.equal(runtime.active('conversation.input.overlay').length, 0);
    assert.equal(settingsSwitch().getAttribute('aria-checked'), 'false');

    await click(settingsSwitch());
    assert.ok(
      calls.some((call) => call.action === 'settings/update' && call.body.quickEntry === true),
      '重新打开应写回 true'
    );
    assert.ok(trigger(), '重新打开后胶囊回来');
    assert.equal(textOf(trigger()), '待办2');
  });
});

test('j. 偏好为关时首屏不挂载胶囊，从面板设置里打开后才出现', async () => {
  const world = createWorld();
  world.quickEntry = false;
  await withApp(world, async ({ trigger, panel, settingsTrigger, settingsSwitch, click, runtime }) => {
    assert.equal(trigger(), null, '偏好为关时不应挂载胶囊');
    assert.equal(panel(), null);
    assert.equal(runtime.active('conversation.composer.dock').length, 0);

    await click(settingsTrigger());
    assert.equal(settingsSwitch().getAttribute('aria-checked'), 'false');
    await click(settingsSwitch());
    assert.ok(trigger(), '从面板设置里打开后胶囊出现');
    assert.equal(panel(), null);
  });
});

test('k. 读取偏好失败：按默认开挂载，设置卡里给出原因（fail-open）', async () => {
  const world = createWorld();
  world.failSettingsRead = true;
  await withApp(world, async ({ trigger, settingsTrigger, settingsCard, click }) => {
    assert.ok(trigger(), '读取失败时仍按默认开挂载');
    await click(settingsTrigger());
    const alert = settingsCard().querySelector('.ttl-pref-error[role="alert"]');
    assert.ok(alert, '设置卡应显示读取失败原因');
    assert.ok(textOf(alert).includes('读取设置失败'));
    assert.ok(textOf(alert).includes('设置读取失败'));
  });
});

test('l. 写入偏好失败：开关不翻转、胶囊保留，并在设置卡里显示保存失败原因', async () => {
  const world = createWorld();
  world.failSettingsWrite = true;
  await withApp(world, async ({ trigger, settingsTrigger, settingsCard, settingsSwitch, click }) => {
    await click(settingsTrigger());
    assert.equal(settingsSwitch().getAttribute('aria-checked'), 'true');
    await click(settingsSwitch());
    assert.equal(settingsSwitch().getAttribute('aria-checked'), 'true', '写入失败时保持原值');
    assert.ok(trigger(), '写入失败时胶囊不应消失');
    const alert = settingsCard().querySelector('.ttl-pref-error[role="alert"]');
    assert.ok(alert, '设置卡应显示保存失败原因');
    assert.ok(textOf(alert).includes('保存失败'));
  });
});
//#region 十八期：对话提取
test('m. 设置卡里的提取开关：默认关；打开写 /settings/update{extractAuto:true}', async () => {
  const world = createWorld();
  await withApp(world, async ({ settingsTrigger, extractSwitch, click }) => {
    await click(settingsTrigger());
    const switchEl = extractSwitch();
    assert.ok(switchEl, '设置卡里应有第二个开关（自动提取）');
    assert.equal(switchEl.getAttribute('aria-checked'), 'false', '自动提取默认关');
    assert.equal(switchEl.disabled, false, '能力可用时开关应可点');
    await click(switchEl);
    assert.equal(world.extractAuto, true);
    assert.equal(extractSwitch().getAttribute('aria-checked'), 'true', '开关应翻转');
  });
});

test('n. 提取开关写入失败：不乐观翻转', async () => {
  const world = createWorld();
  world.failSettingsWrite = true;
  await withApp(world, async ({ settingsTrigger, extractSwitch, settingsCard, click }) => {
    await click(settingsTrigger());
    await click(extractSwitch());
    assert.equal(extractSwitch().getAttribute('aria-checked'), 'false', '写入失败时保持原值');
    const alerts = settingsCard().querySelectorAll('.ttl-pref-error[role="alert"]');
    assert.ok(alerts.length > 0, '应显示保存失败原因');
    assert.ok(textOf(alerts[alerts.length - 1]).includes('保存失败'));
  });
});

test('o. 模型行显示宿主当前默认模型（跟随默认时）', async () => {
  const world = createWorld();
  world.extractProvider = 'deepseek';
  world.extractDefaultModel = 'deepseek-v4';
  await withApp(world, async ({ settingsTrigger, extractModelValue, click }) => {
    await click(settingsTrigger());
    const value = extractModelValue();
    assert.ok(value, '设置卡里必须显示会用哪个模型');
    assert.ok(textOf(value).includes('deepseek/deepseek-v4'), `应显示 provider/model，实际：${textOf(value)}`);
    assert.ok(textOf(value).includes('当前默认模型'), '未指定时应标注「当前默认模型」');
    assert.equal(value.getAttribute('data-tone'), 'active');
  });
});

test('p. 模型行显示已指定模型（settings 里选了具体模型）', async () => {
  const world = createWorld();
  world.extractModel = 'openai/gpt-4o';
  world.extractProvider = 'openai';
  world.extractDefaultModel = 'gpt-4o';
  await withApp(world, async ({ settingsTrigger, extractModelValue, click }) => {
    await click(settingsTrigger());
    const value = extractModelValue();
    assert.ok(textOf(value).includes('openai/gpt-4o'));
    assert.ok(textOf(value).includes('已指定模型'), '指定后应标注「已指定模型」');
  });
});

test('q. 拿不到默认模型：显示原因、开关禁用', async () => {
  const world = createWorld();
  world.extractAvailable = false;
  world.extractMessage = '拿不到宿主当前默认模型';
  await withApp(world, async ({ settingsTrigger, extractModelValue, extractSwitch, settingsCard, click }) => {
    await click(settingsTrigger());
    const value = extractModelValue();
    assert.equal(value.getAttribute('data-tone'), 'error');
    assert.ok(textOf(value).includes('拿不到宿主当前默认模型'));
    assert.equal(extractSwitch().disabled, true, '能力不可用时开关应禁用');
    assert.ok(
      textOf(settingsCard()).includes('当前环境没有接线对话提取'),
      '应说明开关为何不生效'
    );
  });
});

test('r. 会话卡片底部「立即提取一次」：发 /extract 带当前 sessionId 并显示摘要', async () => {
  const world = createWorld();
  await withApp(world, async ({ trigger, extractAction, extractNote, click, calls }) => {
    await click(trigger());
    const action = extractAction();
    assert.ok(action, '清单卡片底部应有手动提取按钮');
    assert.ok(textOf(action).includes('立即从本会话提取一次'));
    await click(action);
    assert.ok(
      calls.some((call) => call.action === 'extract' && call.body.sessionId === SESSION_ID),
      '应把当前会话 id 发出去'
    );
    assert.ok(extractNote() !== null, '成功后应显示结果摘要');
    assert.ok(textOf(extractNote()).includes('提取到 2 条'));
    assert.equal(extractNote().getAttribute('data-kind'), 'success');
  });
});

test('s. 手动提取失败：显示错误，不显示成功摘要', async () => {
  const world = createWorld();
  world.failExtract = true;
  await withApp(world, async ({ trigger, extractAction, extractNote, click }) => {
    await click(trigger());
    await click(extractAction());
    assert.ok(extractNote() !== null, '失败时也应给出反馈');
    assert.equal(extractNote().getAttribute('data-kind'), 'error');
    assert.ok(textOf(extractNote()).includes('提取失败'));
  });
});
//#endregion

//#region 二十期：用量展示
test('t. 设置卡显示累计消耗；从没跑过时是「还没有提取记录」', async () => {
  const world = createWorld();
  await withApp(world, async ({ settingsTrigger, extractUsage, click }) => {
    await click(settingsTrigger());
    assert.ok(extractUsage(), '设置卡里应有「消耗」一行');
    assert.ok(textOf(extractUsage()).includes('还没有提取记录'), `实际：${textOf(extractUsage())}`);
  });
});

test('u. 跑过一次后显示本次与累计', async () => {
  const world = createWorld();
  await withApp(world, async ({ trigger, extractAction, settingsTrigger, extractUsage, click }) => {
    await click(trigger());
    await click(extractAction());
    await click(trigger());
    await click(settingsTrigger());
    const text = textOf(extractUsage());
    assert.ok(text.includes('输入 1200'), `应显示本次输入，实际：${text}`);
    assert.ok(text.includes('输出 80'), `应显示本次输出，实际：${text}`);
    assert.ok(text.includes('累计 1 次'), `应显示累计次数，实际：${text}`);
    assert.ok(text.includes('共 1280'), `应显示合计，实际：${text}`);
  });
});

test('v. 清零累计：写 /extract/usage/reset 并回到「还没有提取记录」', async () => {
  const world = createWorld();
  world.usageTotal = { runs: 3, inputTokens: 5000, outputTokens: 300 };
  await withApp(world, async ({ settingsTrigger, extractUsage, extractUsageReset, click, calls }) => {
    await click(settingsTrigger());
    assert.ok(textOf(extractUsage()).includes('累计 3 次'));
    assert.ok(extractUsageReset(), '有累计值时应出现清零按钮');
    await click(extractUsageReset());
    assert.ok(
      calls.some((call) => call.action === 'extract/usage/reset'),
      '应调用清零路由'
    );
    await click(settingsTrigger());
    await click(settingsTrigger());
    assert.ok(
      textOf(extractUsage()).includes('还没有提取记录'),
      `清零后应回到空态，实际：${textOf(extractUsage())}`
    );
  });
});
//#endregion
