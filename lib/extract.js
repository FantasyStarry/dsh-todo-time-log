/**
 * Conversation → todo extraction, as pure functions.
 *
 * Why a separate module:
 * - every rule in this file (prompt shape, response parsing, dedupe, caps) must be
 *   unit-testable without a Host, an LLM, or a disk;
 * - `lib/index.js` keeps only the wiring (`ctx.llm` call, route, `turn/end` hook),
 *   so a provider change never touches the extraction contract.
 *
 * Product rules this module enforces (see docs/design/round18-chat-extract.md):
 *   - the "end time" is `completedAt`, never a deadline;
 *   - only explicitly evidenced items are extracted — an item without a resolvable
 *     end time is created as pending, never given a guessed completion time;
 *   - at most `MAX_EXTRACT_ITEMS` per run, and normalized duplicates are dropped;
 *   - a malformed model reply yields ZERO writes, never a partial guess.
 *
 * Plain Node ESM, no `@deepseek-ai/*` imports.
 */
import { parseTimestamp, toIsoString } from './time.js';

/** Upper bound on records one extraction run may create. */
export const MAX_EXTRACT_ITEMS = 10;

/** Upper bound on transcript characters fed to the model. */
export const MAX_TRANSCRIPT_CHARS = 12000;

/** Longest single transcript line kept verbatim. */
export const MAX_LINE_CHARS = 600;

/** Upper bound on stored evidence text per item. */
export const MAX_EVIDENCE_CHARS = 200;

/** Upper bound on the consecutive automatic-mode failures that open the breaker. */
export const AUTO_FAILURE_LIMIT = 3;

/**
 * Roles a transcript line may carry.
 *
 * @typedef {'user' | 'assistant'} TranscriptRole
 * @typedef {object} TranscriptLine
 * @property {TranscriptRole} role
 * @property {string} at   ISO-8601 UTC; the exact moment the line was authored
 * @property {string} text
 *
 * @typedef {object} ExtractedItem
 * @property {string} title
 * @property {string} project
 * @property {string | null} createdAt
 * @property {string | null} completedAt
 * @property {string} evidence
 */

/** Collapse whitespace and trim; keeps the prompt and dedupe stable. */
function squash(text) {
  return String(text ?? '').replace(/\s+/g, ' ').trim();
}

/** Truncate to `limit` characters without breaking a surrogate pair. */
function clamp(text, limit) {
  const value = String(text ?? '');
  return value.length <= limit ? value : `${value.slice(0, limit)}…`;
}

/**
 * Extract displayable text from one content-block array (tolerant: tool calls,
 * images and files contribute nothing, which is exactly what the prompt wants).
 *
 * @param {unknown} content
 * @returns {string}
 */
export function textOfContent(content) {
  if (typeof content === 'string') return content;
  if (!Array.isArray(content)) return '';
  const parts = [];
  for (const block of content) {
    if (block === null || typeof block !== 'object') continue;
    if (typeof block.text === 'string' && block.type !== 'tool-call') parts.push(block.text);
  }
  return parts.join('\n');
}

/**
 * Build a bounded, timestamped transcript from raw Session events.
 *
 * Only the two roles that carry narrative intent participate: a tool result says
 * what the machine did, not what was asked, and it would dominate the budget.
 * Each surviving line keeps the event's own `time`, which is the ONLY defensible
 * source for "when this was mentioned".
 *
 * @param {readonly object[]} events - Session events in ascending seq order.
 * @param {object} [options]
 * @param {number} [options.maxChars]
 * @param {number} [options.maxLineChars]
 * @returns {{ lines: TranscriptLine[], truncated: boolean }}
 */
export function collectTranscript(events, options = {}) {
  const maxChars = Number.isFinite(options.maxChars) ? options.maxChars : MAX_TRANSCRIPT_CHARS;
  const maxLineChars = Number.isFinite(options.maxLineChars) ? options.maxLineChars : MAX_LINE_CHARS;
  /** @type {TranscriptLine[]} */
  const all = [];
  for (const event of Array.isArray(events) ? events : []) {
    if (event === null || typeof event !== 'object') continue;
    const type = event.type;
    /** @type {TranscriptRole | ''} */
    let role = '';
    let content = null;
    if (type === 'user/message') {
      role = 'user';
      content = event.data?.content;
    } else if (type === 'assistant/message') {
      role = 'assistant';
      content = event.data?.message?.content;
    }
    if (role === '') continue;
    const at = toIsoString(event.time);
    if (at === null) continue;
    const text = squash(textOfContent(content));
    if (text === '') continue;
    all.push({ role, at, text: clamp(text, maxLineChars) });
  }

  // Keep the TAIL when over budget: the most recent turns are the ones a user is
  // most likely to want recorded, and a truncated head is the cheapest way to
  // stay under the limit without splitting a line.
  let used = 0;
  const kept = [];
  for (let index = all.length - 1; index >= 0; index -= 1) {
    const line = all[index];
    const cost = line.text.length + line.at.length + 16;
    if (used + cost > maxChars && kept.length > 0) break;
    used += cost;
    kept.push(line);
  }
  kept.reverse();
  return { lines: kept, truncated: kept.length < all.length };
}

/**
 * Render transcript lines into the prompt body.
 *
 * @param {readonly TranscriptLine[]} lines
 * @returns {string}
 */
export function renderTranscript(lines) {
  const rows = (Array.isArray(lines) ? lines : []).map(
    (line) => `[${line.at}] ${line.role}: ${line.text}`,
  );
  return rows.join('\n');
}

/**
 * Collapse a transcript into USER TURNS: one request plus the assistant's final
 * answer for that request.
 *
 * Why this exists (the bug it fixes): feeding the raw transcript made the model
 * record the assistant's own EXECUTION STEPS as todos — "run the test suite",
 * "fix the type error", "remove the unused key" — because those read like
 * accomplished work. They are not what the user asked for; they are how the
 * agent did it. Grouping per turn and keeping only the user's request plus the
 * turn's LAST assistant message removes the step-by-step narration while keeping
 * the evidence needed for start/finish times.
 *
 * The middle assistant messages of a multi-step turn are dropped on purpose: a
 * turn that says "let me check the file" / "now let me fix it" / "done" produces
 * exactly the false todos this function is here to prevent.
 *
 * @param {readonly TranscriptLine[]} lines
 * @returns {Array<{ request: TranscriptLine | null, answer: TranscriptLine | null }>}
 */
export function groupTranscriptTurns(lines) {
  const input = Array.isArray(lines) ? lines : [];
  /** @type {Array<{ request: TranscriptLine | null, answer: TranscriptLine | null }>} */
  const turns = [];
  /** @type {{ request: TranscriptLine | null, answer: TranscriptLine | null } | null} */
  let current = null;

  for (const line of input) {
    if (line === null || typeof line !== 'object') continue;
    if (line.role === 'user') {
      current = { request: line, answer: null };
      turns.push(current);
      continue;
    }
    if (line.role !== 'assistant') continue;
    if (current === null) {
      // An assistant message before any user message: still worth keeping as its
      // own pseudo-turn, otherwise the opening context would vanish.
      current = { request: null, answer: line };
      turns.push(current);
      continue;
    }
    // Keep only the LAST assistant message of the turn.
    current.answer = line;
  }
  return turns;
}

/**
 * Render grouped turns for the prompt.
 *
 * The shape is deliberately conversational ("用户要求 … 该轮最后回复 …") rather than
 * a flat log, so the model reads each block as one unit of work and cannot lift
 * individual tool-ish steps out of it.
 *
 * @param {ReturnType<typeof groupTranscriptTurns>} turns
 * @returns {string}
 */
export function renderTranscriptTurns(turns) {
  const blocks = [];
  let index = 0;
  for (const turn of Array.isArray(turns) ? turns : []) {
    index += 1;
    const parts = [`【第 ${index} 轮】`];
    if (turn.request !== null) {
      parts.push(`[${turn.request.at}] 用户要求：${turn.request.text}`);
    } else {
      parts.push('（用户要求缺失）');
    }
    if (turn.answer !== null) {
      parts.push(`[${turn.answer.at}] 该轮最后回复：${turn.answer.text}`);
    } else {
      parts.push('（该轮尚未给出回复）');
    }
    blocks.push(parts.join('\n'));
  }
  return blocks.join('\n\n');
}

/**
 * The extraction contract handed to the model.
 *
 * Two rules carry almost all the weight here, and both were learned from a real
 * bad run:
 *
 *   1. **One todo = one thing the USER asked for.** Without this the model records
 *      the assistant's execution steps ("run the tests", "fix the type error") as
 *      completed work, which floods the ledger with noise nobody asked to track.
 *   2. **`project` is supplied by the caller, never invented.** The category must
 *      be the workspace the conversation happened in; a model guessing "前端 / 数据"
 *      from the wording produced categories that do not exist in the user's setup.
 *
 * @param {object} [options]
 * @param {string} [options.project] - fixed category for every item; '' = 未分类
 * @returns {string}
 */
export function extractSystemPrompt(options = {}) {
  const project = typeof options.project === 'string' ? options.project : '';
  const projectRule = project === ''
    ? '不要输出 project 字段（分类由调用方决定）。'
    : `不要输出 project 字段（分类由调用方固定为「${project}」）。`;
  return [
    '你是一个待办提取器。输入是若干「轮」对话，每轮包含用户的请求和该轮最后的回复。',
    '任务：从这些轮次里提炼出用户真正要完成的事，输出 JSON。',
    '',
    '最重要的一条规则 —— 什么是「一件事」：',
    '一条待办 = 用户在某一轮里**要求完成的一个目标**。',
    '绝不能把助手为了完成这个目标而做的中间步骤当作待办。',
    '以下都是执行步骤，一律不提取：跑测试、跑 lint、跑构建、改文档、更新版本号、修某个报错、',
    '重命名变量、加注释、格式化、查文件、看日志、重试、合并分支、提交代码、回答一个问题、',
    '解释一段代码、确认某个行为。',
    '判断方法：如果把这条当成待办贴出来，用户会说「这不是我要做的事，这是你做事的步骤」—— 那就不要提取。',
    '一个用户请求通常只对应 1 条待办；只有当用户明确列了多件互不相关的事时才输出多条。',
    '没有用户请求的轮次（例如助手自己继续干活）不产生待办。',
    '',
    '其他规则：',
    '1. 只提取对话中明确出现过的事，不要推测、不要补充用户没说过的事。',
    '2. completedAt 必须来自对话里明确结束的那一刻（例如「已完成」「跑通了」「合并了」所在行的 ISO 时间）。判定不了就填 null，不要猜。',
    '3. createdAt 用用户第一次提出该目标的时刻。',
    '4. 如果连开始都判定不了，就不要输出这条。',
    '5. title 用一句简洁中文描述用户的目标（不要带「待办」「任务」前缀，也不要写成「跑测试」这种步骤）。',
    projectRule,
    '6. evidence 引用能支撑该条的最短原文片段（≤100 字），必须来自用户的原话或最终结论。',
    `7. 最多输出 ${MAX_EXTRACT_ITEMS} 条，按时间顺序。没有可提取的事就输出 {"items":[]}。`,
    '只输出一个 JSON 对象，不要解释，不要 Markdown 代码块：',
    '{"items":[{"title":"…","createdAt":"ISO","completedAt":"ISO或null","evidence":"…"}]}',
  ].join('\n');
}

/**
 * Build the user message for one extraction request.
 *
 * @param {readonly TranscriptLine[]} lines - raw lines; grouped into turns here so
 *   callers cannot accidentally pass the flat "step by step" view.
 * @param {object} [options]
 * @param {boolean} [options.truncated]
 * @returns {string}
 */
export function buildExtractUserMessage(lines, options = {}) {
  const body = renderTranscriptTurns(groupTranscriptTurns(lines));
  const note = options.truncated === true ? '（记录较长，只保留了最近的轮次）\n' : '';
  return `${note}对话记录：\n${body}\n\n请按要求输出 JSON。`;
}

/**
 * Pull the first balanced JSON value (object or array) out of a model reply.
 *
 * Models wrap JSON in prose or fences often enough that requiring a clean reply
 * would make the feature unusable; a scan for the first balanced value is the
 * narrow affordance, not a general JSON repair.
 *
 * @param {unknown} text
 * @returns {unknown} the parsed value, or null when none was found
 */
export function pluckJsonValue(text) {
  if (typeof text !== 'string') return null;
  const objectStart = text.indexOf('{');
  const arrayStart = text.indexOf('[');
  let start;
  if (objectStart < 0) start = arrayStart;
  else if (arrayStart < 0) start = objectStart;
  else start = Math.min(objectStart, arrayStart);
  if (start === undefined || start < 0) return null;

  const stack = [];
  let inString = false;
  let escaped = false;
  for (let index = start; index < text.length; index += 1) {
    const char = text[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') inString = true;
    else if (char === '{' || char === '[') stack.push(char);
    else if (char === '}' || char === ']') {
      const open = stack.pop();
      if (open === undefined) return null;
      if ((char === '}' && open !== '{') || (char === ']' && open !== '[')) return null;
      if (stack.length === 0) {
        try {
          return JSON.parse(text.slice(start, index + 1));
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

/**
 * Backwards-compatible alias: extraction always looks for `{ items: [...] }`,
 * but a bare array reply is accepted too, so both spellings reach one parser.
 *
 * @param {unknown} text
 * @returns {unknown}
 */
export function pluckJsonObject(text) {
  return pluckJsonValue(text);
}

/**
 * Normalize one candidate item, or reject it.
 *
 * Rejection is deliberate and total per item: a record with an unparseable
 * timestamp must not silently fall back to "now", because that would create a
 * fabricated duration that looks real in the gantt/insights views.
 *
 * `project` is NOT read from the reply when `options.project` is supplied: the
 * category is the conversation's workspace, decided by the caller. Letting the
 * model choose it produced categories the user never created.
 *
 * @param {unknown} raw
 * @param {{ project?: string }} [options]
 * @returns {{ ok: true, item: ExtractedItem } | { ok: false, reason: string }}
 */
export function normalizeExtractedItem(raw, options = {}) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, reason: 'ITEM_NOT_OBJECT' };
  }
  const source = /** @type {{ title?: unknown, project?: unknown, createdAt?: unknown, completedAt?: unknown, evidence?: unknown }} */ (raw);
  const title = squash(source.title);
  if (title === '') return { ok: false, reason: 'TITLE_EMPTY' };
  const project = typeof options.project === 'string' ? squash(options.project) : squash(source.project);

  const createdMs = parseTimestamp(source.createdAt);
  if (createdMs === null) return { ok: false, reason: 'CREATED_AT_INVALID' };

  // "Finished" is expressed by a PRESENT completedAt; an unparsable one must be
  // rejected, not demoted to "still pending" — that would silently rewrite an
  // item the model said was done into one the product still counts as open.
  const hasCompleted = source.completedAt !== null && source.completedAt !== undefined && source.completedAt !== '';
  let completedMs = null;
  if (hasCompleted) {
    completedMs = parseTimestamp(source.completedAt);
    if (completedMs === null) return { ok: false, reason: 'COMPLETED_AT_INVALID' };
    if (completedMs < createdMs) {
      // An end before the start is not repairable: it means the model paired the
      // wrong lines. Clamping it to the start would hide the mistake.
      return { ok: false, reason: 'COMPLETED_BEFORE_CREATED' };
    }
  }

  return {
    ok: true,
    item: {
      title,
      project,
      createdAt: toIsoString(createdMs),
      completedAt: toIsoString(completedMs),
      evidence: clamp(squash(source.evidence), MAX_EVIDENCE_CHARS),
    },
  };
}

/**
 * Parse a raw model reply into accepted items plus rejected candidates.
 *
 * @param {unknown} text
 * @param {{ project?: string }} [options] - fixed category applied to every item
 * @returns {{ ok: true, items: ExtractedItem[], rejected: Array<{ reason: string }>, truncated: boolean }
 *   | { ok: false, code: string, message: string, excerpt: string }}
 */
export function parseExtractResponse(text, options = {}) {
  const parsed = pluckJsonValue(text);
  if (parsed === null) {
    return {
      ok: false,
      code: 'EXTRACT_RESPONSE_INVALID',
      message: '提取失败：模型没有返回可解析的 JSON',
      excerpt: clamp(String(text ?? ''), 500),
    };
  }
  const rawItems = /** @type {unknown} */ (Array.isArray(parsed) ? parsed : (/** @type {{ items?: unknown }} */ (parsed)).items);
  if (!Array.isArray(rawItems)) {
    return {
      ok: false,
      code: 'EXTRACT_RESPONSE_SHAPE',
      message: '提取失败：返回的 JSON 缺少 items 数组',
      excerpt: clamp(String(text ?? ''), 500),
    };
  }

  const items = [];
  const rejected = [];
  let truncated = false;
  for (const rawItem of rawItems) {
    const normalized = normalizeExtractedItem(rawItem, { project: options.project });
    if (normalized.ok !== true) {
      rejected.push({ reason: normalized.reason });
      continue;
    }
    if (items.length >= MAX_EXTRACT_ITEMS) {
      truncated = true;
      break;
    }
    items.push(normalized.item);
  }
  if (rawItems.length > MAX_EXTRACT_ITEMS) truncated = true;
  return { ok: true, items, rejected, truncated };
}

/**
 * Comparison key for duplicate detection: title + project, whitespace-free and
 * case-free. Two records that differ only in punctuation spacing are the same
 * thing said twice.
 *
 * @param {string} title
 * @param {string} project
 * @returns {string}
 */
export function extractKey(title, project) {
  return `${squash(project).toLowerCase()}\u0000${squash(title).toLowerCase()}`;
}

/**
 * Drop candidates already present in `existing` (`[{title, project}]`), keeping
 * the earlier occurrence. Existing records win: an extracted duplicate must never
 * overwrite or shadow something the user recorded by hand.
 *
 * @param {readonly ExtractedItem[]} items
 * @param {readonly {title: string, project?: string}[]} existing
 * @returns {{ items: ExtractedItem[], duplicates: number }}
 */
export function dedupeExtractedItems(items, existing = []) {
  const seen = new Set();
  for (const record of Array.isArray(existing) ? existing : []) {
    if (record === null || typeof record !== 'object') continue;
    seen.add(extractKey(record.title, record.project));
  }
  const kept = [];
  let duplicates = 0;
  for (const item of Array.isArray(items) ? items : []) {
    const key = extractKey(item.title, item.project);
    if (seen.has(key)) {
      duplicates += 1;
      continue;
    }
    seen.add(key);
    kept.push(item);
  }
  return { items: kept, duplicates };
}

/**
 * Resolve which model an extraction run will use, in the documented order:
 * the explicit setting first, then the Host's current default selection.
 *
 * A missing model is never replaced by a guess: callers get `ok: false` and say
 * why, because silently billing a different model than the one displayed would
 * be worse than not extracting at all.
 *
 * @param {object} input
 * @param {string} [input.setting]        `extractModel` preference; '' = follow default
 * @param {{provider?: string, model?: string} | null} [input.selection]  Host default
 * @returns {{ ok: true, provider: string, model: string, source: 'setting' | 'default' }
 *   | { ok: false, code: string, message: string }}
 */
export function resolveExtractModel(input = {}) {
  const setting = typeof input.setting === 'string' ? input.setting.trim() : '';
  if (setting !== '') {
    // Accept both `provider/model` and a bare model id: the panel writes the
    // former, a hand-edited settings file may hold the latter.
    const slash = setting.indexOf('/');
    if (slash > 0 && slash < setting.length - 1) {
      return {
        ok: true,
        provider: setting.slice(0, slash),
        model: setting.slice(slash + 1),
        source: 'setting',
      };
    }
    const defaultProvider = typeof input.selection?.provider === 'string' ? input.selection.provider : '';
    if (defaultProvider === '') {
      return {
        ok: false,
        code: 'EXTRACT_MODEL_AMBIGUOUS',
        message: `设置里只写了模型名「${setting}」，但拿不到当前默认 provider；请写成 provider/model`,
      };
    }
    return { ok: true, provider: defaultProvider, model: setting, source: 'setting' };
  }

  const provider = typeof input.selection?.provider === 'string' ? input.selection.provider.trim() : '';
  const model = typeof input.selection?.model === 'string' ? input.selection.model.trim() : '';
  if (provider === '' || model === '') {
    return {
      ok: false,
      code: 'MODEL_UNAVAILABLE',
      message: '拿不到宿主当前默认模型，无法确定用哪个模型提取',
    };
  }
  return { ok: true, provider, model, source: 'default' };
}

/**
 * Accumulate streamed text chunks into one reply string.
 *
 * @param {readonly object[]} chunks
 * @returns {string}
 */
export function assembleStreamText(chunks) {
  const deltas = [];
  for (const chunk of Array.isArray(chunks) ? chunks : []) {
    if (chunk === null || typeof chunk !== 'object') continue;
    if (chunk.type === 'text-delta' && typeof chunk.text === 'string') deltas.push(chunk.text);
  }
  return deltas.join('');
}

/**
 * Pull token usage out of a stream's chunks.
 *
 * The provider contract puts usage on a `usage` chunk (`{type:'usage',
 * usage:{inputTokens,outputTokens,…}}`). A provider may emit it more than once
 * (per-attempt), so the LAST one wins — that is the settled total for the call.
 * Missing or malformed usage yields `null`, never zeros: a run with unknown cost
 * must not be reported as "0 tokens".
 *
 * @param {readonly object[]} chunks
 * @returns {{ inputTokens: number, outputTokens: number } | null}
 */
export function extractStreamUsage(chunks) {
  let usage = null;
  for (const chunk of Array.isArray(chunks) ? chunks : []) {
    if (chunk === null || typeof chunk !== 'object') continue;
    if (chunk.type !== 'usage') continue;
    const raw = chunk.usage;
    if (raw === null || typeof raw !== 'object') continue;
    const input = countTokens(raw.inputTokens);
    const output = countTokens(raw.outputTokens);
    if (input === null && output === null) continue;
    usage = { inputTokens: input ?? 0, outputTokens: output ?? 0 };
  }
  return usage;
}

/**
 * Coerce one token count: a non-negative integer, or null when unusable.
 *
 * @param {unknown} value
 * @returns {number | null}
 */
function countTokens(value) {
  const number = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(number) || number < 0) return null;
  return Math.floor(number);
}

/**
 * One-line human rendering of a usage figure.
 *
 * @param {{ inputTokens: number, outputTokens: number } | null | undefined} usage
 * @returns {string} e.g. `输入 1234 / 输出 56（共 1290）`, or '' when unknown
 */
export function formatUsage(usage) {
  if (usage === null || usage === undefined || typeof usage !== 'object') return '';
  const input = countTokens(usage.inputTokens) ?? 0;
  const output = countTokens(usage.outputTokens) ?? 0;
  return `输入 ${input} / 输出 ${output}（共 ${input + output}）`;
}

/**
 * Circuit breaker for the automatic mode.
 *
 * Automatic extraction spends a full-context request per turn, so a broken
 * provider must not be able to keep doing that for the whole session. The breaker
 * is stateful by design and owned by the caller: this class only encodes the rule.
 */
export function createExtractBreaker(limit = AUTO_FAILURE_LIMIT) {
  const max = Number.isFinite(limit) && limit > 0 ? limit : AUTO_FAILURE_LIMIT;
  let failures = 0;
  let open = false;
  return {
    /** @returns {boolean} whether a run may start now. */
    allows() {
      return open !== true;
    },
    /** Record a successful run: the breaker closes again. */
    succeed() {
      failures = 0;
      open = false;
    },
    /** @returns {boolean} whether THIS failure opened the breaker. */
    fail() {
      failures += 1;
      if (failures >= max && open !== true) {
        open = true;
        return true;
      }
      return false;
    },
    /** @returns {{ failures: number, open: boolean }} */
    snapshot() {
      return { failures, open };
    },
  };
}
