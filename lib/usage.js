/**
 * 对话提取的 token 用量累计，单独存一个文件（与 `lib/settings.js` 同风格）。
 *
 * 为什么不塞进 `todos.json` 或 `settings.json`：
 * - `todos.json` 的信封 `version` 是严格契约（旧版本会归档重建），累计用量只是
 *   统计信息，绝不能因为它让待办数据的版本语义发生变化；
 * - 用量是每次提取都写一次的高频写入，和用户偏好/待办是两条完全不同的写入
 *   路径，分开存意味着一次用量写入永远碰不到待办或设置数据。
 *
 * 磁盘形态（与数据文件同目录，`…/todos.extract-usage.json`）：
 *
 *   {
 *     "version": 1,
 *     "updatedAt": "2026-11-21T04:00:00.000Z",
 *     "usage": { "runs": 3, "inputTokens": 1234, "outputTokens": 567 }
 *   }
 *
 * 纯 Node ESM（不 import 任何 `@deepseek-ai/*`），除 store 外的函数都可脱离磁盘测试。
 */
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { basename, dirname, extname, join } from 'node:path';

/** 磁盘信封的当前版本。 */
export const USAGE_VERSION = 1;

/**
 * @typedef {object} UsageTotal
 * @property {number} runs          提取成功的次数
 * @property {number} inputTokens   累计输入 token
 * @property {number} outputTokens  累计输出 token
 *
 * @typedef {object} UsageDelta
 * @property {number} inputTokens  本次输入 token（已规整）
 * @property {number} outputTokens 本次输出 token（已规整）
 *
 * @typedef {{ ok: true, usage: UsageTotal, last: UsageTotal }
 *   | { ok: false, code: string, message: string, usage: UsageTotal, last: UsageTotal }} RecordResult
 */

/**
 * 由数据文件推导用量文件：`…/todos.json` → `…/todos.extract-usage.json`。
 *
 * 取主名的规则必须和 `resolveSettingsFile` 一致，否则同一个数据文件在自定义
 * 文件名（`custom-data.json`）或无扩展名时会推导出两个不同的路径。
 *
 * @param {string} dataFile - 绝对数据文件路径。
 * @returns {string} 绝对用量文件路径。
 */
export function resolveUsageFile(dataFile) {
  const dir = dirname(dataFile);
  const name = basename(dataFile);
  const ext = extname(name);
  const stem = ext === '' ? name : name.slice(0, -ext.length);
  return join(dir, `${stem}.extract-usage.json`);
}

/**
 * 把不可信的用量数据规整成 `{ runs, inputTokens, outputTokens }`。
 *
 * 三个字段一律要求是非负整数：计数类字段一旦混进 NaN/负数/字符串，后续每一次
 * 累加都会被污染，所以宁可整体回落到 0 也不能把脏值留在内存里。
 * 接受扁平形态与信封形态，任何非对象输入都是全 0。
 *
 * @param {unknown} raw
 * @returns {UsageTotal}
 */
export function normalizeUsage(raw) {
  /** @type {Record<string, any>} */
  const source = isRecord(raw) ? (isRecord(raw.usage) ? raw.usage : raw) : {};
  return {
    runs: toCount(source.runs),
    inputTokens: toCount(source.inputTokens),
    outputTokens: toCount(source.outputTokens),
  };
}

/**
 * 创建用量存储。
 *
 * 读取在首次读盘后缓存（用量很小）；文件不存在按全 0 处理且不写盘（读操作不该
 * 产生副作用）。写入串行化在一条 Promise 链上，并先写临时文件再 rename，避免
 * 崩溃时留下半截 JSON。
 *
 * @param {object} options
 * @param {string} options.file - 用量文件路径。
 * @param {{ warn?: (...args: any[]) => void, error?: (...args: any[]) => void }} [options.logger]
 * @returns {{
 *   file: string,
 *   read: () => Promise<UsageTotal>,
 *   record: (delta: unknown) => Promise<RecordResult>,
 *   reset: () => Promise<{ ok: true } | { ok: false, code: string, message: string }>,
 *   describe: () => { file: string, lastPersistError: string },
 * }}
 */
export function createUsageStore(options) {
  const file = options.file;
  const logger = options.logger ?? {};
  const warn = typeof logger.warn === 'function' ? logger.warn : () => {};
  const fail = typeof logger.error === 'function' ? logger.error : () => {};
  /** @type {UsageTotal | null} */
  let cache = null;
  /** @type {Promise<UsageTotal> | null} */
  let loading = null;
  /** @type {Promise<any>} */
  let chain = Promise.resolve();
  let lastPersistError = '';

  const load = async () => {
    /** @type {UsageTotal} */
    let loaded;
    try {
      loaded = normalizeUsage(JSON.parse(await readFile(file, 'utf8')));
    } catch (error) {
      // 文件不存在是正常情况（还没记录过任何用量），只有损坏/权限问题才值得 warn。
      if (errorCode(error) !== 'ENOENT') {
        lastPersistError = errorMessage(error);
        warn(`[dsh-todo-time-log] usage read failed (${file}): ${lastPersistError}`);
      }
      loaded = emptyUsage();
    }
    // 本次读盘期间可能已经有 record 写入了更新的累计值，此时磁盘值更旧，
    // 不能拿它覆盖内存（那会丢掉增量）。
    /** @type {UsageTotal} */
    const settled = cache ?? loaded;
    cache = settled;
    return { ...settled };
  };

  /** @returns {Promise<UsageTotal>} */
  const read = async () => {
    if (cache !== null) return { ...cache };
    // 共享同一次读盘：并发读既不重复 warn，也不会互相回滚缓存。
    if (loading === null) {
      loading = load().finally(() => {
        loading = null;
      });
    }
    return { ...(await loading) };
  };

  /**
   * 落盘一次完整总量；失败只抛出，由调用方决定错误码。
   *
   * @param {UsageTotal} usage
   * @returns {Promise<void>}
   */
  const persist = async (usage) => {
    await mkdir(dirname(file), { recursive: true });
    const body = `${JSON.stringify(
      { version: USAGE_VERSION, updatedAt: new Date().toISOString(), usage },
      null,
      2,
    )}\n`;
    const temp = `${file}.tmp-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    try {
      await writeFile(temp, body, 'utf8');
      await rename(temp, file);
    } catch (error) {
      // Windows 下 rename 可能被占用；退化为直接覆盖写。
      try {
        await writeFile(file, body, 'utf8');
      } catch {
        await unlink(temp).catch(() => {});
        throw error;
      }
    }
  };

  /**
   * 累加一次提取的用量。
   *
   * 整个「读 → 累加 → 写」在调用时同步入队：如果排队位置是在某个 await 之后才
   * 确定，并发调用就会按 I/O 完成顺序而不是调用顺序累加，delta 会被互相覆盖。
   * 写入失败时内存值照样累加，下一次写入会把总量补上，数据不丢。
   *
   * @param {unknown} delta - 形如 `{ inputTokens?, outputTokens? }`。
   * @returns {Promise<RecordResult>}
   */
  const record = (delta) => {
    const normalized = normalizeDelta(delta);
    /** @type {UsageTotal} */
    const last = { runs: 1, inputTokens: normalized.inputTokens, outputTokens: normalized.outputTokens };
    /** @type {() => Promise<RecordResult>} */
    const run = async () => {
      const current = await read();
      const next = {
        runs: current.runs + 1,
        inputTokens: current.inputTokens + last.inputTokens,
        outputTokens: current.outputTokens + last.outputTokens,
      };
      // 先更新内存再写盘：写失败时本次增量仍然在内存累计里，不会丢。
      cache = next;
      try {
        await persist(next);
      } catch (error) {
        lastPersistError = errorMessage(error);
        fail('[dsh-todo-time-log] usage write failed', error);
        return {
          ok: false,
          code: 'USAGE_WRITE_FAILED',
          message: `写入提取用量失败：${lastPersistError}`,
          usage: { ...next },
          last: { ...last },
        };
      }
      lastPersistError = '';
      return { ok: true, usage: { ...next }, last: { ...last } };
    };
    chain = chain.then(run, run);
    return chain;
  };

  /**
   * 归零（面板上的「清零」按钮）。
   *
   * 同样入队，保证「清零 → 累加」按调用顺序生效，不会出现清零把紧随其后的增量
   * 一起抹掉。写盘失败时内存仍然清零，下一次成功写入会补齐。
   *
   * @returns {Promise<{ ok: true } | { ok: false, code: string, message: string }>}
   */
  const reset = () => {
    /** @type {() => Promise<{ ok: true } | { ok: false, code: string, message: string }>} */
    const run = async () => {
      const zeros = emptyUsage();
      cache = zeros;
      try {
        await persist(zeros);
      } catch (error) {
        lastPersistError = errorMessage(error);
        fail('[dsh-todo-time-log] usage reset failed', error);
        return { ok: false, code: 'USAGE_WRITE_FAILED', message: `写入提取用量失败：${lastPersistError}` };
      }
      lastPersistError = '';
      return { ok: true };
    };
    chain = chain.then(run, run);
    return chain;
  };

  const describe = () => ({ file, lastPersistError });

  return { file, read, record, reset, describe };
}

/** @returns {UsageTotal} */
function emptyUsage() {
  return { runs: 0, inputTokens: 0, outputTokens: 0 };
}

/**
 * 把一次提取的增量规整为非负整数；负数/NaN/字符串/缺字段一律算 0。
 *
 * @param {unknown} raw
 * @returns {UsageDelta}
 */
function normalizeDelta(raw) {
  /** @type {Record<string, any>} */
  const source = isRecord(raw) ? raw : {};
  return { inputTokens: toCount(source.inputTokens), outputTokens: toCount(source.outputTokens) };
}

/**
 * 计数只能是有限、非负的整数；小数向下取整（token 没有半个）。
 *
 * @param {unknown} value
 * @returns {number}
 */
function toCount(value) {
  if (typeof value !== 'number') return 0;
  if (!Number.isFinite(value)) return 0;
  if (value < 0) return 0;
  return Math.floor(value);
}

/**
 * @param {unknown} value
 * @returns {value is Record<string, any>}
 */
function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * @param {unknown} error
 * @returns {string}
 */
function errorCode(error) {
  if (!isRecord(error)) return '';
  return typeof error.code === 'string' ? error.code : '';
}

/**
 * @param {unknown} error
 * @returns {string}
 */
function errorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}
