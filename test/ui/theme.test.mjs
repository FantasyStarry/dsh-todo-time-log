/**
 * dsh-claude-style 展示适配的验收。
 *
 * 这一层只依赖 CSS 属性选择器：主题启用时在 <body> 上写 data-dsh-claude-style，
 * 禁用 / 卸载时移除。测试分三块：
 *   1. 主题规则全部被该属性门控，私有 token 都带宿主 token 兜底、没有写死颜色；
 *   2. jsdom 里真实挂上 / 摘掉属性，确认 26px 衬线标题、间距与浮层尺寸随属性开关；
 *   3. 构建产物 lib/client.js 同时带上面板与快速入口两份规则。
 *
 * 运行：node --test test/ui/theme.test.mjs
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';
import {
  CLAUDE_PANEL_CSS,
  CLAUDE_QUICK_CSS,
  CLAUDE_STYLE_SELECTOR,
} from '../../src/client/theme.js';
import { CSS_TEXT, QUICK_CSS_TEXT } from '../../src/client/styles.js';

const BUILT_CLIENT = readFileSync(fileURLToPath(new URL('../../lib/client.js', import.meta.url)), 'utf8');

/** 把主题 CSS 拆成 (规范化后的选择器, 声明块) 列表。主题块不使用 @media。 */
function rulesOf(css) {
  const out = [];
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const match of stripped.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    for (const selector of match[1].split(',')) {
      out.push({ selector: selector.replace(/\s+/g, ' ').trim(), body: match[2] });
    }
  }
  return out;
}

test('theme selector is the body attribute from dsh-claude-style skin.json', () => {
  assert.equal(CLAUDE_STYLE_SELECTOR, 'body[data-dsh-claude-style]');
});

test('every claude-style rule is gated by the theme body attribute', () => {
  const rules = [...rulesOf(CLAUDE_PANEL_CSS), ...rulesOf(CLAUDE_QUICK_CSS)];
  assert.ok(rules.length >= 15, `expected the adaptation to have real rules, got ${rules.length}`);
  for (const rule of rules) {
    assert.ok(
      rule.selector.startsWith(`${CLAUDE_STYLE_SELECTOR} `),
      `rule must only match while dsh-claude-style is active: ${rule.selector}`,
    );
  }
  // 面板与快速入口是两份独立样式表：各自只带自己那一份，避免重复规则与相互依赖。
  assert.ok(CLAUDE_PANEL_CSS.includes(`${CLAUDE_STYLE_SELECTOR} .ttl-title`));
  assert.ok(!CLAUDE_PANEL_CSS.includes('.ttl-quick-'));
  assert.ok(CLAUDE_QUICK_CSS.includes(`${CLAUDE_STYLE_SELECTOR} .ttl-quick-trigger`));
  assert.ok(CLAUDE_QUICK_CSS.includes(`${CLAUDE_STYLE_SELECTOR} .ttl-quick-panel`));
  assert.ok(!CLAUDE_QUICK_CSS.includes('.ttl-title'));
  // dock 只剩快速入口时，要让 chip 靠右对齐到输入卡右下角的控制行：
  // 先把 dock 撑成输入卡宽度，再用 margin-left:auto 推右（见下测）。
  assert.ok(
    CLAUDE_QUICK_CSS.includes(`${CLAUDE_STYLE_SELECTOR} [data-dsh-claude-part~="composer-dock"]:has(.ttl-quick-trigger)`),
    'dock gets composer width so the quick entry chip can align right',
  );
});

test('theme rules use no hardcoded colors and keep host-token fallbacks', () => {
  const css = `${CLAUDE_PANEL_CSS}\n${CLAUDE_QUICK_CSS}`;
  assert.doesNotMatch(css, /#[0-9a-fA-F]{3,8}\b/, 'no hex colors');
  assert.doesNotMatch(css, /\brgba?\(|\bhsla?\(/, 'no rgb()/hsl() colors');

  // 主题的私有变量都是 var(--dsh-claude-xxx, var(--dsw-xxx))：主题升级把某个
  // --dsh-claude-* 挪走时退回宿主 token，而不是让声明变成无效值。
  const privateVars = [...css.matchAll(/var\(\s*(--dsh-claude-[a-z0-9-]+)\s*([,)])/g)];
  assert.ok(privateVars.length >= 8, `expected private claude-style tokens, got ${privateVars.length}`);
  for (const match of privateVars) {
    assert.equal(
      match[2],
      ',',
      `${match[1]} must carry a fallback: var(${match[1]}, var(--dsw-...))`,
    );
  }
  for (const match of css.matchAll(/var\(\s*--dsh-claude-[a-z0-9-]+\s*,\s*([^)]+)/g)) {
    assert.match(match[1].trim(), /^var\(--dsw-/, `fallback should be a host token: ${match[1]}`);
  }
});

test('jsdom: attribute on/off switches the adapted presentation, default stays untouched', () => {
  const dom = new JSDOM(
    `<!doctype html><html><head><style>${CLAUDE_PANEL_CSS}\n${CLAUDE_QUICK_CSS}</style></head>
      <body>
        <div class="ttl-root">
          <h1 class="ttl-title">待办时间日志</h1>
          <p class="ttl-subtitle">本地时间</p>
          <form class="ttl-composer"><input class="ttl-composer-input"><button class="ttl-button ttl-button-primary">添加</button></form>
          <div class="ttl-data"><div class="ttl-th">标题</div><div class="ttl-table-row">一行</div></div>
          <button class="ttl-quick-trigger">待办</button>
          <div class="ttl-quick-panel"><span class="ttl-quick-head-title">待办</span><div class="ttl-quick-row">一行</div><input class="ttl-quick-add-input"></div>
        </div>
      </body></html>`,
    { pretendToBeVisual: true },
  );
  const { document } = dom.window;
  const styleOf = (selector) => dom.window.getComputedStyle(document.querySelector(selector));

  // 没有主题属性：主题规则一条也不匹配，页头标题保持自己的 20px/600。
  assert.notEqual(styleOf('.ttl-title').fontSize, '26px');
  assert.notEqual(styleOf('.ttl-title').fontWeight, '500');
  assert.notEqual(styleOf('.ttl-subtitle').marginTop, '4px');
  assert.notEqual(styleOf('.ttl-button-primary').borderRadius, '999px');
  assert.notEqual(styleOf('.ttl-quick-head-title').fontSize, '15px');
  assert.notEqual(styleOf('.ttl-quick-row').borderRadius, '6px');

  // 主题显示：body 上出现标记，衬线 26px 标题与卡片 / 浮层 / 胶囊的形态立刻接管。
  document.body.setAttribute('data-dsh-claude-style', 'test-build-id');
  const title = styleOf('.ttl-title');
  assert.equal(title.fontSize, '26px');
  assert.equal(title.fontWeight, '500');
  assert.equal(title.lineHeight, '32px');
  assert.match(title.fontFamily, /--dsh-claude-font-serif/);
  assert.equal(styleOf('.ttl-subtitle').marginTop, '4px');
  assert.equal(styleOf('.ttl-button-primary').borderRadius, '999px');
  assert.equal(styleOf('.ttl-data').borderTopWidth, '1px');
  assert.equal(styleOf('.ttl-data').boxShadow, 'none');
  assert.equal(styleOf('.ttl-quick-head-title').fontSize, '15px');
  assert.match(styleOf('.ttl-quick-head-title').fontFamily, /--dsh-claude-font-serif/);
  assert.equal(styleOf('.ttl-quick-row').borderRadius, '6px');
  assert.equal(styleOf('.ttl-quick-trigger').borderRadius, '999px');
  assert.equal(styleOf('.ttl-quick-trigger').fontSize, '12px');
  assert.equal(styleOf('.ttl-quick-trigger').marginLeft, 'auto');

  // 主题被关掉 / 卸载：标记被移除，适配马上退场，没有任何遗留的类名或 DOM 改动。
  document.body.removeAttribute('data-dsh-claude-style');
  assert.notEqual(styleOf('.ttl-title').fontSize, '26px');
  assert.notEqual(styleOf('.ttl-button-primary').borderRadius, '999px');
  assert.notEqual(styleOf('.ttl-quick-head-title').fontSize, '15px');
  assert.notEqual(styleOf('.ttl-quick-trigger').borderRadius, '999px');
});

test('built lib/client.js carries both scoped adaptation sheets', () => {
  // 源码层面：两份样式表各自拼上了自己的那组主题规则。
  assert.ok(CSS_TEXT.includes(`${CLAUDE_STYLE_SELECTOR} .ttl-title {`));
  assert.ok(CSS_TEXT.includes(`${CLAUDE_STYLE_SELECTOR} .ttl-button-primary,`));
  assert.ok(CSS_TEXT.includes(`${CLAUDE_STYLE_SELECTOR} .ttl-data,`));
  assert.ok(!CSS_TEXT.includes('.ttl-quick-panel'));
  assert.ok(QUICK_CSS_TEXT.includes(`${CLAUDE_STYLE_SELECTOR} .ttl-quick-trigger {`));
  assert.ok(QUICK_CSS_TEXT.includes(`${CLAUDE_STYLE_SELECTOR} .ttl-quick-panel {`));
  assert.ok(QUICK_CSS_TEXT.includes(`${CLAUDE_STYLE_SELECTOR} .ttl-quick-row {`));
  assert.ok(!QUICK_CSS_TEXT.includes('.ttl-title'));

  // 构建产物：选择器常量与两组模板都还在（esbuild 保留模板插值，运行时求值）。
  assert.match(BUILT_CLIENT, /CLAUDE_STYLE_SELECTOR = ["']body\[data-dsh-claude-style\]["']/);
  assert.ok(BUILT_CLIENT.includes('${CLAUDE_STYLE_SELECTOR} .ttl-title {'));
  assert.ok(BUILT_CLIENT.includes('${CLAUDE_STYLE_SELECTOR} .ttl-button-primary,'));
  assert.ok(BUILT_CLIENT.includes('${CLAUDE_STYLE_SELECTOR} .ttl-quick-panel {'));
  assert.ok(BUILT_CLIENT.includes('${CLAUDE_STYLE_SELECTOR} .ttl-quick-trigger {'));
  assert.ok(BUILT_CLIENT.includes(':has(.ttl-quick-trigger)'));
  assert.ok(BUILT_CLIENT.includes('CLAUDE_PANEL_CSS'));
  assert.ok(BUILT_CLIENT.includes('CLAUDE_QUICK_CSS'));
  assert.ok(
    /["']data-dsh-todo-time-log["']\s*:\s*["']quick-styles["']/.test(BUILT_CLIENT),
    'quick entry stylesheet still mounted from QUICK_CSS_TEXT',
  );
});
