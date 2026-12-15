/**
 * 「Claude Code Desktop」主题（dsh-claude-style）开启时的展示适配。
 *
 * 检测方式：该主题会在 <body> 上写 data-dsh-claude-style（它的 skin.json
 * 声明的 bodyAttr，值是构建号；禁用 / 卸载时立即移除，同时镜像到 <html>）。
 * 这组规则只用属性选择器挂靠它 —— 不读 DOM、不存状态、不改任何业务逻辑：
 *   - 主题启用 → 标题、卡片、按钮、表头与快速入口跟随 Claude 的展示语言；
 *   - 未安装 / 未启用 → 一条选择器也匹配不到，默认主题的样式分毫不变。
 *
 * 取值对照过 dsh-claude-style 0.23.x 的 STYLE.md / tokens.css：
 * 衬线标题、1px 卡片描边、16px 卡片 / 12px 浮层、药丸 CTA、表格头与 chip。
 * 颜色全部来自宿主或主题 token，主题私有变量都带 --dsw-* 兜底：
 * 主题改版挪走某个 --dsh-claude-* 时仍能回退到宿主等价 token，不写死颜色。
 */

/**
 * dsh-claude-style 的主题标记选择器。
 *
 * 主题在启用时把该属性写在 <body> 上（skin.json → bodyAttr）；我们只认
 * 这个属性，不猜测安装目录 / profile / 包名，也不主动写它。
 */
export const CLAUDE_STYLE_SELECTOR = 'body[data-dsh-claude-style]';

/** 待办面板：仅在面板挂载时随 CSS_TEXT 注入。 */
export const CLAUDE_PANEL_CSS = `
${CLAUDE_STYLE_SELECTOR} .ttl-root {
  background: var(--dsh-claude-canvas, var(--dsw-alias-bg-base));
}
${CLAUDE_STYLE_SELECTOR} .ttl-title {
  font-family: var(--dsh-claude-font-serif, var(--dsw-font-family));
  font-size: 26px;
  font-weight: 500;
  line-height: 32px;
}
${CLAUDE_STYLE_SELECTOR} .ttl-subtitle { margin-top: 4px; }

/* 卡片：0.5px 细线 → 1px 描边。新建卡只覆盖静态属性（不碰 border-color /
   box-shadow），保留 .ttl-composer:hover / :focus-within 的边框与焦点环；
   数据与设置卡没有状态变换，直接去掉投影。 */
${CLAUDE_STYLE_SELECTOR} .ttl-composer {
  border-width: 1px;
  border-radius: var(--dsw-radius-lg);
  background: var(--dsh-claude-card, var(--dsw-alias-bg-base));
}
${CLAUDE_STYLE_SELECTOR} .ttl-data,
${CLAUDE_STYLE_SELECTOR} .ttl-settings {
  border-width: 1px;
  border-color: var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsh-claude-card, var(--dsw-alias-bg-base));
  box-shadow: none;
}

/* Claude 的主 CTA 与空态出口按钮都是药丸形；只改圆角，不碰原有的
   :hover / :active / :disabled 状态。 */
${CLAUDE_STYLE_SELECTOR} .ttl-button-primary,
${CLAUDE_STYLE_SELECTOR} .ttl-button-outline { border-radius: 999px; }

/* 表格：表头 / 分隔线 / 分段选中底用主题自己的中性色阶。 */
${CLAUDE_STYLE_SELECTOR} .ttl-data > .ttl-toolbar {
  border-bottom-color: var(--dsh-claude-divider, var(--dsw-alias-border-l1));
  background: var(--dsh-claude-card, var(--dsw-alias-bg-layer-1));
}
${CLAUDE_STYLE_SELECTOR} .ttl-seg {
  background: var(--dsh-claude-chip, var(--dsw-alias-bg-module-platform));
}
${CLAUDE_STYLE_SELECTOR} .ttl-seg-item[aria-pressed='true'] {
  background: var(--dsh-claude-card, var(--dsw-alias-bg-layer-1));
}
${CLAUDE_STYLE_SELECTOR} .ttl-th {
  background: var(--dsh-claude-table-head, var(--dsw-alias-bg-module-platform));
  border-bottom-color: var(--dsh-claude-divider, var(--dsw-alias-border-l2));
  color: var(--dsw-alias-label-secondary);
}
${CLAUDE_STYLE_SELECTOR} .ttl-table-row {
  border-bottom-color: var(--dsh-claude-divider, var(--dsw-alias-border-l1));
}
`;

/** 快速入口：胶囊与清单单独一份，跟着 QUICK_CSS_TEXT 注入（面板未挂载也要生效）。 */
export const CLAUDE_QUICK_CSS = `
/* Claude Style 把宿主统计移进了输入卡，dock 里只剩这颗入口；透明的文字按钮
   会像一行孤立的标签。改成 Claude 的小号 chip：药丸、细描边、chip 底，
并贴右对齐到输入卡右下角的模型 / 上下文控制行。 */
${CLAUDE_STYLE_SELECTOR} [data-dsh-claude-part~="composer-dock"]:has(.ttl-quick-trigger) {
  inline-size: min(100%, var(--dsh-composer-card-max-width, 100%));
}
${CLAUDE_STYLE_SELECTOR} .ttl-quick-trigger {
  height: 26px;
  margin-left: auto;
  padding: 0 11px;
  gap: 5px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: var(--dsh-claude-chip, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
${CLAUDE_STYLE_SELECTOR} .ttl-quick-icon { width: 14px; height: 14px; }
${CLAUDE_STYLE_SELECTOR} .ttl-quick-trigger:hover,
${CLAUDE_STYLE_SELECTOR} .ttl-quick-trigger[data-open='true'] {
  border-color: var(--dsw-alias-border-l3);
  background: var(--dsh-claude-hover-bg, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-primary);
}
${CLAUDE_STYLE_SELECTOR} .ttl-quick-panel {
  border-radius: var(--dsw-radius-md);
  border-color: var(--dsw-alias-border-l1);
  background: var(--dsh-claude-card, var(--dsw-specific-menu));
  box-shadow: var(--dsw-alias-shadow-lv2, var(--dsw-elevation-prominent));
}
${CLAUDE_STYLE_SELECTOR} .ttl-quick-head-title {
  font-family: var(--dsh-claude-font-serif, var(--dsw-font-family));
  font-size: 15px;
  font-weight: 500;
}
${CLAUDE_STYLE_SELECTOR} .ttl-quick-row { border-radius: 6px; }
${CLAUDE_STYLE_SELECTOR} .ttl-quick-add-input {
  border-radius: var(--dsw-radius-sm);
  background: var(--dsh-claude-chip, var(--dsw-alias-interactive-bg-hover));
}
`;
