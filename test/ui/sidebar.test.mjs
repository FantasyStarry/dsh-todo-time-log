/**
 * 「开始页 → 待办」侧栏标签页的 UI 验收 harness。
 *
 * 在 jsdom 里真实挂载 lib/client.js 构建产物；fake ctx 的 `get('sidebarRightTabs')`
 * 让它走新路径而不是旧 composer 胶囊。覆盖：
 * - 开始页引导定义（id / kind / 顺序 15 / 标题 / 描述）与 sidebar.right.pane.tab 注册；
 * - 进行中 / 已完成双视图、计数、勾选完成 + 撤销的最新数据刷新；
 * - 快速新建 + 撤销删除、打开完整面板、从本会话提取一次；
 * - /list 失败的错误态与重试；
 * - createTodoSidebar 的 mount / unmount 幂等释放（偏好开关关闭时用）。
 *
 * 运行：node --test test/ui/sidebar.test.mjs
 */
import assert from 'node:assert/strict';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, before, test } from 'node:test';
import { JSDOM } from 'jsdom';
import React from 'react';
import { createTodoSidebar, hasTodoSidebar } from '../../src/client/sidebar.js';
import { createQuickEntryPreference } from '../../src/client/prefs.js';

const CLIENT_ENTRY = fileURLToPath(new URL('../../lib/client.js', import.meta.url));
const BASE_URL = 'http://127.0.0.1:57953/';
const SESSION_ID = 'session-sidebar-test';
const NOW = Date.now();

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
const TODO_DONE = {
  id: 'todo-done',
  title: '已完成的事',
  project: '工作',
  files: [],
  priority: '',
  type: '',
  status: 'completed',
  createdAt: new Date(NOW - 180 * 60e3).toISOString(),
  completedAt: new Date(NOW - 30 * 60e3).toISOString(),
  updatedAt: new Date(NOW - 30 * 60e3).toISOString(),
};

let dom = null;
let savedGlobals = {};
let importSeq = 0;

//#region jsdom 环境（与 quick.test.mjs 同一套做法）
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

//#region fetch mock 与数据世界
const okReply = (value) => ({ ok: true, status: 200, payload: { ok: true, value } });
const failReply = (status, code, message) => ({
  ok: false,
  status,
  payload: { ok: false, error: { code, message } },
});

function createWorld() {
  const world = {
    todos: [{ ...TODO_A }, { ...TODO_B }, { ...TODO_DONE }],
    quickEntry: true,
    archived: 1,
    failList: false,
    calls: [],
  };
  world.handler = (action, body) => {
    if (action === 'settings') {
      return okReply({
        quickEntry: world.quickEntry,
        extractAuto: false,
        extractModel: '',
      });
    }
    if (action === 'settings/update') {
      if (typeof body.quickEntry === 'boolean') world.quickEntry = body.quickEntry;
      return okReply({
        quickEntry: world.quickEntry,
        extractAuto: false,
        extractModel: '',
      });
    }
    if (action === 'list') {
      if (world.failList) return failReply(500, 'INTERNAL', '数据文件读取失败');
      const pending = world.todos.filter((todo) => todo.status === 'pending').length;
      const completed = world.todos.filter((todo) => todo.status === 'completed').length;
      return okReply({
        todos: world.todos.slice(),
        stats: { total: world.todos.length, pending, completed, archived: world.archived },
        projects: [],
        filter: 'all',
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
    if (action === 'extract') {
      return okReply({ summary: '提取到 1 条' });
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
    const prefix = '/api/dsh-todo-time-log/';
    const prefixIndex = pathname.indexOf(prefix);
    const segments = pathname.split('/').filter((segment) => segment !== '');
    const action = prefixIndex >= 0
      ? pathname.slice(prefixIndex + prefix.length)
      : segments.length > 0 ? segments[segments.length - 1] : '';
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

//#region 模块加载与模拟 slot / 开始页注册表
async function loadClientModule() {
  let captured = null;
  globalThis.window.__ModuleLoader__ = {
    load(mod) {
      captured = mod;
    },
  };
  importSeq += 1;
  await import(`${pathToFileURL(CLIENT_ENTRY).href}?ui-sidebar-harness=${importSeq}`);
  assert.ok(captured !== null, 'lib/client.js 应通过 window.__ModuleLoader__.load 注册模块');
  const module = captured.factory((name) => {
    if (name === 'react') return React;
    throw new Error(`【sidebar harness】意外的模块依赖：${name}`);
  });
  assert.equal(typeof module.apply, 'function', '客户端模块应暴露 apply(ctx)');
  return module;
}

function createFakeTabs() {
  const defs = new Map();
  return {
    defs,
    register(definition) {
      if (defs.has(definition.id)) throw new Error(`duplicate tab type ${definition.id}`);
      defs.set(definition.id, definition);
      return () => {
        if (defs.get(definition.id) === definition) defs.delete(definition.id);
      };
    },
  };
}

function createFakeSlots(layout, tabs) {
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
      if (name === 'layout') return layout;
      if (name === 'sidebarRightTabs') return tabs;
      return undefined;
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

//#region 渲染辅助
async function settle(rounds = 4) {
  for (let index = 0; index < rounds; index += 1) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }
}

function SlotHost(props) {
  const entries = React.useSyncExternalStore(props.runtime.subscribe, props.runtime.getSnapshot, props.runtime.getSnapshot);
  return React.createElement(
    React.Fragment,
    null,
    entries
      .filter((entry) => entry.definition && entry.definition.name === 'sidebar.right.pane.tab')
      .map((entry, index) =>
        React.createElement(entry.component, {
          key: `${entry.definition.key}:${index}`,
          sessionId: SESSION_ID,
        })
      )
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
  const tabs = createFakeTabs();
  const runtime = createFakeSlots(layout, tabs);
  await module.apply(runtime.ctx);

  const container = globalThis.document.createElement('div');
  globalThis.document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(React.createElement(SlotHost, { runtime }));
  });
  await settle();

  return {
    world,
    layout,
    runtime,
    registry: tabs,
    container,
    calls: fetchMock.calls,
    side: () => container.querySelector('.ttl-side-root'),
    rows: () => [...container.querySelectorAll('.ttl-side-row')],
    rowTitles: () => [...container.querySelectorAll('.ttl-side-row-title')].map((node) => node.textContent.trim()),
    tabs: () => [...container.querySelectorAll('.ttl-side-tab')],
    findTab(label) {
      return this.tabs().find((node) => node.textContent.trim() === label) || null;
    },
    async click(element) {
      assert.ok(element, '【sidebar harness】待点击的元素不存在');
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
    async submit(form) {
      await act(async () => {
        form.dispatchEvent(new globalThis.window.Event('submit', { bubbles: true, cancelable: true }));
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

test('开始页注册：引导卡片位于文件之后、终端之前；没有挂载旧 composer 胶囊', async () => {
  await withApp(createWorld(), async (app) => {
    assert.equal(app.registry.defs.size, 1);
    const definition = [...app.registry.defs.values()][0];
    assert.equal(definition.id, 'dsh-todo-time-log/sidebar');
    assert.equal(definition.kind, 'dsh-todo-time-log');
    assert.equal(definition.title(), '待办');
    assert.equal(definition.guide.length, 1);
    assert.equal(definition.guide[0].id, 'open');
    assert.equal(definition.guide[0].order, 15);
    assert.equal(definition.guide[0].title(), '待办');
    assert.match(definition.guide[0].description(), /待办/);
    assert.equal(typeof definition.guide[0].icon, 'function');

    const bodies = app.runtime.active('sidebar.right.pane.tab');
    assert.equal(bodies.length, 1);
    assert.equal(bodies[0].definition.key, definition.id);
    assert.equal(app.runtime.active('conversation.composer.dock').length, 0);
    assert.equal(app.runtime.active('conversation.input.overlay').length, 0);
    assert.ok(app.side(), '待办侧栏标签页应已渲染');
    assert.equal(app.container.querySelector('.ttl-side-title').textContent.trim(), '待办');
  });
});

test('侧栏页面：进行中 / 已完成视图、计数、完成与撤销', async () => {
  await withApp(createWorld(), async (app) => {
    assert.deepEqual(app.rowTitles(), ['写周报', '修甘特图刻度']);
    assert.deepEqual(app.tabs().map((node) => node.textContent.trim()), ['进行中 2', '已完成 1']);
    assert.ok(app.container.querySelector('.ttl-side-archived').textContent.includes('1'));

    await app.click(app.findTab('已完成 1'));
    assert.deepEqual(app.rowTitles(), ['已完成的事']);
    assert.equal(app.rows()[0].getAttribute('data-status'), 'completed');
    assert.ok(app.container.querySelector('.ttl-side-check').getAttribute('aria-checked') === 'true');
    assert.ok(app.container.querySelector('.ttl-side-row-title').textContent.includes('已完成的事'));

    await app.click(app.findTab('进行中 2'));
    assert.deepEqual(app.rowTitles(), ['写周报', '修甘特图刻度']);
    await app.click(app.container.querySelector('.ttl-side-check'));
    assert.ok(app.calls.some((call) => call.action === 'complete' && call.body.id === 'todo-a'));
    assert.deepEqual(app.rowTitles(), ['修甘特图刻度']);
    assert.ok(app.container.querySelector('.ttl-side-notice').textContent.includes('已完成'));

    const undo = app.container.querySelector('.ttl-side-notice-action');
    assert.ok(undo, '完成后的 toast 应带撤销');
    await app.click(undo);
    assert.ok(app.calls.some((call) => call.action === 'uncomplete' && call.body.id === 'todo-a'));
    assert.deepEqual(app.rowTitles(), ['写周报', '修甘特图刻度']);
  });
});

test('侧栏页面：快速新建 + 撤销、打开完整面板、从本会话提取一次', async () => {
  await withApp(createWorld(), async (app) => {
    const form = app.container.querySelector('.ttl-side-add');
    const input = app.container.querySelector('.ttl-side-add-input');
    await app.type(input, '读一本书 #学习');
    assert.equal(form.querySelector('.ttl-side-add-btn').disabled, false);
    await app.submit(form);
    assert.ok(app.calls.some((call) => call.action === 'quick-add' && call.body.text === '读一本书 #学习'));
    assert.equal(input.value, '');
    assert.ok(app.rowTitles().includes('读一本书 #学习'));
    const noticeUndo = app.container.querySelector('.ttl-side-notice-action');
    assert.ok(noticeUndo);
    await app.click(noticeUndo);
    assert.ok(app.calls.some((call) => call.action === 'delete' && call.body.id === 'todo-created'));
    assert.ok(!app.rowTitles().includes('读一本书 #学习'));

    await app.click(app.container.querySelector('.ttl-side-open'));
    assert.deepEqual(app.layout.selected, ['dsh-todo-time-log']);

    const extract = app.container.querySelector('.ttl-side-extract-btn');
    assert.ok(extract);
    await app.click(extract);
    assert.ok(app.calls.some((call) => call.action === 'extract' && call.body.sessionId === SESSION_ID));
    assert.ok(app.container.querySelector('.ttl-side-extract-note').textContent.includes('提取到 1 条'));
  });
});

test('侧栏页面：列表失败显示错误与重试，重试后恢复', async () => {
  const world = createWorld();
  world.failList = true;
  await withApp(world, async (app) => {
    const state = app.container.querySelector('.ttl-side-state');
    assert.ok(state);
    assert.equal(state.getAttribute('role'), 'alert');
    assert.ok(state.textContent.includes('加载失败'));
    world.failList = false;
    const retry = app.container.querySelector('.ttl-side-retry');
    assert.ok(retry);
    await app.click(retry);
    assert.deepEqual(app.rowTitles(), ['写周报', '修甘特图刻度']);
  });
});

test('createTodoSidebar：mount / unmount 幂等释放开始页与标签页注册', () => {
  const tabs = createFakeTabs();
  let entries = [];
  const ctx = {
    get(name) {
      if (name === 'sidebarRightTabs') return tabs;
      return undefined;
    },
    slots: {
      inject(_name, callback) {
        const disposer = callback();
        return () => {
          if (typeof disposer === 'function') disposer();
        };
      },
      register(definition, component) {
        const entry = { definition, component };
        entries.push(entry);
        return () => {
          entries = entries.filter((item) => item !== entry);
        };
      },
    },
  };
  const sidebar = createTodoSidebar(ctx);
  assert.equal(sidebar.placement, 'sidebar');
  assert.equal(sidebar.mount(), true);
  assert.equal(sidebar.isMounted(), true);
  assert.equal(tabs.defs.size, 1);
  assert.equal(entries.length, 1);
  assert.equal(sidebar.mount(), false, '重复 mount 幂等');
  assert.equal(sidebar.unmount(), true);
  assert.equal(sidebar.isMounted(), false);
  assert.equal(tabs.defs.size, 0);
  assert.equal(entries.length, 0);
  assert.equal(sidebar.unmount(), false, '重复 unmount 幂等');
  assert.equal(sidebar.mount(), true, '卸载后可重新挂载');
  assert.equal(tabs.defs.size, 1);
  sidebar.unmount();
});

test('没有 sidebarRightTabs 时不误判为新宿主', () => {
  assert.equal(hasTodoSidebar(null), false);
  assert.equal(hasTodoSidebar({ get: () => undefined }), false);
  assert.equal(hasTodoSidebar({ get: () => ({ register: 'not-a-function' }) }), false);
});

test('偏好快照保留入口位置，面板设置卡据此选择侧栏 / 旧胶囊文案', () => {
  const entry = () => ({ mount() {}, unmount() {}, isMounted: () => false });
  const sidebar = createQuickEntryPreference({ ...entry(), placement: 'sidebar' });
  const composer = createQuickEntryPreference(entry());
  assert.equal(sidebar.getSnapshot().placement, 'sidebar');
  assert.equal(composer.getSnapshot().placement, 'composer');
});

//#region 生命周期
const beforeAll = async () => {
  installDom();
  const ReactDOM = await import('react-dom/client');
  const testUtils = await import('react-dom/test-utils');
  createRoot = ReactDOM.createRoot;
  act = typeof React.act === 'function' ? React.act : testUtils.act;
};

// 本文件所有 test 都是异步的；用 node:test 的 before/after 统一搭环境。
before(beforeAll);
after(() => {
  restoreDom();
});
//#endregion
