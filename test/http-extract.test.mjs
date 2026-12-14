/**
 * `/extract` 与 `/extract/state` 的 HTTP 端到端测试：真实 Node HTTP 服务 +
 * `createHttpHandler`，提取执行器由本文件注入（不依赖宿主模型），因此能确定性地
 * 覆盖「模型解析顺序 / 非法回复不写盘 / 条数上限 / 501 能力缺失」这几条契约。
 *
 * 运行：node --test test/http-extract.test.mjs
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { promises as fsp } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { TodoStore } from '../lib/store.js';
import { createHttpHandler, ROUTE_PREFIX, renderExtractSummary } from '../lib/index.js';
import { createSettingsStore, resolveSettingsFile } from '../lib/settings.js';
import { MAX_EXTRACT_ITEMS } from '../lib/extract.js';

const T0 = '2026-11-21T02:00:00.000Z';
const T1 = '2026-11-21T03:00:00.000Z';

const dir = await fsp.mkdtemp(path.join(os.tmpdir(), 'ttl-http-extract-'));
const dataFile = path.join(dir, 'todos.json');
const store = new TodoStore({ dataFile });
await store.load();
const settingsStore = createSettingsStore({ file: resolveSettingsFile(dataFile) });

/** 共享账本：handler 与 fake runner 用同一份，像生产里那样。 */
function createInMemoryLedger() {
  const state = { runs: 0, inputTokens: 0, outputTokens: 0 };
  return {
    async read() {
      return { ...state };
    },
    async record(delta) {
      state.runs += 1;
      state.inputTokens += Number(delta.inputTokens) || 0;
      state.outputTokens += Number(delta.outputTokens) || 0;
      return { ok: true, usage: { ...state } };
    },
    async reset() {
      state.runs = 0;
      state.inputTokens = 0;
      state.outputTokens = 0;
      return { ok: true };
    },
  };
}
/** handler 读的账本 = fake runner 写的账本，与生产一致。 */
const sharedLedger = createInMemoryLedger();

/** Calls recorded by the fake runner, so "was the model even asked?" is provable. */
const calls = [];
/** What the next fake extraction run returns. Reassigned per test. */
let behaviour = async () => ({ ok: true, provider: 'p', model: 'm', modelSource: 'default', created: [], duplicates: 0, rejected: 0, truncated: false, transcriptTruncated: false, errors: [] });

const server = http.createServer(createHttpHandler(store, {
  settingsStore,
  extractRunner: async (sessionId, preferences) => {
    calls.push({ sessionId, preferences });
    return behaviour(sessionId, preferences);
  },
  extractModelProbe: (preferences) => {
    const setting = typeof preferences?.extractModel === 'string' ? preferences.extractModel : '';
    if (setting !== '') {
      const [provider, ...rest] = setting.includes('/') ? setting.split('/') : ['deepseek', setting];
      return { ok: true, provider, model: rest.join('/'), source: 'setting' };
    }
    if (probeFails) return { ok: false, code: 'MODEL_UNAVAILABLE', message: '拿不到宿主当前默认模型' };
    return { ok: true, provider: 'deepseek', model: 'deepseek-v4', source: 'default' };
  },
  usageStore: sharedLedger,
}));
/** A Host without the extraction wiring: every extraction route must answer 501. */
const bareServer = http.createServer(createHttpHandler(store, { settingsStore }));

let probeFails = false;

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
await new Promise((resolve) => bareServer.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const bareOrigin = `http://127.0.0.1:${bareServer.address().port}`;

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
  await new Promise((resolve) => bareServer.close(resolve));
  await store.dispose().catch(() => {});
  await fsp.rm(dir, { recursive: true, force: true });
});

async function post(base, action, body) {
  const response = await fetch(`${base}${ROUTE_PREFIX}/${action}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  });
  return { status: response.status, body: await response.json() };
}

test('extract/state: 报告能力、默认模型与偏好', async () => {
  const result = await post(origin, 'extract/state', {});
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
  const value = result.body.value;
  assert.equal(value.available, true);
  assert.equal(value.provider, 'deepseek');
  assert.equal(value.model, 'deepseek-v4');
  assert.equal(value.source, 'default');
  assert.equal(value.auto, false);
  assert.equal(value.setting, '');
  assert.equal(value.preferencesAvailable, true);
});

test('extract/state: 明确指定模型时报告所选项，并标记来源', async () => {
  await settingsStore.update({ extractModel: 'openai/gpt-4o' });
  const result = await post(origin, 'extract/state', {});
  assert.equal(result.body.value.source, 'setting');
  assert.equal(result.body.value.provider, 'openai');
  assert.equal(result.body.value.model, 'gpt-4o');
  assert.equal(result.body.value.setting, 'openai/gpt-4o');
  await settingsStore.update({ extractModel: '' });
});

test('extract/state: 拿不到默认模型时 available=false 并给出原因', async () => {
  probeFails = true;
  const result = await post(origin, 'extract/state', {});
  probeFails = false;
  assert.equal(result.status, 200);
  assert.equal(result.body.value.available, false);
  assert.equal(result.body.value.code, 'MODEL_UNAVAILABLE');
  assert.match(result.body.value.message, /拿不到/);
});

test('extract/state: 未接线提取时 501', async () => {
  const result = await post(bareOrigin, 'extract/state', {});
  assert.equal(result.status, 501);
  assert.equal(result.body.error.code, 'EXTRACT_UNAVAILABLE');
});

test('extract: 缺 sessionId → 400，且不调用执行器', async () => {
  const before = calls.length;
  const result = await post(origin, 'extract', {});
  assert.equal(result.status, 400);
  assert.equal(result.body.error.code, 'SESSION_REQUIRED');
  assert.equal(calls.length, before);
});

test('extract: 未接线提取时 501', async () => {
  const result = await post(bareOrigin, 'extract', { sessionId: 'session-1' });
  assert.equal(result.status, 501);
  assert.equal(result.body.error.code, 'EXTRACT_UNAVAILABLE');
});

test('extract: 成功时写入待办并回带模型与摘要', async () => {
  behaviour = async () => ({
    ok: true,
    provider: 'deepseek',
    model: 'deepseek-v4',
    modelSource: 'default',
    created: [
      { id: 'ttl_a', title: '加提取开关', project: '插件', files: [], status: 'completed', priority: '', type: '', createdAt: T0, completedAt: T1, archivedAt: null, estimateMinutes: null, updatedAt: T1 },
      { id: 'ttl_b', title: '写文档', project: '', files: [], status: 'pending', priority: '', type: '', createdAt: T0, completedAt: null, archivedAt: null, estimateMinutes: null, updatedAt: T0 },
    ],
    duplicates: 1,
    rejected: 2,
    truncated: false,
    transcriptTruncated: true,
    errors: [{ title: '坏记录', message: '写入失败' }],
  });
  const result = await post(origin, 'extract', { sessionId: 'session-1' });
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
  const value = result.body.value;
  assert.equal(value.provider, 'deepseek');
  assert.equal(value.model, 'deepseek-v4');
  assert.equal(value.createdCount, 2);
  assert.equal(value.duplicates, 1);
  assert.equal(value.rejected, 2);
  assert.equal(value.transcriptTruncated, true);
  assert.equal(value.errors.length, 1);
  // Decorated fields for the panel, on real store-shaped records.
  assert.equal(value.created[0].completedAtLocal.length, 19);
  assert.equal(value.created[1].completedAtLocal, '-');
  assert.match(value.summary, /提取到 2 条/);
  assert.match(value.summary, /跳过重复 1 条/);
  assert.match(value.summary, /丢弃非法 2 条/);
  assert.match(value.summary, /写入失败 1 条/);
  assert.match(value.summary, /只读了最近部分/);
});

test('extract: 执行器把当前偏好原样交给运行器', async () => {
  await settingsStore.update({ extractAuto: true, extractModel: 'openai/gpt-4o' });
  calls.length = 0;
  behaviour = async () => ({ ok: true, provider: 'openai', model: 'gpt-4o', modelSource: 'setting', created: [] });
  const result = await post(origin, 'extract', { sessionId: 'session-2' });
  assert.equal(result.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].sessionId, 'session-2');
  assert.equal(calls[0].preferences.extractAuto, true);
  assert.equal(calls[0].preferences.extractModel, 'openai/gpt-4o');
  await settingsStore.update({ extractAuto: false, extractModel: '' });
});

test('extract: 非法模型回复 → 422，且不写任何待办', async () => {
  const before = await store.snapshot();
  behaviour = async () => ({
    ok: false,
    code: 'EXTRACT_RESPONSE_INVALID',
    message: '提取失败：模型没有返回可解析的 JSON',
    raw: '抱歉',
  });
  const result = await post(origin, 'extract', { sessionId: 'session-3' });
  assert.equal(result.status, 422);
  assert.equal(result.body.error.code, 'EXTRACT_RESPONSE_INVALID');
  assert.equal(result.body.error.raw, '抱歉');
  const after = await store.snapshot();
  assert.equal(after.todos.length, before.todos.length);
});

test('extract: 模型不可用 → 501', async () => {
  behaviour = async () => ({ ok: false, code: 'MODEL_UNAVAILABLE', message: '拿不到宿主当前默认模型' });
  const result = await post(origin, 'extract', { sessionId: 'session-4' });
  assert.equal(result.status, 501);
  assert.equal(result.body.error.code, 'MODEL_UNAVAILABLE');
});

test('extract: 会话读不到 → 422；会话为空 → 422', async () => {
  for (const code of ['SESSION_UNAVAILABLE', 'SESSION_EMPTY']) {
    behaviour = async () => ({ ok: false, code, message: '读不到' });
    const result = await post(origin, 'extract', { sessionId: 'session-5' });
    assert.equal(result.status, 422);
    assert.equal(result.body.error.code, code);
  }
});

test('renderExtractSummary: 单个分支与上限提示', () => {
  assert.equal(renderExtractSummary({ ok: false, code: 'X', message: '失败原因' }), '失败原因');
  assert.equal(renderExtractSummary({ ok: false, code: 'X' }), 'X');
  assert.equal(renderExtractSummary({ ok: true, created: [] }), '提取到 0 条');
  assert.match(
    renderExtractSummary({ ok: true, created: [], duplicates: 0, rejected: 0, truncated: true }),
    /已达单次上限/,
  );
});

test('上限与常量对外稳定', () => {
  assert.equal(MAX_EXTRACT_ITEMS, 10);
});

//#region 二十期：用量展示
test('extract: 回报本次与累计用量', async () => {
  behaviour = async () => {
    // 走真实账本，这样 /extract/state 读到的累计值与本次一致（与生产一致）。
    const usage = { inputTokens: 1500, outputTokens: 70 };
    await sharedLedger.record(usage);
    return {
      ok: true,
      provider: 'p',
      model: 'm',
      modelSource: 'default',
      project: 'feiyu-archive',
      created: [],
      usage,
      usageTotal: await sharedLedger.read(),
    };
  };
  const result = await post(origin, 'extract', { sessionId: 'session-1' });
  assert.equal(result.status, 200);
  assert.deepEqual(result.body.value.usage, { inputTokens: 1500, outputTokens: 70 });
  assert.deepEqual(result.body.value.usageTotal, { runs: 1, inputTokens: 1500, outputTokens: 70 });
  assert.equal(result.body.value.project, 'feiyu-archive');
  assert.match(result.body.value.summary, /本次消耗/);
});

test('extract/state: 带上累计用量', async () => {
  const result = await post(origin, 'extract/state', {});
  assert.equal(result.status, 200);
  assert.deepEqual(result.body.value.usageTotal, { runs: 1, inputTokens: 1500, outputTokens: 70 });
});

test('extract: 失败也带回用量（token 已经花了）', async () => {
  behaviour = async () => ({
    ok: false,
    code: 'EXTRACT_RESPONSE_INVALID',
    message: '提取失败：模型没有返回可解析的 JSON',
    usage: { inputTokens: 800, outputTokens: 20 },
  });
  const result = await post(origin, 'extract', { sessionId: 'session-1' });
  assert.equal(result.status, 422);
  assert.deepEqual(result.body.error.usage, { inputTokens: 800, outputTokens: 20 });
});

test('extract/usage/reset: 清零累计；没接线时 501', async () => {
  const before = await post(origin, 'extract/state', {});
  assert.ok(before.body.value.usageTotal.runs > 0);
  const reset = await post(origin, 'extract/usage/reset', {});
  assert.equal(reset.status, 200);
  assert.deepEqual(reset.body.value.usageTotal, { runs: 0, inputTokens: 0, outputTokens: 0 });
  const after = await post(origin, 'extract/state', {});
  assert.deepEqual(after.body.value.usageTotal, { runs: 0, inputTokens: 0, outputTokens: 0 });
  // 没有用量存储的宿主：501 而不是假装清掉了
  const bare = await post(bareOrigin, 'extract/usage/reset', {});
  assert.equal(bare.status, 501);
  assert.equal(bare.body.error.code, 'USAGE_UNAVAILABLE');
});
//#endregion
