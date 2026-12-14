/**
 * `runExtraction()` 端到端：用假的 `ctx` 串起「解析模型 → 读会话 → 请求模型 → 写入」。
 *
 * 为什么不只测路由：路由测试注入了执行器，因此跳过了真正的解析与写库链路。
 * 这一层正是产品承诺所在（时间只来自证据、默认模型必须真被使用、坏回复零写入），
 * 所以必须有一条不注入执行器的用例。
 *
 * 运行：node --test test/host-extract.test.mjs
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { promises as fsp } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { TodoStore } from '../lib/store.js';
import {
  planExtraction,
  readSessionTranscript,
  renderExtractSummary,
  resolveHostExtractModel,
  resolveSessionProject,
  runExtraction,
} from '../lib/index.js';
import { MAX_EXTRACT_ITEMS } from '../lib/extract.js';

const T0 = '2026-11-21T02:00:00.000Z';
const T1 = '2026-11-21T03:00:00.000Z';

const dir = await fsp.mkdtemp(path.join(os.tmpdir(), 'ttl-host-extract-'));
const dataFile = path.join(dir, 'todos.json');
let clock = Date.parse('2026-11-21T04:00:00.000Z');
const store = new TodoStore({ dataFile, now: () => clock });
await store.load();

test.after(async () => {
  await store.dispose().catch(() => {});
  await fsp.rm(dir, { recursive: true, force: true });
});

/** Session events shaped like the Harness log; `time` is ms since epoch. */
function sessionEvents() {
  return [
    { type: 'turn/start', seq: 1, time: Date.parse(T0), data: { turn: 1 } },
    { type: 'user/message', seq: 2, time: Date.parse(T0), data: { content: [{ type: 'text', text: '给设置卡加个提取开关，做完就提交' }] } },
    { type: 'assistant/message', seq: 3, time: Date.parse(T0) + 1000, data: { message: { content: [{ type: 'text', text: '好的，我来加' }] } } },
    { type: 'tool/call', seq: 4, time: Date.parse(T1), data: { name: 'edit', arguments: '{}' } },
    { type: 'assistant/message', seq: 5, time: Date.parse(T1), data: { message: { content: [{ type: 'text', text: '开关加好了，已经提交' }] } } },
    { type: 'turn/end', seq: 6, time: Date.parse(T1), data: { turn: 1, reason: { kind: 'completed' } } },
  ];
}

/**
 * Minimal fake Host: only the services extraction touches are present.
 * @param {object} [options]
 * @param {{ provider?: string, model?: string } | null} [options.selection]
 * @param {string} [options.reply]
 * @param {boolean} [options.failStream]
 */
function fakeCtx(options = {}) {
  const streamed = [];
  const models = [];
  const services = {
    agentDefaultModel: {
      currentSelection: () => options.selection ?? null,
    },
    llm: {
      stream(request) {
        models.push({ provider: request.provider, model: request.model });
        return (async function* run() {
          if (options.failStream) throw new Error('provider exploded');
          for (const chunk of streamed) yield chunk;
        })();
      },
    },
    sessions: {
      get: (id) => {
        if (id !== 'session-ok') return undefined;
        const cwd = options.cwd;
        return {
          snapshotEvents: () => sessionEvents(),
          ...(typeof cwd === 'string' ? { header: { cwd } } : {}),
        };
      },
    },
    sessionQuery: {
      async readSession(id) {
        if (id !== 'session-persisted') throw new Error('not found');
        return { events: sessionEvents() };
      },
    },
  };
  const ctx = {
    get: (name) => services[name],
    on: () => () => {},
    effect: (callback) => callback(),
  };
  return { ctx, streamed, models };
}

/** Provider chunks that include a usage report, like a real adapter. */
function replyWithUsage(harness, text, usage) {
  replyWith(harness, text);
  harness.streamed.push({ type: 'usage', usage });
  return harness;
}

/** Replies the fake provider with one JSON payload, chunked like a real stream. */
function replyWith(harness, text) {
  harness.streamed.length = 0;
  for (const piece of text.match(/[\s\S]{1,40}/g) ?? []) {
    harness.streamed.push({ type: 'text-delta', index: 0, text: piece });
  }
  return harness;
}

const GOOD_REPLY = JSON.stringify({
  items: [
    { title: '给设置卡加提取开关', project: '插件', createdAt: T0, completedAt: T1, evidence: '开关加好了' },
    { title: '写十八期契约', project: '文档', createdAt: T0, completedAt: null, evidence: '十八期契约' },
  ],
});

test('resolveHostExtractModel: 读取宿主默认；缺服务时报 MODEL_UNAVAILABLE', () => {
  const { ctx } = fakeCtx({ selection: { provider: 'deepseek', model: 'deepseek-v4' } });
  assert.deepEqual(resolveHostExtractModel(ctx, {}), {
    ok: true,
    provider: 'deepseek',
    model: 'deepseek-v4',
    source: 'default',
  });
  // Non-object selections must not crash the probe.
  assert.equal(resolveHostExtractModel(fakeCtx({ selection: null }).ctx, {}).code, 'MODEL_UNAVAILABLE');
  assert.equal(resolveHostExtractModel({ get: () => undefined }, {}).code, 'MODEL_UNAVAILABLE');
  // A throwing service is reported, not propagated.
  assert.equal(
    resolveHostExtractModel({ get: () => ({ currentSelection: () => { throw new Error('boom'); } }) }, {}).code,
    'MODEL_UNAVAILABLE',
  );
});

test('resolveHostExtractModel: 显式设置优先于宿主默认', () => {
  const { ctx } = fakeCtx({ selection: { provider: 'deepseek', model: 'deepseek-v4' } });
  const resolved = resolveHostExtractModel(ctx, { extractModel: 'openai/gpt-4o' });
  assert.equal(resolved.provider, 'openai');
  assert.equal(resolved.model, 'gpt-4o');
  assert.equal(resolved.source, 'setting');
});

test('readSessionTranscript: 活会话与持久化会话都能读；空/缺失有话可说', async () => {
  const { ctx } = fakeCtx();
  const live = await readSessionTranscript(ctx, 'session-ok');
  assert.equal(live.ok, true);
  // 1 段用户文本 + 2 段助手文本；turn/start、tool/call、turn/end 不进账本。
  assert.equal(live.lines.length, 3);
  assert.deepEqual(live.lines.map((line) => line.role), ['user', 'assistant', 'assistant']);
  const persisted = await readSessionTranscript(ctx, 'session-persisted');
  assert.equal(persisted.ok, true);
  assert.equal((await readSessionTranscript(ctx, '')).code, 'SESSION_REQUIRED');
  const missing = await readSessionTranscript(ctx, 'session-nope');
  assert.equal(missing.code, 'SESSION_UNAVAILABLE');
  // A Host with neither service reports the same honest code instead of crashing.
  assert.equal((await readSessionTranscript({ get: () => undefined }, 'session-ok')).code, 'SESSION_UNAVAILABLE');
});

test('readSessionTranscript: 只有机器行为的会话报 SESSION_EMPTY', async () => {
  const ctx = {
    get: (name) => (name === 'sessions'
      ? { get: () => ({ snapshotEvents: () => [{ type: 'tool/call', seq: 1, time: Date.parse(T0), data: {} }] }) }
      : undefined),
  };
  assert.equal((await readSessionTranscript(ctx, 'session-ok')).code, 'SESSION_EMPTY');
});

test('planExtraction: 请求用的是解析出来的模型，且不写库', async () => {
  const harness = replyWith(fakeCtx({ selection: { provider: 'deepseek', model: 'deepseek-v4' } }), GOOD_REPLY);
  const transcript = await readSessionTranscript(harness.ctx, 'session-ok');
  const plan = await planExtraction(harness.ctx, {
    lines: transcript.lines,
    resolved: { ok: true, provider: 'deepseek', model: 'deepseek-v4', source: 'default' },
    existing: [],
  });
  assert.equal(plan.ok, true);
  assert.equal(plan.items.length, 2);
  assert.deepEqual(harness.models, [{ provider: 'deepseek', model: 'deepseek-v4' }], '必须真的用解析出的模型');
  const snapshot = await store.snapshot();
  assert.equal(snapshot.todos.length, 0, 'plan 阶段不得写入');
});

test('planExtraction: 模型请求失败 → EXTRACT_REQUEST_FAILED', async () => {
  const harness = replyWith(fakeCtx({ selection: { provider: 'p', model: 'm' }, failStream: true }), '');
  const plan = await planExtraction(harness.ctx, {
    lines: [{ role: 'user', at: T0, text: 'x' }],
    resolved: { ok: true, provider: 'p', model: 'm', source: 'default' },
    existing: [],
  });
  assert.equal(plan.ok, false);
  assert.equal(plan.code, 'EXTRACT_REQUEST_FAILED');
  assert.match(plan.message, /provider exploded/);
});

test('planExtraction: 没有 llm 服务 → LLM_UNAVAILABLE', async () => {
  const plan = await planExtraction({ get: () => undefined }, {
    lines: [{ role: 'user', at: T0, text: 'x' }],
    resolved: { ok: true, provider: 'p', model: 'm', source: 'default' },
    existing: [],
  });
  assert.equal(plan.code, 'LLM_UNAVAILABLE');
});

test('runExtraction: 端到端写入，完成时间来自证据而不是「现在」', async () => {
  const harness = replyWith(fakeCtx({ selection: { provider: 'deepseek', model: 'deepseek-v4' } }), GOOD_REPLY);
  const result = await runExtraction(harness.ctx, store, { sessionId: 'session-ok' });
  assert.equal(result.ok, true);
  assert.equal(result.provider, 'deepseek');
  assert.equal(result.model, 'deepseek-v4');
  assert.equal(result.modelSource, 'default');
  assert.equal(result.created.length, 2);

  const snapshot = await store.snapshot();
  assert.equal(snapshot.todos.length, 2);
  const done = snapshot.todos.find((todo) => todo.title === '给设置卡加提取开关');
  assert.equal(done.status, 'completed');
  assert.equal(done.createdAt, T0);
  assert.equal(done.completedAt, T1, '完成时间必须是证据里的时刻');
  const open = snapshot.todos.find((todo) => todo.title === '写十八期契约');
  assert.equal(open.status, 'pending');
  assert.equal(open.completedAt, null);
  assert.match(renderExtractSummary(result), /提取到 2 条/);
});

test('runExtraction: 再跑一次同一段会话不会翻倍（去重）', async () => {
  const harness = replyWith(fakeCtx({ selection: { provider: 'deepseek', model: 'deepseek-v4' } }), GOOD_REPLY);
  const again = await runExtraction(harness.ctx, store, { sessionId: 'session-ok' });
  assert.equal(again.ok, true);
  assert.equal(again.created.length, 0, '已存在的条目不应重复写入');
  assert.equal(again.duplicates, 2);
  const snapshot = await store.snapshot();
  assert.equal(snapshot.todos.length, 2);
});

test('runExtraction: 坏回复零写入，并把原文片段带回去排查', async () => {
  const harness = replyWith(fakeCtx({ selection: { provider: 'deepseek', model: 'deepseek-v4' } }), '抱歉，我无法完成。');
  const result = await runExtraction(harness.ctx, store, { sessionId: 'session-ok' });
  assert.equal(result.ok, false);
  assert.equal(result.code, 'EXTRACT_RESPONSE_INVALID');
  assert.ok(result.raw.includes('抱歉'));
  const snapshot = await store.snapshot();
  assert.equal(snapshot.todos.length, 2, '坏回复不得新增任何条目');
});

test('runExtraction: 拿不到默认模型时不发请求', async () => {
  const harness = replyWith(fakeCtx({ selection: null }), GOOD_REPLY);
  const result = await runExtraction(harness.ctx, store, { sessionId: 'session-ok' });
  assert.equal(result.ok, false);
  assert.equal(result.code, 'MODEL_UNAVAILABLE');
  assert.deepEqual(harness.models, [], '解析不出模型时不得发请求');
});

test('runExtraction: 超过上限只写最多 MAX_EXTRACT_ITEMS 条并标记 truncated', async () => {
  const items = [];
  for (let index = 0; index < MAX_EXTRACT_ITEMS + 4; index += 1) {
    items.push({ title: `批量事项 ${index}`, createdAt: T0, completedAt: null });
  }
  const harness = replyWith(fakeCtx({ selection: { provider: 'p', model: 'm' } }), JSON.stringify({ items }));
  const result = await runExtraction(harness.ctx, store, { sessionId: 'session-ok' });
  assert.equal(result.ok, true);
  assert.equal(result.created.length, MAX_EXTRACT_ITEMS);
  assert.equal(result.truncated, true);
  assert.match(renderExtractSummary(result), /单次上限/);
});

//#region 二十期：分类来自会话工作区 / 用量记账
test('resolveSessionProject: 分类取会话自己的工作区名，不是「当前工作区」', () => {
  const { ctx } = fakeCtx({ cwd: 'D:/code/feiyu-archive' });
  assert.equal(resolveSessionProject(ctx, 'session-ok'), 'feiyu-archive');
});

test('resolveSessionProject: 拿不到 cwd 就是未分类，绝不猜', () => {
  assert.equal(resolveSessionProject(fakeCtx().ctx, 'session-ok'), '');
  assert.equal(resolveSessionProject(fakeCtx().ctx, ''), '');
  assert.equal(resolveSessionProject({ get: () => undefined }, 'session-ok'), '');
});

test('runExtraction: 写入的分类是会话工作区，无视模型返回的 project', async () => {
  // 模型故意返回一个用户从来没有过的分类，必须被覆盖。
  const reply = JSON.stringify({
    items: [{ title: '实现非标资料上传', project: '模型瞎编的分类', createdAt: T0, completedAt: T1 }],
  });
  const harness = replyWith(fakeCtx({ selection: { provider: 'p', model: 'm' }, cwd: 'D:/code/feiyu-archive' }), reply);
  const result = await runExtraction(harness.ctx, store, { sessionId: 'session-ok' });
  assert.equal(result.ok, true);
  assert.equal(result.project, 'feiyu-archive');
  assert.equal(result.created[0].project, 'feiyu-archive', '落库的分类必须是工作区名');
});

test('runExtraction: 有 usage 时回报本次用量并累加进账本', async () => {
  const ledger = createMemoryUsageStore();
  const harness = replyWithUsage(
    fakeCtx({ selection: { provider: 'p', model: 'm' } }),
    JSON.stringify({ items: [] }),
    { inputTokens: 1200, outputTokens: 80 },
  );
  const result = await runExtraction(harness.ctx, store, { sessionId: 'session-ok', usageStore: ledger });
  assert.equal(result.ok, true);
  assert.deepEqual(result.usage, { inputTokens: 1200, outputTokens: 80 });
  assert.deepEqual(result.usageTotal, { runs: 1, inputTokens: 1200, outputTokens: 80 });
  assert.match(renderExtractSummary(result), /本次消耗 输入 1200 \/ 输出 80（共 1280）/);
});

test('runExtraction: 模型没上报 usage → 本次未知，账本不动（不记成 0）', async () => {
  const ledger = createMemoryUsageStore();
  const harness = replyWith(fakeCtx({ selection: { provider: 'p', model: 'm' } }), JSON.stringify({ items: [] }));
  const result = await runExtraction(harness.ctx, store, { sessionId: 'session-ok', usageStore: ledger });
  assert.equal(result.usage, null);
  assert.equal(result.usageTotal, null);
  assert.deepEqual(ledger.snapshot(), { runs: 0, inputTokens: 0, outputTokens: 0 });
  assert.doesNotMatch(renderExtractSummary(result), /本次消耗/);
});

test('runExtraction: 失败的运行也照实记账（token 已经花掉了）', async () => {
  const ledger = createMemoryUsageStore();
  const harness = replyWithUsage(
    fakeCtx({ selection: { provider: 'p', model: 'm' } }),
    '抱歉我无法完成',
    { inputTokens: 900, outputTokens: 40 },
  );
  const result = await runExtraction(harness.ctx, store, { sessionId: 'session-ok', usageStore: ledger });
  assert.equal(result.ok, false);
  assert.equal(result.code, 'EXTRACT_RESPONSE_INVALID');
  assert.deepEqual(result.usage, { inputTokens: 900, outputTokens: 40 });
  assert.deepEqual(ledger.snapshot(), { runs: 1, inputTokens: 900, outputTokens: 40 });
  assert.match(renderExtractSummary(result), /本次消耗/);
});

test('runExtraction: 账本坏掉不影响提取本身成功', async () => {
  const harness = replyWithUsage(
    fakeCtx({ selection: { provider: 'p', model: 'm' } }),
    JSON.stringify({ items: [{ title: '照常写入', createdAt: T0, completedAt: T1 }] }),
    { inputTokens: 10, outputTokens: 5 },
  );
  const brokenLedger = {
    record: async () => {
      throw new Error('disk on fire');
    },
    read: async () => ({ runs: 0, inputTokens: 0, outputTokens: 0 }),
  };
  const result = await runExtraction(harness.ctx, store, { sessionId: 'session-ok', usageStore: brokenLedger });
  assert.equal(result.ok, true, '记账失败不该让提取失败');
  assert.equal(result.created.length, 1);
  assert.equal(result.usageTotal, null);
});

/** In-memory ledger: enough to prove the wiring without touching a file. */
function createMemoryUsageStore() {
  const state = { runs: 0, inputTokens: 0, outputTokens: 0 };
  return {
    async record(delta) {
      state.runs += 1;
      state.inputTokens += Number(delta.inputTokens) || 0;
      state.outputTokens += Number(delta.outputTokens) || 0;
      return { ok: true, usage: { ...state }, last: { runs: 1, inputTokens: delta.inputTokens, outputTokens: delta.outputTokens } };
    },
    async read() {
      return { ...state };
    },
    async reset() {
      state.runs = 0;
      state.inputTokens = 0;
      state.outputTokens = 0;
      return { ok: true };
    },
    snapshot: () => ({ ...state }),
  };
}
//#endregion
