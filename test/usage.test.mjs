/**
 * 提取用量累计存储（`lib/usage.js`）单元测试：路径推导、纯函数规整、
 * 原子写、损坏兜底、写入失败不丢增量与并发累加。
 *
 * 运行：node --test test/usage.test.mjs
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { promises as fsp } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  USAGE_VERSION,
  createUsageStore,
  normalizeUsage,
  resolveUsageFile,
} from '../lib/usage.js';

const silentLogger = { warn() {}, error() {} };

/**
 * 完整用量形状。断言统一走这个 helper：加字段时只改一行，同时每个用例仍然会
 * 检查其它字段没有被意外重置。
 */
function usage(patch = {}) {
  return { runs: 0, inputTokens: 0, outputTokens: 0, ...patch };
}

async function makeTempDir(t) {
  const dir = await fsp.mkdtemp(path.join(os.tmpdir(), 'ttl-usage-'));
  t.after(() => fsp.rm(dir, { recursive: true, force: true }));
  return dir;
}

/** 读取磁盘上的信封，顺便断言外壳形状。 */
async function readEnvelope(file) {
  const envelope = JSON.parse(await fsp.readFile(file, 'utf8'));
  assert.equal(envelope.version, USAGE_VERSION);
  assert.equal(typeof envelope.updatedAt, 'string');
  assert.equal(Number.isNaN(Date.parse(envelope.updatedAt)), false);
  return envelope;
}

test('resolveUsageFile：与数据文件同目录、同主名、后缀 .extract-usage.json', () => {
  assert.equal(
    resolveUsageFile(path.join('C:', 'data', 'todos.json')),
    path.join('C:', 'data', 'todos.extract-usage.json'),
  );
  // 与 resolveSettingsFile 一样取主名，所以自定义文件名不能变成 todos 那种推导。
  assert.equal(
    resolveUsageFile(path.join('C:', 'data', 'custom-data.json')),
    path.join('C:', 'data', 'custom-data.extract-usage.json'),
  );
  // 无扩展名也追加后缀，而不是把整段名字当成扩展名剥掉。
  assert.equal(
    resolveUsageFile(path.join('C:', 'data', 'todos')),
    path.join('C:', 'data', 'todos.extract-usage.json'),
  );
});

test('normalizeUsage：非对象输入全部回落到 0', () => {
  assert.deepEqual(normalizeUsage(undefined), usage());
  assert.deepEqual(normalizeUsage(null), usage());
  assert.deepEqual(normalizeUsage('12'), usage());
  assert.deepEqual(normalizeUsage(42), usage());
  assert.deepEqual(normalizeUsage([]), usage());
});

test('normalizeUsage：负数与 NaN/Infinity 回落到 0（计数不能是负的）', () => {
  assert.deepEqual(normalizeUsage({ runs: -1 }), usage());
  assert.deepEqual(normalizeUsage({ inputTokens: -5 }), usage());
  assert.deepEqual(normalizeUsage({ outputTokens: Number.NaN }), usage());
  assert.deepEqual(normalizeUsage({ inputTokens: Number.POSITIVE_INFINITY }), usage());
  assert.deepEqual(normalizeUsage({ outputTokens: Number.NEGATIVE_INFINITY }), usage());
});

test('normalizeUsage：小数向下取整（token 没有半个）', () => {
  assert.deepEqual(normalizeUsage({ runs: 2.9 }), usage({ runs: 2 }));
  assert.deepEqual(normalizeUsage({ inputTokens: 10.7, outputTokens: 3.2 }), usage({ inputTokens: 10, outputTokens: 3 }));
  assert.deepEqual(normalizeUsage({ runs: 0.4 }), usage());
});

test('normalizeUsage：字符串与布尔值不被当成数字', () => {
  assert.deepEqual(normalizeUsage({ runs: '3' }), usage());
  assert.deepEqual(normalizeUsage({ inputTokens: '100', outputTokens: true }), usage());
  assert.deepEqual(normalizeUsage({ inputTokens: null, outputTokens: [] }), usage());
});

test('normalizeUsage：扁平形态逐字段取值，不互相牵连', () => {
  assert.deepEqual(
    normalizeUsage({ runs: 4, inputTokens: 100, outputTokens: 50 }),
    usage({ runs: 4, inputTokens: 100, outputTokens: 50 }),
  );
  // 一个字段非法只影响它自己，其它字段照常生效。
  assert.deepEqual(
    normalizeUsage({ runs: 4, inputTokens: -1, outputTokens: 50 }),
    usage({ runs: 4, outputTokens: 50 }),
  );
});

test('normalizeUsage：接受信封形态（version/updatedAt/usage）', () => {
  assert.deepEqual(
    normalizeUsage({
      version: USAGE_VERSION,
      updatedAt: '2026-11-21T04:00:00.000Z',
      usage: { runs: 2, inputTokens: 200, outputTokens: 80 },
    }),
    usage({ runs: 2, inputTokens: 200, outputTokens: 80 }),
  );
  // 版本不认识也照样读得出用量：统计信息不值得因为版本号变化而丢弃。
  assert.deepEqual(
    normalizeUsage({ version: 99, usage: { runs: 1 } }),
    usage({ runs: 1 }),
  );
  // usage 字段不是对象时按扁平形态处理（不会崩，也不会读出错值）。
  assert.deepEqual(normalizeUsage({ usage: 'x', runs: 3 }), usage({ runs: 3 }));
});

test('createUsageStore：文件不存在时读全 0，且不写盘', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  const store = createUsageStore({ file, logger: silentLogger });
  assert.deepEqual(await store.read(), usage());
  await assert.rejects(fsp.stat(file));
});

test('createUsageStore：record 累加并落盘为带版本/时间的信封', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  const store = createUsageStore({ file, logger: silentLogger });
  const result = await store.record({ inputTokens: 120, outputTokens: 30 });
  assert.equal(result.ok, true);
  assert.deepEqual(result.usage, usage({ runs: 1, inputTokens: 120, outputTokens: 30 }));
  // last 是本轮增量，runs 恒为 1：调用方据此展示「本次消耗」。
  assert.deepEqual(result.last, { runs: 1, inputTokens: 120, outputTokens: 30 });
  assert.deepEqual((await readEnvelope(file)).usage, usage({ runs: 1, inputTokens: 120, outputTokens: 30 }));
  assert.deepEqual(await store.read(), usage({ runs: 1, inputTokens: 120, outputTokens: 30 }));
});

test('createUsageStore：多次 record 累加正确（runs 每次都 +1）', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  const store = createUsageStore({ file, logger: silentLogger });
  await store.record({ inputTokens: 10, outputTokens: 1 });
  await store.record({ inputTokens: 20, outputTokens: 2 });
  const third = await store.record({ inputTokens: 30, outputTokens: 3 });
  assert.deepEqual(third.usage, usage({ runs: 3, inputTokens: 60, outputTokens: 6 }));
  assert.deepEqual((await readEnvelope(file)).usage, usage({ runs: 3, inputTokens: 60, outputTokens: 6 }));
});

test('createUsageStore：增量非法值（负数/NaN/字符串）规整为 0，但 runs 仍 +1', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  const store = createUsageStore({ file, logger: silentLogger });
  const result = await store.record({ inputTokens: -100, outputTokens: 'abc' });
  assert.equal(result.ok, true);
  assert.deepEqual(result.usage, usage({ runs: 1 }));
  // last 报告规整之后的值，界面不会显示负数消耗。
  assert.deepEqual(result.last, { runs: 1, inputTokens: 0, outputTokens: 0 });
  const nan = await store.record({ inputTokens: Number.NaN, outputTokens: 7.9 });
  assert.deepEqual(nan.usage, usage({ runs: 2, outputTokens: 7 }));
  // 缺字段/非对象 delta 也只是一次 0 消耗的运行，不能抛错。
  const missing = await store.record(undefined);
  assert.equal(missing.ok, true);
  assert.deepEqual(missing.usage, usage({ runs: 3, outputTokens: 7 }));
  assert.deepEqual((await readEnvelope(file)).usage, usage({ runs: 3, outputTokens: 7 }));
});

test('createUsageStore：损坏 JSON 回落全 0 并记一次 warn，下一次写入覆盖它', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  const warnings = [];
  await fsp.writeFile(file, '{oops', 'utf8');
  const store = createUsageStore({
    file,
    logger: { warn: (message) => warnings.push(String(message)), error() {} },
  });
  assert.deepEqual(await store.read(), usage());
  assert.equal(warnings.length, 1);
  const recorded = await store.record({ inputTokens: 5, outputTokens: 2 });
  assert.equal(recorded.ok, true);
  // 从 0 起算，而不是把损坏文件当成「已有很多用量」叠加。
  assert.deepEqual(recorded.usage, usage({ runs: 1, inputTokens: 5, outputTokens: 2 }));
  assert.deepEqual((await readEnvelope(file)).usage, usage({ runs: 1, inputTokens: 5, outputTokens: 2 }));
});

test('createUsageStore：磁盘上的扁平形态也能读出来', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  await fsp.writeFile(file, JSON.stringify({ runs: 2, inputTokens: 40, outputTokens: 8 }), 'utf8');
  const store = createUsageStore({ file, logger: silentLogger });
  assert.deepEqual(await store.read(), usage({ runs: 2, inputTokens: 40, outputTokens: 8 }));
});

test('createUsageStore：reset 归零并落盘为准信封', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  const store = createUsageStore({ file, logger: silentLogger });
  await store.record({ inputTokens: 100, outputTokens: 20 });
  const reset = await store.reset();
  assert.deepEqual(reset, { ok: true });
  assert.deepEqual(await store.read(), usage());
  assert.deepEqual((await readEnvelope(file)).usage, usage());
});

test('createUsageStore：reset 后 record 从 0 重新累加', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  const store = createUsageStore({ file, logger: silentLogger });
  await store.record({ inputTokens: 100, outputTokens: 20 });
  await store.record({ inputTokens: 100, outputTokens: 20 });
  await store.reset();
  const after = await store.record({ inputTokens: 3, outputTokens: 4 });
  assert.deepEqual(after.usage, usage({ runs: 1, inputTokens: 3, outputTokens: 4 }));
  assert.deepEqual((await readEnvelope(file)).usage, usage({ runs: 1, inputTokens: 3, outputTokens: 4 }));
});

test('createUsageStore：写入失败返回 USAGE_WRITE_FAILED，但内存仍累加', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  // 先占住目标路径（目录），rename 与覆盖写都会失败。
  await fsp.mkdir(file);
  const errors = [];
  const store = createUsageStore({
    file,
    logger: { warn() {}, error: (...args) => errors.push(args) },
  });
  const failed = await store.record({ inputTokens: 8, outputTokens: 9 });
  assert.equal(failed.ok, false);
  assert.equal(failed.code, 'USAGE_WRITE_FAILED');
  assert.equal(typeof failed.message, 'string');
  assert.equal(failed.message === '', false);
  assert.equal(errors.length, 1);
  // 关键：写盘失败也要累加，否则这次用量就永久丢了。
  assert.deepEqual(failed.usage, usage({ runs: 1, inputTokens: 8, outputTokens: 9 }));
  assert.deepEqual(failed.last, { runs: 1, inputTokens: 8, outputTokens: 9 });
  assert.deepEqual(await store.read(), usage({ runs: 1, inputTokens: 8, outputTokens: 9 }));
  assert.equal(store.describe().lastPersistError === '', false);

  // 打开路径后下一次写入必须把「内存里已经累加、但没落盘」的那笔一起补上，
  // 而不是只写第二次的增量（那会静默丢掉第一次）。
  await fsp.rm(file, { recursive: true, force: true });
  const recovered = await store.record({ inputTokens: 1, outputTokens: 2 });
  assert.equal(recovered.ok, true);
  assert.deepEqual(recovered.last, { runs: 1, inputTokens: 1, outputTokens: 2 });
  assert.deepEqual(recovered.usage, usage({ runs: 2, inputTokens: 9, outputTokens: 11 }));
  assert.deepEqual((await readEnvelope(file)).usage, usage({ runs: 2, inputTokens: 9, outputTokens: 11 }));
  assert.equal(store.describe().lastPersistError, '');
});

test('createUsageStore：写入失败时 reset 也返回错误码，且内存已归零', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  await fsp.mkdir(file);
  const store = createUsageStore({ file, logger: silentLogger });
  const reset = await store.reset();
  assert.equal(reset.ok, false);
  assert.equal(reset.code, 'USAGE_WRITE_FAILED');
  assert.deepEqual(await store.read(), usage());
});

test('createUsageStore：并发 20 次 record 全部成功，磁盘总量等于逐次相加', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  const store = createUsageStore({ file, logger: silentLogger });
  // 首轮会真的读盘（cache 未命中），历史上「await 之后才排队」的竞态就在这里暴露。
  const calls = [];
  for (let index = 0; index < 20; index += 1) {
    calls.push(store.record({ inputTokens: index + 1, outputTokens: (index + 1) * 2 }));
  }
  const results = await Promise.all(calls);
  assert.equal(results.every((result) => result.ok === true), true, '有 record 写入失败');
  // 调用顺序 = 入队顺序，所以每个结果都对应自己那一笔增量。
  for (let index = 0; index < 20; index += 1) {
    assert.deepEqual(results[index].last, {
      runs: 1,
      inputTokens: index + 1,
      outputTokens: (index + 1) * 2,
    });
  }
  const expected = usage({ runs: 20, inputTokens: 210, outputTokens: 420 });
  assert.deepEqual(results[19].usage, expected);
  assert.deepEqual(await store.read(), expected);
  assert.deepEqual((await readEnvelope(file)).usage, expected);
});

test('createUsageStore：新实例从磁盘读到同一份累计值', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  await createUsageStore({ file, logger: silentLogger }).record({ inputTokens: 15, outputTokens: 6 });
  await createUsageStore({ file, logger: silentLogger }).record({ inputTokens: 5, outputTokens: 4 });
  const second = createUsageStore({ file, logger: silentLogger });
  assert.deepEqual(await second.read(), usage({ runs: 2, inputTokens: 20, outputTokens: 10 }));
});

test('createUsageStore：describe 暴露文件路径与最近一次写入错误', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  const store = createUsageStore({ file, logger: silentLogger });
  assert.deepEqual(store.describe(), { file, lastPersistError: '' });
  assert.equal(store.file, file);
  await store.record({ inputTokens: 1, outputTokens: 1 });
  assert.equal(store.describe().lastPersistError, '');

  const blocked = path.join(dir, 'blocked.extract-usage.json');
  await fsp.mkdir(blocked);
  const failing = createUsageStore({ file: blocked, logger: silentLogger });
  await failing.record({ inputTokens: 1, outputTokens: 1 });
  assert.equal(failing.describe().file, blocked);
  assert.equal(failing.describe().lastPersistError === '', false);
});

test('createUsageStore：并发 record 与 read 交错后内存与磁盘一致', async (t) => {
  const dir = await makeTempDir(t);
  const file = path.join(dir, 'todos.extract-usage.json');
  const store = createUsageStore({ file, logger: silentLogger });
  const writes = [1, 2, 3, 4, 5].map((value) => store.record({ inputTokens: value }));
  const reads = [store.read(), store.read()];
  await Promise.all([...writes, ...reads]);
  assert.deepEqual(await store.read(), usage({ runs: 5, inputTokens: 15 }));
  assert.deepEqual((await readEnvelope(file)).usage, usage({ runs: 5, inputTokens: 15 }));
});
