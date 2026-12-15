/**
 * 快速入口 + 对话提取的偏好控制器（「待办面板 → 设置」两张卡背后的状态）。
 *
 * 偏好持久在 Host 侧（`<数据文件>.settings.json`，见 `lib/settings.js`），
 * 所以同一实例的每个已认证浏览器读到的是同一个值 —— 在 A 浏览器关掉，B 刷新后也不显示。
 *
 * 这里只做状态与写入，不做界面：两个开关都长在待办面板的「设置」卡里（`panel.js`），
 * 首屏由 `app.js` 读一次偏好并决定要不要 `mount()` 快速入口。
 */
import { messageOf, request } from './helpers.js';

/**
 * @typedef {ReturnType<typeof import('./quick.js').createQuickEntry>} QuickEntry
 */

/** 读数失败时的默认值：入口默认开（fail-open）。 */
const DEFAULT_ENABLED = true;
/** 自动提取默认关：它每轮都会花一次完整上下文，默认值不该悄悄花钱。 */
const DEFAULT_EXTRACT_AUTO = false;
/** '' = 跟随宿主当前默认模型。 */
const DEFAULT_EXTRACT_MODEL = '';

/**
 * 把服务端的累计用量规整成快照字段。
 *
 * `null` 表示**未知**（没有用量存储 / provider 没上报），必须与「0」区分：
 * 把未知显示成 0 会让人以为这个功能不花钱。
 *
 * @param {unknown} raw
 * @returns {{ runs: number, inputTokens: number, outputTokens: number } | null}
 */
function normalizeUsageTotal(raw) {
  if (raw === null || raw === undefined || typeof raw !== 'object') return null;
  const count = (value) => {
    const number = typeof value === 'number' ? value : Number(value);
    return Number.isFinite(number) && number >= 0 ? Math.floor(number) : 0;
  };
  return {
    runs: count(raw.runs),
    inputTokens: count(raw.inputTokens),
    outputTokens: count(raw.outputTokens),
  };
}

/**
 * 把单次运行的用量规整成快照字段；同上，未知保持 null。
 *
 * @param {unknown} raw
 * @returns {{ inputTokens: number, outputTokens: number } | null}
 */
function normalizeUsageRun(raw) {
  if (raw === null || raw === undefined || typeof raw !== 'object') return null;
  const count = (value) => {
    const number = typeof value === 'number' ? value : Number(value);
    return Number.isFinite(number) && number >= 0 ? Math.floor(number) : 0;
  };
  return { inputTokens: count(raw.inputTokens), outputTokens: count(raw.outputTokens) };
}

/**
 * 当前插件实例的控制器（`apply()` 里创建一次）。面板通过 getter 取，
 * 避免把控制器一层层透传进 `createPanel()`。
 * @type {ReturnType<typeof createQuickEntryPreference> | null}
 */
let current = null;

/** @param {ReturnType<typeof createQuickEntryPreference> | null} preference */
export function setQuickEntryPreference(preference) {
  current = preference;
}

/** @returns {ReturnType<typeof createQuickEntryPreference> | null} */
export function getQuickEntryPreference() {
  return current;
}

/**
 * 建立快速入口 + 对话提取的偏好控制器。
 *
 * 两个能力共享同一个偏好文件与同一条队列（`/settings` / `/settings/update`），
 * 因此也必须共享同一份快照：否则在设置卡里改提取开关时，快速入口的计数会被
 * 一次无关的写入覆盖成默认值。
 *
 * @param {QuickEntry} entry - 快速入口的挂载控制器。
 * @returns {{
 *   load: () => Promise<object>,
 *   setEnabled: (next: boolean) => Promise<boolean>,
 *   setExtractAuto: (next: boolean) => Promise<boolean>,
 *   setExtractModel: (next: string) => Promise<boolean>,
 *   loadExtractState: () => Promise<object>,
 *   extractOnce: (sessionId: string) => Promise<object>,
 *   getSnapshot: () => object,
 *   getExtractState: () => object,
 *   subscribe: (listener: () => void) => () => void,
 * }} 控制器（`load` 在 apply 时调用一次，面板只订阅快照）。
 */
export function createQuickEntryPreference(entry) {
  let state = {
    status: 'loading',
    enabled: DEFAULT_ENABLED,
    placement: entry && typeof entry.placement === 'string' ? entry.placement : 'composer',
    busy: false,
    readError: '',
    writeError: '',
    // 提取相关：与上面的快速入口键共存于同一份快照。
    extractAuto: DEFAULT_EXTRACT_AUTO,
    extractModel: DEFAULT_EXTRACT_MODEL,
    extractBusy: false,
  };
  /**
   * 提取能力探测结果（`/extract/state`）：是否可用、当前会用哪个模型。
   * `status: 'idle'` 表示还没问过（面板打开设置卡时才问）。
   */
  let extractState = {
    status: 'idle',
    available: false,
    code: '',
    message: '',
    provider: '',
    model: '',
    source: '',
    /** 累计消耗；null = 未知（不是 0）。 */
    usageTotal: null,
    /** 最近一次运行的消耗；null = 还没跑过或 provider 没上报。 */
    lastUsage: null,
    error: '',
  };
  const listeners = new Set();

  const getSnapshot = () => state;
  const getExtractState = () => extractState;
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };
  const emit = (patch) => {
    state = Object.assign({}, state, patch);
    for (const listener of Array.from(listeners)) listener();
  };
  const emitExtract = (patch) => {
    extractState = Object.assign({}, extractState, patch);
    for (const listener of Array.from(listeners)) listener();
  };

  /** 把偏好应用到快速入口：开 → 挂载，关 → 卸载（幂等）。 */
  const applyPreference = (enabled) => {
    if (enabled) entry.mount();
    else entry.unmount();
  };

  /** 把 `/settings` 返回体归一化进快照（缺失字段守住默认值）。 */
  const adoptSettings = (value) => {
    const enabled = value && typeof value.quickEntry === 'boolean' ? value.quickEntry : DEFAULT_ENABLED;
    const extractAuto = value && typeof value.extractAuto === 'boolean' ? value.extractAuto : DEFAULT_EXTRACT_AUTO;
    const extractModel = value && typeof value.extractModel === 'string' ? value.extractModel : DEFAULT_EXTRACT_MODEL;
    return { enabled, extractAuto, extractModel };
  };

  /**
   * 读取偏好并应用；读不到时按默认「开」处理（fail-open），把原因留在面板设置卡里。
   * @returns {Promise<object>} 实际生效的快照。
   */
  const load = () => {
    emit({ status: 'loading', readError: '', writeError: '' });
    return request('/settings', {})
      .then((value) => {
        const adopted = adoptSettings(value);
        emit({ status: 'ready', ...adopted });
        applyPreference(adopted.enabled);
        return state;
      })
      .catch((error) => {
        const message = messageOf(error);
        emit({ status: 'ready', enabled: DEFAULT_ENABLED, readError: message });
        applyPreference(DEFAULT_ENABLED);
        return state;
      });
  };

  /**
   * 写回偏好并立即应用；失败时保持原值并显示原因（不乐观翻转，避免出现
   * 「开关显示关了但胶囊还在」的两套状态）。
   *
   * `applyToQuickEntry` 只有快速入口那个键需要：改提取开关时不该重新挂载胶囊，
   * 否则一次无关的写入会让胶囊闪一下。
   *
   * @param {Record<string, unknown>} patch
   * @param {{ applyToQuickEntry?: boolean }} [options]
   * @returns {Promise<boolean>} 是否写入成功。
   */
  const write = (patch, options = {}) => {
    if (state.busy === true || state.extractBusy === true) return Promise.resolve(false);
    emit({ busy: options.applyToQuickEntry === true, extractBusy: options.applyToQuickEntry === true ? false : true, writeError: '' });
    return request('/settings/update', patch)
      .then((value) => {
        const adopted = adoptSettings(value);
        emit({ busy: false, extractBusy: false, ...adopted });
        if (options.applyToQuickEntry === true) applyPreference(adopted.enabled);
        return true;
      })
      .catch((error) => {
        emit({ busy: false, extractBusy: false, writeError: messageOf(error) });
        return false;
      });
  };

  /**
   * 写回快速入口开关（「设置」卡第一行）。
   * @param {boolean} next
   * @returns {Promise<boolean>}
   */
  const setEnabled = (next) => write({ quickEntry: next === true }, { applyToQuickEntry: true });

  /**
   * 写回自动提取开关（「设置」卡第二行）。
   * @param {boolean} next
   * @returns {Promise<boolean>}
   */
  const setExtractAuto = (next) => write({ extractAuto: next === true });

  /**
   * 写回提取用的模型；`''` = 跟随宿主当前默认模型。
   * @param {string} next
   * @returns {Promise<boolean>}
   */
  const setExtractModel = (next) => write({ extractModel: typeof next === 'string' ? next : '' });

  /**
   * 重新问一次「现在会用哪个模型」。设置卡打开、或偏好写入成功后调用，
   * 因为默认模型可能被用户在宿主设置里改过。
   * @returns {Promise<object>} 探测结果。
   */
  const loadExtractState = () => {
    emitExtract({ status: 'loading', error: '' });
    return request('/extract/state', {})
      .then((value) => {
        const next = {
          status: 'ready',
          available: value && value.available === true,
          code: value && typeof value.code === 'string' ? value.code : '',
          message: value && typeof value.message === 'string' ? value.message : '',
          provider: value && typeof value.provider === 'string' ? value.provider : '',
          model: value && typeof value.model === 'string' ? value.model : '',
          source: value && typeof value.source === 'string' ? value.source : '',
          usageTotal: normalizeUsageTotal(value && value.usageTotal),
          error: '',
        };
        emitExtract(next);
        // 服务端是模型的唯一权威：把偏好也同步过来，避免两处显示不一致。
        if (value) emit({ extractAuto: value.auto === true, extractModel: typeof value.setting === 'string' ? value.setting : '' });
        return extractState;
      })
      .catch((error) => {
        emitExtract({ status: 'ready', available: false, error: messageOf(error) });
        return extractState;
      });
  };

  /**
   * 手动提取一次（设置卡里的按钮）。结果原样交给面板显示，控制器不解释业务。
   *
   * 成功后把「本次用量」与「累计用量」一起写进快照：用户点完最想知道的就是
   * 这一下花了多少、到现在一共花了多少。
   *
   * @param {string} sessionId
   * @returns {Promise<{ ok: boolean, summary?: string, usage?: object | null, usageTotal?: object | null, value?: object, error?: string }>}
   */
  const extractOnce = (sessionId) => {
    if (state.extractBusy === true) return Promise.resolve({ ok: false, error: '正在提取' });
    emit({ extractBusy: true });
    return request('/extract', { sessionId })
      .then((value) => {
        const usage = normalizeUsageRun(value && value.usage);
        const usageTotal = normalizeUsageTotal(value && value.usageTotal);
        emit({ extractBusy: false });
        emitExtract({ usageTotal: usageTotal ?? extractState.usageTotal, lastUsage: usage });
        const summary = value && typeof value.summary === 'string' ? value.summary : '';
        return { ok: true, summary, usage, usageTotal, value };
      })
      .catch((error) => {
        // 失败的请求同样可能已经花掉 token：错误里带了用量就一并记下。
        const failure = error && typeof error === 'object' ? error.payload || error : null;
        const usage = normalizeUsageRun(failure && failure.usage);
        const usageTotal = normalizeUsageTotal(failure && failure.usageTotal);
        emit({ extractBusy: false });
        if (usage !== null || usageTotal !== null) emitExtract({ lastUsage: usage, usageTotal: usageTotal ?? extractState.usageTotal });
        return { ok: false, error: messageOf(error), usage, usageTotal };
      });
  };

  /**
   * 清零累计用量（用户自己的账本，不动待办数据）。
   * @returns {Promise<boolean>}
   */
  const resetUsage = () => {
    return request('/extract/usage/reset', {})
      .then((value) => {
        emitExtract({ usageTotal: normalizeUsageTotal(value && value.usageTotal) ?? { runs: 0, inputTokens: 0, outputTokens: 0 } });
        return true;
      })
      .catch(() => false);
  };

  return {
    load,
    setEnabled,
    setExtractAuto,
    setExtractModel,
    loadExtractState,
    extractOnce,
    resetUsage,
    getSnapshot,
    getExtractState,
    subscribe,
  };
}
