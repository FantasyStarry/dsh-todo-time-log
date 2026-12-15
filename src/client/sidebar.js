/**
 * 右侧栏「开始页 → 待办」标签页。
 *
 * 入口不再挂在主输入框的 composer.dock（宿主皮肤一改输入区布局，这颗胶囊就会
 * 被挤成一行孤立文字），而是走 DSH 自己的两个扩展点：
 * - `sidebarRightTabs.register({ guide: [...] })`：在右侧栏「开始」引导页加一张
 *   「待办」卡片；卡片使用宿主自己的统一外观，所以任何皮肤都自动适配；
 * - `sidebar.right.pane.tab`：点击卡片后在右侧栏打开本页，列表、快速录入、
 *   完成 / 撤销、已完成视图和对话提取都在同一张标签页里。
 *
 * 正文只使用宿主 `--dsw-*` token，不含任何按皮肤写的特殊 CSS。偏好开关仍然复用
 * 原来的 `quickEntry`（开 → 注册卡片和标签页，关 → 卸载两者）。
 * 若宿主没有 `sidebarRightTabs` 服务（旧版 DSH），`app.js` 会退回旧 composer 胶囊。
 */
import {
  extractNotices,
  formatAge,
  formatDurationShort,
  messageOf,
  normalizeChatErrors,
  normalizeChatSkipped,
  normalizeTodo,
  normalizeTodos,
  notifyText,
  projectLabel,
  projectTone,
  request,
} from './helpers.js';
import { t } from './i18n.js';
import { PRIORITIES, SidebarStyleSheet, TYPES } from './styles.js';
import { React, h } from './runtime.js';
import { CheckIcon, ToastIcon } from './widgets.js';

/** 右侧栏页面类型（openTab 的 kind）。 */
export const TODO_SIDEBAR_KIND = 'dsh-todo-time-log';
/** 类型注册 id，同时也是 `sidebar.right.pane.tab` 的 key。 */
export const TODO_SIDEBAR_ID = 'dsh-todo-time-log/sidebar';
/** 「开始」页里的位置：工作区文件（10）之后、新建终端（20）之前。 */
export const TODO_GUIDE_ORDER = 15;

const PANEL_ID = 'dsh-todo-time-log';
const POLL_MS = 60e3;
const CLOCK_MS = 30e3;
const NOTICE_MS = 6000;

/** 探测宿主有没有右侧栏 tab 注册表；测试 / 旧版 DSH 上不存在时走旧快速入口。 */
export function hasTodoSidebar(ctx) {
  try {
    if (!ctx || typeof ctx.get !== 'function') return false;
    const tabs = ctx.get('sidebarRightTabs');
    return Boolean(tabs && typeof tabs.register === 'function');
  } catch (ignored) {
    return false;
  }
}

function countTodos(todos) {
  let pending = 0;
  let completed = 0;
  for (const todo of todos) {
    if (todo.status === 'completed') completed += 1;
    else pending += 1;
  }
  return { pending, completed };
}

function byCompletedDesc(left, right) {
  const a = String(left.completedAt || left.createdAt || '');
  const b = String(right.completedAt || right.createdAt || '');
  return b.localeCompare(a);
}

/** 待办图标：三条对勾 + 三条线。跟 QuickIcon 同一笔画，但让开始页卡片能传 className。 */
export function TodoGlyph(props) {
  const size = props && Number.isFinite(props.size) ? props.size : 18;
  const className = props && typeof props.className === 'string' && props.className !== ''
    ? props.className
    : 'ttl-side-glyph';
  return h(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 16 16',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.4,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
      focusable: 'false',
      className,
    },
    h('path', { d: 'M6.2 4.4h6.6' }),
    h('path', { d: 'M6.2 8h6.6' }),
    h('path', { d: 'M6.2 11.6h6.6' }),
    h('path', { d: 'M3.1 4.1l.9 1 1.5-1.8' }),
    h('path', { d: 'M3.1 7.7l.9 1 1.5-1.8' }),
    h('path', { d: 'M3.1 11.3l.9 1 1.5-1.8' })
  );
}

function ExtractGlyph() {
  return h(
    'svg',
    {
      width: 14,
      height: 14,
      viewBox: '0 0 16 16',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.4,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
      focusable: 'false',
    },
    h('path', { d: 'M8 2v8m0 0l3-3m-3 3L5 10' }),
    h('path', { d: 'M3 13h10' })
  );
}

function createSidebarStore(ctx) {
  let state = {
    status: 'loading',
    error: '',
    todos: [],
    pending: 0,
    completed: 0,
    archived: 0,
    view: 'pending',
    busyId: '',
    adding: false,
    notice: null,
  };
  const listeners = new Set();
  let inFlight = null;
  let noticeSeq = 0;
  let noticeTimer = null;

  const getSnapshot = () => state;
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

  const clearNoticeTimer = () => {
    if (noticeTimer !== null) {
      clearTimeout(noticeTimer);
      noticeTimer = null;
    }
  };

  const showNotice = (kind, text, undo) => {
    if (typeof text !== 'string' || text === '') return;
    clearNoticeTimer();
    noticeSeq += 1;
    const id = noticeSeq;
    emit({ notice: { id, kind, text, undo: typeof undo === 'function' ? undo : null } });
    noticeTimer = setTimeout(() => {
      noticeTimer = null;
      if (state.notice !== null && state.notice.id === id) emit({ notice: null });
    }, NOTICE_MS);
  };

  const dismissNotice = () => {
    clearNoticeTimer();
    emit({ notice: null });
  };

  /** 拉取全部活跃条目（未完成 + 已完成）；归档数取宿主的 stats.archived。 */
  const load = (options) => {
    const quiet = Boolean(options && options.quiet);
    if (inFlight !== null) return inFlight;
    if (!quiet && state.status !== 'ready') emit({ status: 'loading', error: '' });
    inFlight = request('/list', { filter: 'all', sortBy: 'createdAt', direction: 'asc' })
      .then((value) => {
        const todos = normalizeTodos(value && value.todos);
        const counts = countTodos(todos);
        const rawArchived = value && value.stats ? value.stats.archived : 0;
        const archived = Number.isFinite(rawArchived) ? Math.max(0, Math.floor(rawArchived)) : 0;
        emit({
          todos,
          pending: counts.pending,
          completed: counts.completed,
          archived,
          status: 'ready',
          error: '',
        });
      })
      .catch((error) => {
        const message = messageOf(error);
        emit({
          status: state.todos.length > 0 ? 'ready' : 'error',
          error: state.todos.length > 0 ? '' : message,
        });
        if (!quiet) showNotice('error', message);
      })
      .then(
        () => {
          inFlight = null;
        },
        () => {
          inFlight = null;
        }
      );
    return inFlight;
  };

  const uncomplete = (id) => {
    const target = typeof id === 'string' ? id : '';
    if (target === '' || state.busyId !== '') return Promise.resolve();
    emit({ busyId: target });
    return request('/uncomplete', { id: target })
      .then((value) => {
        emit({ busyId: '' });
        showNotice('success', notifyText(value, 'notice.uncompleted'));
        return load({ quiet: true });
      })
      .catch((error) => {
        emit({ busyId: '' });
        showNotice('error', messageOf(error));
      });
  };

  const complete = (todo) => {
    const id = todo && typeof todo.id === 'string' ? todo.id : '';
    if (id === '' || state.busyId !== '') return Promise.resolve();
    emit({ busyId: id });
    return request('/complete', { id })
      .then((value) => {
        const nowIso = new Date().toISOString();
        const todos = state.todos.map((item) =>
          item.id === id
            ? Object.assign({}, item, { status: 'completed', completedAt: nowIso, updatedAt: nowIso })
            : item
        );
        const counts = countTodos(todos);
        emit({ todos, pending: counts.pending, completed: counts.completed, busyId: '' });
        const duration = formatDurationShort(todo.createdAt, Date.now());
        const text = extractNotices(value) || t('sidebar.completedNotice', { duration });
        showNotice('success', text, () => uncomplete(id));
        // 本地已即时翻转；后台再拉一次落盘的完整数据（真实 completedAt 等）。
        void load({ quiet: true });
      })
      .catch((error) => {
        emit({ busyId: '' });
        showNotice('error', messageOf(error));
      });
  };

  const undoAdd = (created) => {
    const ids = created
      .map((item) => (item && typeof item.id === 'string' ? item.id : ''))
      .filter((id) => id !== '');
    if (ids.length === 0) return Promise.resolve();
    let chain = Promise.resolve();
    for (const id of ids) {
      chain = chain.then(() =>
        request('/delete', { id }).catch(() => {
          // 单条删除失败保留在列表里，整体撤销继续。
        })
      );
    }
    return chain.then(() => {
      showNotice('success', t('chat.undone', { count: ids.length }));
      return load({ quiet: true });
    });
  };

  const add = (text) => {
    const raw = typeof text === 'string' ? text : '';
    if (state.adding) return Promise.resolve(false);
    if (raw.trim() === '') return Promise.resolve(false);
    emit({ adding: true });
    return request('/quick-add', { text: raw })
      .then((value) => {
        const created = Array.isArray(value && value.created)
          ? value.created.map(normalizeTodo).filter((item) => item !== null)
          : [];
        const skipped = normalizeChatSkipped(value && value.skipped);
        const errors = normalizeChatErrors(value && value.errors);
        emit({ adding: false });
        if (created.length > 0) {
          if (state.view !== 'pending') emit({ view: 'pending' });
          showNotice('success', t('notice.quickAddCreated', { count: created.length }), () => undoAdd(created));
          return load({ quiet: true }).then(() => true);
        }
        if (errors.length > 0) {
          const first = errors[0];
          showNotice('error', t('notice.quickAddError', { title: first.title, message: first.message }));
          return false;
        }
        if (skipped.length > 0) {
          const first = skipped[0];
          showNotice('info', t('notice.quickAddSkipped', { line: first.line, reason: first.reason }));
          return false;
        }
        showNotice('info', t('notice.quickAddEmpty'));
        return false;
      })
      .catch((error) => {
        emit({ adding: false });
        showNotice('error', messageOf(error));
        return false;
      });
  };

  const setView = (next) => {
    const view = next === 'completed' ? 'completed' : 'pending';
    if (state.view !== view) emit({ view });
  };

  const openPanel = () => {
    dismissNotice();
    try {
      const layout = typeof ctx.get === 'function' ? ctx.get('layout') : null;
      if (layout && typeof layout.selectPanel === 'function') layout.selectPanel(PANEL_ID);
    } catch (ignored) {
      // 宿主没有布局服务时保持当前视图。
    }
  };

  const extractOnce = (sessionId) => {
    if (typeof sessionId !== 'string' || sessionId === '') {
      return Promise.resolve({ ok: false, error: t('extract.needSession') });
    }
    return request('/extract', { sessionId })
      .then((value) => {
        const summary = value && typeof value.summary === 'string' ? value.summary : '';
        return { ok: true, summary };
      })
      .catch((error) => ({ ok: false, error: messageOf(error) }));
  };

  const dispose = () => {
    clearNoticeTimer();
  };

  return {
    getSnapshot,
    subscribe,
    load,
    complete,
    uncomplete,
    add,
    setView,
    extractOnce,
    openPanel,
    dismissNotice,
    dispose,
  };
}

function ProjectTag(props) {
  const project = props && typeof props.project === 'string' ? props.project : '';
  if (project === '') return null;
  const name = projectLabel(project);
  return h(
    'span',
    { className: 'ttl-side-project', 'data-tone': projectTone(project), title: name },
    h('span', { className: 'ttl-side-project-dot', 'aria-hidden': 'true' }),
    h('span', { className: 'ttl-side-project-name' }, name)
  );
}

function optionLabel(options, value) {
  if (value === '') return '';
  const found = options.find((option) => option.value === value);
  return found ? t(found.labelKey) : '';
}

function SidebarRow(props) {
  const todo = props && props.todo ? props.todo : null;
  if (todo === null) return null;
  const now = props && Number.isFinite(props.now) ? props.now : Date.now();
  const disabled = Boolean(props && props.disabled);
  const onToggle = props && typeof props.onToggle === 'function' ? props.onToggle : null;
  const checked = todo.status === 'completed';
  const title = typeof todo.title === 'string' ? todo.title : '';
  const project = typeof todo.project === 'string' ? todo.project : '';
  const priority = optionLabel(PRIORITIES, typeof todo.priority === 'string' ? todo.priority : '');
  const type = optionLabel(TYPES, typeof todo.type === 'string' ? todo.type : '');
  const duration = checked
    ? formatDurationShort(todo.createdAt, todo.completedAt || now)
    : formatDurationShort(todo.createdAt, now);
  const doneAge = checked ? formatAge(todo.completedAt || todo.createdAt, now) : '';
  const label = t('row.toggleAria', {
    action: t(checked ? 'row.uncomplete' : 'row.complete'),
    title,
  });
  return h(
    'div',
    {
      className: 'ttl-side-row',
      role: 'listitem',
      'data-status': checked ? 'completed' : 'pending',
    },
    h(
      'button',
      {
        type: 'button',
        className: 'ttl-side-check',
        role: 'checkbox',
        'aria-checked': checked ? 'true' : 'false',
        'data-checked': checked ? 'true' : 'false',
        'aria-label': label,
        title: label,
        disabled,
        onClick: onToggle === null ? undefined : () => onToggle(todo),
      },
      h(CheckIcon, { checked })
    ),
    h(
      'div',
      { className: 'ttl-side-row-main' },
      h('div', { className: 'ttl-side-row-title', title }, title),
      h(
        'div',
        { className: 'ttl-side-row-meta' },
        h(ProjectTag, { project }),
        priority === ''
          ? null
          : h('span', { className: 'ttl-side-chip', 'data-kind': 'priority' }, priority),
        type === '' ? null : h('span', { className: 'ttl-side-chip' }, type),
        h(
          'span',
          { className: 'ttl-side-time' },
          checked ? t('sidebar.doneFor', { duration }) : t('board.elapsed', { duration })
        ),
        checked && doneAge !== '' ? h('span', { className: 'ttl-side-time' }, t('sidebar.doneAt', { age: doneAge })) : null
      )
    )
  );
}

function SidebarList(props) {
  const state = props && props.state ? props.state : {};
  const now = props && Number.isFinite(props.now) ? props.now : Date.now();
  const completed = Boolean(props && props.completed);
  const visible = props && Array.isArray(props.visible) ? props.visible : [];
  const onRetry = props && typeof props.onRetry === 'function' ? props.onRetry : null;
  const onToggle = props && typeof props.onToggle === 'function' ? props.onToggle : null;
  if (state.status === 'loading') {
    return h(
      'div',
      { className: 'ttl-side-skeleton', role: 'status', 'aria-label': t('list.loading') },
      [0, 1, 2].map((index) => h('div', { key: String(index), className: 'ttl-side-skeleton-row' }))
    );
  }
  if (state.status === 'error') {
    return h(
      'div',
      { className: 'ttl-side-state', role: 'alert' },
      h('p', { className: 'ttl-side-state-title' }, t('list.error')),
      state.error !== '' ? h('p', { className: 'ttl-side-state-hint' }, state.error) : null,
      h(
        'button',
        { type: 'button', className: 'ttl-side-retry', onClick: onRetry === null ? undefined : onRetry },
        t('list.retry')
      )
    );
  }
  if (visible.length === 0) {
    return h(
      'div',
      { className: 'ttl-side-state' },
      h('p', { className: 'ttl-side-state-title' }, t(completed ? 'list.emptyCompleted' : 'quick.empty')),
      h(
        'p',
        { className: 'ttl-side-state-hint' },
        t(completed ? 'list.emptyCompletedHint' : 'quick.emptyHint')
      )
    );
  }
  return h(
    'div',
    { className: 'ttl-side-list', role: 'list' },
    visible.map((todo) =>
      h(SidebarRow, {
        key: typeof todo.id === 'string' ? todo.id : String(todo.title),
        todo,
        now,
        disabled: state.busyId !== '',
        onToggle,
      })
    )
  );
}

function SidebarNotice(props) {
  const notice = props && props.notice ? props.notice : null;
  if (notice === null) return null;
  const dismiss = props && typeof props.onDismiss === 'function' ? props.onDismiss : null;
  const kind = notice.kind === 'success' || notice.kind === 'error' ? notice.kind : 'info';
  return h(
    'div',
    {
      className: 'ttl-side-notice',
      'data-kind': kind,
      role: kind === 'error' ? 'alert' : 'status',
    },
    h('span', { className: 'ttl-side-notice-icon' }, h(ToastIcon, { kind })),
    h('span', { className: 'ttl-side-notice-text' }, notice.text),
    typeof notice.undo === 'function'
      ? h(
          'button',
          {
            type: 'button',
            className: 'ttl-side-notice-action',
            onClick: () => {
              if (dismiss !== null) dismiss();
              void notice.undo();
            },
          },
          t('chat.undo')
        )
      : null,
    dismiss === null
      ? null
      : h(
          'button',
          {
            type: 'button',
            className: 'ttl-side-notice-close',
            'aria-label': t('quick.close'),
            onClick: dismiss,
          },
          '×'
        )
  );
}

/**
 * 创建「开始页 → 待办」的注册控制器。
 *
 * @param {object} ctx - 客户端插件上下文（需有 slots，且 get('sidebarRightTabs') 可用）。
 * @returns {{
 *   placement: 'sidebar',
 *   mount: () => boolean,
 *   unmount: () => boolean,
 *   isMounted: () => boolean,
 *   definition: object,
 *   Body: Function,
 * }} 挂载 / 卸载由既有 quickEntry 偏好控制器驱动。
 */
export function createTodoSidebar(ctx) {
  const store = createSidebarStore(ctx);
  let mounted = false;
  /** @type {null | (() => void)} */
  let typeDispose = null;
  /** @type {Array<() => void>} */
  let slotDisposers = [];
  const warn = (label, error) => {
    try {
      if (typeof console !== 'undefined' && typeof console.warn === 'function') {
        console.warn(`[dsh-todo-time-log] ${label} setup failed:`, error);
      }
    } catch (ignored) {
      // 忽略日志失败。
    }
  };

  const definition = {
    id: TODO_SIDEBAR_ID,
    kind: TODO_SIDEBAR_KIND,
    title: () => t('quick.title'),
    guide: [
      {
        id: 'open',
        order: TODO_GUIDE_ORDER,
        title: () => t('quick.title'),
        description: () => t('sidebar.guideDesc'),
        icon: TodoGlyph,
      },
    ],
  };

  function SidebarBody(props) {
    const state = React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
    const [draft, setDraft] = React.useState('');
    const [now, setNow] = React.useState(() => Date.now());
    const [extractBusy, setExtractBusy] = React.useState(false);
    const [extractNote, setExtractNote] = React.useState(null);
    const sessionId = props && typeof props.sessionId === 'string' ? props.sessionId : '';
    const completed = state.view === 'completed';

    React.useEffect(() => {
      setNow(Date.now());
      void store.load({ quiet: store.getSnapshot().status === 'ready' });
      const clock = setInterval(() => setNow(Date.now()), CLOCK_MS);
      const poll = setInterval(() => {
        void store.load({ quiet: true });
      }, POLL_MS);
      return () => {
        clearInterval(clock);
        clearInterval(poll);
        store.dispose();
      };
    }, []);

    const visible = completed
      ? state.todos.filter((item) => item.status === 'completed').slice().sort(byCompletedDesc)
      : state.todos.filter((item) => item.status === 'pending');

    const submit = (event) => {
      if (event && typeof event.preventDefault === 'function') event.preventDefault();
      const text = draft;
      if (text.trim() === '' || state.adding) return;
      void store.add(text).then((ok) => {
        if (ok) setDraft('');
      });
    };

    return h(
      React.Fragment,
      null,
      h(SidebarStyleSheet),
      h(
        'section',
        { className: 'ttl-side-root', 'data-dsh-todo-time-log': 'sidebar' },
        h(
          'div',
          { className: 'ttl-side-scroll' },
          h(
            'div',
            { className: 'ttl-side-page' },
            h(
              'header',
              { className: 'ttl-side-hero' },
              h(
                'div',
                { className: 'ttl-side-hero-main' },
                h('span', { className: 'ttl-side-mark' }, h(TodoGlyph, { size: 18 })),
                h('h2', { className: 'ttl-side-title' }, t('quick.title'))
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'ttl-side-open',
                  title: t('quick.openPanel'),
                  onClick: () => store.openPanel(),
                },
                h('span', null, t('quick.openPanel')),
                h('span', { className: 'ttl-side-open-arrow', 'aria-hidden': 'true' }, '↗')
              )
            ),
            h(
              'form',
              { className: 'ttl-side-add', onSubmit: submit },
              h('input', {
                className: 'ttl-side-add-input',
                type: 'text',
                value: draft,
                maxLength: 400,
                placeholder: t('quick.addPlaceholder'),
                'aria-label': t('quick.addAria'),
                disabled: state.adding,
                onChange: (event) => setDraft(event.target.value),
              }),
              h(
                'button',
                {
                  type: 'submit',
                  className: 'ttl-side-add-btn',
                  disabled: state.adding || draft.trim() === '',
                },
                state.adding ? t('create.actionBusy') : t('create.action')
              )
            ),
            h(
              'div',
              { className: 'ttl-side-bar' },
              h(
                'div',
                { className: 'ttl-side-tabs', role: 'tablist', 'aria-label': t('sidebar.tabsAria') },
                h(
                  'button',
                  {
                    type: 'button',
                    role: 'tab',
                    className: 'ttl-side-tab',
                    'aria-selected': completed ? 'false' : 'true',
                    onClick: () => store.setView('pending'),
                  },
                  t('quick.pendingCount', { count: state.pending })
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    role: 'tab',
                    className: 'ttl-side-tab',
                    'aria-selected': completed ? 'true' : 'false',
                    onClick: () => store.setView('completed'),
                  },
                  t('sidebar.completedTab', { count: state.completed })
                )
              ),
              state.archived > 0
                ? h('span', { className: 'ttl-side-archived' }, t('sidebar.archivedNote', { count: state.archived }))
                : null
            ),
            h(SidebarList, {
              state,
              now,
              completed,
              visible,
              onRetry: () => {
                void store.load({ quiet: false });
              },
              onToggle: (todo) => {
                if (todo.status === 'completed') void store.uncomplete(todo.id);
                else void store.complete(todo);
              },
            }),
            sessionId === ''
              ? null
              : h(
                  'div',
                  { className: 'ttl-side-extract' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'ttl-side-extract-btn',
                      disabled: extractBusy || state.adding,
                      onClick: () => {
                        if (extractBusy) return;
                        setExtractBusy(true);
                        setExtractNote(null);
                        void store
                          .extractOnce(sessionId)
                          .then((result) => {
                            setExtractBusy(false);
                            if (result.ok === true) {
                              setExtractNote({ kind: 'success', text: t('extract.done', { summary: result.summary }) });
                              return store.load({ quiet: true }).then(() => undefined);
                            }
                            setExtractNote({
                              kind: 'error',
                              text: t('extract.failed', { message: result.error || '' }),
                            });
                            return undefined;
                          })
                          .catch(() => {
                            setExtractBusy(false);
                          });
                      },
                    },
                    h(ExtractGlyph),
                    extractBusy ? t('extract.nowBusy') : t('extract.now')
                  ),
                  extractNote === null
                    ? null
                    : h(
                        'div',
                        {
                          className: 'ttl-side-extract-note',
                          'data-kind': extractNote.kind,
                          role: extractNote.kind === 'error' ? 'alert' : 'status',
                        },
                        extractNote.text
                      )
                )
          )
        ),
        h(SidebarNotice, { notice: state.notice, onDismiss: () => store.dismissNotice() })
      )
    );
  }

  function release() {
    const type = typeDispose;
    typeDispose = null;
    if (type !== null) {
      try {
        type();
      } catch (ignored) {
        // 已释放的注册再释放会抛错，忽略。
      }
    }
    const pending = slotDisposers;
    slotDisposers = [];
    for (const dispose of pending) {
      try {
        dispose();
      } catch (ignored) {
        // 已随作用域销毁的注册器再 dispose 会抛错，忽略。
      }
    }
    mounted = false;
  }

  function mount() {
    if (mounted) return false;
    let tabs = null;
    try {
      tabs = typeof ctx.get === 'function' ? ctx.get('sidebarRightTabs') : null;
    } catch (ignored) {
      tabs = null;
    }
    if (!tabs || typeof tabs.register !== 'function') {
      warn('sidebarRightTabs', new Error('service unavailable'));
      return false;
    }
    try {
      if (typeof ctx.effect === 'function') {
        ctx.effect(() => {
          typeDispose = tabs.register(definition);
          return () => {
            const dispose = typeDispose;
            typeDispose = null;
            if (dispose !== null) {
              try {
                dispose();
              } catch (ignored) {
                // 忽略
              }
            }
          };
        }, 'dsh-todo-time-log: sidebar tab type');
      } else {
        typeDispose = tabs.register(definition);
      }
      slotDisposers = [
        ctx.slots.inject('sidebar.right.pane.tab', () =>
          ctx.slots.register(
            { name: 'sidebar.right.pane.tab', key: TODO_SIDEBAR_ID },
            SidebarBody
          )
        ),
      ].filter((dispose) => typeof dispose === 'function');
      mounted = true;
      return true;
    } catch (error) {
      warn('todo sidebar', error);
      release();
      return false;
    }
  }

  return {
    placement: 'sidebar',
    mount,
    unmount: () => {
      const had = mounted || typeDispose !== null || slotDisposers.length > 0;
      if (!had) return false;
      release();
      return true;
    },
    isMounted: () => mounted,
    definition,
    Body: SidebarBody,
  };
}
