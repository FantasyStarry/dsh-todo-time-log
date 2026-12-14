/**
 * Host half of 「待办时间日志」 (dsh-todo-time-log).
 *
 * Responsibilities:
 *   1. Own exactly one TodoStore instance (see `store.js`) for the plugin data file.
 *   2. Expose the same operations through two callers, per the Harness rule
 *      "one operation, two callers":
 *        - the Web UI, over `POST /api/dsh-todo-time-log/*` (registered on `webServer`);
 *        - the agent, through the single `todo_time_log` tool (registered on `tools`).
 *      Both call `executeTodoAction()`, so the two paths cannot drift.
 *   3. Read repair/exception notices produced by the store and pass them through.
 *
 * The module is plain Node ESM with no `@deepseek-ai/*` imports, so it loads the
 * same way from the workspace bundle and from an installed package.
 */

import os from 'node:os';
import path from 'node:path';
import {
  TodoStore,
  TODO_STATUS,
  FILTERS,
  SORT_FIELDS,
  PRIORITIES,
  TYPES,
  MAX_FILES,
  MAX_ESTIMATE_MINUTES,
  MAX_PROJECT_LENGTH,
  IMPORT_MODES,
  normalizeFilePath,
  normalizeProjectName,
  validateEstimate,
} from './store.js';
import { formatLocalDateTime, TIME_FORMAT, EMPTY_TIME } from './time.js';
import { parseQuickAdd, parseQuickAddLine, hasQuickAddMarkers } from './parse.js';
import { createFileIndex } from './files.js';
import { createSettingsStore, resolveSettingsFile } from './settings.js';
import { createUsageStore, resolveUsageFile } from './usage.js';
import { EXPORT_FORMATS, exportTodoData, parseImportText } from './transfer.js';
import {
  AUTO_FAILURE_LIMIT,
  MAX_TRANSCRIPT_CHARS,
  assembleStreamText,
  buildExtractUserMessage,
  collectTranscript,
  createExtractBreaker,
  dedupeExtractedItems,
  extractStreamUsage,
  extractSystemPrompt,
  formatUsage,
  parseExtractResponse,
  resolveExtractModel,
} from './extract.js';

/**
 * Types owned by `lib/extract.js`, re-used in this module's JSDoc only (no
 * runtime import: these are erased type references).
 *
 * @typedef {import('./extract.js').TranscriptLine} TranscriptLine
 * @typedef {import('./extract.js').ExtractedItem} ExtractedItem
 */

/**
 * A todo record exactly as `store.js` persists it (see the data-model comment
 * at the top of that module). `project` is `''` for 未分类, `priority`/`type`
 * are `''` when unset, and `completedAt` is non-null exactly while completed.
 * `archivedAt` non-null means 搁置 (shelved): not completed, not deleted, absent
 * from the active list. `estimateMinutes` is null when 未填 (never 0).
 *
 * @typedef {object} Todo
 * @property {string} id
 * @property {string} title
 * @property {string} project
 * @property {string[]} files
 * @property {'pending' | 'completed'} status
 * @property {string} priority
 * @property {string} type
 * @property {string} createdAt
 * @property {string | null} completedAt
 * @property {string | null} archivedAt
 * @property {number | null} estimateMinutes
 * @property {string} updatedAt
 */

/**
 * Display-only fields `decorateTodo()` adds on top of a stored todo.
 *
 * @typedef {object} DecoratedFields
 * @property {string} projectLabel
 * @property {string} priorityLabel
 * @property {string} typeLabel
 * @property {string} estimateLabel
 * @property {number} fileCount
 * @property {string[]} fileNames
 * @property {string} createdAtLocal
 * @property {string} completedAtLocal
 * @property {string} archivedAtLocal
 * @property {string} updatedAtLocal
 * @property {string} statusLabel
 */

/** @typedef {Todo & DecoratedFields} DecoratedTodo */

/**
 * One row of the per-category summary (`store.computeProjects()`).
 *
 * @typedef {object} ProjectGroup
 * @property {string} name
 * @property {number} count
 * @property {number} pending
 * @property {number} completed
 */

/**
 * List statistics (`store.computeStats()`). `total` is the active count
 * (`pending + completed`) and never includes shelved todos.
 *
 * @typedef {object} TodoStats
 * @property {number} total
 * @property {number} pending
 * @property {number} completed
 * @property {number} archived
 */

/**
 * A quick-add line that produced no title and was therefore not created.
 *
 * @typedef {object} SkippedLine
 * @property {string} line
 * @property {string} reason
 */

/**
 * One quick-add line that the store rejected.
 *
 * @typedef {object} QuickAddError
 * @property {string} title
 * @property {string} [code]
 * @property {string} [message]
 */

/**
 * The union of every field `executeTodoAction()` understands. Every action reads
 * only the fields it documents; all are optional because both the HTTP body and
 * the tool arguments are untrusted JSON (a missing field must fall back to the
 * store default rather than throw).
 *
 * @typedef {object} TodoActionPayload
 * @property {string} [action]           tool: list / get / create / …
 * @property {string} [id]
 * @property {string} [title]
 * @property {string | null} [project]   '' = 未分类; null = not supplied
 * @property {string[] | null} [files]
 * @property {string | null} [priority]
 * @property {string | null} [type]
 * @property {number | string | null} [estimateMinutes]  create/update: 预计用时（分钟，1-1440；null 清空）
 * @property {string} [text]             quick_add: raw natural language
 * @property {string} [filter]           list: all / pending / completed / archived
 * @property {string} [sortBy]           list: createdAt / completedAt / … / estimateMinutes
 * @property {string} [direction]        list: asc / desc
 * @property {string | number} [at]      complete: explicit completion time
 * @property {string} [workspace]        /files, /projects, /quick-add root
 */

/**
 * One conversation-extraction run, before it touches the store.
 *
 * @typedef {object} ExtractPlan
 * @property {boolean} ok
 * @property {string} [code]
 * @property {string} [message]
 * @property {string} [provider]
 * @property {string} [model]
 * @property {string} [modelSource]           'setting' | 'default'
 * @property {ExtractedItem[]} [items]        accepted, deduped candidates
 * @property {number} [duplicates]            dropped as already recorded
 * @property {number} [rejected]              dropped by validation
 * @property {boolean} [truncated]             hit the per-run item cap
 * @property {boolean} [transcriptTruncated]  hit the transcript budget
 * @property {string} [raw]                   model reply excerpt when unparsable
 * @property {{ inputTokens: number, outputTokens: number } | null} [usage]
 *   tokens this run spent; null when the provider reported none
 */

/**
 * Result of `runExtraction()`: the plan plus what actually landed in the store.
 *
 * @typedef {object} ExtractResult
 * @property {boolean} ok
 * @property {string} [code]
 * @property {string} [message]
 * @property {string} [provider]
 * @property {string} [model]
 * @property {string} [modelSource]
 * @property {Todo[]} [created]
 * @property {number} [duplicates]
 * @property {number} [rejected]
 * @property {boolean} [truncated]
 * @property {boolean} [transcriptTruncated]
 * @property {string} [raw]                   model reply excerpt when unparsable
 * @property {Array<{ title: string, message: string }>} [errors]
 * @property {string} [project]               category applied to every created todo
 * @property {{ inputTokens: number, outputTokens: number } | null} [usage]
 *   tokens this run spent; null when the provider reported none
 * @property {{ runs: number, inputTokens: number, outputTokens: number } | null} [usageTotal]
 *   cumulative ledger after this run
 */

/**
 * Resolve which model one extraction run uses, without ever guessing.
 *
 * `agentDefaultModel` is the Host's own "current default selection" owner (see
 * `docs/design/round18-chat-extract.md`): when the preference is empty, THAT is
 * what the panel must display and what the request must actually use, so the user
 * is never told one model and billed another.
 *
 * @param {PluginContext} ctx
 * @param {{ extractModel?: string }} [settings]
 * @returns {{ ok: true, provider: string, model: string, source: 'setting' | 'default' }
 *   | { ok: false, code: string, message: string }}
 */
export function resolveHostExtractModel(ctx, settings = {}) {
  let selection = null;
  try {
    const service = typeof ctx.get === 'function' ? ctx.get('agentDefaultModel') : ctx.agentDefaultModel;
    if (service && typeof service.currentSelection === 'function') {
      const current = service.currentSelection();
      if (current && typeof current === 'object') {
        selection = { provider: current.provider, model: current.model };
      }
    }
  } catch {
    // A Host without the service is a normal, reportable state — not a crash.
    selection = null;
  }
  return resolveExtractModel({ setting: settings.extractModel, selection });
}

/**
 * Read one live Session's transcript lines for extraction.
 *
 * Sessions are read through `sessions.get()` when available and otherwise through
 * `sessionQuery.readSession()`. Both are optional services: a Host without them
 * reports `SESSION_UNAVAILABLE` instead of failing the whole plugin.
 *
 * @param {PluginContext} ctx
 * @param {string} sessionId
 * @param {number} [maxChars]
 * @returns {Promise<{ ok: true, lines: TranscriptLine[], truncated: boolean }
 *   | { ok: false, code: string, message: string }>}
 */
export async function readSessionTranscript(ctx, sessionId, maxChars = MAX_TRANSCRIPT_CHARS) {
  const id = typeof sessionId === 'string' ? sessionId.trim() : '';
  if (id === '') {
    return { ok: false, code: 'SESSION_REQUIRED', message: '缺少会话 id，无法确定从哪段对话提取' };
  }
  const get = (name) => (typeof ctx.get === 'function' ? ctx.get(name) : ctx[name]);
  let events = [];
  try {
    const sessions = get('sessions');
    const live = sessions && typeof sessions.get === 'function' ? sessions.get(id) : null;
    if (live && typeof live.snapshotEvents === 'function') {
      events = live.snapshotEvents();
    } else {
      const query = get('sessionQuery');
      if (!query || typeof query.readSession !== 'function') {
        return { ok: false, code: 'SESSION_UNAVAILABLE', message: '当前环境读不到会话记录，无法提取' };
      }
      const snapshot = await query.readSession(id);
      events = snapshot && Array.isArray(snapshot.events) ? snapshot.events : [];
    }
  } catch (error) {
    return {
      ok: false,
      code: 'SESSION_UNAVAILABLE',
      message: `读取会话失败：${error instanceof Error ? error.message : String(error)}`,
    };
  }
  const transcript = collectTranscript(events, { maxChars });
  if (transcript.lines.length === 0) {
    return { ok: false, code: 'SESSION_EMPTY', message: '这段会话里没有可提取的用户 / 助手文本' };
  }
  return { ok: true, lines: transcript.lines, truncated: transcript.truncated };
}

/**
 * Ask the model for candidates and validate them. Nothing is written here.
 *
 * @param {PluginContext} ctx
 * @param {object} request
 * @param {TranscriptLine[]} request.lines
 * @param {boolean} [request.transcriptTruncated]
 * @param {{ ok: true, provider: string, model: string, source: string } | { ok: false, code: string, message: string }} request.resolved
 * @param {readonly {title: string, project?: string}[]} [request.existing]
 * @param {string} [request.project] - fixed category applied to every item
 * @returns {Promise<ExtractPlan>}
 */
export async function planExtraction(ctx, request) {
  const resolved = request.resolved;
  if (resolved.ok !== true) return { ok: false, code: resolved.code, message: resolved.message };

  const llm = typeof ctx.get === 'function' ? ctx.get('llm') : ctx.llm;
  if (!llm || typeof llm.stream !== 'function') {
    return { ok: false, code: 'LLM_UNAVAILABLE', message: '当前环境没有可用的模型服务，无法提取' };
  }

  const project = typeof request.project === 'string' ? request.project : '';
  let reply = '';
  /** @type {{ inputTokens: number, outputTokens: number } | null} */
  let usage = null;
  try {
    const stream = llm.stream({
      provider: resolved.provider,
      model: resolved.model,
      system: extractSystemPrompt({ project }),
      messages: [
        { role: 'user', content: [{ type: 'text', text: buildExtractUserMessage(request.lines, { truncated: request.transcriptTruncated === true }) }] },
      ],
      maxTokens: 2000,
      temperature: 0,
    });
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    reply = assembleStreamText(chunks);
    usage = extractStreamUsage(chunks);
  } catch (error) {
    return {
      ok: false,
      code: 'EXTRACT_REQUEST_FAILED',
      message: `模型请求失败：${error instanceof Error ? error.message : String(error)}`,
      usage,
    };
  }

  const parsed = parseExtractResponse(reply, { project });
  if (parsed.ok !== true) {
    return { ok: false, code: parsed.code, message: parsed.message, raw: parsed.excerpt, usage };
  }
  const deduped = dedupeExtractedItems(parsed.items, request.existing ?? []);
  return {
    ok: true,
    provider: resolved.provider,
    model: resolved.model,
    modelSource: resolved.source,
    items: deduped.items,
    duplicates: deduped.duplicates,
    rejected: parsed.rejected.length,
    truncated: parsed.truncated,
    transcriptTruncated: request.transcriptTruncated === true,
    usage,
  };
}

/**
 * One complete extraction run: read the transcript, ask the model, write what is
 * new. This is the ONLY place extracted records enter the store, so both the
 * manual route and the automatic mode share exactly one implementation.
 *
 * @param {PluginContext} ctx
 * @param {TodoStore} store
 * @param {object} options
 * @param {string} [options.sessionId]
 * @param {{ extractModel?: string }} [options.settings]
 * @param {number} [options.maxChars]
 * @param {{ record: (delta: { inputTokens?: number, outputTokens?: number }) => Promise<object> }} [options.usageStore]
 *   Token ledger. Sharing the same store across runs is what makes the cumulative
 *   total meaningful; omitting it simply leaves usage unreported.
 * @returns {Promise<ExtractResult>}
 */
export async function runExtraction(ctx, store, options = {}) {
  const resolved = resolveHostExtractModel(ctx, options.settings ?? {});
  if (resolved.ok !== true) return { ok: false, code: resolved.code, message: resolved.message };

  const transcript = await readSessionTranscript(ctx, options.sessionId, options.maxChars);
  if (transcript.ok !== true) return { ok: false, code: transcript.code, message: transcript.message };

  // The category is the conversation's own workspace, never the model's guess.
  const project = resolveSessionProject(ctx, options.sessionId ?? '');

  // Dedupe against what is already recorded, so automatic mode converging on the
  // same items every turn cannot multiply them.
  const snapshot = await store.snapshot();
  const existing = (snapshot.todos ?? []).map((todo) => ({ title: todo.title, project: todo.project }));

  const plan = await planExtraction(ctx, {
    lines: transcript.lines,
    transcriptTruncated: transcript.truncated,
    resolved,
    existing,
    project,
  });
  if (plan.ok !== true) {
    // A failed run still SPENT tokens, so it is still billed to the ledger.
    const usage = plan.usage === undefined ? null : plan.usage;
    const ledger = usage === null ? null : await recordUsage(options.usageStore, usage);
    return {
      ok: false,
      code: plan.code,
      message: plan.message,
      ...(plan.raw === undefined ? {} : { raw: plan.raw }),
      provider: resolved.provider,
      model: resolved.model,
      modelSource: resolved.source,
      project,
      usage,
      usageTotal: ledger,
    };
  }

  const created = [];
  const errors = [];
  for (const item of plan.items) {
    const result = await store.createFromExtracted({
      title: item.title,
      project: item.project,
      createdAt: item.createdAt,
      completedAt: item.completedAt,
    });
    if (result.ok === true) {
      created.push(result.todo);
      continue;
    }
    errors.push({ title: item.title, message: result.message ?? result.code ?? '写入失败' });
  }

  return {
    ok: true,
    provider: plan.provider,
    model: plan.model,
    modelSource: plan.modelSource,
    project,
    created,
    duplicates: plan.duplicates,
    rejected: plan.rejected,
    truncated: plan.truncated,
    transcriptTruncated: plan.transcriptTruncated,
    errors,
    usage: plan.usage === undefined ? null : plan.usage,
    usageTotal: plan.usage === undefined || plan.usage === null ? null : await recordUsage(options.usageStore, plan.usage),
  };
}

/**
 * Add one run's usage to the ledger, swallowing ledger failures.
 *
 * A broken usage file must never fail an extraction that already succeeded: the
 * todos are the product, the token counter is bookkeeping.
 *
 * @param {{ record: (delta: object) => Promise<object> } | undefined} usageStore
 * @param {{ inputTokens: number, outputTokens: number }} usage
 * @returns {Promise<{ runs: number, inputTokens: number, outputTokens: number } | null>}
 */
async function recordUsage(usageStore, usage) {
  if (!usageStore || typeof usageStore.record !== 'function') return null;
  try {
    const result = await usageStore.record(usage);
    return result && result.ok === true ? result.usage : null;
  } catch {
    return null;
  }
}

/**
 * Render an extraction result as the one-line human summary both callers return.
 *
 * Token usage is appended when known, because "how much did this cost me" is a
 * first-class question for a feature that spends a full-context request per run.
 *
 * @param {ExtractResult} result
 * @returns {string}
 */
export function renderExtractSummary(result) {
  if (result.ok !== true) {
    const usage = formatUsage(result.usage);
    const message = result.message ?? result.code ?? '提取失败';
    return usage === '' ? message : `${message}（本次消耗 ${usage}）`;
  }
  const parts = [`提取到 ${result.created.length} 条`];
  if (result.duplicates > 0) parts.push(`跳过重复 ${result.duplicates} 条`);
  if (result.rejected > 0) parts.push(`丢弃非法 ${result.rejected} 条`);
  if (result.errors && result.errors.length > 0) parts.push(`写入失败 ${result.errors.length} 条`);
  if (result.truncated === true) parts.push('已达单次上限，剩余条目未提取');
  if (result.transcriptTruncated === true) parts.push('会话较长，只读了最近部分');
  const usage = formatUsage(result.usage);
  if (usage !== '') parts.push(`本次消耗 ${usage}`);
  return parts.join('；');
}

/**
 * Result envelope of `executeTodoAction()`. Success and failure share one shape
 * because both the HTTP route and the tool render either branch; every payload
 * field is optional and present only for the action that produced it.
 *
 * @typedef {object} TodoResult
 * @property {boolean} ok
 * @property {string} [code]
 * @property {string} [message]
 * @property {string[]} [notices]
 * @property {Todo[]} [todos]
 * @property {TodoStats} [stats]
 * @property {ProjectGroup[]} [projects]
 * @property {string} [filter]
 * @property {string} [sortBy]
 * @property {string} [direction]
 * @property {string | null} [project]
 * @property {string} [timeFormat]
 * @property {Todo} [todo]
 * @property {string} [deleted]
 * @property {Todo[]} [created]
 * @property {SkippedLine[]} [skipped]
 * @property {QuickAddError[]} [errors]
 * @property {number} [parsed]
 * @property {number} [count]
 * @property {string} [dataFile]
 * @property {boolean} [persisted]
 * @property {{ code?: string, message?: string }} [error]
 */

/**
 * Result of `runQuickAdd()`: a result envelope whose payload is the quick-add
 * outcome instead of a single todo.
 *
 * @typedef {object} QuickAddResult
 * @property {boolean} ok
 * @property {string} [code]
 * @property {string} [message]
 * @property {Todo[]} [created]
 * @property {SkippedLine[]} [skipped]
 * @property {QuickAddError[]} [errors]
 * @property {number} [parsed]
 * @property {string | null} [workspaceRoot]
 */

/**
 * The cached workspace file index returned by `createFileIndex()`.
 *
 * @typedef {object} FileIndex
 * @property {(request?: { root?: string, query?: string, limit?: number }) => Promise<{ root: string, files: string[], total: number, truncated: boolean }>} list
 * @property {(request?: { root?: string, limit?: number }) => Promise<string[]>} listDirectories
 * @property {(explicitRoot?: string) => Promise<Set<string>>} knownFileSet
 * @property {() => void} invalidate
 */

/**
 * Row config accepted by `apply()` (see `cordis.patch.yml`).
 *
 * @typedef {object} PluginConfig
 * @property {string} [dataFile]
 * @property {string} [workspaceRoot]
 */

/**
 * The subset of the Cordis plugin context this module touches. Every member is
 * optional so the plugin still loads on a build that lacks one of the services.
 *
 * @typedef {object} PluginContext
 * @property {(name: string) => any} [get]
 * @property {(callback: Function) => any} [effect]
 * @property {(names: string[], callback: Function) => void} [inject]
 * @property {(name: string) => any} [logger]
 * @property {(name: string, listener: Function) => any} [on]
 *   Cordis event subscription (`ctx.on(event, listener)`). Optional: a build
 *   without it simply never runs the automatic extraction hook.
 * @property {{ register: Function }} [webServer]
 * @property {{ register: Function }} [tools]
 * @property {{ register: Function }} [commands]
 * @property {{ currentSelection?: () => { provider?: string, model?: string } }} [agentDefaultModel]
 *   Host owner of the current default model. Read lazily, so a build without it
 *   reports `MODEL_UNAVAILABLE` instead of failing activation.
 * @property {{ stream?: (options: object) => AsyncIterable<object> }} [llm]
 *   Model service. Optional for the same reason.
 */

/**
 * A slash-command invocation as passed by the Harness.
 *
 * @typedef {object} CommandInvocation
 * @property {string} [rawInput]
 * @property {Array<{ type?: string, attachment?: { name?: string } }>} [attachments]
 */

/**
 * Options of `createHttpHandler()`: every collaborator is injectable so the
 * route can be tested without a live profile.
 *
 * @typedef {object} HttpHandlerOptions
 * @property {FileIndex | null} [fileIndex]
 * @property {() => string} [getWorkspaceRoot]
 * @property {string} [workspaceRoot]
 * @property {() => Array<{ path: string, title: string, source: string }>} [listWorkspaces]
 * @property {(req: import('node:http').IncomingMessage) => number | undefined | null} [authorize]
 *   Host admission check used only when the carrier did not hand the handler an
 *   admitted Peer. `apply()` wires it to `connection.requestRejection()` on DSH
 *   0.2.0–0.2.2 and to `connection.admit()` on DSH 0.2.3+. When omitted (direct
 *   handler tests) every request is admitted.
 * @property {ReturnType<typeof createSettingsStore>} [settingsStore]
 *   Client preference store for `/settings` and `/settings/update`. When omitted
 *   those two routes answer 501 (`SETTINGS_UNAVAILABLE`).
 * @property {(sessionId: string, preferences: object) => Promise<ExtractResult>} [extractRunner]
 *   Conversation extraction. When omitted, `/extract` answers 501
 *   (`EXTRACT_UNAVAILABLE`), so a Host without a model service stays usable.
 * @property {(preferences: object) => { ok: boolean, provider?: string, model?: string, source?: string, code?: string, message?: string }} [extractModelProbe]
 *   Answers "which model would extraction use right now" for the settings card.
 * @property {{ read: () => Promise<{ runs: number, inputTokens: number, outputTokens: number }>, record: (delta: object) => Promise<object>, reset: () => Promise<object> }} [usageStore]
 *   Token ledger. When omitted, `usage`/`usageTotal` are null rather than zero,
 *   so "unknown" is never reported as "free".
 */

export const name = 'dsh-todo-time-log';

/**
 * Declared dependencies. Both are always present in a Web profile; declaring
 * them here keeps the plugin `pending` (rather than crashing) in a profile
 * without a Web server or the tool registry.
 *
 * NOTE (cordis-version): the Loader accepts a plain array of service names. An
 * object form like `{ optional: [...] }` is read as a dependency literally named
 * "optional" by the current build, which is why the array form is used.
 */
export const inject = ['webServer', 'tools'];

export const ROUTE_PREFIX = '/api/dsh-todo-time-log';
export const TOOL_NAME = 'todo_time_log';
/** CRUD actions shared by the HTTP route and the agent tool. */
export const CRUD_ACTIONS = Object.freeze([
  'list',
  'get',
  'create',
  'complete',
  'uncomplete',
  'archive',
  'unarchive',
  'update',
  'delete',
  'health',
]);

/**
 * Tool-facing action list. `quick_add` is the only addition: it takes raw
 * natural language and reuses the same parser as the UI panel and `/todo`.
 */
export const ACTIONS = Object.freeze([...CRUD_ACTIONS, 'quick_add']);

export const QUICK_ADD_PATH = '/quick-add';
export const FILES_PATH = '/files';
export const COMMAND_NAME = 'todo';

/**
 * Row config defaults.
 *
 * TODO(config-schema): this Harness build rejected a plain JSON-Schema object
 * exported as `Config` (the row reported `status: "unsupported"`, and activation
 * failed with `Cannot read properties of undefined (reading 'validate')`), so the
 * schema export is deliberately omitted. `apply()` still reads the row config
 * (`cordis.patch.yml` → `config: { dataFile: ... }`) defensively, and the
 * environment variable `DSH_TODO_TIME_LOG_DATA` covers the same knob.
 *
 * To restore a configuration page, export whatever schema form the target build
 * expects, e.g.:
 *   import { z } from 'zod';
 *   export const Config = z.object({ dataFile: z.string().default('') });
 * and add the package dependency. Nothing else in this plugin needs to change.
 */
export const DEFAULT_CONFIG = Object.freeze({
  dataFile: '',
  workspaceRoot: '',
});

const MAX_BODY_BYTES = 1024 * 1024;
/** Import payloads carry a whole backup (5000 records can exceed 1 MiB). */
const MAX_IMPORT_BODY_BYTES = 8 * 1024 * 1024;

/** Tool/HTTP-facing priority enum: '' = 未设置 (default). */
export const PRIORITY_VALUES = Object.freeze(['', ...PRIORITIES]);
/** Chinese display labels for `decorateTodo().priorityLabel`. */
export const PRIORITY_LABELS = Object.freeze({ high: '高', medium: '中', low: '低' });
/** Tool/HTTP-facing type enum: '' = 未设置 (default). */
export const TYPE_VALUES = Object.freeze(['', ...TYPES]);
/** Chinese display labels for `decorateTodo().typeLabel`. */
export const TYPE_LABELS = Object.freeze({
  bug: '缺陷',
  feature: '新功能',
  improvement: '改进',
  question: '疑问',
  chore: '杂项',
  other: '其他',
});

function defaultBaseDir() {
  const profileDir = process.env.DSH_PROFILE_DIR;
  if (typeof profileDir === 'string' && profileDir.trim() !== '') return profileDir;
  return path.join(os.homedir(), '.dsh');
}

/**
 * Resolve the data file: row config > env override > profile-scoped default.
 *
 * @param {PluginConfig} [config]
 * @returns {string}
 */
export function resolveDataFile(config = {}) {
  const configured = typeof config?.dataFile === 'string' ? config.dataFile.trim() : '';
  if (configured !== '') {
    return path.isAbsolute(configured) ? configured : path.resolve(defaultBaseDir(), configured);
  }
  const fromEnv = process.env.DSH_TODO_TIME_LOG_DATA;
  if (typeof fromEnv === 'string' && fromEnv.trim() !== '') return path.resolve(fromEnv.trim());
  return path.join(defaultBaseDir(), 'todo-time-log', 'todos.json');
}

/**
 * Candidate workspaces for `@file` references, best first:
 *   1. the row config / environment override
 *   2. the working directory of the newest live Session (the conversation the
 *      user is looking at)
 *   3. the durable workspace registry, exact process directory first, then the
 *      most recently updated entry
 *   4. the process directory
 *
 * The panel is not Session-bound, so this list is also what `/workspaces`
 * exposes and what `/files` accepts an explicit `workspace` from: a client can
 * only ask for a root that is already a known workspace.
 *
 * @param {PluginContext} ctx
 * @param {PluginConfig} [config]
 * @returns {Array<{ path: string, title: string, source: string }>}
 */
export function listWorkspaceCandidates(ctx, config = {}) {
  const seen = new Map();
  const push = (candidatePath, title, source) => {
    if (typeof candidatePath !== 'string' || candidatePath.trim() === '') return;
    let resolved;
    try {
      resolved = path.resolve(candidatePath);
    } catch {
      return;
    }
    if (seen.has(resolved)) return;
    seen.set(resolved, {
      path: resolved,
      title: typeof title === 'string' && title.trim() !== '' ? title : path.basename(resolved),
      source,
    });
  };

  const configured = typeof config?.workspaceRoot === 'string' ? config.workspaceRoot.trim() : '';
  if (configured !== '') {
    push(
      path.isAbsolute(configured) ? configured : path.resolve(defaultBaseDir(), configured),
      path.basename(configured),
      'config',
    );
  }

  try {
    const sessions = typeof ctx?.get === 'function' ? ctx.get('sessions') : undefined;
    if (sessions && typeof sessions.list === 'function') {
      // "The workspace the user is looking at" is the live Session with the most
      // recent event, not the newest one by creation time: this conversation can
      // be older than a later conversation in another workspace. Subagent
      // Sessions are skipped because they inherit a parent's directory.
      const lastEventTime = (session) => {
        try {
          const seq = typeof session?.seq === 'number' ? session.seq : 0;
          const last = session.eventAt(seq) ?? (seq > 0 ? session.eventAt(seq - 1) : undefined);
          if (last && typeof last.time === 'number') return last.time;
        } catch {
          /* fall through */
        }
        const createdAt = session?.header?.createdAt;
        return typeof createdAt === 'number' ? createdAt : 0;
      };
      const ranked = sessions.list()
        .filter((session) => session?.header?.origin !== 'subagent')
        .sort((left, right) => lastEventTime(right) - lastEventTime(left));
      for (const session of ranked) {
        const cwd = session?.header?.cwd;
        if (typeof cwd === 'string' && cwd !== '') push(cwd, path.basename(cwd), 'session');
      }
    }
  } catch {
    /* optional service */
  }

  try {
    const registry = typeof ctx?.get === 'function' ? ctx.get('workspaceRegistry') : undefined;
    if (registry && typeof registry.list === 'function') {
      const workspaces = registry.list();
      if (Array.isArray(workspaces) && workspaces.length > 0) {
        const cwd = process.cwd();
        const exact = workspaces.find((workspace) => workspace && workspace.path === cwd);
        if (exact) push(exact.path, exact.title, 'workspace');
        const ordered = workspaces
          .filter((workspace) => workspace && typeof workspace.path === 'string' && workspace.path !== '')
          .sort((left, right) => String(right.updatedAt ?? '').localeCompare(String(left.updatedAt ?? '')));
        for (const workspace of ordered) push(workspace.path, workspace.title, 'workspace');
      }
    }
  } catch {
    /* optional service */
  }

  if (seen.size === 0) push(process.cwd(), path.basename(process.cwd()), 'process');
  return [...seen.values()];
}

/**
 * Resolve the category for a conversation-derived todo: the NAME of the workspace
 * that conversation ran in.
 *
 * Why the conversation's own `cwd` and not "the workspace the user is looking at":
 * extraction can run for a background session, and filing its results under a
 * different project than the one the work happened in is simply wrong. The panel
 * is not session-bound, so only the session header carries this fact.
 *
 * Falls back to '' (未分类) rather than guessing — an invented category is worse
 * than none, because it silently pollutes the user's project list.
 *
 * @param {PluginContext} ctx
 * @param {string} sessionId
 * @returns {string} project label (basename of the session workspace), or ''
 */
export function resolveSessionProject(ctx, sessionId) {
  const id = typeof sessionId === 'string' ? sessionId.trim() : '';
  if (id === '') return '';
  const get = (name) => (typeof ctx.get === 'function' ? ctx.get(name) : ctx[name]);
  // A live session knows its directory directly; a persisted one only through the
  // query service, which is a real I/O call and therefore not worth blocking the
  // classification on — the label is cosmetic, the fallback is honest.
  try {
    const sessions = get('sessions');
    const live = sessions && typeof sessions.get === 'function' ? sessions.get(id) : null;
    const cwd = live?.header?.cwd;
    if (typeof cwd === 'string' && cwd.trim() !== '') return projectFromDirectory(cwd);
  } catch {
    /* optional service */
  }
  return '';
}

/**
 * Derive a project label from a directory path.
 *
 * @param {string} directory
 * @returns {string}
 */
function projectFromDirectory(directory) {
  const resolved = path.resolve(directory);
  const base = path.basename(resolved);
  if (base === '') return '';
  return base.slice(0, MAX_PROJECT_LENGTH);
}

/**
 * The active workspace root: the first candidate.
 *
 * @param {PluginContext} ctx
 * @param {PluginConfig} [config]
 * @returns {string}
 */
export function resolveWorkspaceRoot(ctx, config = {}) {
  const candidates = listWorkspaceCandidates(ctx, config);
  return candidates[0]?.path ?? process.cwd();
}

/**
 * @param {PluginContext} ctx
 * @returns {{
 *   debug: (...args: any[]) => void,
 *   info: (...args: any[]) => void,
 *   warn: (...args: any[]) => void,
 *   error: (...args: any[]) => void,
 * }}
 */
function createLogger(ctx) {
  const prefix = '[dsh-todo-time-log]';
  let sink = null;
  try {
    if (typeof ctx?.logger === 'function') sink = ctx.logger('dsh-todo-time-log');
  } catch {
    sink = null;
  }
  const emit = (level) => (...args) => {
    const target = sink && typeof sink[level] === 'function' ? sink : globalThis.console;
    const fn = typeof target?.[level] === 'function' ? target[level].bind(target) : console.log;
    fn(prefix, ...args);
  };
  return { debug: emit('debug'), info: emit('info'), warn: emit('warn'), error: emit('error') };
}

/**
 * The failure half of the result envelope.
 *
 * @param {string} code
 * @param {string} message
 * @returns {{ ok: false, code: string, message: string }}
 */
function failure(code, message) {
  return { ok: false, code, message };
}

/**
 * The single implementation of every operation. Both the HTTP route and the
 * agent tool call this; it never throws for expected user errors.
 *
 * @param {TodoStore} store
 * @param {string} action
 * @param {TodoActionPayload} [payload]
 * @returns {Promise<TodoResult>}
 */
export async function executeTodoAction(store, action, payload = {}) {
  /** @type {TodoActionPayload} */
  const body = payload && typeof payload === 'object' ? payload : {};
  switch (action) {
    case 'list': {
      const result = await store.list({
        filter: body.filter,
        sortBy: body.sortBy,
        direction: body.direction,
        project: body.project,
      });
      if (result.ok !== true) return result;
      return { ...result, timeFormat: TIME_FORMAT };
    }
    case 'get':
      return store.get(body.id);
    case 'create': {
      // Markers are accepted here too, so typing `写周报 #工作 @lib/a.ts` into the
      // plain form (or passing it through a tool call) cannot end up as title text.
      const rawTitle = typeof body.title === 'string' ? body.title : '';
      if (!hasQuickAddMarkers(rawTitle)) {
        return store.create({
          title: body.title,
          project: body.project,
          files: body.files,
          priority: body.priority,
          type: body.type,
          estimateMinutes: body.estimateMinutes,
        });
      }
      const parsed = parseQuickAddLine(rawTitle);
      // Markers written in the title are the most specific intent, so they win
      // over the form's picker; without a marker the picker value is used as-is.
      // Priority: explicit marker > a real picker value > (nothing, so the store
      // may still derive a category from the referenced files). An empty picker
      // means 未分类, which must not block file-based derivation.
      let project;
      if (parsed.project !== '') project = parsed.project;
      else if (body.project !== undefined && body.project !== null && body.project !== '') project = body.project;
      else project = undefined;
      // Same precedence for priority and type: a marker beats the picker. The
      // estimate marker follows the same rule (`~30m` wins over the picker);
      // without one, an explicit (possibly null = 清空) picker value is used.
      const priority = parsed.priority !== '' ? parsed.priority : body.priority;
      const type = parsed.type !== '' ? parsed.type : body.type;
      const estimateMinutes = parsed.estimateMinutes ?? body.estimateMinutes;
      const files = parsed.files.length > 0
        ? parsed.files
        : (Array.isArray(body.files) && body.files.length > 0 ? body.files : undefined);
      return store.create({
        title: parsed.title === '' ? rawTitle : parsed.title,
        project,
        files,
        priority,
        type,
        estimateMinutes,
      });
    }
    case 'complete':
      return store.complete(body.id, { at: body.at });
    case 'uncomplete':
      return store.uncomplete(body.id);
    case 'archive':
      return store.archive(body.id);
    case 'unarchive':
      return store.unarchive(body.id);
    case 'update':
      // Each field is optional: pass `undefined` through so the store keeps the
      // current value instead of clearing it.
      return store.update(body.id, {
        title: body.title,
        project: body.project,
        files: body.files,
        priority: body.priority,
        type: body.type,
        estimateMinutes: body.estimateMinutes,
      });
    case 'delete':
      return store.remove(body.id);
    case 'health':
      return { ok: true, ...store.describe() };
    default:
      return failure('BAD_REQUEST', `未知操作：${String(action)}；可用操作：${ACTIONS.join(', ')}`);
  }
}

/**
 * Add the display-formatted local times a model-facing result needs.
 *
 * @param {Todo} todo
 * @returns {DecoratedTodo}
 */
export function decorateTodo(todo) {
  const files = Array.isArray(todo.files) ? todo.files : [];
  const priority = todo.priority ?? '';
  const type = todo.type ?? '';
  const estimateMinutes = typeof todo.estimateMinutes === 'number' && Number.isFinite(todo.estimateMinutes)
    ? todo.estimateMinutes
    : null;
  return {
    ...todo,
    project: todo.project ?? '',
    projectLabel: todo.project ? todo.project : '未分类',
    priority,
    priorityLabel: PRIORITY_LABELS[priority] ?? '',
    type,
    typeLabel: TYPE_LABELS[type] ?? '',
    estimateMinutes,
    // '' when 未填: a missing estimate must never be rendered as "0 分钟".
    estimateLabel: estimateMinutes === null ? '' : `预计 ${estimateMinutes} 分`,
    files,
    fileCount: files.length,
    fileNames: files.map((file) => file.split('/').pop() ?? file),
    createdAtLocal: formatLocalDateTime(todo.createdAt),
    completedAtLocal: formatLocalDateTime(todo.completedAt, { dash: EMPTY_TIME }),
    archivedAtLocal: formatLocalDateTime(todo.archivedAt, { dash: EMPTY_TIME }),
    updatedAtLocal: formatLocalDateTime(todo.updatedAt, { dash: EMPTY_TIME }),
    statusLabel: todo.status === TODO_STATUS.COMPLETED ? '已完成' : '未完成',
  };
}

/**
 * `【高】` / `【中】` / `【低】`; '' when no priority is set.
 *
 * @param {Todo} todo
 * @returns {string}
 */
function priorityTag(todo) {
  const label = PRIORITY_LABELS[todo?.priority] ?? '';
  return label === '' ? '' : `【${label}】`;
}

/**
 * `[分类] `; '' when the todo is uncategorized.
 *
 * @param {Todo} todo
 * @returns {string}
 */
function projectTag(todo) {
  return todo.project ? `[${todo.project}] ` : '';
}

/**
 * `｜文件 a、b`; '' when the todo references no file.
 *
 * @param {Todo} todo
 * @returns {string}
 */
function fileSuffix(todo) {
  const files = Array.isArray(todo.files) ? todo.files : [];
  if (files.length === 0) return '';
  return `｜文件 ${files.join('、')}`;
}

/**
 * Merge the three project/category suggestion sources into one ordered list for
 * the pickers (create form, inline edit, `#` autocomplete):
 *
 *   1. `used`       — categories already on todos, most used first
 *   2. `workspace`  — the registered workspaces (the projects in the sidebar)
 *   3. `folder`     — top-level folders of the selected workspace
 *
 * Names are de-duplicated case-insensitively and must fit the stored project
 * limit, so a suggestion is always immediately acceptable as a category.
 *
 * @param {{
 *   used?: Array<{ name: string, count?: number }>,
 *   workspaces?: Array<{ title?: string }>,
 *   folders?: string[],
 *   limit?: number,
 * }} [options]
 * @returns {Array<{ name: string, source: string, count: number }>}
 */
export function buildProjectSuggestions(options = {}) {
  const { used = [], workspaces = [], folders = [], limit = 80 } = options;
  const seen = new Map();
  const add = (name, source, count) => {
    const normalized = normalizeProjectName(name);
    if (normalized === '' || normalized.length > MAX_PROJECT_LENGTH) return;
    const key = normalized.toLocaleLowerCase();
    const existing = seen.get(key);
    if (existing) {
      if (typeof count === 'number' && count > 0) existing.count = (existing.count ?? 0) + count;
      return;
    }
    seen.set(key, { name: normalized, source, count: typeof count === 'number' ? count : 0 });
  };

  const orderedUsed = [...used]
    .filter((entry) => entry && typeof entry.name === 'string' && entry.name !== '')
    .sort((left, right) => (right.count ?? 0) - (left.count ?? 0));
  for (const entry of orderedUsed) add(entry.name, 'used', entry.count);
  for (const workspace of workspaces) add(workspace?.title, 'workspace');
  for (const folder of folders) add(folder, 'folder');

  return [...seen.values()].slice(0, limit);
}

/**
 * One implementation of 「自然语言 → 待办」, shared by:
 *   - POST /quick-add (the UI chat panel)
 *   - the `/todo` slash command
 *   - the agent tool's `quick_add` action
 *
 * `extraPriority` is the form-picker value: a `!high`-style marker in a line
 * always wins, otherwise the picker value applies to every created todo.
 * `extraType` follows the same fallback rule for `^bug`-style type markers, and
 * `extraEstimate` follows it for `~30m` / `预计：2小时` estimate markers. An
 * invalid `extraEstimate` (non-integer or outside 1..MAX_ESTIMATE_MINUTES) is
 * treated as "no fallback" instead of failing the whole request, exactly like an
 * invalid priority/type fallback.
 *
 * @param {TodoStore} store
 * @param {FileIndex | null} fileIndex
 * @param {string} text
 * @param {string} [workspaceRoot]
 * @param {string[]} [extraFiles]
 * @param {string} [extraPriority]
 * @param {string} [extraType]
 * @param {number | string | null} [extraEstimate]
 * @returns {Promise<QuickAddResult>}
 */
export async function runQuickAdd(
  store,
  fileIndex,
  text,
  workspaceRoot = '',
  extraFiles = [],
  extraPriority = '',
  extraType = '',
  extraEstimate = null,
) {
  const raw = typeof text === 'string' ? text : '';
  if (raw.trim() === '') {
    return failure('BAD_REQUEST', '请提供待办内容，例如：新任务 写周报 #工作 @src/a.ts');
  }
  // Form-picker fallback: an explicit `!high` / `^bug` / `~30m` marker in the
  // text always wins, mirroring how `#分类` markers win over `body.project`.
  const fallbackPriority = typeof extraPriority === 'string' ? extraPriority : '';
  const fallbackType = typeof extraType === 'string' ? extraType : '';
  const estimateCheck = validateEstimate(extraEstimate);
  const fallbackEstimate = estimateCheck.ok ? estimateCheck.estimateMinutes : null;
  let knownFiles = new Set();
  if (fileIndex) {
    try {
      knownFiles = await fileIndex.knownFileSet(workspaceRoot);
    } catch {
      knownFiles = new Set();
    }
  }
  const { items, skipped } = parseQuickAdd(raw, { knownFiles });
  const inherited = Array.isArray(extraFiles)
    ? extraFiles.map((file) => normalizeFilePath(file)).filter((file) => file !== '')
    : [];
  /** @type {Todo[]} */
  const created = [];
  /** @type {QuickAddError[]} */
  const errors = [];
  for (const item of items) {
    const mergedFiles = [...new Set([...(item.files ?? []), ...inherited])].slice(0, MAX_FILES);
    /** @type {TodoResult} */
    const result = await store.create({
      title: item.title,
      project: item.project === '' ? undefined : item.project,
      files: mergedFiles,
      priority: (item.priority ?? '') !== '' ? item.priority : fallbackPriority,
      type: (item.type ?? '') !== '' ? item.type : fallbackType,
      estimateMinutes: item.estimateMinutes ?? fallbackEstimate ?? undefined,
    });
    if (result.ok === true) created.push(result.todo);
    else errors.push({ title: item.title, code: result.code, message: result.message });
  }
  return {
    ok: true,
    created,
    skipped,
    errors,
    parsed: items.length,
    workspaceRoot: fileIndex ? undefined : null,
  };
}

/**
 * Map the slash command's file attachments onto workspace-relative paths, so
 * `/todo 写周报` with a file attached (or `@`-mentioned through the composer)
 * records a usable reference. A name that is already a relative path wins;
 * otherwise the first indexed file with the same basename is used.
 *
 * @param {CommandInvocation} invocation
 * @param {FileIndex | null} fileIndex
 * @param {string} workspaceRoot
 * @returns {Promise<string[]>}
 */
export async function resolveCommandAttachmentFiles(invocation, fileIndex, workspaceRoot) {
  const blocks = Array.isArray(invocation?.attachments) ? invocation.attachments : [];
  const names = blocks
    .filter((block) => block && block.type === 'file' && block.attachment && typeof block.attachment.name === 'string')
    .map((block) => block.attachment.name);
  if (names.length === 0 || !fileIndex) return [];
  let known = new Set();
  try {
    known = await fileIndex.knownFileSet(workspaceRoot);
  } catch {
    known = new Set();
  }
  const resolved = [];
  for (const name of names) {
    const normalized = normalizeFilePath(name);
    if (normalized !== '' && known.has(normalized)) {
      if (!resolved.includes(normalized)) resolved.push(normalized);
      continue;
    }
    const base = String(name).split(/[\\/]/).pop() ?? '';
    const match = [...known].find((file) => (file.split('/').pop() ?? '') === base);
    if (match && !resolved.includes(match)) resolved.push(match);
  }
  return resolved.slice(0, MAX_FILES);
}

/**
 * `｜预计 30 分`; '' when the todo has no estimate (never "0 分钟").
 *
 * @param {Todo} todo
 * @returns {string}
 */
function estimateSuffix(todo) {
  const minutes = todo?.estimateMinutes;
  if (typeof minutes !== 'number' || !Number.isFinite(minutes)) return '';
  return `｜预计 ${minutes} 分`;
}

const STATUS_LABEL = { pending: '未完成', completed: '已完成' };

/**
 * Render one result envelope as the model-facing text.
 *
 * @param {string} action
 * @param {TodoResult} value
 * @returns {string}
 */
export function renderTodoResult(action, value) {
  if (!value || value.ok !== true) {
    const code = value?.code ?? value?.error?.code ?? 'INTERNAL';
    const message = value?.message ?? value?.error?.message ?? '未知错误';
    return `操作失败（${code}）：${message}`;
  }
  const notices = Array.isArray(value.notices) && value.notices.length > 0
    ? `\n提示：${value.notices.join('；')}`
    : '';
  if (action === 'list') {
    const lines = [
      `待办时间日志（共 ${value.stats.total} 条：未完成 ${value.stats.pending} / 已完成 ${value.stats.completed}`
      + `，另搁置 ${value.stats.archived ?? 0} 条）`
      + `，筛选=${value.filter}，排序=${value.sortBy} ${value.direction}，时间格式 ${TIME_FORMAT}`,
    ];
    if (value.todos.length === 0) {
      lines.push('（没有符合条件的待办）');
    }
    if (Array.isArray(value.projects) && value.projects.length > 0) {
      lines.push(
        '分类：' + value.projects
          .map((group) => `${group.name === '' ? '未分类' : group.name}(${group.count})`)
          .join(' / '),
      );
    }
    for (const todo of value.todos) {
      const status = STATUS_LABEL[todo.status] ?? todo.status;
      const completed = todo.completedAt === null
        ? EMPTY_TIME
        : formatLocalDateTime(todo.completedAt);
      lines.push(
        `- [${status}] ${priorityTag(todo)}${projectTag(todo)}${todo.title}｜创建 ${formatLocalDateTime(todo.createdAt)}｜完成 ${completed}${fileSuffix(todo)}｜id ${todo.id}`,
      );
    }
    return lines.join('\n') + notices;
  }
  if (action === 'delete') {
    return `已删除待办 ${value.deleted}${notices}`;
  }
  if (action === 'quick_add') {
    const lines = [];
    const created = Array.isArray(value.created) ? value.created : [];
    lines.push(`已添加 ${created.length} 条待办：`);
    for (const todo of created) {
      const status = STATUS_LABEL[todo.status] ?? todo.status;
      const files = Array.isArray(todo.files) && todo.files.length > 0
        ? `｜文件 ${todo.files.join('、')}`
        : '';
      lines.push(
        `- [${status}] ${priorityTag(todo)}${projectTag(todo)}${todo.title}｜创建 ${formatLocalDateTime(todo.createdAt)}${files}｜id ${todo.id}`,
      );
    }
    for (const skip of Array.isArray(value.skipped) ? value.skipped : []) {
      lines.push(`- 跳过「${skip.line}」（${skip.reason === 'NO_CONTENT' ? '没有可用的标题内容' : skip.reason}）`);
    }
    for (const error of Array.isArray(value.errors) ? value.errors : []) {
      lines.push(`- 失败「${error.title}」（${error.code}）：${error.message}`);
    }
    if (created.length === 0) {
      return '没有解析出可添加的待办。示例：新任务 写周报 #工作 @src/auth/login.ts；买牛奶 @生活';
    }
    return lines.join('\n');
  }
  if (action === 'health') {
    return `待办时间日志运行中：${value.count} 条待办，数据文件 ${value.dataFile}${notices}`;
  }
  if (value.todo) {
    const todo = value.todo;
    const status = STATUS_LABEL[todo.status] ?? todo.status;
    const completed = todo.completedAt === null
      ? EMPTY_TIME
      : formatLocalDateTime(todo.completedAt);
    return (
      `[${status}] ${priorityTag(todo)}${projectTag(todo)}${todo.title}｜创建 ${formatLocalDateTime(todo.createdAt)}`
      + `｜完成 ${completed}${fileSuffix(todo)}｜id ${todo.id}${estimateSuffix(todo)}`
      + notices
    );
  }
  return JSON.stringify(value) + notices;
}

/**
 * Build the single agent tool definition shared by every action.
 *
 * @param {TodoStore} store
 * @param {FileIndex | null} [fileIndex]
 * @param {() => string} [getWorkspaceRoot]
 * @returns {object}
 */
export function createTodoTool(store, fileIndex = null, getWorkspaceRoot = () => '') {
  return {
    name: TOOL_NAME,
    description:
      '待办时间日志：查看、新增、完成、取消完成、搁置/取回、编辑、删除待办，并返回每个待办的创建时间与完成时间'
      + '（本地时间 YYYY-MM-DD HH:mm:ss；未完成时完成时间为 "-"）。'
      + '支持项目分类（project，留空为「未分类」）、优先级（priority：high/medium/low，空串为未设置）、'
      + '类型（type：bug/feature/improvement/question/chore/other，空串为未设置）、'
      + '预计用时（estimateMinutes，分钟，1-1440，null 表示未填）'
      + '与工作区文件引用（files，工作区相对路径数组）：'
      + 'create/update 可带 project、priority、type、estimateMinutes 与 files，list 可用 project 过滤；只给 files 不给 project 时，'
      + '分类自动取第一个文件所在目录。'
      + '用户说「新任务/加个待办/记一下 …」这类自然语言时，优先用 action=quick_add 并把原话放进 text，'
      + '它会按 #分类、@文件、!high/!medium/!low（或 !高/!中/!低）、^bug/^feature/…（或 ^缺陷/^新功能/…、类型：bug）、'
      + '~30m/~2h（或 预计30分、预计：2小时）规则解析（与界面「对话录入」同一实现）。'
      + 'action=list 支持 filter(全部/未完成/已完成/已搁置)、'
      + 'sortBy(createdAt/completedAt/updatedAt/title/project/priority/estimateMinutes)、direction(asc/desc)。',
    parameters: {
      type: 'object',
      additionalProperties: false,
      required: ['action'],
      properties: {
        action: {
          type: 'string',
          enum: ACTIONS.slice(),
          description: 'list=列表，get=单条详情，create=新建，quick_add=用自然语言批量新建，complete=标记完成，uncomplete=取消完成，archive=搁置（暂时不做了，不删除也不算完成），unarchive=从搁置清单取回，update=编辑标题/分类/类型/文件/优先级/预计用时，delete=删除，health=运行状态',
        },
        id: { type: 'string', description: '待办 id；get/complete/uncomplete/archive/unarchive/update/delete 必填' },
        title: { type: 'string', description: '待办标题（1-200 字符）；create 必填，update 可选（只改分类/优先级/类型/预计用时时可省略）' },
        project: {
          type: 'string',
          description: '项目分类（0-40 字符）；create/update 可选，留空表示未分类；list 时用于按分类过滤（传空串表示只看未分类）',
        },
        priority: {
          type: 'string',
          enum: PRIORITY_VALUES.slice(),
          description: '优先级：high（高）/medium（中）/low（低），空串表示未设置（默认）；create/update 可选，update 传空串可显式清除',
        },
        type: {
          type: 'string',
          enum: TYPE_VALUES.slice(),
          description: '类型：bug（缺陷）/feature（新功能）/improvement（改进）/question（疑问）/chore（杂项）/other（其他），空串表示未设置（默认）；create/update 可选，update 传空串可显式清除',
        },
        estimateMinutes: {
          type: 'integer',
          minimum: 1,
          maximum: MAX_ESTIMATE_MINUTES,
          description: `预计用时（分钟，1-${MAX_ESTIMATE_MINUTES}）；create/update 可选，null 表示未填、update 传 null 可清空；null 不会被显示成 0`,
        },
        files: {
          type: 'array',
          items: { type: 'string' },
          description: `工作区相对文件路径（最多 ${MAX_FILES} 个，例如 "src/auth/login.ts"）；create/update 可选。只给 files 不给 project 时，分类自动取第一个文件所在目录`,
        },
        text: {
          type: 'string',
          description: 'quick_add 专用：自然语言原话，例如「新任务 写周报 #工作 !high ^feature ~30m @src/auth/login.ts；买牛奶 @生活」；换行或；分隔多条，#分类、@文件、@分类、!high/!medium/!low（或 !高/!中/!低）、^bug/^feature/…（或 ^缺陷/^新功能/…、类型：bug）、~30m/~2h（或 预计30分、预计：2小时）自动识别',
        },
        filter: {
          type: 'string',
          enum: FILTERS.slice(),
          description: 'list 筛选：all（默认，只含未搁置的未完成+已完成）/pending/completed/archived（搁置清单）',
        },
        sortBy: {
          type: 'string',
          enum: SORT_FIELDS.slice(),
          description: 'list 排序字段，默认 createdAt；project 会按分类名分组（未分类最后）；priority 按 high>medium>low 排序（未设置最后，升降序都如此）；estimateMinutes 按预计用时排序（未填最后，升降序都如此）',
        },
        direction: {
          type: 'string',
          enum: ['asc', 'desc'],
          description: 'list 排序方向，默认 desc（新的在前）',
        },
      },
    },
    output: {
      schema: {
        type: 'object',
        properties: {
          ok: { type: 'boolean' },
          action: { type: 'string' },
          stats: {
            type: 'object',
            properties: {
              total: { type: 'integer' },
              pending: { type: 'integer' },
              completed: { type: 'integer' },
              archived: { type: 'integer' },
            },
          },
          projects: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                count: { type: 'integer' },
                pending: { type: 'integer' },
                completed: { type: 'integer' },
              },
            },
          },
          todos: { type: 'array', items: { type: 'object' } },
          todo: { type: 'object' },
          deleted: { type: 'string' },
          created: { type: 'array', items: { type: 'object' } },
          skipped: {
            type: 'array',
            items: {
              type: 'object',
              properties: { line: { type: 'string' }, reason: { type: 'string' } },
            },
          },
          errors: { type: 'array', items: { type: 'object' } },
          notices: { type: 'array', items: { type: 'string' } },
          code: { type: 'string' },
          message: { type: 'string' },
        },
      },
      render(args, value) {
        const action = typeof args?.action === 'string' ? args.action : 'list';
        return [{ type: 'text', text: renderTodoResult(action, value) }];
      },
    },
    /**
     * @param {TodoActionPayload} [rawArgs]
     * @returns {Promise<TodoResult & { action: string }>}
     */
    async execute(rawArgs) {
      /** @type {TodoActionPayload} */
      const args = rawArgs && typeof rawArgs === 'object' ? rawArgs : {};
      const action = typeof args.action === 'string' ? args.action : '';
      try {
        if (action === 'quick_add') {
          // estimateMinutes 与 priority / type 一样是「表单选择器兜底值」：行内 ~30m 标记优先。
          const quick = await runQuickAdd(store, fileIndex, args.text ?? args.title ?? '', getWorkspaceRoot(), [], args.priority, args.type, args.estimateMinutes);
          if (quick.ok !== true) {
            return { action, ok: false, error: { code: quick.code, message: quick.message } };
          }
          return {
            action,
            ok: true,
            parsed: quick.parsed,
            created: quick.created.map(decorateTodo),
            skipped: quick.skipped,
            errors: quick.errors,
          };
        }
        const result = await executeTodoAction(store, action, args);
        if (result.ok === true && Array.isArray(result.todos)) {
          return { action, ...result, todos: result.todos.map(decorateTodo) };
        }
        if (result.ok === true && result.todo) {
          return { action, ...result, todo: decorateTodo(result.todo) };
        }
        if (result.ok === true) return { action, ...result };
        return { action, ok: false, error: { code: result.code, message: result.message } };
      } catch (error) {
        return {
          action,
          ok: false,
          error: { code: 'INTERNAL', message: error?.message ?? String(error) },
        };
      }
    },
  };
}

/**
 * Map a result code onto the HTTP status the panel expects.
 *
 * @param {string} [code]
 * @returns {number}
 */
function httpStatusForCode(code) {
  switch (code) {
    case 'BAD_REQUEST':
    case 'TITLE_REQUIRED':
    case 'TITLE_TOO_LONG':
    case 'PROJECT_INVALID':
    case 'PROJECT_TOO_LONG':
    case 'PRIORITY_INVALID':
    case 'TYPE_INVALID':
    case 'ESTIMATE_INVALID':
    case 'ARCHIVE_INVALID':
    case 'FILES_INVALID':
    case 'TOO_MANY_FILES':
    case 'IMPORT_EMPTY':
    case 'IMPORT_INVALID':
    case 'IMPORT_FORMAT_UNSUPPORTED':
    case 'IMPORT_VERSION_UNSUPPORTED':
    case 'BACKUP_INVALID':
    case 'SETTINGS_INVALID':
    case 'CREATED_AT_INVALID':
    case 'COMPLETED_AT_INVALID':
    case 'SESSION_REQUIRED':
      return 400;
    case 'PAYLOAD_TOO_LARGE':
      return 413;
    case 'NOT_FOUND':
      return 404;
    case 'ALREADY_COMPLETED':
    case 'ALREADY_PENDING':
    case 'ALREADY_ARCHIVED':
    case 'NOT_ARCHIVED':
    case 'TOO_MANY_TODOS':
      return 409;
    case 'PERSIST_FAILED':
    case 'IMPORT_FAILED':
    case 'BACKUP_FAILED':
    case 'SETTINGS_WRITE_FAILED':
    case 'EXTRACT_REQUEST_FAILED':
    case 'EXTRACT_STATE_FAILED':
      return 500;
    case 'SESSION_UNAVAILABLE':
    case 'SESSION_EMPTY':
    case 'EXTRACT_RESPONSE_INVALID':
    case 'EXTRACT_RESPONSE_SHAPE':
      // The request was well formed but this session cannot be extracted from;
      // 422 keeps it distinct from a client mistake (400) and an outage (5xx).
      return 422;
    case 'SETTINGS_UNAVAILABLE':
    case 'LLM_UNAVAILABLE':
    case 'EXTRACT_UNAVAILABLE':
    case 'MODEL_UNAVAILABLE':
      return 501;
    default:
      return 500;
  }
}

/**
 * Send one JSON envelope and end the response.
 *
 * @param {import('node:http').ServerResponse} res
 * @param {number} status
 * @param {any} payload  a JSON-serialisable response envelope
 * @returns {void}
 */
function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.statusCode = status;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  res.end(body);
}

/**
 * Read and parse a JSON request body (an empty body means `{}`).
 *
 * @param {import('node:http').IncomingMessage} req
 * @param {number} [limit]  maximum accepted byte size (import allows more)
 * @returns {Promise<Record<string, any>>}
 */
function readJsonBody(req, limit = MAX_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let failed = false;
    req.on('data', (chunk) => {
      if (failed) return;
      size += chunk.length;
      if (size > limit) {
        if (!failed) {
          failed = true;
          reject(Object.assign(new Error('请求体过大'), { code: 'PAYLOAD_TOO_LARGE' }));
        }
        // Keep draining (and discarding) the rest of the upload so the client
        // can read the 413 instead of seeing a connection reset.
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (failed) return;
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      const text = Buffer.concat(chunks).toString('utf8').trim();
      if (text === '') {
        resolve({});
        return;
      }
      try {
        const parsed = JSON.parse(text);
        if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
          reject(Object.assign(new Error('请求体必须是 JSON 对象'), { code: 'BAD_REQUEST' }));
          return;
        }
        resolve(parsed);
      } catch {
        reject(Object.assign(new Error('请求体不是合法 JSON'), { code: 'BAD_REQUEST' }));
      }
    });
    req.on('error', reject);
  });
}

/**
 * HTTP front door for the Web UI. Mounted as a `prefix` route, so every request
 * whose path starts with ROUTE_PREFIX lands here; the suffix selects the action.
 *
 * @param {TodoStore} store
 * @param {HttpHandlerOptions} [options]
 * @returns {(req: import('node:http').IncomingMessage, res: import('node:http').ServerResponse) => Promise<void>}
 */
export function createHttpHandler(store, options = {}) {
  const fileIndex = options.fileIndex ?? null;
  const getWorkspaceRoot = typeof options.getWorkspaceRoot === 'function'
    ? options.getWorkspaceRoot
    : () => (typeof options.workspaceRoot === 'string' ? options.workspaceRoot : '');
  const listWorkspaces = typeof options.listWorkspaces === 'function'
    ? options.listWorkspaces
    : () => [{ path: getWorkspaceRoot(), title: '', source: 'default' }];
  /**
   * Host admission check, supplied by `apply()` from the composition's
   * `connection` service. It returns the HTTP status that rejects the request
   * (`401`/`403`) or a falsy value when the caller is an authenticated Peer.
   * Omitting it (tests that drive the handler directly) admits every request.
   *
   * @type {((req: import('node:http').IncomingMessage) => number | undefined | null) | null}
   */
  const authorize = typeof options.authorize === 'function' ? options.authorize : null;
  /**
   * Preference store for the Web UI (`settings.json` next to the data file).
   * Optional: tests that drive the handler without preferences get a 501 from
   * the settings routes instead of a crash.
   *
   * @type {ReturnType<typeof createSettingsStore> | null}
   */
  const settingsStore = options.settingsStore ?? null;
  /**
   * Conversation extraction runner. Supplied by `apply()`, which owns the `ctx`
   * that the runner needs for the model and session services. Tests inject their
   * own so the route contract is verifiable without a Host.
   *
   * @type {((sessionId: string, settings: object) => Promise<ExtractResult>) | null}
   */
  const extractRunner = typeof options.extractRunner === 'function' ? options.extractRunner : null;
  /**
   * Probe for "which model would an extraction use right now". Optional for the
   * same reason as `extractRunner`.
   *
   * @type {((preferences: object) => { ok: boolean, provider?: string, model?: string, source?: string, code?: string, message?: string }) | null}
   */
  const extractModelProbe = typeof options.extractModelProbe === 'function' ? options.extractModelProbe : null;
  /**
   * Token ledger for extraction runs. Optional for the same reason as the runner:
   * a Host without it simply reports no usage instead of failing.
   *
   * @type {{ read: () => Promise<{ runs: number, inputTokens: number, outputTokens: number }>, record: (delta: object) => Promise<object>, reset: () => Promise<object> } | null}
   */
  const usageStore = options.usageStore ?? null;
  const resolveRequestRoot = (requested) => {
    const candidates = listWorkspaces();
    if (typeof requested !== 'string' || requested.trim() === '') {
      return { root: candidates[0]?.path ?? getWorkspaceRoot(), candidates, error: null };
    }
    let resolvedRequested;
    try {
      resolvedRequested = path.resolve(requested.trim());
    } catch {
      return { root: '', candidates, error: '无效的工作区路径' };
    }
    const normalizeForCompare = (value) => (process.platform === 'win32' ? value.toLowerCase() : value);
    const match = candidates.find(
      (candidate) => normalizeForCompare(path.resolve(candidate.path)) === normalizeForCompare(resolvedRequested),
    );
    if (!match) return { root: '', candidates, error: `未知的工作区：${requested}` };
    return { root: match.path, candidates, error: null };
  };
  /**
   * @param {import('node:http').IncomingMessage} req
   * @param {import('node:http').ServerResponse} res
   * @param {{ principal?: { kind?: string } } | undefined} [peer]
   *   Admitted Peer handed over by `webServer` since DSH 0.2.3 (the route
   *   declares `auth: 'required'`, so a Peer means the Host already admitted
   *   this request). Absent on older carriers, which do no per-route admission.
   */
  return async function handler(req, res, peer) {
    // Authenticate before touching any data: the routes below read and write
    // the todo file and enumerate the workspace and live sessions, so they must
    // stay behind the host's Host/Origin fence and login-token cookie.
    //
    // From DSH 0.2.3 the carrier owns this decision: the route is registered
    // with `auth: 'required'`, so the Host resolves a Peer (cookie, Host and
    // Origin fences, login exchange) before calling us and answers 401/403/503
    // itself otherwise. Re-checking here would fail every admitted request,
    // because `connection.requestRejection()` no longer exists.
    if (peer === undefined && authorize) {
      let rejection;
      try {
        rejection = authorize(req);
      } catch {
        rejection = 403;
      }
      if (rejection) {
        sendJson(res, rejection === 401 ? 401 : 403, {
          ok: false,
          error: {
            code: rejection === 401 ? 'UNAUTHORIZED' : 'FORBIDDEN',
            message: '请求未经 DSH 宿主认证（connection.requestRejection）',
          },
        });
        return;
      }
    }
    let url;
    try {
      url = new URL(req.url ?? '/', 'http://127.0.0.1');
    } catch {
      sendJson(res, 400, { ok: false, error: { code: 'BAD_REQUEST', message: '无效的请求路径' } });
      return;
    }
    let suffix = url.pathname.startsWith(ROUTE_PREFIX)
      ? url.pathname.slice(ROUTE_PREFIX.length)
      : url.pathname;
    if (suffix === '' || suffix === '/') suffix = '/health';

    const method = (req.method ?? 'GET').toUpperCase();
    try {
      if (method === 'GET' || method === 'HEAD') {
        if (suffix === '/health') {
          const health = await executeTodoAction(store, 'health');
          sendJson(res, 200, {
          ok: true,
          value: { ...health, routePrefix: ROUTE_PREFIX, workspaceRoot: getWorkspaceRoot() },
        });
          return;
        }
        sendJson(res, 405, {
          ok: false,
          error: { code: 'METHOD_NOT_ALLOWED', message: '该接口仅支持 POST' },
        });
        return;
      }
      if (method !== 'POST') {
        sendJson(res, 405, {
          ok: false,
          error: { code: 'METHOD_NOT_ALLOWED', message: '该接口仅支持 POST' },
        });
        return;
      }

      const action = suffix.replace(/^\/+/, '');
      if (action === '' || action === 'health') {
        const health = await executeTodoAction(store, 'health');
        sendJson(res, 200, {
          ok: true,
          value: { ...health, routePrefix: ROUTE_PREFIX, workspaceRoot: getWorkspaceRoot() },
        });
        return;
      }
      const EXTRA_PATHS = [
        'quick-add',
        'quick_add',
        'files',
        'workspaces',
        'projects',
        'export',
        'import',
        'restore',
        'settings',
        'settings/update',
        'extract',
        'extract/state',
        'extract/usage/reset',
      ];
      if (!CRUD_ACTIONS.includes(action) && !EXTRA_PATHS.includes(action)) {
        sendJson(res, 404, {
          ok: false,
          error: {
            code: 'NOT_FOUND',
            message: `未知接口：${action}；可用接口：${[...CRUD_ACTIONS, ...EXTRA_PATHS].join(', ')}`,
          },
        });
        return;
      }

      const body = await readJsonBody(
        req,
        action === 'import' ? MAX_IMPORT_BODY_BYTES : MAX_BODY_BYTES,
      );

      if (action === 'workspaces') {
        const candidates = listWorkspaces();
        sendJson(res, 200, {
          ok: true,
          value: {
            active: candidates[0]?.path ?? getWorkspaceRoot(),
            workspaces: candidates.map((candidate) => ({
              path: candidate.path,
              title: candidate.title,
              source: candidate.source,
            })),
          },
        });
        return;
      }

      // Client preferences (`settings.json`): read on every page load, written by
      // the Settings → General switch. Kept apart from the todo routes so a
      // preference write can never touch todo data.
      if (action === 'settings' || action === 'settings/update') {
        if (settingsStore === null) {
          sendJson(res, 501, {
            ok: false,
            error: { code: 'SETTINGS_UNAVAILABLE', message: '当前环境没有设置存储' },
          });
          return;
        }
        if (action === 'settings') {
          sendJson(res, 200, { ok: true, value: await settingsStore.read() });
          return;
        }
        const updated = await settingsStore.update(body);
        if (updated.ok !== true) {
          sendJson(res, httpStatusForCode(updated.code), {
            ok: false,
            error: { code: updated.code, message: updated.message },
          });
          return;
        }
        sendJson(res, 200, { ok: true, value: updated.settings });
        return;
      }

      if (action === 'extract/state') {
        // Read-only capability probe for the settings card: whether extraction can
        // run at all, and WHICH model it would use. The panel must display the
        // model, so this answers even when the current preference follows the
        // Host default (the panel would otherwise have nothing to show).
        if (extractModelProbe === null) {
          sendJson(res, 501, {
            ok: false,
            error: { code: 'EXTRACT_UNAVAILABLE', message: '当前环境没有接线对话提取' },
          });
          return;
        }
        const preferences = settingsStore === null ? null : await settingsStore.read();
        let resolved;
        try {
          resolved = extractModelProbe(preferences);
        } catch (error) {
          sendJson(res, 500, {
            ok: false,
            error: { code: 'EXTRACT_STATE_FAILED', message: error instanceof Error ? error.message : String(error) },
          });
          return;
        }
        // Cumulative ledger: the card shows "this run" and "all runs", so the
        // read must not depend on the run that just happened.
        const usageTotal = usageStore === null ? null : await usageStore.read();
        sendJson(res, 200, {
          ok: true,
          value: {
            available: resolved.ok === true,
            code: resolved.code ?? '',
            message: resolved.message ?? '',
            provider: resolved.provider ?? '',
            model: resolved.model ?? '',
            source: resolved.source ?? '',
            // The raw preference is returned so the card can show "跟随默认" vs.
            // "已指定" without a second round trip.
            setting: preferences === null ? '' : preferences.extractModel,
            auto: preferences === null ? false : preferences.extractAuto,
            preferencesAvailable: preferences !== null,
            usageTotal,
          },
        });
        return;
      }

      if (action === 'extract/usage/reset') {
        // 「清零」是用户对自己账本的操作，不是对数据文件的操作：只重置累计用量。
        if (usageStore === null || typeof usageStore.reset !== 'function') {
          sendJson(res, 501, {
            ok: false,
            error: { code: 'USAGE_UNAVAILABLE', message: '当前环境没有用量存储' },
          });
          return;
        }
        const reset = await usageStore.reset();
        if (reset.ok !== true) {
          sendJson(res, httpStatusForCode(reset.code), {
            ok: false,
            error: { code: reset.code, message: reset.message },
          });
          return;
        }
        sendJson(res, 200, { ok: true, value: { usageTotal: await usageStore.read() } });
        return;
      }

      if (action === 'extract') {
        // Manual, on-demand extraction: exactly one full-context request, and the
        // only path that runs while the automatic switch is off.
        if (extractRunner === null) {
          sendJson(res, 501, {
            ok: false,
            error: { code: 'EXTRACT_UNAVAILABLE', message: '当前环境没有接线对话提取' },
          });
          return;
        }
        if (settingsStore === null) {
          sendJson(res, 501, {
            ok: false,
            error: { code: 'SETTINGS_UNAVAILABLE', message: '当前环境没有设置存储' },
          });
          return;
        }
        const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : '';
        if (sessionId === '') {
          sendJson(res, 400, {
            ok: false,
            error: { code: 'SESSION_REQUIRED', message: '缺少会话 id，无法确定从哪段对话提取' },
          });
          return;
        }
        const preferences = await settingsStore.read();
        const result = await extractRunner(sessionId, preferences);
        if (result.ok !== true) {
          const failedTotal = usageStore === null ? null : await usageStore.read();
          sendJson(res, httpStatusForCode(result.code), {
            ok: false,
            error: {
              code: result.code,
              message: result.message,
              raw: result.raw,
              // A failed run still spent tokens; report what it cost.
              usage: result.usage ?? null,
              usageTotal: result.usageTotal ?? failedTotal,
            },
          });
          return;
        }
        sendJson(res, 200, {
          ok: true,
          value: {
            provider: result.provider,
            model: result.model,
            modelSource: result.modelSource,
            project: result.project ?? '',
            created: (result.created ?? []).map(decorateTodo),
            createdCount: (result.created ?? []).length,
            duplicates: result.duplicates ?? 0,
            rejected: result.rejected ?? 0,
            truncated: result.truncated === true,
            transcriptTruncated: result.transcriptTruncated === true,
            errors: result.errors ?? [],
            // Both figures are returned: "this run" answers "what did that cost",
            // the total answers "what has this feature cost me so far".
            usage: result.usage ?? null,
            usageTotal: result.usageTotal ?? (usageStore === null ? null : await usageStore.read()),
            summary: renderExtractSummary(result),
          },
        });
        return;
      }

      if (action === 'projects') {
        const selected = resolveRequestRoot(body.workspace);
        if (selected.error !== null) {
          sendJson(res, 400, { ok: false, error: { code: 'WORKSPACE_UNKNOWN', message: selected.error } });
          return;
        }
        const summary = await store.projectSummary();
        let folders = [];
        if (fileIndex !== null) {
          try {
            folders = await fileIndex.listDirectories({ root: selected.root });
          } catch {
            folders = [];
          }
        }
        sendJson(res, 200, {
          ok: true,
          value: {
            workspace: selected.root,
            suggestions: buildProjectSuggestions({
              used: summary.projects ?? [],
              workspaces: listWorkspaces(),
              folders,
            }),
          },
        });
        return;
      }

      if (action === 'quick-add' || action === 'quick_add') {
        const selected = resolveRequestRoot(body.workspace);
        if (selected.error !== null) {
          sendJson(res, 400, { ok: false, error: { code: 'WORKSPACE_UNKNOWN', message: selected.error } });
          return;
        }
        const quick = await runQuickAdd(
          store,
          fileIndex,
          body.text ?? '',
          selected.root,
          [],
          body.priority,
          body.type,
          body.estimateMinutes,
        );
        if (quick.ok !== true) {
          sendJson(res, httpStatusForCode(quick.code), {
            ok: false,
            error: { code: quick.code, message: quick.message },
          });
          return;
        }
        sendJson(res, 200, {
          ok: true,
          value: {
            parsed: quick.parsed,
            created: quick.created.map(decorateTodo),
            skipped: quick.skipped,
            errors: quick.errors,
          },
        });
        return;
      }
      if (action === 'files') {
        if (fileIndex === null) {
          sendJson(res, 501, {
            ok: false,
            error: { code: 'FILES_UNAVAILABLE', message: '当前环境没有可用的文件服务，无法枚举工作区文件' },
          });
          return;
        }
        const selected = resolveRequestRoot(body.workspace);
        if (selected.error !== null) {
          sendJson(res, 400, { ok: false, error: { code: 'WORKSPACE_UNKNOWN', message: selected.error } });
          return;
        }
        let listing;
        try {
          listing = await fileIndex.list({ ...body, root: selected.root });
        } catch (error) {
          // No `fs` service (or a failing backend) means the feature is simply
          // unavailable here; the panel shows its "no suggestions" state.
          sendJson(res, 501, {
            ok: false,
            error: {
              code: 'FILES_UNAVAILABLE',
              message: `当前环境无法枚举工作区文件：${error?.message ?? String(error)}`,
            },
          });
          return;
        }
        sendJson(res, 200, { ok: true, value: listing });
        return;
      }
      if (action === 'export') {
        const requested = body.format === undefined || body.format === null || body.format === ''
          ? 'json'
          : String(body.format).trim().toLowerCase();
        if (!EXPORT_FORMATS.includes(requested)) {
          sendJson(res, 400, {
            ok: false,
            error: { code: 'EXPORT_FORMAT_UNSUPPORTED', message: '只支持导出 JSON 或 CSV' },
          });
          return;
        }
        // Merge what other instances wrote before serializing: a download must
        // never be a stale snapshot. `snapshot()` (not `list`) is used because
        // `filter: 'all'` deliberately hides 搁置 items and an export must stay
        // lossless. A refresh failure here still exports what we have.
        const snapshot = await store.snapshot();
        const exported = exportTodoData(snapshot.todos ?? [], { format: requested });
        sendJson(res, 200, { ok: true, value: exported });
        return;
      }

      if (action === 'import') {
        const content = typeof body.content === 'string'
          ? body.content
          : (typeof body.text === 'string' ? body.text : '');
        if (content.trim() === '') {
          sendJson(res, 400, {
            ok: false,
            error: { code: 'IMPORT_EMPTY', message: '导入内容为空' },
          });
          return;
        }
        const parsed = parseImportText(content, { format: body.format });
        if (parsed.ok !== true) {
          sendJson(res, httpStatusForCode(parsed.code), {
            ok: false,
            error: { code: parsed.code, message: parsed.message },
          });
          return;
        }
        const mode = IMPORT_MODES.includes(body.mode) ? body.mode : 'merge';
        const dryRun = body.dryRun === true;
        const result = await store.importTodos(parsed.records, { mode, dryRun });
        if (result.ok !== true) {
          sendJson(res, httpStatusForCode(result.code), {
            ok: false,
            error: { code: result.code, message: result.message },
          });
          return;
        }
        sendJson(res, 200, {
          ok: true,
          value: {
            format: parsed.format,
            mode,
            dryRun,
            rowCount: parsed.rowCount,
            summary: result.summary,
            invalid: parsed.invalid,
            invalidCount: parsed.invalidCount,
            notices: [...(parsed.notices ?? []), ...(result.notices ?? [])],
            backup: result.backup ?? null,
            persisted: result.persisted !== false,
          },
        });
        return;
      }

      if (action === 'restore') {
        const result = await store.restoreBackup(body.file);
        if (result.ok !== true) {
          sendJson(res, httpStatusForCode(result.code), {
            ok: false,
            error: { code: result.code, message: result.message },
          });
          return;
        }
        sendJson(res, 200, {
          ok: true,
          value: {
            restored: result.restored,
            dropped: result.dropped,
            backup: result.backup ?? null,
            notices: result.notices ?? [],
            persisted: result.persisted !== false,
          },
        });
        return;
      }

      const result = await executeTodoAction(store, action, body);
      if (result.ok === false) {
        sendJson(res, httpStatusForCode(result.code), {
          ok: false,
          error: { code: result.code, message: result.message },
        });
        return;
      }
      const { ok: _ok, ...value } = result;
      sendJson(res, 200, { ok: true, value });
    } catch (error) {
      const code = error?.code === 'BAD_REQUEST'
        ? 'BAD_REQUEST'
        : error?.code === 'PAYLOAD_TOO_LARGE' ? 'PAYLOAD_TOO_LARGE' : 'INTERNAL';
      const message = error?.message ?? String(error);
      sendJson(res, httpStatusForCode(code), { ok: false, error: { code, message } });
    }
  };
}

/**
 * Mount `setup` against the given services.
 *
 * TODO(cordis-version): `ctx.inject(names, callback)` is the documented way to
 * observe an optional service (and its later removal). The direct fallback keeps
 * the plugin working on a Cordis build without it, at the cost of not observing
 * a service mounted after activation.
 *
 * @param {PluginContext} ctx
 * @param {string[]} dependencies
 * @param {(scope: PluginContext) => void} setup
 */
function mountOn(ctx, dependencies, setup) {
  if (typeof ctx.inject === 'function') {
    ctx.inject(dependencies, (scope) => {
      setup(scope);
    });
    return;
  }
  if (dependencies.every((dependency) => typeof ctx.get === 'function' && ctx.get(dependency) !== undefined)) {
    setup(ctx);
  }
}

/**
 * Mount the plugin against the given services.
 *
 * @param {PluginContext} ctx
 * @param {PluginConfig} [config]
 */
export function apply(ctx, config = {}) {
  const logger = createLogger(ctx);
  const dataFile = resolveDataFile(config);
  const store = new TodoStore({ dataFile, logger });
  // Client preferences live next to the todo data file so both halves resolve
  // the same path even when `config.dataFile` points elsewhere.
  const settingsFile = resolveSettingsFile(dataFile);
  const settingsStore = createSettingsStore({ file: settingsFile, logger });
  // Resolved lazily: the workspace registry can still be bootstrapping at
  // activation time, and the panel should follow the workspace the user has open.
  const getWorkspaceRoot = () => resolveWorkspaceRoot(ctx, config);
  logger.info(`data file: ${dataFile}`);
  logger.info(`settings file: ${settingsFile}`);
  logger.info(`workspace root: ${getWorkspaceRoot()}`);

  /**
   * File index over the Harness `fs` service. The service is read lazily so a
   * profile without `fs` still loads the plugin (the UI then gets a 501 from
   * /files instead of a broken panel).
   */
  const fileIndex = createFileIndex({
    getRoot: getWorkspaceRoot,
    fsService: {
      resolve: (targetPath, options) => {
        const fsService = ctx.get('fs');
        if (!fsService) throw new Error('fs service unavailable');
        return fsService.resolve(targetPath, options);
      },
      listDir: (target, signal) => {
        const fsService = ctx.get('fs');
        if (!fsService) throw new Error('fs service unavailable');
        return fsService.listDir(target, signal);
      },
    },
    logger,
  });

  ctx.effect(() => {
    store.load().then(
      (result) => {
        for (const notice of result.notices ?? []) logger.warn(notice);
        logger.info(`loaded ${store.size} todo(s)`);
      },
      (error) => logger.error('load failed', error),
    );
    return () => {
      store.dispose().catch(() => {});
    };
  });

  /**
   * Automatic-mode circuit breaker. One breaker per activation: a provider that
   * keeps failing must stop costing a full-context request per turn.
   */
  const extractBreaker = createExtractBreaker(AUTO_FAILURE_LIMIT);

  /**
   * Token ledger shared by every run (manual and automatic) of this activation,
   * persisting next to the todo data file so the cumulative figure survives a
   * restart. Failures are non-fatal by design: see `recordUsage()`.
   */
  const usageStore = createUsageStore({ file: resolveUsageFile(dataFile), logger });

  /**
   * Run one extraction for a Session and log the outcome. Never throws: both
   * callers are fire-and-forget relative to the turn that triggered them.
   *
   * @param {string} sessionId
   * @returns {Promise<ExtractResult | null>}
   */
  const runExtractForSession = async (sessionId) => {
    let preferences;
    try {
      preferences = await settingsStore.read();
    } catch {
      return null;
    }
    try {
      const result = await runExtraction(ctx, store, { sessionId, settings: preferences, usageStore });
      if (result.ok !== true) {
        logger.warn(`extract failed (${result.code}): ${result.message}`);
        return result;
      }
      if (result.created.length > 0) {
        logger.info(`extracted ${result.created.length} todo(s) from ${sessionId} using ${result.provider}/${result.model}`);
      }
      return result;
    } catch (error) {
      logger.error('extract crashed', error);
      return null;
    }
  };

  /**
   * Automatic mode: one extraction after each completed turn, while the switch is
   * on. Hooked on `turn/end` (post-commit, fire-and-forget) so it never delays the
   * turn it reads: see docs/design/round18-chat-extract.md.
   */
  ctx.effect(() => {
    if (typeof ctx.on !== 'function') return () => {};
    return ctx.on('session/event', (session, event) => {
      if (event === null || typeof event !== 'object' || event.type !== 'turn/end') return;
      const sessionId = session && typeof session.id === 'string' ? session.id : '';
      if (sessionId === '') return;
      // Only completed turns carry meaningful evidence; an aborted turn usually
      // has nothing finished to record and would waste a request.
      const reason = event.data?.reason;
      if (reason && reason.kind !== 'completed') return;
      // Fire-and-forget: the turn's own settlement must not wait on extraction.
      void (async () => {
        const preferences = await settingsStore.read().catch(() => null);
        if (!preferences || preferences.extractAuto !== true) return;
        if (extractBreaker.allows() !== true) return;
        const result = await runExtractForSession(sessionId);
        if (result === null) {
          if (extractBreaker.fail()) {
            logger.warn('自动提取连续失败，已暂停本会话的自动提取（可在设置里关掉再打开以重试）');
          }
          return;
        }
        if (result.ok === true) {
          extractBreaker.succeed();
        } else if (extractBreaker.fail()) {
          logger.warn('自动提取连续失败，已暂停本会话的自动提取（可在设置里关掉再打开以重试）');
        }
      })();
    });
  });

  mountOn(ctx, ['webServer'], (scope) => {
    scope.effect(() => scope.webServer.register({
      kind: 'prefix',
      path: ROUTE_PREFIX,
      // Since DSH 0.2.3 the carrier decides admission per route and hands the
      // handler the admitted Peer. `required` is the documented default but is
      // stated so an older build that does not know the field still reads the
      // route as protected.
      auth: 'required',
      handler: createHttpHandler(store, {
      fileIndex,
      settingsStore,
      getWorkspaceRoot,
      listWorkspaces: () => listWorkspaceCandidates(ctx, config),
      // Extraction is wired here, not inside the handler, because only `apply()`
      // owns the `ctx` the model and session services live on. A Host without
      // them still serves the rest of the routes; `/extract` then answers 501.
      extractRunner: (sessionId, preferences) => runExtraction(ctx, store, { sessionId, settings: preferences, usageStore }),
      extractModelProbe: (preferences) => resolveHostExtractModel(ctx, preferences ?? {}),
      usageStore,
      // Fallback admission for a carrier that performs no per-route admission
      // (DSH 0.2.0–0.2.2): the composition's `connection` service owns the
      // Host/Origin fence and browser authentication. A missing or failing
      // service rejects the request instead of falling back to a weaker check.
      // DSH 0.2.3 removed `requestRejection()`; there the carrier already
      // answered, so this is never reached for an admitted request.
      authorize: (req) => {
        const connection = ctx.get('connection');
        if (!connection) return 403;
        if (typeof connection.requestRejection === 'function') {
          const rejection = connection.requestRejection(req);
          return rejection === undefined || rejection === null ? undefined : rejection;
        }
        if (typeof connection.admit === 'function') {
          // `admit()` reads the absolute target: the credential verifiers may
          // route on it, so build it from the Host header the fence checks.
          let target;
          try {
            target = new URL(req.url ?? '/', `http://${req.headers.host ?? '127.0.0.1'}`).href;
          } catch {
            target = req.url ?? '/';
          }
          const admission = connection.admit({
            headers: req.headers,
            method: req.method,
            url: target,
            socket: req.socket,
          });
          return admission && typeof admission.rejection === 'number' ? admission.rejection : undefined;
        }
        return 403;
      },
    }),
    }));
    logger.info(`routes mounted at ${ROUTE_PREFIX}`);
  });

  mountOn(ctx, ['tools'], (scope) => {
    scope.effect(() => scope.tools.register(createTodoTool(store, fileIndex, getWorkspaceRoot)));
    logger.info(`tool registered: ${TOOL_NAME}`);
  });

  mountOn(ctx, ['commands'], (scope) => {
    scope.effect(() => scope.commands.register({
      name: COMMAND_NAME,
      description: '添加待办到「待办时间日志」：/todo 修复登录 #工作 !high ^bug @src/auth/login.ts（换行或；分隔多条）',
      input: {
        hint: '待办内容：可写 #分类、!high/!medium/!low（或 !高/!中/!低）标记优先级、^bug/^feature/…（或 ^缺陷/^新功能/…、类型：bug）标记类型、文件路径（如 lib/store.js），也可直接附加文件；多条用换行或；分隔',
        attachments: true,
      },
      handler: async (invocation) => {
        const rawInput = String(invocation?.rawInput ?? '');
        // The host normally strips the command name; tolerate a full `/todo ...`
        // line in case a future transport passes it through unchanged.
        const text = rawInput.replace(/^\s*\/todo\s+/i, '');
        const attachmentFiles = await resolveCommandAttachmentFiles(invocation, fileIndex, getWorkspaceRoot());
        const quick = await runQuickAdd(store, fileIndex, text, getWorkspaceRoot(), attachmentFiles);
        if (quick.ok !== true) return { kind: 'error', text: quick.message };
        if (quick.created.length === 0) {
          const reason = quick.skipped[0]?.reason ?? 'NO_CONTENT';
          return { kind: 'error', text: `没有解析出待办内容（${reason}）。示例：/todo 写周报 #工作 @src/auth/login.ts` };
        }
        const lines = quick.created.map((todo) => {
          const project = todo.project ? `[${todo.project}] ` : '';
          const files = todo.files.length > 0 ? ` ｜文件 ${todo.files.join('、')}` : '';
          return `· ${priorityTag(todo)}${project}${todo.title}（创建 ${formatLocalDateTime(todo.createdAt)}）${files}`;
        });
        const failures = quick.errors.map((error) => `· 失败：${error.title}（${error.message}）`);
        const skipped = quick.skipped.map((skip) => `· 跳过：${skip.line}`);
        const summary = [`已添加 ${quick.created.length} 条待办`, ...lines, ...failures, ...skipped].join('\n');
        return { kind: 'success', text: summary };
      },
    }));
    logger.info(`command registered: /${COMMAND_NAME}`);
  });
}
