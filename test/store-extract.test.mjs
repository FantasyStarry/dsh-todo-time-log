/**
 * `TodoStore.createFromExtracted()`：对话提取专用写入路径。
 *
 * 这一条路径承载产品的核心承诺——「时间只来自证据，不来自猜测」。因此它的测试
 * 重点不是「能写入」，而是**每一种不可信输入都必须被拒绝**：回退成「现在」会让
 * 甘特图和回顾里的用时变成一个看起来真实、实际是编造的数字。
 *
 * 运行：node --test test/store-extract.test.mjs
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { promises as fsp } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { TodoStore, STORE_VERSION } from '../lib/store.js';

const dir = await fsp.mkdtemp(path.join(os.tmpdir(), 'ttl-store-extract-'));
const dataFile = path.join(dir, 'todos.json');
let clock = Date.parse('2026-11-21T04:00:00.000Z');
const now = () => clock;
const T0 = '2026-11-21T02:00:00.000Z';
const T1 = '2026-11-21T03:00:00.000Z';

const store = new TodoStore({ dataFile, now });
await store.load();

test.after(async () => {
  await store.dispose().catch(() => {});
  await fsp.rm(dir, { recursive: true, force: true });
});

test('createFromExtracted：已完成的记录按给定时间落库', async () => {
  const result = await store.createFromExtracted({
    title: '加提取开关',
    project: '插件',
    createdAt: T0,
    completedAt: T1,
    priority: 'high',
    type: 'feature',
    estimateMinutes: 45,
  });
  assert.equal(result.ok, true);
  assert.equal(result.todo.status, 'completed');
  assert.equal(result.todo.createdAt, T0);
  assert.equal(result.todo.completedAt, T1);
  // `updatedAt` must follow the evidence, not the clock, or the record would look
  // edited after it was finished.
  assert.equal(result.todo.updatedAt, T1);
  assert.equal(result.todo.archivedAt, null);
  assert.equal(result.todo.estimateMinutes, 45);
});

test('createFromExtracted：未完成的记录没有完成时间', async () => {
  const result = await store.createFromExtracted({ title: '写文档', createdAt: T0, completedAt: null });
  assert.equal(result.ok, true);
  assert.equal(result.todo.status, 'pending');
  assert.equal(result.todo.completedAt, null);
  assert.equal(result.todo.createdAt, T0);
  assert.equal(result.todo.updatedAt, T0);
});

test('createFromExtracted：缺 createdAt / 非法 createdAt 一律拒绝，不回退当前时间', async () => {
  for (const createdAt of [undefined, null, '', 'not-a-date', 0]) {
    const result = await store.createFromExtracted({ title: '坏记录', createdAt, completedAt: null });
    // 0 is a valid epoch timestamp, so it is the one accepted value here.
    if (createdAt === 0) {
      assert.equal(result.ok, true);
      assert.equal(result.todo.createdAt, new Date(0).toISOString());
      continue;
    }
    assert.equal(result.ok, false);
    assert.equal(result.code, 'CREATED_AT_INVALID');
  }
});

test('createFromExtracted：未来时间拒绝写入（证据不可能在未来）', async () => {
  const future = new Date(clock + 3_600_000).toISOString();
  const result = await store.createFromExtracted({ title: '未来记录', createdAt: future, completedAt: null });
  assert.equal(result.ok, false);
  assert.equal(result.code, 'CREATED_AT_INVALID');
});

test('createFromExtracted：非法 completedAt 拒绝，而不是降级成未完成', async () => {
  const result = await store.createFromExtracted({ title: 'x', createdAt: T0, completedAt: 'garbage' });
  assert.equal(result.ok, false);
  assert.equal(result.code, 'COMPLETED_AT_INVALID');
});

test('createFromExtracted：完成时间早于创建时间拒绝写入', async () => {
  const result = await store.createFromExtracted({ title: 'x', createdAt: T1, completedAt: T0 });
  assert.equal(result.ok, false);
  assert.equal(result.code, 'COMPLETED_AT_INVALID');
});

test('createFromExtracted：复用 create 的标题/分类校验', async () => {
  assert.equal((await store.createFromExtracted({ title: '', createdAt: T0 })).code, 'TITLE_REQUIRED');
  assert.equal(
    (await store.createFromExtracted({ title: 'x', project: 'p'.repeat(41), createdAt: T0 })).code,
    'PROJECT_TOO_LONG',
  );
  assert.equal(
    (await store.createFromExtracted({ title: 'x', createdAt: T0, priority: 'urgent' })).code,
    'PRIORITY_INVALID',
  );
});

test('createFromExtracted：落盘后载入仍是同一份时间（v6 未升版本）', async () => {
  const created = await store.createFromExtracted({ title: '持久化检查', createdAt: T0, completedAt: T1 });
  assert.equal(created.ok, true);
  const envelope = JSON.parse(await fsp.readFile(dataFile, 'utf8'));
  assert.equal(envelope.version, STORE_VERSION);
  const second = new TodoStore({ dataFile, now });
  await second.load();
  const loaded = await second.get(created.todo.id);
  await second.dispose();
  assert.equal(loaded.ok, true);
  assert.equal(loaded.todo.createdAt, T0);
  assert.equal(loaded.todo.completedAt, T1);
  assert.equal(loaded.todo.status, 'completed');
});

test('createFromExtracted：重复写入同一件事会产生两条（去重由调用方负责）', async () => {
  // 这一条把「去重不在 store 层」的架构决定钉住：store 不做语义判断，
  // 否则手工创建的同名待办会被静默吞掉。
  const first = await store.createFromExtracted({ title: '同名任务', createdAt: T0, completedAt: null });
  const second = await store.createFromExtracted({ title: '同名任务', createdAt: T1, completedAt: null });
  assert.equal(first.ok, true);
  assert.equal(second.ok, true);
  assert.notEqual(first.todo.id, second.todo.id);
});
