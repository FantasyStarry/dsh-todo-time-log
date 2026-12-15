/*! dsh-todo-time-log 客户端产物：由 npm run build 从 src/client/ 打包生成，请勿直接编辑。 */
(() => {
  // src/client/runtime.js
  var React = null;
  function setReact(react) {
    React = react;
  }
  var h = (...args) => React.createElement(...args);

  // src/client/i18n.js
  var I18N = {
    zh: {
      "app.title": "待办时间日志",
      "app.subtitle": "本地时间 {format} · 自动记录创建与完成时间",
      "quick.title": "待办",
      "quick.openAria": "{count} 条进行中，展开待办清单",
      "quick.openAriaEmpty": "展开待办清单",
      "quick.pendingCount": "进行中 {count}",
      "quick.close": "关闭待办清单",
      "quick.addAria": "快速新建待办",
      "quick.addPlaceholder": "记一条待办，#分类 !优先级 ^类型 可用，Enter 创建",
      "quick.completed": "已完成 · 用时 {duration}",
      "quick.empty": "没有进行中的待办",
      "quick.emptyHint": "在上面记一条，或打开完整面板。",
      "quick.openPanel": "打开完整面板",
      "quick.hint": "勾选即完成",
      "sidebar.guideDesc": "查看进行中的待办，顺手记一条",
      "sidebar.completedTab": "已完成 {count}",
      "sidebar.completedNotice": "已完成，用时 {duration}",
      "sidebar.doneFor": "用时 {duration}",
      "sidebar.doneAt": "完成于 {age}",
      "sidebar.archivedNote": "另有 {count} 条搁置",
      "sidebar.tabsAria": "待办状态",
      "pref.quickSidebarTitle": "开始页的待办入口",
      "pref.quickSidebarDesc": "在右侧栏的「开始」页显示「待办」：点开就能勾掉进行中的待办，也能顺手记一条。关闭后不影响待办面板与 /todo 命令。",
      "pref.quickTitle": "主输入框下方的待办快捷入口",
      "pref.quickDesc": "显示「待办」胶囊：点开就能勾掉进行中的待办，也能顺手记一条。关闭后不影响待办面板与 /todo 命令。",
      "pref.readFailed": "读取设置失败，暂按默认（开）处理：{message}",
      "pref.saveFailed": "保存失败，已保持原状态：{message}",
      "settings.title": "设置",
      "settings.open": "设置",
      "settings.hint": "保存在本机，换浏览器也一样",
      "extract.title": "从对话提取待办",
      "extract.desc": "读出这段对话里做过的事，以及它们什么时候结束（完成时间），补进时间账本。",
      "extract.autoTitle": "每轮对话后自动提取",
      "extract.autoDesc": "开启后每完成一轮对话就在后台提取一次。每轮都会消耗一次完整上下文的模型请求，token 花费明显，默认关闭。",
      "extract.modelLabel": "使用模型",
      "extract.modelCurrent": "当前默认模型：{model}",
      "extract.modelPinned": "已指定模型：{model}",
      "extract.modelUnknown": "拿不到当前默认模型，提取暂不可用：{message}",
      "extract.modelBusy": "正在读取模型…",
      "extract.now": "立即从本会话提取一次",
      "extract.nowBusy": "正在提取…",
      "extract.needSession": "这个位置拿不到当前会话，请在对话里点开「待办」胶囊提取。",
      "extract.done": "{summary}",
      "extract.failed": "提取失败：{message}",
      "extract.unavailable": "当前环境没有接线对话提取，开关不会生效。",
      "extract.usageLabel": "消耗",
      "extract.usageLast": "本次 {usage}",
      "extract.usageTotal": "累计 {runs} 次 · {usage}",
      "extract.usageNone": "还没有提取记录",
      "extract.usageUnknown": "本次模型未上报用量",
      "extract.usageReset": "清零累计",
      "extract.usageResetHint": "只清空这个计数器，不影响待办数据",
      "create.aria": "新建待办",
      "create.placeholder": "输入待办；可写 #分类 @文件，Enter 创建",
      "create.action": "添加",
      "create.actionBusy": "添加中…",
      "create.batch": "批量",
      "create.batchTitle": "批量录入：一句话记多条",
      "filter.label": "筛选",
      "filter.all": "全部",
      "filter.pending": "未完成",
      "filter.completed": "已完成",
      "filter.archived": "搁置",
      "list.loading": "加载中…",
      "list.refreshing": "更新中…",
      "list.error": "加载失败",
      "list.retry": "重试",
      "list.empty": "还没有待办",
      "list.emptyHint": "在上方输入内容来创建第一条待办。",
      "list.emptyAction": "新建第一条待办",
      "list.clearFilterAction": "查看全部待办",
      "list.emptyPending": "没有未完成的待办",
      "list.emptyPendingHint": "所有待办都已完成，保持这个状态。",
      "list.emptyCompleted": "还没有已完成的待办",
      "list.emptyCompletedHint": "完成一条待办后，这里会记录完成时间。",
      "list.created": "创建",
      "list.completed": "完成",
      "row.pending": "未完成",
      "row.completed": "已完成",
      "row.complete": "完成",
      "row.uncomplete": "取消完成",
      "row.edit": "编辑",
      "row.archive": "搁置",
      "row.unarchive": "取回",
      "row.archivedBadge": "已搁置",
      "archive.hint": "搁置 = 暂时放下：不算完成、不算删除，也不进完成统计。",
      "archive.viewTableOnly": "搁置清单用表格查看",
      "list.emptyArchived": "搁置清单是空的",
      "list.emptyArchivedHint": "放下一件事不必删除：行尾「⋯」→「搁置」，它会回到这里。",
      "row.delete": "删除",
      "row.confirmDelete": "确认删除",
      "row.confirmDeleteAria": "确认删除待办：{title}",
      "row.cancel": "取消",
      "row.save": "保存",
      "row.editAria": "编辑待办标题",
      "row.editInputAria": "待办标题",
      "row.toggleAria": "{action}待办：{title}",
      "detail.aria": "待办详情",
      "detail.expand": "展开详情",
      "detail.collapse": "收起详情",
      "detail.toggleAria": "{action}：{title}",
      "detail.status": "状态",
      "detail.created": "创建时间",
      "detail.completed": "完成时间",
      "detail.updated": "更新时间",
      "detail.duration": "用时",
      "detail.id": "ID",
      "detail.durationSeconds": "{n} 秒",
      "detail.durationMinutes": "{n} 分钟",
      "detail.durationHours": "{h} 小时",
      "detail.durationHoursMinutes": "{h} 小时 {m} 分钟",
      "detail.durationDays": "{d} 天",
      "detail.durationDaysHours": "{d} 天 {h} 小时",
      "detail.estimate": "预计用时",
      "detail.deviation": "执行偏差",
      "detail.deviationEven": "基本符合预计",
      "detail.project": "分类",
      "detail.files": "文件",
      "project.all": "全部分类",
      "project.none": "未分类",
      "project.label": "分类",
      "project.filterLabel": "分类筛选",
      "project.count": "{name}（{count}）",
      "projects.custom": "自定义…",
      "projects.backToList": "返回列表",
      "projects.customPlaceholder": "自定义分类（0-40 字符）",
      "projects.groupUsed": "已用",
      "projects.groupWorkspace": "工作区",
      "projects.groupFolder": "文件夹",
      "projects.countOption": "{name}（{count}）",
      "group.header": "{project} · {count} 条",
      "priority.label": "优先级",
      "priority.none": "未设置",
      "priority.high": "高",
      "priority.medium": "中",
      "priority.low": "低",
      "priority.updated": "已更新优先级",
      "type.label": "类型",
      "type.all": "全部类型",
      "type.none": "未设置",
      "type.bug": "缺陷",
      "type.feature": "新功能",
      "type.improvement": "改进",
      "type.question": "疑问",
      "type.chore": "杂项",
      "type.other": "其他",
      "type.updated": "已更新类型",
      "type.filterLabel": "类型筛选",
      "estimate.label": "预计",
      "estimate.aria": "预计用时",
      "estimate.none": "不填",
      "estimate.preset15": "15 分钟",
      "estimate.preset30": "30 分钟",
      "estimate.preset60": "1 小时",
      "estimate.preset120": "2 小时",
      "estimate.preset240": "半天",
      "estimate.custom": "自定义…",
      "estimate.customPlaceholder": "分钟",
      "estimate.invalid": "需为 1–1440 分钟的整数",
      "estimate.line": "预计 {value}",
      "estimate.over": "超出 {percent}%",
      "estimate.under": "省下 {percent}%",
      "estimate.minutes": "{n} 分钟",
      "estimate.hours": "{h} 小时",
      "estimate.hoursMinutes": "{h} 小时 {m} 分",
      "view.aria": "视图切换",
      "view.table": "表格",
      "view.board": "看板",
      "view.gantt": "甘特图",
      "view.calendar": "日历",
      "view.insights": "回顾",
      "gantt.aria": "甘特图：按分类分组的待办时间线",
      "gantt.axis": "时间轴",
      "gantt.now": "现在",
      "gantt.ongoing": "进行中",
      "gantt.rangeLabel": "范围",
      "gantt.rangeAll": "全部",
      "gantt.rangeToday": "今天",
      "gantt.range7d": "近 7 天",
      "gantt.range30d": "近 30 天",
      "gantt.durationHeader": "用时",
      "gantt.groupCount": "{count} 条",
      "gantt.groupOngoing": "进行中 {count}",
      "gantt.completedDuration": "已完成用时 {duration}",
      "gantt.footerTotal": "共 {count} 条",
      "gantt.footerOngoing": "进行中 {count}",
      "gantt.legendCompleted": "已完成",
      "gantt.legendOngoing": "进行中",
      "gantt.legendNow": "现在",
      "gantt.elapsedTitle": "已进行 {duration}",
      "gantt.empty": "当前范围内没有可展示的待办",
      "gantt.emptyHint": "调整范围或分类筛选，或者先添加一条待办。",
      "gantt.barAria": "分类 {project}，标题 {title}，创建 {start}，{end}，{duration}",
      "gantt.barEndCompleted": "完成 {time}",
      "insights.aria": "回顾：用时与预估的汇总",
      "insights.scopeAria": "回顾范围",
      "insights.scopeWeek": "近 7 天",
      "insights.scopeMonth": "近 30 天",
      "insights.scopeAll": "全部",
      "insights.completed": "完成条数",
      "insights.completedHint": "范围内已完成的待办",
      "insights.totalSpan": "总跨度",
      "insights.avgSpan": "平均跨度",
      "insights.spanHint": "完成时间减创建时间",
      "insights.estimateTitle": "预估对照",
      "insights.estimateCount": "填了预计 {count} 条",
      "insights.estimateAvg": "平均偏差 {percent}",
      "insights.estimateNone": "还没有填过预计用时",
      "insights.byProject": "按分类的跨度",
      "insights.byType": "按类型的跨度",
      "insights.barsEmpty": "这个范围里还没有完成的待办",
      "insights.oldest": "放得最久的",
      "insights.oldestEmpty": "没有放着的未完成待办",
      "insights.rowValue": "{count} 条 · {duration}",
      "insights.ageValue": "放了 {age}",
      "insights.empty": "还没有可回顾的数据",
      "insights.emptyHint": "完成第一条待办后，这里会出现你的时间分布。",
      "insights.archivedNote": "另有 {count} 条在搁置清单里",
      "age.today": "今天",
      "age.hours": "{n} 小时",
      "age.days": "{n} 天",
      "quick.age": "放了 {age}",
      "toast.archived": "已搁置「{title}」",
      "toast.unarchived": "已取回「{title}」",
      "toast.archiveFailed": "搁置失败：{message}",
      "toast.unarchiveFailed": "取回失败：{message}",
      "table.title": "标题",
      "table.project": "分类",
      "table.status": "状态",
      "table.createdAt": "创建时间",
      "table.completedAt": "完成时间",
      "table.spent": "用时 {duration}",
      "table.elapsed": "进行中 {duration}",
      "table.more": "更多操作",
      "table.moreAria": "打开待办操作：{title}",
      "table.actions": "操作",
      "table.detail": "详情",
      "table.sortAria": "按 {column} 排序",
      "table.sortTitle": "点击切换排序字段与方向",
      "table.aria": "待办表格",
      "board.groupBy": "分组",
      "board.groupStatus": "状态",
      "board.groupProject": "分类",
      "board.empty": "当前筛选下没有待办",
      "board.aria": "待办看板",
      "board.columnAria": "「{name}」列，共 {count} 条待办",
      "board.columnBodyAria": "「{name}」列内容，共 {count} 条",
      "board.addToColumn": "在「{name}」列新建待办",
      "board.more": "更多操作",
      "board.moreAria": "「{title}」的更多操作",
      "board.checkAria": "待办：{title}",
      "board.untitled": "无标题",
      "board.elapsed": "已进行 {duration}",
      "board.spent": "用时 {duration}",
      "board.elapsedAria": "创建于 {created}，已进行 {duration}",
      "board.spentAria": "创建于 {created}，完成于 {completed}，用时 {duration}",
      "board.deleteConfirm": "删除后无法恢复。",
      "board.showAll": "显示全部（{count}）",
      "board.showRecent": "只看最近 {count} 条",
      "board.emptyColumnPending": "暂无未完成待办",
      "board.emptyColumnCompleted": "还没有已完成待办",
      "board.emptyColumnProject": "这个分类下没有待办",
      "board.emptyColumnFiltered": "没有符合筛选的待办",
      "board.search": "搜索待办",
      "board.searchPlaceholder": "搜索标题 / 分类 / 文件",
      "board.searchCount": "{count} 条匹配",
      "board.searchEmpty": "没有匹配「{query}」的待办",
      "board.searchEmptyHint": "换一个关键词，或清除搜索查看全部。",
      "board.searchClear": "清除搜索",
      "board.groupStatusProject": "状态 × 分类",
      "board.moveToProject": "移到分类",
      "board.moveToPlaceholder": "移到分类…",
      "board.moved": "已移到「{project}」",
      "board.addToLane": "在「{project}」泳道新建待办",
      "board.laneToggleAria": "{action}「{name}」泳道",
      "board.laneAria": "「{name}」泳道，共 {count} 条",
      "board.density": "密度",
      "board.densityComfortable": "舒适",
      "board.densityCompact": "紧凑",
      "board.durLessMinute": "不到 1 分",
      "board.durMinutes": "{n} 分",
      "board.durHours": "{h} 小时",
      "board.durHoursMinutes": "{h} 时 {m} 分",
      "board.durDays": "{d} 天",
      "board.durDaysHours": "{d} 天 {h} 时",
      "calendar.basisLabel": "落格依据",
      "calendar.basisCreated": "按创建时间",
      "calendar.basisCompleted": "按完成时间",
      "calendar.prevMonth": "上一月",
      "calendar.nextMonth": "下一月",
      "calendar.today": "今天",
      "calendar.aria": "待办日历",
      "calendar.monthTitle": "{year} 年 {month} 月",
      "calendar.weekdayMon": "一",
      "calendar.weekdayTue": "二",
      "calendar.weekdayWed": "三",
      "calendar.weekdayThu": "四",
      "calendar.weekdayFri": "五",
      "calendar.weekdaySat": "六",
      "calendar.weekdaySun": "日",
      "calendar.dayAria": "{date}，{count} 条待办",
      "calendar.more": "+{count}",
      "calendar.dayTitle": "{date} 的待办（{count}）",
      "calendar.dayEmpty": "当天没有待办",
      "calendar.monthEmpty": "本月暂无待办",
      "calendar.empty": "当前筛选下没有可展示的待办",
      "chat.title": "对话录入",
      "chat.ariaLabel": "对话录入面板",
      "chat.logAria": "对话记录",
      "chat.workspaceLabel": "工作区",
      "chat.workspaceAria": "选择对话录入使用的工作区",
      "chat.projectsAria": "分类补全",
      "chat.projectsLoading": "正在加载分类建议…",
      "chat.projectsEmpty": "没有匹配的分类",
      "chat.projectsError": "分类建议加载失败",
      "command.groupTodoProjects": "待办分类",
      "command.groupTodoPriorities": "待办优先级",
      "command.groupTodoTypes": "待办类型",
      "command.sourceMarker": "插入 {marker}",
      "command.sourceUsed": "已用 {count} 次",
      "command.sourceWorkspace": "工作区",
      "chat.expand": "展开对话录入",
      "chat.collapse": "收起对话录入",
      "chat.welcome": "用一句话快速添加待办（解析在 Host 完成）。\n支持多条（换行或「；」分隔），可用 #项目、@项目、[项目]、项目：名称 指定分类。\n直接说：新任务 写周报 #工作 @src/a.ts\n@ 引用工作区文件，会自动把项目设为该文件所在目录。\n也可以在主输入框用 /todo 命令，或让我调用 todo_time_log 工具。",
      "chat.placeholder": "输入待办，Enter 发送，Shift+Enter 换行；@ 引用工作区文件",
      "chat.send": "发送",
      "chat.sending": "录入中…",
      "chat.noInput": "没有识别到可录入的待办。\n示例：新任务 写周报 #工作 @src/a.ts；新任务 买牛奶",
      "chat.success": "成功添加 {count} 条待办：",
      "chat.successLine": "[{project}] {title} · 创建 {time}",
      "chat.quickAddFailed": "对话录入失败：{message}",
      "chat.skippedHeader": "跳过 {count} 条：",
      "chat.skippedLine": "{line}（{reason}）",
      "chat.errorsHeader": "失败 {count} 条：",
      "chat.errorsLine": "{title}：{code} {message}",
      "chat.filesLoading": "正在搜索工作区文件…",
      "chat.filesEmpty": "没有匹配的文件",
      "chat.filesError": "文件搜索失败",
      "chat.filesAria": "工作区文件补全",
      "chat.filesHint": "↑↓ 选择 · Enter/Tab 插入 · Esc 关闭",
      "chat.undo": "撤销",
      "chat.undoAria": "撤销本次添加的 {count} 条待办",
      "chat.undoRetry": "重试撤销",
      "chat.undoRetryAria": "重试撤销剩余的 {count} 条待办",
      "chat.undone": "已撤销 {count} 条。",
      "chat.undonePartial": "已撤销 {removed} 条，{failed} 条失败：{detail}",
      "files.aria": "文件引用",
      "files.more": "+{count}",
      "files.copyTitle": "复制路径：{path}",
      "files.copied": "已复制路径：{path}",
      "notice.titleRequired": "待办标题不能为空。",
      "notice.projectTooLong": "分类不能超过 40 个字符。",
      "notice.created": "已创建待办。",
      "notice.updated": "已更新待办。",
      "notice.deleted": "已删除待办。",
      "notice.restored": "已恢复待办。",
      "notice.completed": "已标记为完成。",
      "notice.uncompleted": "已取消完成。",
      "notice.quickAddCreated": "已添加 {count} 条待办",
      "notice.quickAddSkipped": "跳过「{line}」：{reason}",
      "notice.quickAddError": "「{title}」：{message}",
      "notice.quickAddEmpty": "没有识别到可录入的待办",
      "notice.join": "；",
      "notice.unknownError": "请求失败，请稍后重试。",
      "notice.networkError": "网络请求失败：{message}",
      "notice.invalidResponse": "服务器返回了无法解析的数据。",
      "notice.httpError": "请求失败（HTTP {status}）。",
      "notice.serverError": "服务器返回了错误。",
      "toast.undo": "撤销",
      "toast.dismiss": "关闭提示",
      "transfer.open": "数据",
      "transfer.title": "导入 / 导出",
      "transfer.close": "关闭",
      "transfer.exportTitle": "导出",
      "transfer.exportHint": "导出全部待办（含搁置项）。JSON 无损、可回导；CSV 适合用 Excel 统计耗时。",
      "transfer.exportJson": "导出 JSON",
      "transfer.exportCsv": "导出 CSV",
      "transfer.exported": "已导出 {count} 条待办（{format}）",
      "transfer.importTitle": "导入",
      "transfer.importHint": "支持本插件 JSON（v1–v6）、待办数组或 CSV；导入前会自动备份当前数据。",
      "transfer.chooseFile": "选择文件",
      "transfer.noFile": "未选择文件",
      "transfer.reading": "读取中…",
      "transfer.readError": "读取文件失败：{message}",
      "transfer.emptyFile": "文件内容为空。",
      "transfer.noPreview": "选择文件后先显示预览，确认后才写入。",
      "transfer.previewTitle": "导入预览",
      "transfer.previewAdded": "新增 {count}",
      "transfer.previewUpdated": "更新 {count}",
      "transfer.previewSkipped": "跳过 {count}",
      "transfer.previewRemoved": "移除 {count}",
      "transfer.previewTotal": "合计 {count}",
      "transfer.previewRows": "共读取 {count} 行",
      "transfer.previewInvalid": "非法 {count} 行",
      "transfer.rowError": "第 {row} 行：{message}",
      "transfer.modeLabel": "冲突处理",
      "transfer.modeMerge": "合并（推荐）",
      "transfer.modeMergeHint": "同 ID 以更新时间较新的为准；新 ID 追加为待办。",
      "transfer.modeAdd": "仅新增",
      "transfer.modeAddHint": "已存在的 ID 直接跳过，不修改现有待办。",
      "transfer.modeReplace": "覆盖全部",
      "transfer.modeReplaceHint": "先自动备份，再用文件内容替换全部待办。",
      "transfer.confirm": "开始导入",
      "transfer.importing": "导入中…",
      "transfer.imported": "导入完成",
      "transfer.undone": "已撤销导入",
      "error.panel": "待办时间日志面板出现异常",
      "error.panelHint": "请关闭后重新打开面板；如果问题持续存在，请检查插件日志。",
      "error.detail": "详情：{message}"
    },
    en: {
      "app.title": "Todo Time Log",
      "app.subtitle": "Local time {format} · records created and completed timestamps",
      "quick.title": "Todos",
      "quick.openAria": "{count} pending, open the todo list",
      "quick.openAriaEmpty": "Open the todo list",
      "quick.pendingCount": "In progress {count}",
      "quick.close": "Close the todo list",
      "quick.addAria": "Quick add a todo",
      "quick.addPlaceholder": "Add a todo; #project !priority ^type supported, Enter to create",
      "quick.completed": "Completed · {duration}",
      "quick.empty": "No pending todos",
      "quick.emptyHint": "Add one above, or open the full panel.",
      "quick.openPanel": "Open full panel",
      "quick.hint": "Check to complete",
      "sidebar.guideDesc": "Review pending todos and jot one down",
      "sidebar.completedTab": "Completed {count}",
      "sidebar.completedNotice": "Completed in {duration}",
      "sidebar.doneFor": "Took {duration}",
      "sidebar.doneAt": "Done {age}",
      "sidebar.archivedNote": "{count} archived",
      "sidebar.tabsAria": "Todo status",
      "pref.quickSidebarTitle": "Todo entry on the Start page",
      "pref.quickSidebarDesc": "Show Todos on the right sidebar Start page: open it to check off pending items or jot one down. Turning it off leaves the full panel and /todo unaffected.",
      "pref.quickTitle": "Todo quick entry below the composer",
      "pref.quickDesc": "Show the “Todos” pill under the composer to tick off pending todos or add one without leaving the chat. Turning it off leaves the panel and /todo untouched.",
      "pref.readFailed": "Could not read settings; using the default (on): {message}",
      "pref.saveFailed": "Could not save; the previous state is kept: {message}",
      "settings.title": "Preferences",
      "settings.open": "Preferences",
      "settings.hint": "Saved on this machine, shared by every browser",
      "extract.title": "Extract todos from the conversation",
      "extract.desc": "Read what was actually done in this conversation and when it ended (completion time), then add it to the time ledger.",
      "extract.autoTitle": "Extract after every turn",
      "extract.autoDesc": "When on, an extraction runs in the background after each completed turn. Every run is one full-context model request, so the token cost is real; it is off by default.",
      "extract.modelLabel": "Model",
      "extract.modelCurrent": "Current default model: {model}",
      "extract.modelPinned": "Pinned model: {model}",
      "extract.modelUnknown": "No default model available, so extraction is unavailable: {message}",
      "extract.modelBusy": "Reading model…",
      "extract.now": "Extract from this conversation now",
      "extract.nowBusy": "Extracting…",
      "extract.needSession": "No conversation here; use the “Todos” pill in the composer to extract.",
      "extract.done": "{summary}",
      "extract.failed": "Extraction failed: {message}",
      "extract.unavailable": "Conversation extraction is not wired in this environment, so the switch has no effect.",
      "extract.usageLabel": "Tokens",
      "extract.usageLast": "this run {usage}",
      "extract.usageTotal": "{runs} runs · {usage}",
      "extract.usageNone": "No runs yet",
      "extract.usageUnknown": "The provider reported no usage for this run",
      "extract.usageReset": "Reset total",
      "extract.usageResetHint": "Clears this counter only; todo data is untouched",
      "create.aria": "New todo",
      "create.placeholder": "Type a todo; #project @file supported, Enter to create",
      "create.action": "Add",
      "create.actionBusy": "Adding…",
      "create.batch": "Batch",
      "create.batchTitle": "Batch entry: add several todos in one message",
      "filter.label": "Filter",
      "filter.all": "All",
      "filter.pending": "Pending",
      "filter.completed": "Completed",
      "filter.archived": "Shelved",
      "list.loading": "Loading…",
      "list.refreshing": "Refreshing…",
      "list.error": "Failed to load",
      "list.retry": "Retry",
      "list.empty": "No todos yet",
      "list.emptyHint": "Create your first todo in the field above.",
      "list.emptyAction": "Create the first todo",
      "list.clearFilterAction": "Show all todos",
      "list.emptyPending": "No pending todos",
      "list.emptyPendingHint": "Everything is done. Nice.",
      "list.emptyCompleted": "No completed todos yet",
      "list.emptyCompletedHint": "Completion time is recorded once you finish one.",
      "list.created": "Created",
      "list.completed": "Completed",
      "row.pending": "Pending",
      "row.completed": "Completed",
      "row.complete": "Complete",
      "row.uncomplete": "Mark pending",
      "row.edit": "Edit",
      "row.archive": "Shelve",
      "row.unarchive": "Unshelve",
      "row.archivedBadge": "Shelved",
      "archive.hint": "Shelving puts a todo aside: it is neither completed nor deleted, and stays out of completion stats.",
      "archive.viewTableOnly": "Shelved todos are listed in the table view",
      "list.emptyArchived": "Nothing is shelved",
      "list.emptyArchivedHint": 'Putting something down does not require deleting it: "⋯" → "Shelve", and it comes back here.',
      "row.delete": "Delete",
      "row.confirmDelete": "Delete now",
      "row.confirmDeleteAria": "Confirm deleting todo: {title}",
      "row.cancel": "Cancel",
      "row.save": "Save",
      "row.editAria": "Edit todo title",
      "row.editInputAria": "Todo title",
      "row.toggleAria": "{action} todo: {title}",
      "detail.aria": "Todo details",
      "detail.expand": "Expand details",
      "detail.collapse": "Collapse details",
      "detail.toggleAria": "{action}: {title}",
      "detail.status": "Status",
      "detail.created": "Created",
      "detail.completed": "Completed",
      "detail.updated": "Updated",
      "detail.duration": "Duration",
      "detail.id": "ID",
      "detail.durationSeconds": "{n} sec",
      "detail.durationMinutes": "{n} min",
      "detail.durationHours": "{h} h",
      "detail.durationHoursMinutes": "{h} h {m} min",
      "detail.durationDays": "{d} d",
      "detail.durationDaysHours": "{d} d {h} h",
      "detail.estimate": "Estimate",
      "detail.deviation": "Deviation",
      "detail.deviationEven": "On estimate",
      "detail.project": "Project",
      "detail.files": "Files",
      "project.all": "All projects",
      "project.none": "Uncategorized",
      "project.label": "Project",
      "project.filterLabel": "Filter by project",
      "project.count": "{name} ({count})",
      "projects.custom": "Custom…",
      "projects.backToList": "Back to list",
      "projects.customPlaceholder": "Custom project (0-40 chars)",
      "projects.groupUsed": "Used",
      "projects.groupWorkspace": "Workspaces",
      "projects.groupFolder": "Folders",
      "projects.countOption": "{name} ({count})",
      "group.header": "{project} · {count} item(s)",
      "priority.label": "Priority",
      "priority.none": "None",
      "priority.high": "High",
      "priority.medium": "Medium",
      "priority.low": "Low",
      "priority.updated": "Priority updated",
      "type.label": "Type",
      "type.all": "All types",
      "type.none": "None",
      "type.bug": "Bug",
      "type.feature": "Feature",
      "type.improvement": "Improvement",
      "type.question": "Question",
      "type.chore": "Chore",
      "type.other": "Other",
      "type.updated": "Type updated",
      "type.filterLabel": "Type filter",
      "estimate.label": "Estimate",
      "estimate.aria": "Estimated time",
      "estimate.none": "None",
      "estimate.preset15": "15 min",
      "estimate.preset30": "30 min",
      "estimate.preset60": "1 hour",
      "estimate.preset120": "2 hours",
      "estimate.preset240": "Half day",
      "estimate.custom": "Custom…",
      "estimate.customPlaceholder": "minutes",
      "estimate.invalid": "Must be a whole number of minutes from 1 to 1440",
      "estimate.line": "Est. {value}",
      "estimate.over": "{percent}% over",
      "estimate.under": "{percent}% under",
      "estimate.minutes": "{n} min",
      "estimate.hours": "{h} h",
      "estimate.hoursMinutes": "{h} h {m} min",
      "view.aria": "View switch",
      "view.table": "Table",
      "view.board": "Board",
      "view.gantt": "Gantt",
      "view.calendar": "Calendar",
      "view.insights": "Review",
      "gantt.aria": "Gantt chart: todo timeline grouped by project",
      "gantt.axis": "Timeline",
      "gantt.now": "Now",
      "gantt.ongoing": "In progress",
      "gantt.rangeLabel": "Range",
      "gantt.rangeAll": "All",
      "gantt.rangeToday": "Today",
      "gantt.range7d": "Last 7 days",
      "gantt.range30d": "Last 30 days",
      "gantt.durationHeader": "Duration",
      "gantt.groupCount": "{count} items",
      "gantt.groupOngoing": "{count} in progress",
      "gantt.completedDuration": "Completed {duration}",
      "gantt.footerTotal": "{count} total",
      "gantt.footerOngoing": "{count} in progress",
      "gantt.legendCompleted": "Completed",
      "gantt.legendOngoing": "In progress",
      "gantt.legendNow": "Now",
      "gantt.elapsedTitle": "{duration} so far",
      "gantt.empty": "No todos in this range",
      "gantt.emptyHint": "Adjust the range or project filter, or add a todo first.",
      "gantt.barAria": "Project {project}, title {title}, created {start}, {end}, {duration}",
      "gantt.barEndCompleted": "completed {time}",
      "insights.aria": "Review: span and estimate summary",
      "insights.scopeAria": "Review range",
      "insights.scopeWeek": "Last 7 days",
      "insights.scopeMonth": "Last 30 days",
      "insights.scopeAll": "All time",
      "insights.completed": "Completed",
      "insights.completedHint": "Todos completed in this range",
      "insights.totalSpan": "Total span",
      "insights.avgSpan": "Average span",
      "insights.spanHint": "Completion time minus creation time",
      "insights.estimateTitle": "Estimate check",
      "insights.estimateCount": "{count} with an estimate",
      "insights.estimateAvg": "Average deviation {percent}",
      "insights.estimateNone": "No estimate has been set yet",
      "insights.byProject": "Span by project",
      "insights.byType": "Span by type",
      "insights.barsEmpty": "Nothing completed in this range yet",
      "insights.oldest": "Waiting the longest",
      "insights.oldestEmpty": "No pending todo is waiting",
      "insights.rowValue": "{count} · {duration}",
      "insights.ageValue": "waiting {age}",
      "insights.empty": "Nothing to review yet",
      "insights.emptyHint": "Complete your first todo and your time distribution shows up here.",
      "insights.archivedNote": "{count} more are shelved",
      "age.today": "today",
      "age.hours": "{n} h",
      "age.days": "{n} d",
      "quick.age": "waiting {age}",
      "toast.archived": 'Shelved "{title}"',
      "toast.unarchived": 'Unshelved "{title}"',
      "toast.archiveFailed": "Could not shelve: {message}",
      "toast.unarchiveFailed": "Could not unshelve: {message}",
      "table.title": "Title",
      "table.project": "Project",
      "table.status": "Status",
      "table.createdAt": "Created",
      "table.completedAt": "Completed",
      "table.spent": "{duration} spent",
      "table.elapsed": "{duration} so far",
      "table.more": "More actions",
      "table.moreAria": "Open actions for {title}",
      "table.actions": "Actions",
      "table.detail": "Details",
      "table.sortAria": "Sort by {column}",
      "table.sortTitle": "Click to switch sort field and direction",
      "table.aria": "Todo table",
      "board.groupBy": "Group by",
      "board.groupStatus": "Status",
      "board.groupProject": "Project",
      "board.empty": "No todos under the current filter",
      "board.aria": "Todo board",
      "board.columnAria": "{name} column, {count} items",
      "board.columnBodyAria": "{name} column content, {count} items",
      "board.addToColumn": "Add a todo to {name}",
      "board.more": "More actions",
      "board.moreAria": "More actions for {title}",
      "board.checkAria": "Todo: {title}",
      "board.untitled": "Untitled",
      "board.elapsed": "Open {duration}",
      "board.spent": "Took {duration}",
      "board.elapsedAria": "Created {created}, open for {duration}",
      "board.spentAria": "Created {created}, completed {completed}, took {duration}",
      "board.deleteConfirm": "This cannot be undone.",
      "board.showAll": "Show all ({count})",
      "board.showRecent": "Show latest {count}",
      "board.emptyColumnPending": "No open todos",
      "board.emptyColumnCompleted": "No completed todos yet",
      "board.emptyColumnProject": "No todos in this project",
      "board.emptyColumnFiltered": "No todos match the filter",
      "board.search": "Search todos",
      "board.searchPlaceholder": "Search title, project, or file",
      "board.searchCount": "{count} matches",
      "board.searchEmpty": "No todos match “{query}”",
      "board.searchEmptyHint": "Try another keyword, or clear the search.",
      "board.searchClear": "Clear search",
      "board.groupStatusProject": "Status × project",
      "board.moveToProject": "Move to project",
      "board.moveToPlaceholder": "Move to project…",
      "board.moved": "Moved to {project}",
      "board.addToLane": "Add a todo to {project}",
      "board.laneToggleAria": "{action} {name} lane",
      "board.laneAria": "{name} lane, {count} items",
      "board.density": "Density",
      "board.densityComfortable": "Comfortable",
      "board.densityCompact": "Compact",
      "board.durLessMinute": "<1 min",
      "board.durMinutes": "{n} min",
      "board.durHours": "{h} h",
      "board.durHoursMinutes": "{h} h {m} m",
      "board.durDays": "{d} d",
      "board.durDaysHours": "{d} d {h} h",
      "calendar.basisLabel": "Date basis",
      "calendar.basisCreated": "By created",
      "calendar.basisCompleted": "By completed",
      "calendar.prevMonth": "Previous month",
      "calendar.nextMonth": "Next month",
      "calendar.today": "Today",
      "calendar.aria": "Todo calendar",
      "calendar.monthTitle": "{month}/{year}",
      "calendar.weekdayMon": "Mon",
      "calendar.weekdayTue": "Tue",
      "calendar.weekdayWed": "Wed",
      "calendar.weekdayThu": "Thu",
      "calendar.weekdayFri": "Fri",
      "calendar.weekdaySat": "Sat",
      "calendar.weekdaySun": "Sun",
      "calendar.dayAria": "{date}, {count} todo(s)",
      "calendar.more": "+{count}",
      "calendar.dayTitle": "Todos on {date} ({count})",
      "calendar.dayEmpty": "No todos on this day",
      "calendar.monthEmpty": "No todos this month",
      "calendar.empty": "No todos under the current filter",
      "chat.title": "Conversational entry",
      "chat.ariaLabel": "Conversational entry panel",
      "chat.logAria": "Conversation",
      "chat.workspaceLabel": "Workspace",
      "chat.workspaceAria": "Choose the workspace used for conversational entry",
      "chat.projectsAria": "Project suggestions",
      "chat.projectsLoading": "Loading project suggestions…",
      "chat.projectsEmpty": "No matching projects",
      "chat.projectsError": "Project suggestions failed",
      "command.groupTodoProjects": "Todo projects",
      "command.groupTodoPriorities": "Todo priorities",
      "command.groupTodoTypes": "Todo types",
      "command.sourceMarker": "Insert {marker}",
      "command.sourceUsed": "Used {count} time(s)",
      "command.sourceWorkspace": "Workspace",
      "chat.expand": "Expand conversational entry",
      "chat.collapse": "Collapse conversational entry",
      "chat.welcome": 'Add todos in one sentence (parsing happens on the Host).\nMultiple entries are supported (newline or ";"); #project, @project, [project], project: name set the category.\nSay: new task write report #work @src/a.ts\nAn @ file reference also derives the project from the file directory.\nYou can also use the /todo command in the main composer, or ask the agent to call todo_time_log.',
      "chat.placeholder": "Type a todo; Enter to send, Shift+Enter for newline; @ references workspace files",
      "chat.send": "Send",
      "chat.sending": "Adding…",
      "chat.noInput": "No todo recognized.\nExample: new task write report #work @src/a.ts; new task buy milk",
      "chat.success": "Added {count} todo(s):",
      "chat.successLine": "[{project}] {title} · created {time}",
      "chat.quickAddFailed": "Conversational entry failed: {message}",
      "chat.skippedHeader": "Skipped {count}:",
      "chat.skippedLine": "{line} ({reason})",
      "chat.errorsHeader": "Failed {count}:",
      "chat.errorsLine": "{title}: {code} {message}",
      "chat.filesLoading": "Searching workspace files…",
      "chat.filesEmpty": "No matching files",
      "chat.filesError": "File search failed",
      "chat.filesAria": "Workspace file suggestions",
      "chat.filesHint": "↑↓ select · Enter/Tab insert · Esc close",
      "chat.undo": "Undo",
      "chat.undoAria": "Undo the {count} todo(s) just added",
      "chat.undoRetry": "Retry undo",
      "chat.undoRetryAria": "Retry undoing the remaining {count} todo(s)",
      "chat.undone": "Undid {count}.",
      "chat.undonePartial": "Undid {removed}, {failed} failed: {detail}",
      "files.aria": "File references",
      "files.more": "+{count}",
      "files.copyTitle": "Copy path: {path}",
      "files.copied": "Copied path: {path}",
      "notice.titleRequired": "A todo title is required.",
      "notice.projectTooLong": "A project name cannot exceed 40 characters.",
      "notice.created": "Todo created.",
      "notice.updated": "Todo updated.",
      "notice.deleted": "Todo deleted.",
      "notice.restored": "Todo restored.",
      "notice.completed": "Marked as completed.",
      "notice.uncompleted": "Marked as pending.",
      "notice.quickAddCreated": "Added {count} todo(s)",
      "notice.quickAddSkipped": 'Skipped "{line}": {reason}',
      "notice.quickAddError": '"{title}": {message}',
      "notice.quickAddEmpty": "No todo recognized",
      "notice.join": "; ",
      "notice.unknownError": "The request failed. Please try again later.",
      "notice.networkError": "Network request failed: {message}",
      "notice.invalidResponse": "The server returned an unreadable response.",
      "notice.httpError": "Request failed (HTTP {status}).",
      "notice.serverError": "The server returned an error.",
      "toast.undo": "Undo",
      "toast.dismiss": "Dismiss message",
      "transfer.open": "Data",
      "transfer.title": "Import / Export",
      "transfer.close": "Close",
      "transfer.exportTitle": "Export",
      "transfer.exportHint": "Exports every todo including shelved ones. JSON is lossless and re-importable; CSV suits Excel time analysis.",
      "transfer.exportJson": "Export JSON",
      "transfer.exportCsv": "Export CSV",
      "transfer.exported": "Exported {count} todo(s) ({format})",
      "transfer.importTitle": "Import",
      "transfer.importHint": "Accepts this plugin JSON (v1–v6), a todo array or CSV; the current data is backed up first.",
      "transfer.chooseFile": "Choose file",
      "transfer.noFile": "No file selected",
      "transfer.reading": "Reading…",
      "transfer.readError": "Could not read the file: {message}",
      "transfer.emptyFile": "The file is empty.",
      "transfer.noPreview": "Pick a file to preview; nothing is written until you confirm.",
      "transfer.previewTitle": "Import preview",
      "transfer.previewAdded": "Add {count}",
      "transfer.previewUpdated": "Update {count}",
      "transfer.previewSkipped": "Skip {count}",
      "transfer.previewRemoved": "Remove {count}",
      "transfer.previewTotal": "Total {count}",
      "transfer.previewRows": "{count} row(s) read",
      "transfer.previewInvalid": "{count} invalid row(s)",
      "transfer.rowError": "Row {row}: {message}",
      "transfer.modeLabel": "Conflict handling",
      "transfer.modeMerge": "Merge (recommended)",
      "transfer.modeMergeHint": "Same id keeps the newer update; new ids are appended.",
      "transfer.modeAdd": "Add only",
      "transfer.modeAddHint": "Existing ids are skipped; current todos stay untouched.",
      "transfer.modeReplace": "Replace all",
      "transfer.modeReplaceHint": "Backs up first, then replaces every todo with the file contents.",
      "transfer.confirm": "Start import",
      "transfer.importing": "Importing…",
      "transfer.imported": "Import finished",
      "transfer.undone": "Import undone",
      "error.panel": "The todo time log panel crashed",
      "error.panelHint": "Close and reopen the panel; check the plugin logs if it keeps happening.",
      "error.detail": "Details: {message}"
    }
  };
  var DEFAULT_LOCALE = "zh";
  function t(key, vars) {
    const primary = I18N[DEFAULT_LOCALE] || {};
    const fallback = I18N.en || {};
    let template = primary[key];
    if (typeof template !== "string") template = fallback[key];
    if (typeof template !== "string") template = key;
    if (!vars) return template;
    return template.replace(/\{(\w+)\}/g, (match, name) => {
      const value = vars[name];
      return value === void 0 || value === null ? match : String(value);
    });
  }

  // src/client/theme.js
  var CLAUDE_STYLE_SELECTOR = "body[data-dsh-claude-style]";
  var CLAUDE_PANEL_CSS = `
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
  var CLAUDE_QUICK_CSS = `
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

  // src/client/styles.js
  var FILTERS = [
    { value: "all", labelKey: "filter.all" },
    { value: "pending", labelKey: "filter.pending" },
    { value: "completed", labelKey: "filter.completed" },
    { value: "archived", labelKey: "filter.archived" }
  ];
  var PRIORITIES = [
    { value: "", labelKey: "priority.none" },
    { value: "high", labelKey: "priority.high" },
    { value: "medium", labelKey: "priority.medium" },
    { value: "low", labelKey: "priority.low" }
  ];
  var TYPES = [
    { value: "", labelKey: "type.none" },
    { value: "bug", labelKey: "type.bug" },
    { value: "feature", labelKey: "type.feature" },
    { value: "improvement", labelKey: "type.improvement" },
    { value: "question", labelKey: "type.question" },
    { value: "chore", labelKey: "type.chore" },
    { value: "other", labelKey: "type.other" }
  ];
  var VIEWS = [
    { value: "table", labelKey: "view.table" },
    { value: "board", labelKey: "view.board" },
    { value: "gantt", labelKey: "view.gantt" },
    { value: "calendar", labelKey: "view.calendar" },
    { value: "insights", labelKey: "view.insights" }
  ];
  var INSIGHTS_SCOPES = [
    { value: "week", labelKey: "insights.scopeWeek" },
    { value: "month", labelKey: "insights.scopeMonth" },
    { value: "all", labelKey: "insights.scopeAll" }
  ];
  var ESTIMATE_PRESETS = [
    { value: "", labelKey: "estimate.none" },
    { value: "15", labelKey: "estimate.preset15" },
    { value: "30", labelKey: "estimate.preset30" },
    { value: "60", labelKey: "estimate.preset60" },
    { value: "120", labelKey: "estimate.preset120" },
    { value: "240", labelKey: "estimate.preset240" }
  ];
  var ESTIMATE_CUSTOM = "__ttl_custom_estimate__";
  var BOARD_GROUPS = [
    { value: "status", labelKey: "board.groupStatus" },
    { value: "project", labelKey: "board.groupProject" },
    { value: "status-project", labelKey: "board.groupStatusProject" }
  ];
  var BOARD_DENSITIES = [
    { value: "comfortable", labelKey: "board.densityComfortable" },
    { value: "compact", labelKey: "board.densityCompact" }
  ];
  var TRANSFER_MODES = [
    { value: "merge", labelKey: "transfer.modeMerge", hintKey: "transfer.modeMergeHint" },
    { value: "add", labelKey: "transfer.modeAdd", hintKey: "transfer.modeAddHint" },
    { value: "replace", labelKey: "transfer.modeReplace", hintKey: "transfer.modeReplaceHint" }
  ];
  var BOARD_COMPLETED_LIMIT = 10;
  var CALENDAR_BASES = [
    { value: "createdAt", labelKey: "calendar.basisCreated" },
    { value: "completedAt", labelKey: "calendar.basisCompleted" }
  ];
  var CALENDAR_WEEKDAY_KEYS = [
    "calendar.weekdayMon",
    "calendar.weekdayTue",
    "calendar.weekdayWed",
    "calendar.weekdayThu",
    "calendar.weekdayFri",
    "calendar.weekdaySat",
    "calendar.weekdaySun"
  ];
  var TABLE_COLUMNS = [
    { key: "check", labelKey: "row.complete", sortBy: null, srOnly: true },
    { key: "title", labelKey: "table.title", sortBy: "title" },
    { key: "project", labelKey: "table.project", sortBy: "project" },
    { key: "status", labelKey: "table.status", sortBy: null },
    { key: "createdAt", labelKey: "table.createdAt", sortBy: "createdAt", align: "right" },
    { key: "completedAt", labelKey: "table.completedAt", sortBy: "completedAt", align: "right" },
    { key: "actions", labelKey: "table.actions", sortBy: null, align: "right" }
  ];
  var CALENDAR_CELLS = 42;
  var CALENDAR_MAX_ITEMS = 3;
  function queryForView(view, filter, sortBy, direction) {
    if (view === "gantt") return { filter: "all", sortBy: "createdAt", direction: "asc" };
    if (view === "board") return { filter, sortBy: "createdAt", direction: "desc" };
    if (view === "insights") return { filter: "all", sortBy: "createdAt", direction: "asc" };
    if (view === "calendar") return { filter: "all", sortBy: "createdAt", direction: "asc" };
    return { filter, sortBy, direction };
  }
  var GANTT_RANGES = [
    { value: "today", labelKey: "gantt.rangeToday", days: 1 },
    { value: "7d", labelKey: "gantt.range7d", days: 7 },
    { value: "30d", labelKey: "gantt.range30d", days: 30 },
    { value: "all", labelKey: "gantt.rangeAll", days: 0 }
  ];
  var PROJECT_FILTER_ALL = "__ttl_all_projects__";
  var PROJECT_CUSTOM = "__ttl_custom_project__";
  var BOARD_MOVE_UNCATEGORIZED = "__ttl_board_uncategorized__";
  var TYPE_FILTER_ALL = "__ttl_all_types__";
  var CSS_TEXT = `.ttl-root {
  position: relative;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  /* 与宿主 UI 同一套字体栈（真机继承宿主 body 字体）：显式声明后，静态预览与真机一致，
     也不会被祖先样式改掉。 */
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif);
  font-size: 14px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  /* 动效令牌：短、克制、只服务状态变化（入场 / 浮层 / 勾选）。 */
  --ttl-ease-out: cubic-bezier(0.22, 0.61, 0.36, 1);
  --ttl-ease-spring: cubic-bezier(0.34, 1.4, 0.64, 1);
  --ttl-dur-fast: 120ms;
  --ttl-dur-base: 180ms;
}
.ttl-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  scrollbar-gutter: stable;
}
.ttl-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 clamp(20px, 3vw, 40px) 48px;
}
.ttl-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
  padding-top: 24px;
  margin-bottom: 16px;
}
.ttl-heading-text { min-width: 0; }
.ttl-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}
.ttl-subtitle {
  margin: 2px 0 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}
.ttl-heading-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.ttl-ghost-button {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 30px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: none;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 13px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
}
.ttl-ghost-button:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.ttl-ghost-button[aria-expanded='true'] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.ttl-ghost-button-icon { transition: transform 0.15s; }

/* 新建待办：整页唯一的主操作区。外层 16 = 内层 8 + 内边距 8。 */
.ttl-composer {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 20px;
  padding: 8px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: var(--dsw-shadow-lv1);
  transition: border-color 0.15s, box-shadow 0.15s;
  animation: ttl-fade-in 160ms var(--ttl-ease-out);
}
.ttl-composer:hover { border-color: var(--dsw-alias-border-l3); }
.ttl-composer:focus-within {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 55%, transparent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
}
.ttl-composer-input {
  /* 基础宽度取 150px 而不是 220px：composer 是 flex-wrap 容器，十七期又加了一个
     「预计用时」选择器（约 107px），220px 的信息在 916px 真机宽度下会把「添加」
     挤到第二行单独成行。改成 150px 后整行放得下，输入框靠 flex-grow 吃掉剩余空间，
     窄面板时仍按原有换行规则优雅折行。 */
  flex: 1 1 150px;
  min-width: 0;
  height: 36px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: none;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
}
.ttl-composer-input:focus { outline: none; }
.ttl-composer-input::placeholder { color: var(--dsw-alias-label-caption); }
.ttl-composer .ttl-project-select {
  height: 32px;
  border-color: transparent;
  background: var(--dsw-alias-bg-module-platform);
}
.ttl-composer .ttl-project-select:hover {
  border-color: var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-primary);
}
.ttl-composer .ttl-button-primary { height: 36px; padding: 0 18px; }
/* 「批量」是捕获区的模式切换，不是第二个主操作：保持 ghost 层级。 */
.ttl-composer-batch { height: 32px; padding: 0 8px; }
.ttl-create-suggest {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 6;
  width: min(420px, 100%);
}
.ttl-create-suggest .ttl-file-suggest {
  position: static;
  right: auto;
  bottom: auto;
  max-height: 236px;
}
.ttl-input {
  flex: 1;
  min-width: 0;
  height: 32px;
  padding: 0 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  transition: border-color 0.15s;
}
.ttl-input:hover { border-color: var(--dsw-alias-border-l2); }
.ttl-input:focus {
  outline: none;
  border-color: var(--dsw-alias-state-business-primary);
}
.ttl-input::placeholder { color: var(--dsw-alias-label-caption); }
.ttl-button {
  flex: none;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  font: inherit;
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s, box-shadow 0.15s, transform var(--ttl-dur-fast) var(--ttl-ease-out);
}
.ttl-button:active:not(:disabled) { transform: scale(0.98); }
.ttl-button-primary {
  height: 34px;
  padding: 0 16px;
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
  font-weight: 500;
}
.ttl-button-primary:hover { background: var(--dsw-alias-button-primary-hover); }
.ttl-button-outline {
  height: 30px;
  padding: 0 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  background: none;
  color: var(--dsw-alias-label-secondary);
}
.ttl-button-outline:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.ttl-button:disabled { opacity: 0.5; cursor: not-allowed; }
.ttl-button:focus-visible,
.ttl-ghost-button:focus-visible,
.ttl-seg-item:focus-visible,
.ttl-link:focus-visible,
.ttl-toast-action:focus-visible,
.ttl-toast-close:focus-visible,
.ttl-select select:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}

/* 数据区：视图/筛选控制与列表同属一张卡片，成为唯一的数据容器。 */
.ttl-data {
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-base);
  box-shadow: var(--dsw-shadow-lv1);
  overflow: hidden;
}
.ttl-data > .ttl-toolbar {
  padding: 8px 12px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
}
.ttl-data .ttl-gantt,
.ttl-data .ttl-calendar,
.ttl-data .ttl-table-wrap {
  border: 0;
  border-radius: 0;
}
.ttl-data .ttl-list > .ttl-board { padding: 12px 12px 16px; }
/* 工具栏固定两行：第一行视图 + 搜索；第二行视图专属控件 + 全局筛选。 */
.ttl-toolbar {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
}
.ttl-toolbar-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
}
.ttl-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.ttl-seg {
  display: inline-flex;
  gap: 2px;
  padding: 2px;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-module-platform);
}
.ttl-seg-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 10px;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 13px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ttl-dur-fast) var(--ttl-ease-out),
    color var(--ttl-dur-fast) var(--ttl-ease-out),
    box-shadow var(--ttl-dur-fast) var(--ttl-ease-out);
}
.ttl-seg-item:hover { color: var(--dsw-alias-label-primary); }
.ttl-seg-item[aria-pressed='true'] {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  box-shadow: var(--dsw-shadow-lv1);
}
.ttl-seg-count {
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  animation: ttl-count-pop 200ms var(--ttl-ease-out);
}
.ttl-seg-item[aria-pressed='true'] .ttl-seg-count { color: var(--dsw-alias-label-secondary); }
.ttl-select {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
}
.ttl-select select {
  height: 28px;
  padding: 0 6px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.ttl-refreshing {
  min-width: 52px;
  font-size: 12px;
  line-height: 20px;
  color: var(--dsw-alias-label-tertiary);
  text-align: right;
}
.ttl-list { display: block; }

/* 瞬时提示：绝对定位在面板底部，出现/消失都不改变布局高度。 */
.ttl-toast-host {
  position: absolute;
  left: 50%;
  bottom: 44px;
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: max-content;
  max-width: min(420px, calc(100% - 32px));
  transform: translateX(-50%);
  pointer-events: none;
}
.ttl-toast {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  padding: 8px 8px 8px 12px;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-toast-bg);
  color: var(--dsw-alias-toast-label);
  font-size: 13px;
  line-height: 20px;
  box-shadow: var(--dsw-shadow-lv3);
  animation: ttl-toast-in 160ms ease-out;
}
.ttl-toast-icon { display: inline-flex; flex: none; }
.ttl-toast-icon[data-kind='success'] { color: var(--dsw-alias-state-success-secondary); }
.ttl-toast-icon[data-kind='error'] { color: var(--dsw-alias-state-error-secondary); }
.ttl-toast-text { min-width: 0; overflow-wrap: anywhere; }
.ttl-toast-action {
  flex: none;
  height: 24px;
  padding: 0 8px;
  border: 0;
  border-radius: 6px;
  background: color-mix(in srgb, var(--dsw-alias-toast-label) 16%, transparent);
  color: var(--dsw-alias-toast-label);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
}
.ttl-toast-action:hover { background: color-mix(in srgb, var(--dsw-alias-toast-label) 26%, transparent); }
.ttl-toast-close {
  flex: none;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: color-mix(in srgb, var(--dsw-alias-toast-label) 70%, transparent);
  font: inherit;
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
}
.ttl-toast-close:hover {
  background: color-mix(in srgb, var(--dsw-alias-toast-label) 16%, transparent);
  color: var(--dsw-alias-toast-label);
}
@keyframes ttl-toast-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}

.ttl-rows {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ttl-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border-radius: 12px;
}
.ttl-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ttl-row-inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.ttl-detail-toggle {
  flex: none;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.ttl-detail-toggle:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.ttl-detail-toggle:disabled { opacity: 0.5; cursor: not-allowed; }
.ttl-detail-toggle:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.ttl-detail-toggle svg { transition: transform 0.15s; }
.ttl-detail-toggle-expanded svg { transform: rotate(90deg); }
.ttl-row-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ttl-row-titleline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.ttl-row-title {
  min-width: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 23px;
  overflow-wrap: anywhere;
}
.ttl-row[data-status='completed'] .ttl-row-title { color: var(--dsw-alias-label-tertiary); }.ttl-badge {
  display: inline-flex;
  align-items: center;
  flex: none;
  height: 18px;
  padding: 0 7px;
  border: 0;
  border-radius: 9999px;
  background: color-mix(in srgb, var(--dsw-alias-label-secondary) 9%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}
.ttl-badge-completed {
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, transparent);
  color: var(--dsw-alias-state-success-primary);
}
/* 状态：胶囊 + 状态点（颜色沿用胶囊文字色）。 */
.ttl-status-badge::before {
  content: '';
  flex: none;
  width: 5px;
  height: 5px;
  margin-right: 4px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.9;
}
.ttl-badge-row { display: inline-flex; flex-wrap: nowrap; align-items: center; gap: 4px; }
/* 类型：小号圆角矩形标签（与状态胶囊区分层级）。 */
.ttl-badge.ttl-type-badge {
  border-radius: 5px;
  padding: 0 6px;
  font-size: 10.5px;
  letter-spacing: 0.02em;
}
/* 优先级：箭头 + 文字，不再用第二个彩色胶囊，避免「标签汤」。 */
.ttl-badge.ttl-priority-badge {
  gap: 3px;
  padding: 0;
  background: none;
  font-weight: 500;
}
.ttl-priority-arrow { font-size: 11px; line-height: 1; }
.ttl-badge.ttl-priority-badge.ttl-priority-high { background: none; color: var(--dsw-alias-state-error-primary); }
.ttl-badge.ttl-priority-badge.ttl-priority-medium { background: none; color: var(--dsw-alias-state-warn-label); }
.ttl-badge.ttl-priority-badge.ttl-priority-low { background: none; color: var(--dsw-alias-label-tertiary); }
.ttl-priority-select select { min-width: 64px; }
.ttl-type-select select { min-width: 76px; }
.ttl-badge.ttl-type-bug {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
  color: var(--dsw-alias-state-error-primary);
}
.ttl-badge.ttl-type-feature {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
  color: var(--dsw-alias-state-business-primary);
}
.ttl-badge.ttl-type-improvement {
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent);
  color: var(--dsw-alias-state-success-primary);
}
.ttl-badge.ttl-type-question {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
  color: var(--dsw-alias-state-warn-primary);
}
.ttl-badge.ttl-type-chore,
.ttl-badge.ttl-type-other {
  background: color-mix(in srgb, var(--dsw-alias-label-secondary) 9%, transparent);
  color: var(--dsw-alias-label-secondary);
}

.ttl-row-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 14px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}
.ttl-time-label {
  margin-right: 4px;
  color: var(--dsw-alias-label-secondary);
}
.ttl-row-detail {
  margin: 0 2px 2px;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 20px;
  animation: ttl-fade-down 160ms var(--ttl-ease-out);
}
.ttl-detail-list {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto minmax(0, 1fr);
  gap: 2px 10px;
  margin: 0;
}
.ttl-detail-label {
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}
.ttl-detail-value {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  overflow-wrap: anywhere;
  font-variant-numeric: tabular-nums;
}
.ttl-detail-id {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  overflow-wrap: anywhere;
}
.ttl-row-actions {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 2px;
}
.ttl-link {
  padding: 2px 3px;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
  cursor: pointer;
}
.ttl-link:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.ttl-link:disabled { opacity: 0.5; cursor: not-allowed; }
.ttl-link-danger { color: var(--dsw-alias-state-error-primary); }
/* 表格「完成时间」列双行：时刻 + 用时 / 进行中。 */
.ttl-td-time .ttl-time-primary { display: block; line-height: 18px; }
.ttl-time-duration {
  display: block;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  /* 完成后这一行才出现，淡入让「用时」自然接手。 */
  animation: ttl-fade-in 160ms var(--ttl-ease-out);
}
/* 表格行尾「⋯」与行内菜单：与看板卡片同一套动作模型。 */
.ttl-row-more {
  width: 22px;
  height: 22px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--dsw-alias-label-tertiary);
  font: inherit;
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
}
.ttl-row-more:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.ttl-row-more:disabled { opacity: 0.5; cursor: not-allowed; }
/* 表格行尾：⋯ 在上，展开后的动作在下，整列右对齐且不撑破操作列。 */
.ttl-table-more {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}
.ttl-row-menu {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0;
  animation: ttl-fade-down var(--ttl-dur-fast) var(--ttl-ease-out);
}
.ttl-row-menu-item {
  padding: 1px 2px;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
  cursor: pointer;
}
.ttl-row-menu-item:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.ttl-row-menu-item:disabled { opacity: 0.5; cursor: not-allowed; }
.ttl-row-menu-item-danger { color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 78%, transparent); }
.ttl-row-menu-item-danger:hover { color: var(--dsw-alias-state-error-primary); }
.ttl-row-edit-actions { display: inline-flex; align-items: center; justify-content: flex-end; gap: 6px; }
/* 行内编辑时状态列改为两个紧凑选择器（可见标签隐藏，aria-label 仍在）。 */
.ttl-edit-status { display: flex; align-items: center; gap: 4px; }
.ttl-edit-status .ttl-select > span { display: none; }
.ttl-edit-status .ttl-select select { max-width: 78px; font-size: 12px; }
.ttl-edit-input {
  flex: 1;
  height: 30px;
  min-width: 120px;
  font-size: 13px;
}.ttl-placeholder {
  min-height: 240px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
  text-align: center;
  color: var(--dsw-alias-label-tertiary);
  font-size: 13px;
  line-height: 20px;
  animation: ttl-fade-in var(--ttl-dur-base) var(--ttl-ease-out);
}

.ttl-placeholder-title {
  margin: 0 0 4px;
  color: var(--dsw-alias-label-secondary);
  font-size: 14px;
  font-weight: 500;
  line-height: 22px;
}
.ttl-placeholder-hint {
  margin: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 20px;
}
.ttl-placeholder-error .ttl-placeholder-title { color: var(--dsw-alias-state-error-primary); }
.ttl-placeholder-action { margin-top: 14px; }
.ttl-error-detail {
  margin: 8px 0 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
  overflow-wrap: anywhere;
}.ttl-skeleton {
  display: flex;
  flex-direction: column;
}
.ttl-skeleton-head {
  display: flex;
  align-items: center;
  gap: 24px;
  height: 36px;
  padding: 0 12px;
  background: var(--dsw-alias-bg-module-platform);
}
.ttl-skeleton-row {
  display: grid;
  /* 与 .ttl-table 的列宽同口径（标题吃剩余，状态列固定），骨架屏不跳列。 */
  grid-template-columns: 20px minmax(0, 1fr) 72px 132px 100px 100px 92px;
  align-items: center;
  gap: 12px;
  height: 42px;
  padding: 0 12px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.ttl-skeleton-row .ttl-skeleton-bar { width: 100%; }
.ttl-skeleton-bar {
  height: 10px;
  border-radius: 5px;
  background: var(--dsw-alias-bg-skeleton);
  animation: ttl-pulse 1.4s ease-in-out infinite;
}
.ttl-skeleton-bar-small { height: 8px; }
.ttl-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
@keyframes ttl-pulse {
  0%, 100% { opacity: 0.45; }
  50% { opacity: 1; }
}

.ttl-project-input { flex: 0 0 168px; }
.ttl-edit-project { flex: 0 0 120px; min-width: 90px; }
.ttl-project-picker { display: flex; flex: 0 1 190px; align-items: center; gap: 6px; min-width: 0; }
.ttl-project-picker-custom { flex: 0 1 250px; }
.ttl-project-picker .ttl-project-input { flex: 1; min-width: 0; }
.ttl-project-select {
  flex: 1;
  min-width: 0;
  height: 36px;
  padding: 0 6px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}
.ttl-project-back { flex: none; font-size: 12px; white-space: nowrap; }
.ttl-td .ttl-project-picker { flex: 0 1 190px; }
.ttl-board-edit .ttl-project-picker { flex: 1 1 100%; }
.ttl-calendar-entry-edit .ttl-project-picker { flex: 1 1 100%; }
.ttl-gantt-row-edit .ttl-project-picker { flex: 0 1 220px; }.ttl-badge-project {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  padding: 0;
  background: none;
  color: var(--dsw-alias-label-secondary);
  font-weight: 400;
}
.ttl-project-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-label-tertiary);
}
.ttl-badge-project[data-tone='business'] .ttl-project-dot { background: var(--dsw-alias-state-business-primary); }
.ttl-badge-project[data-tone='done'] .ttl-project-dot { background: var(--dsw-alias-state-done-primary); }
.ttl-badge-project[data-tone='success'] .ttl-project-dot { background: var(--dsw-alias-state-success-primary); }
.ttl-badge-project[data-tone='warn'] .ttl-project-dot { background: var(--dsw-alias-state-warn-primary); }
.ttl-badge-project[data-tone='error'] .ttl-project-dot { background: var(--dsw-alias-state-error-primary); }
.ttl-badge-project[data-tone='idle'] .ttl-project-dot { background: var(--dsw-alias-label-caption); }
.ttl-project-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ttl-badge-project-none { color: var(--dsw-alias-label-caption); }

.ttl-list-group {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 10px 0 2px;
  padding: 0 8px;
  list-style: none;
}
.ttl-list-group-label {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  overflow-wrap: anywhere;
}
.ttl-gantt {
  --ttl-gantt-label-width: 200px;
  --ttl-gantt-duration-width: 84px;
  position: relative;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
}
.ttl-gantt-scroll { overflow-x: auto; overflow-y: hidden; }
.ttl-gantt-scroll:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: -2px;
}
.ttl-gantt-body {
  position: relative;
  min-width: calc(var(--ttl-gantt-label-width) + var(--ttl-gantt-duration-width) + 240px);
}
/* 「现在」竖线：覆盖层左右避开标签列与用时列，线本身按轨道百分比定位。 */
.ttl-gantt-now-layer {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--ttl-gantt-label-width);
  right: var(--ttl-gantt-duration-width);
  z-index: 2;
  pointer-events: none;
}
.ttl-gantt-now-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--dsw-alias-state-error-primary);
}
.ttl-gantt-head {
  display: flex;
  align-items: stretch;
  height: 30px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
}
.ttl-gantt-head-label,
.ttl-gantt-head-duration {
  position: sticky;
  flex: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 1;
}
.ttl-gantt-head-label {
  left: 0;
  z-index: 4;
  width: var(--ttl-gantt-label-width);
  padding: 0 10px;
}
.ttl-gantt-head-duration {
  right: 0;
  z-index: 4;
  justify-content: flex-end;
  width: var(--ttl-gantt-duration-width);
  padding: 0 10px;
  border-left: 0.5px solid var(--dsw-alias-border-l1);
}
.ttl-gantt-head-track {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  height: 100%;
}
.ttl-gantt-tick-label {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 1;
  white-space: nowrap;
  pointer-events: none;
}
/* 首个刻度贴住轨道左缘：改为左对齐，避免被固定标签列盖住半截。 */
.ttl-gantt-tick-label-start { transform: translate(0, -50%); }
.ttl-gantt-now-label {
  position: absolute;
  top: 50%;
  right: 2px;
  transform: translateY(-50%);
  padding: 0 4px;
  border-radius: 3px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-state-error-primary);
  font-size: 11px;
  line-height: 1;
  white-space: nowrap;
  z-index: 5;
}
.ttl-gantt-group-head {
  display: flex;
  align-items: stretch;
  height: 30px;
  background: var(--dsw-alias-bg-module-platform);
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.ttl-gantt-group-toggle {
  display: flex;
  align-items: stretch;
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.ttl-gantt-group-toggle:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ttl-gantt-group-toggle:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: -2px;
}
.ttl-gantt-group-name {
  position: sticky;
  left: 0;
  z-index: 3;
  flex: none;
  width: var(--ttl-gantt-label-width);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 500;
  overflow: hidden;
}
.ttl-gantt-group-toggle:hover .ttl-gantt-group-name { background: var(--dsw-alias-interactive-bg-hover); }
.ttl-gantt-group-project {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ttl-gantt-group-count {
  flex: none;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  font-weight: 400;
}
.ttl-gantt-group-summary {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 16px 0 10px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 1;
  white-space: nowrap;
  overflow: hidden;
}
.ttl-gantt-group-sep { color: var(--dsw-alias-label-tertiary); }
.ttl-gantt-group-duration {
  position: sticky;
  right: 0;
  z-index: 3;
  flex: none;
  width: var(--ttl-gantt-duration-width);
  box-sizing: border-box;
  background: var(--dsw-alias-bg-module-platform);
  border-left: 0.5px solid var(--dsw-alias-border-l1);
}
.ttl-gantt-group-toggle:hover .ttl-gantt-group-duration { background: var(--dsw-alias-interactive-bg-hover); }
.ttl-gantt-row {
  display: flex;
  align-items: stretch;
  height: 30px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  cursor: pointer;
}
.ttl-gantt-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ttl-gantt-row-label {
  position: sticky;
  left: 0;
  z-index: 3;
  flex: none;
  width: var(--ttl-gantt-label-width);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 100%;
  padding: 0 8px;
  border: 0;
  background: var(--dsw-alias-bg-base);
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  overflow: hidden;
}
.ttl-gantt-row:hover .ttl-gantt-row-label { background: var(--dsw-alias-interactive-bg-hover); }
.ttl-gantt-row-label:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: -2px;
}
.ttl-gantt-caret {
  position: relative;
  flex: none;
  width: 12px;
  height: 12px;
  color: var(--dsw-alias-label-tertiary);
}
.ttl-gantt-caret::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 3px;
  width: 4px;
  height: 4px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  transform: rotate(-45deg);
  transition: transform var(--ttl-dur-fast) var(--ttl-ease-out);
}
.ttl-gantt-caret[data-expanded='true']::before { transform: rotate(45deg); }
.ttl-gantt-row-label .ttl-gantt-caret { margin-left: auto; opacity: 0.75; }
.ttl-gantt-dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-state-warn-primary);
}
.ttl-gantt-dot[data-status='completed'] { background: var(--dsw-alias-state-success-primary); }
.ttl-gantt-title {
  flex: 1;
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ttl-gantt-track {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  height: 100%;
}
.ttl-gantt-grid {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--dsw-alias-border-l1);
}
/* 条形按百分比定位；min-width 保证极短任务仍可点/可看，溢出部分被用时列盖住。 */
.ttl-gantt-bar {
  position: absolute;
  top: 7px;
  height: 16px;
  min-width: 4px;
  border-radius: 8px;
  /* 时间条从左向右「画」出来，呼应创建 → 完成的时间方向。 */
  animation: ttl-bar-draw 420ms var(--ttl-ease-out) both;
}
.ttl-gantt-bar-completed { background: var(--dsw-alias-state-success-secondary); }
.ttl-gantt-bar-ongoing {
  background: var(--dsw-alias-state-business-primary);
  border-right: 2px dashed var(--dsw-alias-label-primary-foreground);
  box-sizing: border-box;
}
.ttl-gantt-duration-cell {
  position: sticky;
  right: 0;
  z-index: 4;
  flex: none;
  width: var(--ttl-gantt-duration-width);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  padding: 0 10px;
  border-left: 0.5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ttl-gantt-row:hover .ttl-gantt-duration-cell { background: var(--dsw-alias-interactive-bg-hover); }
.ttl-gantt-duration-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ttl-gantt-duration-ongoing { color: var(--dsw-alias-state-business-primary); }
.ttl-gantt-duration-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-state-business-primary);
}
.ttl-gantt-row-detail {
  padding: 8px 10px 8px calc(var(--ttl-gantt-label-width) + 10px);
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-module-platform);
}
.ttl-gantt-row-detail-inner { max-width: 890px; }
.ttl-gantt-row-edit {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
}
.ttl-gantt-row-edit .ttl-input { min-width: 140px; }
.ttl-gantt-row-detail-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 2px;
  margin-top: 4px;
}
.ttl-gantt-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 14px;
  padding: 7px 10px;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 16px;
}
.ttl-gantt-legend { display: inline-flex; align-items: center; gap: 5px; }
.ttl-gantt-legend-swatch {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-secondary);
}
.ttl-gantt-legend-swatch[data-kind='ongoing'] { background: var(--dsw-alias-state-business-primary); }
.ttl-gantt-legend-swatch[data-kind='now'] {
  width: 2px;
  height: 12px;
  border-radius: 1px;
  background: var(--dsw-alias-state-error-primary);
}
.ttl-gantt-footer-summary { margin-left: auto; }
@media (max-width: 720px) {
  .ttl-gantt {
    --ttl-gantt-label-width: 168px;
    --ttl-gantt-duration-width: 84px;
  }
}
@media (max-width: 560px) {
  .ttl-gantt {
    --ttl-gantt-label-width: 148px;
    --ttl-gantt-duration-width: 76px;
  }
}
/* 设置卡：页头「设置」入口展开的一张卡（与「对话录入」卡片同一种形态）。 */
.ttl-settings {
  margin-bottom: 16px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  overflow: hidden;
  animation: ttl-fade-in 160ms var(--ttl-ease-out);
}
.ttl-settings-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
}
.ttl-settings-title { color: var(--dsw-alias-label-primary); font-weight: 500; }
.ttl-settings-hint { margin-left: auto; color: var(--dsw-alias-label-tertiary); font-size: 12px; }
.ttl-settings-body { padding: 0 12px 10px; }
.ttl-pref-row { display: flex; align-items: center; gap: 24px; padding: 2px 0 4px; }
.ttl-pref-text {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ttl-pref-title {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
}
.ttl-pref-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.ttl-pref-error {
  color: var(--dsw-alias-state-error-primary);
  font-size: 12px;
  line-height: 18px;
  overflow-wrap: anywhere;
}
.ttl-pref-switch {
  position: relative;
  flex: none;
  width: 36px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--dsw-alias-border-l4);
  cursor: pointer;
  transition: background-color 150ms var(--ttl-ease-out);
}
.ttl-pref-switch[data-checked='true'] { background: var(--dsw-alias-state-business-primary); }
.ttl-pref-switch:disabled { opacity: 0.5; cursor: default; }
.ttl-pref-switch:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.ttl-pref-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dsw-alias-bg-base);
  box-shadow: var(--dsw-shadow-lv1);
  transform: translateX(0);
  transition: transform 150ms var(--ttl-ease-out);
}
.ttl-pref-switch[data-checked='true'] .ttl-pref-knob { transform: translateX(16px); }

/* 十八期：对话提取块（设置卡第二段）。与快速入口共用行样式，只补自己的排版。 */
.ttl-extract-block {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
}
.ttl-extract-head {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: 4px;
}
.ttl-extract-title {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
}
.ttl-extract-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.ttl-extract-model {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 2px 0 0;
}
.ttl-extract-model-label {
  flex: none;
  color: var(--dsw-alias-label-caption);
  font-size: 11px;
  white-space: nowrap;
}
.ttl-extract-model-value {
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.ttl-extract-model-value[data-tone='muted'] { color: var(--dsw-alias-label-tertiary); }
.ttl-extract-model-value[data-tone='active'] { color: var(--dsw-alias-state-business-primary); font-weight: 500; }
.ttl-extract-model-value[data-tone='error'] { color: var(--dsw-alias-state-error-primary); }
.ttl-extract-actions { padding-top: 6px; }
.ttl-extract-usage {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 2px 0 4px;
}
.ttl-extract-usage-label {
  flex: none;
  color: var(--dsw-alias-label-caption);
  font-size: 11px;
  white-space: nowrap;
}
.ttl-extract-usage-value {
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.ttl-extract-usage-reset {
  flex: none;
  padding: 0;
  border: 0;
  background: none;
  color: var(--dsw-alias-state-business-primary);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}
.ttl-extract-usage-reset:hover { text-decoration: underline; }
.ttl-extract-note {
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 16px;
}

.ttl-chat {
  margin-bottom: 16px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  overflow: hidden;
  animation: ttl-fade-in 160ms var(--ttl-ease-out);
}

.ttl-chat-headrow {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-right: 12px;
}
.ttl-chat-headrow .ttl-chat-head { flex: 1; min-width: 0; }
.ttl-chat-workspace { display: inline-flex; flex: none; align-items: center; gap: 4px; }
.ttl-chat-workspace-label { color: var(--dsw-alias-label-tertiary); font-size: 11px; white-space: nowrap; }
.ttl-chat-workspace-select {
  max-width: 180px;
  height: 24px;
  padding: 0 4px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 6px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}
.ttl-chat-head {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border: 0;
  background: none;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
}
.ttl-chat-head:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ttl-chat-head:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.ttl-chat-head-title { color: var(--dsw-alias-label-primary); font-weight: 500; }
.ttl-chat-head-hint { margin-left: auto; color: var(--dsw-alias-label-tertiary); font-size: 12px; }
.ttl-chat-chevron { transition: transform 0.15s; }
.ttl-chat-chevron-open { transform: rotate(90deg); }
.ttl-chat-body { padding: 0 12px 12px; }
.ttl-chat-log {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 260px;
  overflow-y: auto;
  padding: 4px 0 8px;
}
.ttl-chat-line { display: flex; }
.ttl-chat-line-user { justify-content: flex-end; }
.ttl-chat-line-assistant { justify-content: flex-start; }
.ttl-chat-bubble {
  max-width: 86%;
  padding: 6px 10px;
  border-radius: 12px;
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.ttl-chat-bubble-user {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
}
.ttl-chat-bubble-assistant {
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
}
.ttl-chat-text { white-space: pre-wrap; }
.ttl-chat-undo {
  margin-top: 4px;
  height: 24px;
  padding: 0 8px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 8px;
  background: none;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.ttl-chat-undo:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.ttl-chat-compose { position: relative; display: flex; align-items: flex-end; gap: 8px; }
.ttl-chat-input {
  flex: 1;
  min-width: 0;
  height: auto;
  min-height: 36px;
  padding: 8px 10px;
  resize: vertical;
  font-size: 13px;
  line-height: 20px;
}
.ttl-chat-send { height: 36px; }.ttl-table-wrap {
  overflow-x: auto;
}
.ttl-table {
  width: 100%;
  /* 固定列宽：列宽只由 col 决定，不随标题长短跳动（否则长标题会挤扁状态列，徽标被迫换行）。 */
  table-layout: fixed;
  min-width: 860px;
  border-collapse: collapse;
  font-size: 13px;
}
/* 列宽口径：标题吃掉剩余宽度，其余列固定，保证「状态」列永远放得下一行徽标。 */
.ttl-col-check { width: 40px; }
.ttl-col-project { width: 104px; }
.ttl-col-status { width: 160px; }
.ttl-col-createdAt { width: 126px; }
.ttl-col-completedAt { width: 126px; }
/* 操作列 118 → 136px：十七期行尾菜单多了「搁置 / 取回」一项（4 项 × 28px = 112px +
   左右各 12px 内边距），118px 装不下会让「删除」掉到第二行、行高被撑到 40px。 */
.ttl-col-actions { width: 136px; }
.ttl-th {
  height: 34px;
  padding: 0 12px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.02em;
  text-align: left;
  white-space: nowrap;
}
.ttl-th-check { width: 40px; padding: 0 4px 0 12px; }
.ttl-th-right { text-align: right; }
.ttl-th-sortable { padding: 0; }
.ttl-th-button {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 34px;
  padding: 0 12px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 11px;
  letter-spacing: 0.02em;
  line-height: 16px;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
}
.ttl-th-right .ttl-th-button { justify-content: flex-end; }
.ttl-th-button:hover { color: var(--dsw-alias-label-primary); }
.ttl-th-button-active { color: var(--dsw-alias-label-primary); }
.ttl-th-arrow { color: var(--dsw-alias-label-tertiary); font-size: 9px; line-height: 1; }
.ttl-table-row {
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  transition: background 0.12s ease-out;
  /* 新行 / 切视图时淡入；animation-delay 由行索引注入，形成轻错位。 */
  animation: ttl-fade-in var(--ttl-dur-base) var(--ttl-ease-out) both;
}
.ttl-table-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ttl-table tbody tr:last-child { border-bottom: 0; }
.ttl-table-group-row .ttl-td {
  padding: 10px 12px 4px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  font-weight: 500;
}
.ttl-td {
  padding: 11px 12px;
  color: var(--dsw-alias-label-primary);
  vertical-align: middle;
  line-height: 20px;
}
.ttl-td-check { width: 40px; padding: 11px 4px 11px 12px; }
.ttl-td-title { max-width: none; }
.ttl-td-time {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 20px;
  white-space: nowrap;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.ttl-td-actions { text-align: right; white-space: nowrap; }
/* 操作区默认压低，行 hover / 键盘聚焦时再提亮，避免整张表被按钮占满注意力。 */
.ttl-td-actions .ttl-link { color: var(--dsw-alias-label-tertiary); }
.ttl-td-actions .ttl-link:hover { color: var(--dsw-alias-label-primary); }
.ttl-table-row:hover .ttl-td-actions .ttl-link,
.ttl-table-row:focus-within .ttl-td-actions .ttl-link { color: var(--dsw-alias-label-secondary); }
.ttl-td-actions .ttl-link.ttl-link-danger { color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 72%, transparent); }
.ttl-table-row:hover .ttl-td-actions .ttl-link.ttl-link-danger,
.ttl-td-actions .ttl-link.ttl-link-danger:hover { color: var(--dsw-alias-state-error-primary); }
.ttl-table-title-button {
  display: -webkit-box;
  width: 100%;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  text-align: left;
  overflow: hidden;
  overflow-wrap: anywhere;
  /* 最多两行：长标题截断为省略号，完整文案在 title 与「详情」里可见，行高保持稳定。 */
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  cursor: pointer;
}
.ttl-table-title-button:hover { color: var(--dsw-alias-state-business-primary); }
.ttl-table-row[data-status='completed'] .ttl-table-title-button { color: var(--dsw-alias-label-secondary); }
.ttl-table-detail-row .ttl-td { padding: 0 12px 10px; }

.ttl-board {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding-bottom: 4px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
}
.ttl-board:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: -2px; border-radius: var(--dsw-radius-md); }
.ttl-board-column {
  display: flex;
  flex: 0 0 clamp(240px, 30vw, 360px);
  flex-direction: column;
  min-width: 0;
  max-width: 360px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  background: var(--dsw-alias-bg-module-platform);
  scroll-snap-align: start;
}
.ttl-board-column-head {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  padding-left: 10px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 12px 12px 0 0;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
}
.ttl-board-column-title { display: flex; flex: 1 1 auto; align-items: center; gap: 6px; min-width: 0; margin: 0; color: inherit; font: inherit; }
.ttl-board-column-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ttl-board-dot { flex: none; width: 6px; height: 6px; border-radius: 50%; background: var(--dsw-alias-label-tertiary); }
.ttl-board-dot[data-status='pending'] { background: var(--dsw-alias-label-secondary); }
.ttl-board-dot[data-status='completed'] { background: var(--dsw-alias-state-success-primary); }
.ttl-board-dot[data-status='project'] { width: 5px; height: 5px; }
.ttl-board-column-count { flex: none; color: var(--dsw-alias-label-tertiary); font-variant-numeric: tabular-nums; }
.ttl-board-add {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--dsw-alias-label-tertiary);
  font: inherit;
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
}
.ttl-board-add:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.ttl-board-add:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.ttl-board-column-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 56vh;
  padding: 8px;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.ttl-board-column-body:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: -2px; border-radius: 0 0 12px 12px; }
.ttl-board-list { display: flex; flex-direction: column; gap: 8px; }
.ttl-board-lanes { display: flex; flex-direction: column; gap: 12px; }
.ttl-board-lane { display: flex; flex-direction: column; gap: 6px; }
.ttl-board-lane-head { display: flex; align-items: center; gap: 4px; padding: 0 2px 4px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); }
.ttl-board-lane-toggle { display: inline-flex; flex: 1 1 auto; align-items: center; gap: 6px; min-width: 0; height: 24px; padding: 0 2px; border: 0; border-radius: 6px; background: none; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; line-height: 1; text-align: left; cursor: pointer; }
.ttl-board-lane-toggle:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.ttl-board-lane-toggle:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.ttl-board-lane-caret { flex: none; color: var(--dsw-alias-label-tertiary); font-size: 10px; }
.ttl-board-lane-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ttl-board-lane-count { flex: none; color: var(--dsw-alias-label-tertiary); font-size: 11px; font-variant-numeric: tabular-nums; }
.ttl-board-move { display: inline-flex; align-items: center; gap: 4px; }
.ttl-board-action-label { color: var(--dsw-alias-label-tertiary); font-size: 11px; white-space: nowrap; }
.ttl-board-move-select { height: 24px; max-width: 150px; padding: 0 4px; border: 0.5px solid var(--dsw-alias-border-l3); border-radius: 6px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer; }
.ttl-board-move-select:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.ttl-board-compact .ttl-board-card { gap: 2px; padding: 6px 28px 6px 32px; }
.ttl-board-compact .ttl-board-check { top: 6px; left: 6px; width: 18px; height: 18px; }
.ttl-board-compact .ttl-board-more { top: 4px; right: 2px; }
.ttl-board-compact .ttl-board-card-title { -webkit-line-clamp: 1; }
.ttl-board-compact .ttl-board-card-files { display: none; }
.ttl-board-compact .ttl-board-project-name { display: none; }
.ttl-board-compact .ttl-board-column-body,
.ttl-board-compact .ttl-board-list { gap: 6px; }
.ttl-board-compact .ttl-board-lanes { gap: 8px; }
.ttl-board-column-empty { margin: 0; padding: 12px 4px; color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px; text-align: center; }
.ttl-board-showmore { align-self: stretch; flex: none; height: 26px; border: 0; border-radius: 6px; background: none; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer; }
.ttl-board-showmore:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.ttl-board-showmore:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.ttl-board-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 9px 32px 9px 36px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  background: var(--dsw-alias-bg-base);
  transition: border-color 0.15s, box-shadow 0.15s, transform 0.16s var(--ttl-ease-out);
  animation: ttl-rise-in 200ms var(--ttl-ease-out) backwards;
}
.ttl-board-card:hover {
  border-color: var(--dsw-alias-border-l3);
  box-shadow: var(--dsw-shadow-lv1);
  transform: translateY(-1px);
}
.ttl-board-card-editing { padding: 9px 10px; }
.ttl-board-card-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.ttl-board-card-title {
  display: -webkit-box;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  overflow-wrap: anywhere;
  overflow: hidden;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.ttl-board-card[data-status='completed'] .ttl-board-card-title { color: var(--dsw-alias-label-secondary); }
.ttl-board-card-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px 10px;
  min-width: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}
.ttl-board-project { display: inline-flex; align-items: center; gap: 4px; min-width: 0; max-width: 100%; }
.ttl-board-project-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* 勾选圈：表格行首与看板卡片共用（看板只额外负责定位）。 */
.ttl-check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 1.5px solid var(--dsw-alias-border-l4);
  border-radius: 50%;
  background: none;
  color: transparent;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s, color 0.15s;
}
.ttl-check:hover { border-color: var(--dsw-alias-state-success-primary); }
.ttl-check[data-checked='true'] {
  border-color: var(--dsw-alias-state-success-primary);
  background: var(--dsw-alias-state-success-primary);
  color: var(--dsw-alias-label-primary-foreground);
}
.ttl-check:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
.ttl-check:disabled { opacity: 0.5; cursor: not-allowed; }
/* 勾选：对勾从 0.55 弹到 1；只在状态切换时过渡，首屏不会逐个弹。 */
.ttl-check svg {
  transform: scale(0.55);
  transform-origin: 50% 50%;
  transition: transform 200ms var(--ttl-ease-spring);
}
.ttl-check[data-checked='true'] svg { transform: scale(1); }
.ttl-board-check { position: absolute; top: 8px; left: 8px; }
.ttl-board-more {
  position: absolute;
  top: 6px;
  right: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--dsw-alias-label-tertiary);
  font: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}
.ttl-board-more:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.ttl-board-more:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.ttl-board-card-actions { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }
.ttl-board-action { height: 24px; padding: 0 8px; border: 0; border-radius: 6px; background: none; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; line-height: 1; cursor: pointer; }
.ttl-board-action:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.ttl-board-action:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.ttl-board-action-danger { color: var(--dsw-alias-state-error-primary); }
.ttl-board-confirm { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; margin-top: 2px; padding-top: 6px; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.ttl-board-confirm-text { flex: 1 1 100%; margin: 0; color: var(--dsw-alias-label-tertiary); font-size: 11px; line-height: 16px; }
.ttl-board-confirm-delete { height: 24px; padding: 0 8px; border: 0; border-radius: 6px; background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent); color: var(--dsw-alias-state-error-primary); font: inherit; font-size: 12px; cursor: pointer; }
.ttl-board-confirm-cancel { height: 24px; padding: 0 8px; border: 0; border-radius: 6px; background: none; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer; }
.ttl-board-confirm-delete:focus-visible, .ttl-board-confirm-cancel:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.ttl-board-edit { display: flex; flex-direction: column; gap: 6px; }
.ttl-board-edit .ttl-input { width: 100%; min-width: 0; }
.ttl-search { position: relative; display: inline-flex; align-items: center; gap: 6px; }
.ttl-search input {
  width: 180px;
  max-width: 100%;
  height: 28px;
  padding: 0 8px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
}
.ttl-search input::placeholder { color: var(--dsw-alias-label-caption); }
.ttl-search input:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.ttl-search-count { color: var(--dsw-alias-label-tertiary); font-size: 11px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.ttl-calendar {
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  overflow: hidden;
}
.ttl-calendar-head {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
}
.ttl-calendar-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  font-weight: 500;
  line-height: 22px;
}
.ttl-calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-module-platform);
}
.ttl-calendar-weekday {
  padding: 6px 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 16px;
  text-align: center;
}
.ttl-calendar-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
.ttl-calendar-cell {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-height: 84px;
  padding: 4px 6px;
  border: 0;
  border-right: 0.5px solid var(--dsw-alias-border-l1);
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  text-align: left;
  overflow: hidden;
  cursor: pointer;
}
.ttl-calendar-cell:nth-child(7n) { border-right: 0; }
.ttl-calendar-cell:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ttl-calendar-cell-outside { background: var(--dsw-alias-bg-module-platform); }
.ttl-calendar-cell-outside .ttl-calendar-daynum { color: var(--dsw-alias-label-tertiary); }
.ttl-calendar-cell-today .ttl-calendar-daynum {
  color: var(--dsw-alias-state-business-primary);
  font-weight: 600;
}
.ttl-calendar-cell-selected {
  background: var(--dsw-alias-interactive-bg-hover);
  box-shadow: inset 0 0 0 1px var(--dsw-alias-state-business-primary);
}
.ttl-calendar-daynum {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}
.ttl-calendar-items { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.ttl-calendar-item {
  display: block;
  padding: 0 4px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 16px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ttl-calendar-item-completed {
  color: var(--dsw-alias-label-tertiary);
  text-decoration: line-through;
}
.ttl-calendar-more {
  padding: 0 4px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 10px;
  line-height: 14px;
}
.ttl-calendar-month-empty {
  margin: 0;
  padding: 10px 12px;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
}
.ttl-calendar-panel { padding: 10px 12px; border-top: 0.5px solid var(--dsw-alias-border-l2); }
.ttl-calendar-panel-title {
  margin: 0 0 8px;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
}
.ttl-calendar-day-empty { margin: 0; color: var(--dsw-alias-label-tertiary); font-size: 12px; }
.ttl-calendar-day-list { display: flex; flex-direction: column; gap: 6px; margin: 0; padding: 0; list-style: none; }
.ttl-calendar-entry {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  padding: 6px 8px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-module-platform);
  animation: ttl-fade-in var(--ttl-dur-base) var(--ttl-ease-out) both;
}
.ttl-calendar-entry-main {
  display: flex;
  flex: 1 1 240px;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.ttl-calendar-entry-title {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.ttl-calendar-entry-badges { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.ttl-calendar-entry-meta {
  display: flex;
  flex: 1 1 100%;
  flex-wrap: wrap;
  order: 3;
  gap: 2px 12px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}
.ttl-calendar-entry-actions { display: flex; flex: none; flex-wrap: wrap; justify-content: flex-end; gap: 2px; margin-left: auto; }
.ttl-calendar-entry-edit { display: flex; flex: 1 1 100%; flex-wrap: wrap; align-items: center; gap: 6px; }
.ttl-calendar-entry-edit .ttl-input { min-width: 140px; }
.ttl-calendar-nav-button { height: 28px; padding: 0 10px; font-size: 12px; }
.ttl-chat-files { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px; }
.ttl-file-suggest {
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(100% + 6px);
  z-index: 6;
  max-height: 236px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  background: var(--dsw-alias-bg-base);
  box-shadow: 0 4px 16px var(--dsw-alias-bg-mask-1);
  overflow-y: auto;
}
.ttl-file-suggest-hint {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 4px 10px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-tertiary);
  font-size: 10px;
  line-height: 16px;
}
.ttl-file-suggest-status {
  padding: 8px 10px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.ttl-file-suggest-status-error { color: var(--dsw-alias-state-error-primary); }
.ttl-file-suggest-item { display: flex; flex-direction: column; gap: 1px; padding: 5px 10px; cursor: pointer; }
.ttl-file-suggest-item:hover,
.ttl-file-suggest-item-active { background: var(--dsw-alias-interactive-bg-hover); }
.ttl-file-suggest-name { color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 18px; }
.ttl-file-suggest-path {
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 16px;
  overflow-wrap: anywhere;
}
.ttl-file-chips { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px; max-width: 100%; }
.ttl-file-chip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  max-width: 180px;
  height: 20px;
  padding: 0 6px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 6px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 11px;
  line-height: 18px;
  cursor: pointer;
}
.ttl-file-chip:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.ttl-file-chip-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ttl-file-chip-icon { font-size: 10px; line-height: 1; }
.ttl-file-more { color: var(--dsw-alias-label-tertiary); font-size: 11px; line-height: 20px; }
.ttl-title-cell { display: flex; flex-direction: column; align-items: stretch; gap: 3px; min-width: 0; }
.ttl-board-card-files { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }
.ttl-calendar-entry-files { display: flex; flex: 1 1 100%; flex-wrap: wrap; gap: 4px; }
.ttl-detail-files { display: flex; flex-wrap: wrap; gap: 4px; }

/* 导入 / 导出：轻量浮层对话框，内容超高时只滚动对话框主体。 */
.ttl-download-anchor {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.ttl-overlay {
  position: absolute;
  inset: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: var(--dsw-alias-bg-mask-1);
  animation: ttl-fade-in 140ms ease-out;
}
.ttl-dialog {
  display: flex;
  flex-direction: column;
  width: min(560px, 100%);
  max-height: 100%;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-base);
  box-shadow: var(--dsw-shadow-lv3);
  overflow: hidden;
  animation: ttl-dialog-in 200ms var(--ttl-ease-out) both;
}
.ttl-dialog-head {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.ttl-dialog-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
  color: var(--dsw-alias-label-primary);
}
.ttl-dialog-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: none;
  color: var(--dsw-alias-label-tertiary);
  font: inherit;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}
.ttl-dialog-close:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.ttl-dialog-body {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 16px;
  overflow-y: auto;
}
.ttl-dialog-footer {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 16px;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base);
}
.ttl-transfer-section { display: flex; flex-direction: column; gap: 8px; }
.ttl-transfer-heading {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}
.ttl-transfer-hint { margin: 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
.ttl-dialog-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.ttl-dialog-actions-end { justify-content: flex-end; padding-top: 4px; }
.ttl-transfer-file {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}
.ttl-file-input { display: none; }
.ttl-transfer-error {
  margin: 0;
  padding: 8px 10px;
  border-radius: var(--dsw-radius-sm);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
  color: var(--dsw-alias-state-error-primary);
  font-size: 12px;
  line-height: 18px;
}
.ttl-transfer-preview {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
}
.ttl-transfer-preview-title { font-size: 12px; font-weight: 600; line-height: 18px; color: var(--dsw-alias-label-primary); }
.ttl-transfer-counts { display: flex; flex-wrap: wrap; gap: 6px; }
.ttl-transfer-count {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}
.ttl-transfer-rows { margin: 0; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary); }
.ttl-transfer-invalid {
  margin: 0;
  padding-left: 16px;
  color: var(--dsw-alias-state-error-primary);
  font-size: 11px;
  line-height: 17px;
}
.ttl-transfer-mode { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 12px; color: var(--dsw-alias-label-tertiary); }
.ttl-transfer-mode select {
  height: 28px;
  padding: 0 6px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.ttl-transfer-mode-hint { margin: 0; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary); }
.ttl-transfer-empty { margin: 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
.ttl-overlay .ttl-button { height: 28px; font-size: 12px; }
@media (max-width: 560px) {
  .ttl-overlay { align-items: flex-start; padding: 12px; }
}
/* ===== 动效关键帧：短、克制，只服务状态变化 ===== */
@keyframes ttl-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes ttl-rise-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}
@keyframes ttl-fade-down {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: none; }
}
@keyframes ttl-dialog-in {
  from { opacity: 0; transform: translateY(10px) scale(0.985); }
  to { opacity: 1; transform: none; }
}
@keyframes ttl-count-pop {
  from { opacity: 0.4; transform: translateY(-2px) scale(0.92); }
  to { opacity: 1; transform: none; }
}
@keyframes ttl-bar-draw {
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0 0 0); }
}

@media (prefers-reduced-motion: reduce) {
  .ttl-root *,
  .ttl-root *::before,
  .ttl-root *::after {
    animation: none !important;
    transition: none !important;
  }
}
@media (max-width: 720px) {
  .ttl-detail-list { grid-template-columns: auto minmax(0, 1fr); }
}
@media (max-width: 560px) {
  .ttl-page { padding: 0 16px 32px; }
  .ttl-toolbar { align-items: flex-start; }
  .ttl-row-inner { flex-direction: column; }
  .ttl-row-actions { width: 100%; justify-content: flex-start; }
  .ttl-project-input { flex: 1 1 100%; }
  .ttl-project-picker { flex: 1 1 100%; }
  .ttl-chat-bubble { max-width: 100%; }
  .ttl-calendar-cell { min-height: 64px; padding: 2px 4px; }
  /* 窄面板：看板单列堆叠，避免「横向 + 纵向」双轴滚动。 */
  .ttl-board { flex-direction: column; align-items: stretch; overflow-x: visible; scroll-snap-type: none; }
  .ttl-board-column { flex: none; width: 100%; max-width: none; }
  .ttl-board-column-body { max-height: none; overflow: visible; }
  .ttl-search { width: 100%; }
  .ttl-search input { width: 100%; }
}

/* ── 回顾视图（十七期）：数字卡 + 跨度排行 + 放得最久 ───────────────── */
.ttl-insights { display: flex; flex-direction: column; gap: 12px; padding: 12px 12px 16px; }
.ttl-insights-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
.ttl-insights-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px;
  border: 0.5px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-module-platform);
}
.ttl-insights-card-label { color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 1.2; }
.ttl-insights-card-value {
  color: var(--dsw-alias-label-primary);
  font-size: 20px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}
.ttl-insights-card-hint { color: var(--dsw-alias-label-caption); font-size: 12px; line-height: 1.3; }
.ttl-insights-columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 8px; }
.ttl-insights-panel {
  padding: 12px 14px;
  border: 0.5px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-base);
}
.ttl-insights-panel-title { margin: 0 0 8px; color: var(--dsw-alias-label-secondary); font-size: 12px; font-weight: 600; }
.ttl-insights-bars { display: flex; flex-direction: column; gap: 6px; margin: 0; padding: 0; list-style: none; }
.ttl-insights-bar { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 8px; align-items: center; }
.ttl-insights-bar-label {
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ttl-insights-bar-value { color: var(--dsw-alias-label-tertiary); font-size: 12px; font-variant-numeric: tabular-nums; }
.ttl-insights-bar-track { grid-column: 1 / -1; height: 4px; border-radius: 2px; background: var(--dsw-alias-bg-skeleton); overflow: hidden; }
.ttl-insights-bar-fill {
  height: 100%;
  border-radius: 2px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 68%, transparent);
}
.ttl-insights-list { display: flex; flex-direction: column; gap: 6px; margin: 0; padding: 0; list-style: none; }
.ttl-insights-row { display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 13px; }
.ttl-insights-row-age { flex: none; color: var(--dsw-alias-label-tertiary); font-variant-numeric: tabular-nums; }
.ttl-insights-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ttl-insights-note { color: var(--dsw-alias-label-caption); font-size: 12px; line-height: 1.4; }
.ttl-insights-empty { padding: 28px 12px; color: var(--dsw-alias-label-tertiary); text-align: center; font-size: 13px; }

/* 预计用时：表格第三行 / 详情行 / 表单选择器 */
.ttl-time-estimate { display: block; color: var(--dsw-alias-label-caption); font-size: 12px; font-variant-numeric: tabular-nums; }
.ttl-time-estimate[data-deviation='over'] { color: var(--dsw-alias-state-warn-label); }
.ttl-time-estimate[data-deviation='under'] { color: var(--dsw-alias-state-success-primary); }
.ttl-estimate-select { flex: none; }
.ttl-estimate-custom { width: 76px; }
.ttl-estimate-error { color: var(--dsw-alias-state-error-primary); font-size: 12px; }

/* 搁置：行标记 + 清单说明 */
.ttl-archived-hint {
  padding: 8px 12px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
}
.ttl-archived-badge { color: var(--dsw-alias-label-caption); font-size: 12px; }
.ttl-table-row[data-archived='true'] .ttl-td-title { color: var(--dsw-alias-label-secondary); }
@media (max-width: 560px) {
  .ttl-insights { padding: 8px; }
  .ttl-insights-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
` + CLAUDE_PANEL_CSS;
  function StyleSheet() {
    return h("style", { "data-dsh-todo-time-log": "styles" }, CSS_TEXT);
  }
  var QUICK_CSS_TEXT = `.ttl-quick-trigger {
  --ttl-ease-out: cubic-bezier(0.22, 0.61, 0.36, 1);
  --ttl-ease-spring: cubic-bezier(0.34, 1.4, 0.64, 1);
  --ttl-dur-fast: 120ms;
  --ttl-dur-base: 180ms;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 8px;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--dsw-alias-label-tertiary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif);
  font-size: 13px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ttl-dur-fast) var(--ttl-ease-out),
    color var(--ttl-dur-fast) var(--ttl-ease-out), transform var(--ttl-dur-fast) var(--ttl-ease-out);
}
.ttl-quick-trigger:hover,
.ttl-quick-trigger[data-open='true'] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-secondary);
}
.ttl-quick-trigger:active { transform: scale(0.98); }
.ttl-quick-trigger:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.ttl-quick-icon { flex: none; }
.ttl-quick-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  box-sizing: border-box;
  border-radius: 999px;
  background: var(--dsw-alias-state-business-primary);
  color: var(--dsw-alias-label-primary-foreground);
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
}

.ttl-quick-panel {
  --ttl-ease-out: cubic-bezier(0.22, 0.61, 0.36, 1);
  --ttl-ease-spring: cubic-bezier(0.34, 1.4, 0.64, 1);
  --ttl-dur-fast: 120ms;
  --ttl-dur-base: 180ms;
  position: absolute;
  left: 0;
  bottom: calc(100% + 8px);
  z-index: 120;
  display: flex;
  flex-direction: column;
  width: min(420px, 100%);
  max-width: calc(100vw - 32px);
  max-height: min(60vh, 460px);
  box-sizing: border-box;
  overflow: hidden;
  border: 0.5px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-specific-menu);
  /* 菜单底色是半透明的（--dsw-menu-surface-fill 带 alpha），必须像宿主菜单 / 会话待办面板
     一样加同一层模糊，否则清单背后的聊天文字会透出来。 */
  backdrop-filter: var(--dsw-menu-backdrop-filter);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif);
  font-size: 13px;
  line-height: 1.5;
  box-shadow: var(--dsw-elevation-prominent);
  animation: ttl-quick-in 160ms var(--ttl-ease-out);
}
.ttl-quick-head {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  padding: 8px 6px 4px 12px;
}
.ttl-quick-head-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}
.ttl-quick-head-count {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  font-weight: 400;
  white-space: nowrap;
}
.ttl-quick-close {
  flex: none;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  margin-left: auto;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: none;
  color: var(--dsw-alias-label-tertiary);
  font: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}
.ttl-quick-close:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.ttl-quick-close:focus-visible,
.ttl-quick-link:focus-visible,
.ttl-quick-retry:focus-visible,
.ttl-quick-check:focus-visible,
.ttl-quick-add-action:focus-visible,
.ttl-quick-notice-action:focus-visible,
.ttl-quick-notice-close:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.ttl-quick-add {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
  padding: 4px 8px 8px 12px;
}
.ttl-quick-add-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 28px;
  box-sizing: border-box;
  padding: 0 8px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  outline: none;
  transition: box-shadow var(--ttl-dur-fast) var(--ttl-ease-out);
}
.ttl-quick-add-input:focus {
  box-shadow: 0 0 0 1px var(--dsw-alias-state-business-primary);
}
.ttl-quick-add-input::placeholder { color: var(--dsw-alias-label-caption); }
.ttl-quick-add-action {
  flex: none;
  height: 28px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  transition: background-color var(--ttl-dur-fast) var(--ttl-ease-out),
    color var(--ttl-dur-fast) var(--ttl-ease-out);
}
.ttl-quick-add-action:hover:not(:disabled) {
  background: var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-primary);
}
.ttl-quick-add-action:disabled { opacity: 0.45; cursor: default; }
.ttl-quick-list {
  flex: 1 1 auto;
  min-height: 0;
  max-height: 240px;
  margin: 0;
  padding: 0 4px 4px;
  overflow-y: auto;
  list-style: none;
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
}

.ttl-quick-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 6px 8px;
  border-radius: var(--dsw-radius-md);
  transition: background-color var(--ttl-dur-fast) var(--ttl-ease-out);
  animation: ttl-quick-row-in var(--ttl-dur-base) var(--ttl-ease-out);
}
.ttl-quick-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ttl-quick-check {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  padding: 0;
  border: 1.5px solid var(--dsw-alias-border-l4);
  border-radius: 50%;
  background: none;
  color: transparent;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s, color 0.15s;
}
.ttl-quick-check:hover:not(:disabled) {
  border-color: var(--dsw-alias-state-success-primary);
  color: var(--dsw-alias-state-success-primary);
}
.ttl-quick-check:disabled { opacity: 0.45; cursor: default; }
.ttl-quick-check svg { transform: scale(0.85); }
.ttl-quick-body {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.ttl-quick-row-title {
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ttl-quick-row-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.ttl-quick-elapsed { flex: none; font-variant-numeric: tabular-nums; }
.ttl-quick-age { flex: none; color: var(--dsw-alias-label-caption); font-size: 12px; }
.ttl-quick-project {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
}
.ttl-quick-project-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-label-tertiary);
}
.ttl-quick-project[data-tone='business'] .ttl-quick-project-dot { background: var(--dsw-alias-state-business-primary); }
.ttl-quick-project[data-tone='done'] .ttl-quick-project-dot { background: var(--dsw-alias-state-done-primary); }
.ttl-quick-project[data-tone='success'] .ttl-quick-project-dot { background: var(--dsw-alias-state-success-primary); }
.ttl-quick-project[data-tone='warn'] .ttl-quick-project-dot { background: var(--dsw-alias-state-warn-primary); }
.ttl-quick-project[data-tone='error'] .ttl-quick-project-dot { background: var(--dsw-alias-state-error-primary); }
.ttl-quick-project-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ttl-quick-skeleton {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 4px 12px 10px;
}
.ttl-quick-skeleton-row {
  height: 26px;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-skeleton);
  animation: ttl-quick-breathe 1.4s ease-in-out infinite;
}
.ttl-quick-state {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  padding: 4px 12px 12px;
}
.ttl-quick-state-title {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-weight: 500;
}
.ttl-quick-state-hint {
  margin: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.ttl-quick-retry {
  margin-top: 4px;
  height: 24px;
  padding: 0 8px;
  border: 0.5px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-sm);
  background: none;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.ttl-quick-retry:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.ttl-quick-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex: none;
  padding: 6px 12px 8px;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
}
.ttl-quick-link {
  padding: 0;
  border: 0;
  background: none;
  color: var(--dsw-alias-state-business-primary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.ttl-quick-link:hover { text-decoration: underline; }
.ttl-quick-hint {
  color: var(--dsw-alias-label-caption);
  font-size: 11px;
  white-space: nowrap;
}

/* 十八期：卡片底部的「从本会话提取一次」。放在这里而不是设置卡里，
   因为只有会话作用域拿得到 sessionId。 */
.ttl-quick-extract {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: none;
  padding: 0 12px 8px;
}
.ttl-quick-extract-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 4px 8px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background-color 150ms var(--ttl-ease-out);
}
.ttl-quick-extract-action:hover { background: var(--dsw-alias-bg-layer-3); }
.ttl-quick-extract-action:disabled { opacity: 0.5; cursor: default; }
.ttl-quick-extract-action:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.ttl-quick-extract-note {
  font-size: 11px;
  line-height: 16px;
  overflow-wrap: anywhere;
}
.ttl-quick-extract-note[data-kind='success'] { color: var(--dsw-alias-state-business-primary); }
.ttl-quick-extract-note[data-kind='error'] { color: var(--dsw-alias-state-error-primary); }

.ttl-quick-notice {
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 40px;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 6px 6px 10px;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-toast-bg);
  color: var(--dsw-alias-toast-label);
  font-size: 12px;
  line-height: 18px;
  box-shadow: var(--dsw-shadow-lv3);
  animation: ttl-quick-notice-in 160ms var(--ttl-ease-out);
}
.ttl-quick-notice-icon { flex: none; display: inline-flex; }
.ttl-quick-notice[data-kind='success'] .ttl-quick-notice-icon { color: var(--dsw-alias-state-success-secondary); }
.ttl-quick-notice[data-kind='error'] .ttl-quick-notice-icon { color: var(--dsw-alias-state-error-secondary); }
.ttl-quick-notice-text { min-width: 0; overflow-wrap: anywhere; }
.ttl-quick-notice-action,
.ttl-quick-notice-close {
  flex: none;
  height: 22px;
  padding: 0 7px;
  border: 0;
  border-radius: 6px;
  background: color-mix(in srgb, var(--dsw-alias-toast-label) 16%, transparent);
  color: var(--dsw-alias-toast-label);
  font: inherit;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
}
.ttl-quick-notice-action { margin-left: auto; }
.ttl-quick-notice-close {
  width: 22px;
  padding: 0;
  background: none;
  color: color-mix(in srgb, var(--dsw-alias-toast-label) 70%, transparent);
  font-size: 13px;
}
.ttl-quick-notice-action:hover { background: color-mix(in srgb, var(--dsw-alias-toast-label) 26%, transparent); }
.ttl-quick-notice-close:hover {
  background: color-mix(in srgb, var(--dsw-alias-toast-label) 16%, transparent);
  color: var(--dsw-alias-toast-label);
}

@keyframes ttl-quick-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}
@keyframes ttl-quick-row-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes ttl-quick-notice-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}
@keyframes ttl-quick-breathe {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

@media (prefers-reduced-motion: reduce) {
  .ttl-quick-trigger,
  .ttl-quick-trigger *,
  .ttl-quick-trigger *::before,
  .ttl-quick-trigger *::after,
  .ttl-quick-panel,
  .ttl-quick-panel *,
  .ttl-quick-panel *::before,
  .ttl-quick-panel *::after {
    animation: none !important;
    transition: none !important;
  }
}
` + CLAUDE_QUICK_CSS;
  function QuickStyleSheet() {
    return h("style", { "data-dsh-todo-time-log": "quick-styles" }, QUICK_CSS_TEXT);
  }
  var SIDEBAR_CSS_TEXT = `.ttl-side-root {
  --ttl-ease-out: cubic-bezier(0.22, 0.61, 0.36, 1);
  --ttl-dur-base: 180ms;
  position: relative;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif);
  font-size: 13px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
.ttl-side-root *,
.ttl-side-root *::before,
.ttl-side-root *::after { box-sizing: border-box; }
.ttl-side-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-gutter: stable;
}
.ttl-side-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  padding: 20px 20px 44px;
}

/* 页头：图标 + 标题在左，完整面板入口在右。 */
.ttl-side-hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.ttl-side-hero-main { display: flex; align-items: center; gap: 10px; min-width: 0; }
.ttl-side-mark {
  flex: none;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: var(--dsw-radius-sm);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
  color: var(--dsw-alias-state-business-primary);
}
.ttl-side-title {
  min-width: 0;
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  letter-spacing: 0.01em;
  text-wrap: balance;
}
.ttl-side-open {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 30px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: none;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ttl-dur-base) var(--ttl-ease-out),
    color var(--ttl-dur-base) var(--ttl-ease-out);
}
.ttl-side-open:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.ttl-side-open-arrow { color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 1; }

/* 记一条：和完整面板同一种输入卡，但更矮，适合侧栏。 */
.ttl-side-add {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 6px 6px 10px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: var(--dsw-shadow-lv1);
  transition: border-color var(--ttl-dur-base) var(--ttl-ease-out),
    box-shadow var(--ttl-dur-base) var(--ttl-ease-out);
}
.ttl-side-add:hover { border-color: var(--dsw-alias-border-l3); }
.ttl-side-add:focus-within {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 55%, transparent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
}
.ttl-side-add-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 34px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  outline: none;
}
.ttl-side-add-input::placeholder { color: var(--dsw-alias-label-caption); }
.ttl-side-add-btn {
  flex: none;
  height: 32px;
  padding: 0 16px;
  border: 0;
  border-radius: 999px;
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ttl-dur-base) var(--ttl-ease-out), opacity var(--ttl-dur-base) var(--ttl-ease-out);
}
.ttl-side-add-btn:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }
.ttl-side-add-btn:disabled { opacity: 0.45; cursor: default; }

/* 视图分段 + 搁置数。 */
.ttl-side-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
}
.ttl-side-tabs {
  display: inline-flex;
  gap: 2px;
  padding: 2px;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-module-platform);
}
.ttl-side-tab {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 10px;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ttl-dur-base) var(--ttl-ease-out), color var(--ttl-dur-base) var(--ttl-ease-out);
}
.ttl-side-tab:hover { color: var(--dsw-alias-label-primary); }
.ttl-side-tab[aria-selected='true'] {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-shadow-lv1);
}
.ttl-side-archived { color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px; }

/* 列表：每行只有一个动作（勾选 / 恢复），标题与元信息都交给排版层级。 */
.ttl-side-list { display: flex; flex-direction: column; gap: 2px; margin: 0 -10px; }
.ttl-side-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px;
  border-radius: 10px;
  transition: background-color 0.12s ease-out;
}
.ttl-side-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ttl-side-check {
  flex: none;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  margin: 1px 0 0;
  padding: 0;
  border: 1px solid var(--dsw-alias-border-l3);
  border-radius: 50%;
  background: transparent;
  color: transparent;
  cursor: pointer;
  transition: border-color 0.12s ease-out, background-color 0.12s ease-out, color 0.12s ease-out;
}
.ttl-side-check:hover:not(:disabled) {
  border-color: var(--dsw-alias-state-success-primary);
  color: var(--dsw-alias-state-success-primary);
}
.ttl-side-check:disabled { opacity: 0.5; cursor: default; }
.ttl-side-check[data-checked='true'] {
  border-color: var(--dsw-alias-state-success-primary);
  background: var(--dsw-alias-state-success-primary);
  color: var(--dsw-alias-label-primary-foreground);
}
.ttl-side-row-main { flex: 1 1 auto; min-width: 0; }
.ttl-side-row-title {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.ttl-side-row[data-status='completed'] .ttl-side-row-title { color: var(--dsw-alias-label-secondary); }
.ttl-side-row-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px 8px;
  margin-top: 2px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}
.ttl-side-project { display: inline-flex; align-items: center; gap: 4px; min-width: 0; color: var(--dsw-alias-label-secondary); }
.ttl-side-project-dot { flex: none; width: 6px; height: 6px; border-radius: 50%; background: var(--dsw-alias-label-tertiary); }
.ttl-side-project[data-tone='business'] .ttl-side-project-dot { background: var(--dsw-alias-state-business-primary); }
.ttl-side-project[data-tone='done'] .ttl-side-project-dot { background: var(--dsw-alias-state-done-primary); }
.ttl-side-project[data-tone='success'] .ttl-side-project-dot { background: var(--dsw-alias-state-success-primary); }
.ttl-side-project[data-tone='warn'] .ttl-side-project-dot { background: var(--dsw-alias-state-warn-primary); }
.ttl-side-project[data-tone='error'] .ttl-side-project-dot { background: var(--dsw-alias-state-error-primary); }
.ttl-side-project-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ttl-side-chip {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
}
.ttl-side-chip[data-kind='priority'] {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);
  color: var(--dsw-alias-state-business-primary);
}
.ttl-side-time { white-space: nowrap; font-variant-numeric: tabular-nums; }

.ttl-side-state { padding: 44px 16px; text-align: center; }
.ttl-side-state-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: 14px; font-weight: 500; line-height: 20px; }
.ttl-side-state-hint { margin: 4px 0 0; color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px; }
.ttl-side-retry {
  height: 28px;
  margin-top: 12px;
  padding: 0 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 999px;
  background: none;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.ttl-side-retry:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.ttl-side-skeleton { display: flex; flex-direction: column; gap: 8px; padding: 4px 4px; }
.ttl-side-skeleton-row {
  height: 46px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-skeleton);
  animation: ttl-side-pulse 1.4s ease-in-out infinite;
}

/* 提取入口：次要的页脚动作。 */
.ttl-side-extract { display: flex; flex-direction: column; gap: 6px; padding-top: 10px; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.ttl-side-extract-btn {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: none;
  color: var(--dsw-alias-label-tertiary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background-color var(--ttl-dur-base) var(--ttl-ease-out), color var(--ttl-dur-base) var(--ttl-ease-out);
}
.ttl-side-extract-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.ttl-side-extract-btn:disabled { opacity: 0.5; cursor: default; }
.ttl-side-extract-note { color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px; overflow-wrap: anywhere; }
.ttl-side-extract-note[data-kind='error'] { color: var(--dsw-alias-state-error-primary); }
.ttl-side-extract-note[data-kind='success'] { color: var(--dsw-alias-state-success-secondary); }

/* 底部 toast：浮在面板底部，带撤销。 */
.ttl-side-notice {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  z-index: 4;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-toast-bg);
  color: var(--dsw-alias-toast-label);
  box-shadow: var(--dsw-shadow-lv3);
  font-size: 12px;
  line-height: 18px;
  animation: ttl-side-rise 160ms var(--ttl-ease-out);
}
.ttl-side-notice-icon { flex: none; display: inline-flex; margin-top: 2px; }
.ttl-side-notice[data-kind='success'] .ttl-side-notice-icon { color: var(--dsw-alias-state-success-secondary); }
.ttl-side-notice[data-kind='error'] .ttl-side-notice-icon { color: var(--dsw-alias-state-error-secondary); }
.ttl-side-notice-text { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
.ttl-side-notice-action,
.ttl-side-notice-close {
  flex: none;
  height: 22px;
  padding: 0 6px;
  border: 0;
  border-radius: 6px;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.ttl-side-notice-action { color: var(--dsw-alias-state-business-primary); font-weight: 500; }
.ttl-side-notice-action:hover,
.ttl-side-notice-close:hover { background: color-mix(in srgb, var(--dsw-alias-toast-label) 20%, transparent); }
.ttl-side-notice-close { color: inherit; opacity: 0.7; line-height: 1; }

.ttl-side-open:focus-visible,
.ttl-side-add-btn:focus-visible,
.ttl-side-tab:focus-visible,
.ttl-side-check:focus-visible,
.ttl-side-retry:focus-visible,
.ttl-side-extract-btn:focus-visible,
.ttl-side-notice-action:focus-visible,
.ttl-side-notice-close:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}

@keyframes ttl-side-rise {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}
@keyframes ttl-side-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.55; }
}
@media (max-width: 520px) {
  .ttl-side-page { padding: 16px 14px 36px; gap: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .ttl-side-root *,
  .ttl-side-root *::before,
  .ttl-side-root *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;
  function SidebarStyleSheet() {
    return h("style", { "data-dsh-todo-time-log": "sidebar-styles" }, SIDEBAR_CSS_TEXT);
  }

  // src/client/helpers.js
  var API_PREFIX = "api/dsh-todo-time-log";
  var TIME_FORMAT = "YYYY-MM-DD HH:mm:ss";
  var EMPTY_TIME = "-";
  function pad2(value) {
    return value < 10 ? `0${value}` : String(value);
  }
  function toMillis(value) {
    if (value === null || value === void 0 || value === "") return null;
    let ms;
    if (typeof value === "number") ms = value;
    else if (typeof value === "string") ms = Date.parse(value);
    else if (value instanceof Date) ms = value.getTime();
    else return null;
    if (!Number.isFinite(ms)) return null;
    const date = new Date(ms);
    return Number.isNaN(date.getTime()) ? null : ms;
  }
  function formatTime(value) {
    const ms = toMillis(value);
    if (ms === null) return EMPTY_TIME;
    const date = new Date(ms);
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
  }
  function formatDuration(createdAt, completedAt) {
    const start = toMillis(createdAt);
    const end = toMillis(completedAt);
    if (start === null || end === null) return EMPTY_TIME;
    const seconds = Math.max(0, Math.round((end - start) / 1e3));
    if (seconds < 60) return t("detail.durationSeconds", { n: seconds });
    if (seconds < 3600) return t("detail.durationMinutes", { n: Math.floor(seconds / 60) });
    if (seconds < 86400) {
      const hours2 = Math.floor(seconds / 3600);
      const minutes = Math.floor(seconds % 3600 / 60);
      return minutes > 0 ? t("detail.durationHoursMinutes", { h: hours2, m: minutes }) : t("detail.durationHours", { h: hours2 });
    }
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor(seconds % 86400 / 3600);
    return hours > 0 ? t("detail.durationDaysHours", { d: days, h: hours }) : t("detail.durationDays", { d: days });
  }
  function formatDurationShort(createdAt, completedAt) {
    const start = toMillis(createdAt);
    const end = toMillis(completedAt);
    if (start === null || end === null) return EMPTY_TIME;
    const seconds = Math.max(0, Math.round((end - start) / 1e3));
    if (seconds < 60) return t("board.durLessMinute");
    if (seconds < 3600) return t("board.durMinutes", { n: Math.floor(seconds / 60) });
    if (seconds < 86400) {
      const hours2 = Math.floor(seconds / 3600);
      const minutes = Math.floor(seconds % 3600 / 60);
      return minutes > 0 ? t("board.durHoursMinutes", { h: hours2, m: minutes }) : t("board.durHours", { h: hours2 });
    }
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor(seconds % 86400 / 3600);
    return hours > 0 ? t("board.durDaysHours", { d: days, h: hours }) : t("board.durDays", { d: days });
  }
  var MAX_ESTIMATE_MINUTES = 1440;
  function normalizeEstimate(value) {
    if (value === null || value === void 0 || value === "") return null;
    const minutes = typeof value === "number" ? value : Number(String(value).trim());
    if (!Number.isFinite(minutes)) return null;
    const rounded = Math.round(minutes);
    if (rounded < 1 || rounded > MAX_ESTIMATE_MINUTES) return null;
    return rounded;
  }
  function formatEstimate(minutes) {
    const value = normalizeEstimate(minutes);
    if (value === null) return EMPTY_TIME;
    if (value < 60) return t("estimate.minutes", { n: value });
    const hours = Math.floor(value / 60);
    const rest = value % 60;
    return rest === 0 ? t("estimate.hours", { h: hours }) : t("estimate.hoursMinutes", { h: hours, m: rest });
  }
  function parseEstimateInput(text) {
    const raw = typeof text === "string" ? text.trim() : "";
    if (raw === "") return { ok: true, minutes: null };
    if (!/^\d+$/.test(raw)) return { ok: false };
    const minutes = Number(raw);
    if (!Number.isFinite(minutes) || minutes < 1 || minutes > MAX_ESTIMATE_MINUTES) return { ok: false };
    return { ok: true, minutes };
  }
  function estimateDeviation(estimateMinutes, spanMs) {
    const estimate = normalizeEstimate(estimateMinutes);
    if (estimate === null) return null;
    if (typeof spanMs !== "number" || !Number.isFinite(spanMs) || spanMs < 0) return null;
    const percent = Math.round((spanMs / 6e4 - estimate) / estimate * 100);
    const kind = Math.abs(percent) < 5 ? "even" : percent > 0 ? "over" : "under";
    return { percent, kind };
  }
  function formatSpanMs(ms) {
    if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return EMPTY_TIME;
    const seconds = Math.max(0, Math.round(ms / 1e3));
    if (seconds < 60) return t("detail.durationSeconds", { n: seconds });
    if (seconds < 3600) return t("detail.durationMinutes", { n: Math.floor(seconds / 60) });
    if (seconds < 86400) {
      const hours2 = Math.floor(seconds / 3600);
      const minutes = Math.floor(seconds % 3600 / 60);
      return minutes > 0 ? t("detail.durationHoursMinutes", { h: hours2, m: minutes }) : t("detail.durationHours", { h: hours2 });
    }
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor(seconds % 86400 / 3600);
    return hours > 0 ? t("detail.durationDaysHours", { d: days, h: hours }) : t("detail.durationDays", { d: days });
  }
  function ageInDays(createdAt, nowMs) {
    const start = toMillis(createdAt);
    if (start === null) return null;
    const now = typeof nowMs === "number" && Number.isFinite(nowMs) ? nowMs : Date.now();
    return Math.max(0, Math.floor((now - start) / 864e5));
  }
  function formatAge(createdAt, nowMs) {
    const start = toMillis(createdAt);
    if (start === null) return EMPTY_TIME;
    const now = typeof nowMs === "number" && Number.isFinite(nowMs) ? nowMs : Date.now();
    const elapsed = Math.max(0, now - start);
    const hours = Math.floor(elapsed / 36e5);
    if (hours < 1) return t("age.today");
    if (hours < 24) return t("age.hours", { n: hours });
    const days = ageInDays(createdAt, now);
    return t("age.days", { n: days === null ? Math.floor(elapsed / 864e5) : days });
  }
  function insightsRangeStart(scope, nowMs) {
    const now = typeof nowMs === "number" && Number.isFinite(nowMs) ? nowMs : Date.now();
    const shifted = (days) => {
      const date = new Date(now);
      date.setDate(date.getDate() - days);
      return startOfDay(date.getTime());
    };
    if (scope === "week") return shifted(6);
    if (scope === "month") return shifted(29);
    return null;
  }
  function normalizeSearch(value) {
    return typeof value === "string" ? value.trim().toLowerCase() : "";
  }
  function todoMatchesSearch(todo, query) {
    if (query === "") return true;
    if (!isRecord(todo)) return false;
    const parts = [typeof todo.title === "string" ? todo.title : "", projectLabel(normalizeProject(todo.project))];
    const type = normalizeType(todo.type);
    if (type !== "") parts.push(t(`type.${type}`));
    const priority = normalizePriority(todo.priority);
    if (priority !== "") parts.push(t(`priority.${priority}`));
    for (const file of normalizeFiles(todo.files)) parts.push(file);
    return parts.join("\n").toLowerCase().includes(query);
  }
  function apiError(code, message) {
    const error = new Error(message);
    error.code = code;
    return error;
  }
  function messageOf(error) {
    if (error && typeof error.message === "string" && error.message !== "") return error.message;
    if (typeof error === "string" && error !== "") return error;
    return t("notice.unknownError");
  }
  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }
  function toCount(value, fallback) {
    const number = typeof value === "number" ? value : Number(value);
    if (!Number.isFinite(number) || number < 0) return fallback;
    return Math.floor(number);
  }
  function apiUrl(path) {
    const suffix = path.charAt(0) === "/" ? path : `/${path}`;
    return `/${API_PREFIX}${suffix}`;
  }
  async function request(path, body) {
    const url = apiUrl(path);
    let response;
    try {
      response = await fetch(url, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json"
        },
        body: JSON.stringify(body === void 0 ? {} : body)
      });
    } catch (cause) {
      throw apiError("network_error", t("notice.networkError", { message: messageOf(cause) }));
    }
    const status = response && typeof response.status === "number" ? response.status : 0;
    const ok = Boolean(response && response.ok);
    let payload = null;
    let parseFailed = false;
    try {
      payload = await response.json();
    } catch (cause) {
      parseFailed = true;
    }
    if (!ok) {
      const serverError = isRecord(payload) ? payload.error : null;
      const code = isRecord(serverError) && typeof serverError.code === "string" ? serverError.code : `http_${status}`;
      const message = isRecord(serverError) && typeof serverError.message === "string" && serverError.message !== "" ? serverError.message : t("notice.httpError", { status });
      throw apiError(code, message);
    }
    if (parseFailed || !isRecord(payload)) {
      throw apiError("invalid_response", t("notice.invalidResponse"));
    }
    if (payload.ok !== true) {
      const serverError = isRecord(payload.error) ? payload.error : null;
      const code = serverError && typeof serverError.code === "string" ? serverError.code : "unknown_error";
      const message = serverError && typeof serverError.message === "string" && serverError.message !== "" ? serverError.message : t("notice.serverError");
      throw apiError(code, message);
    }
    return payload.value;
  }
  function normalizeTodo(raw) {
    if (!isRecord(raw)) return null;
    const rawId = raw.id;
    if (rawId === null || rawId === void 0 || String(rawId) === "") return null;
    const status = raw.status === "completed" ? "completed" : "pending";
    const title = typeof raw.title === "string" ? raw.title : raw.title === null || raw.title === void 0 ? "" : String(raw.title);
    return {
      id: String(rawId),
      title,
      project: normalizeProject(raw.project),
      files: normalizeFiles(raw.files),
      priority: normalizePriority(raw.priority),
      type: normalizeType(raw.type),
      status,
      archivedAt: raw.archivedAt === void 0 ? null : raw.archivedAt,
      estimateMinutes: normalizeEstimate(raw.estimateMinutes),
      createdAt: raw.createdAt === void 0 ? null : raw.createdAt,
      completedAt: raw.completedAt === void 0 ? null : raw.completedAt,
      updatedAt: raw.updatedAt === void 0 ? null : raw.updatedAt
    };
  }
  function normalizeFiles(raw) {
    if (!Array.isArray(raw)) return [];
    const result = [];
    const seen = /* @__PURE__ */ new Set();
    for (const item of raw) {
      if (typeof item !== "string") continue;
      const path = item.trim();
      if (path === "" || seen.has(path)) continue;
      seen.add(path);
      result.push(path);
      if (result.length >= 20) break;
    }
    return result;
  }
  function normalizeFileSuggestions(raw) {
    if (!Array.isArray(raw)) return [];
    const result = [];
    for (const item of raw) {
      if (typeof item !== "string") continue;
      const path = item.trim();
      if (path === "") continue;
      result.push(path);
    }
    return result;
  }
  function normalizeChatSkipped(raw) {
    if (!Array.isArray(raw)) return [];
    const result = [];
    for (const item of raw) {
      if (!isRecord(item)) continue;
      result.push({
        line: typeof item.line === "string" ? item.line : item.line === void 0 || item.line === null ? "" : String(item.line),
        reason: typeof item.reason === "string" ? item.reason : item.reason === void 0 || item.reason === null ? "" : String(item.reason)
      });
    }
    return result;
  }
  function normalizeChatErrors(raw) {
    if (!Array.isArray(raw)) return [];
    const result = [];
    for (const item of raw) {
      if (!isRecord(item)) continue;
      result.push({
        title: typeof item.title === "string" ? item.title : "",
        code: typeof item.code === "string" ? item.code : "",
        message: typeof item.message === "string" ? item.message : ""
      });
    }
    return result;
  }
  function fileBaseName(path) {
    const text = typeof path === "string" ? path : "";
    const parts = text.split(/[\\/]/);
    return parts.length > 0 ? parts[parts.length - 1] || text : text;
  }
  function findTagToken(text, caret, marker) {
    const source = typeof text === "string" ? text : "";
    const tag = typeof marker === "string" && marker !== "" ? marker[0] : "";
    if (tag === "") return null;
    const position = typeof caret === "number" && Number.isFinite(caret) ? Math.max(0, Math.min(caret, source.length)) : source.length;
    const before = source.slice(0, position);
    const atIndex = before.lastIndexOf(tag);
    if (atIndex < 0) return null;
    const query = before.slice(atIndex + 1);
    if (/\s/.test(query)) return null;
    return { start: atIndex, end: position, query };
  }
  function findAtToken(text, caret) {
    return findTagToken(text, caret, "@");
  }
  function findHashToken(text, caret) {
    return findTagToken(text, caret, "#");
  }
  function formatFileReference(path) {
    const text = typeof path === "string" ? path : "";
    return /[\s#]/.test(text) ? `@"${text}" ` : `@${text} `;
  }
  function formatProjectTag(name) {
    const text = typeof name === "string" ? name : "";
    return /\s/.test(text) ? `[${text}] ` : `#${text} `;
  }
  function hasTagMarkup(value) {
    const text = typeof value === "string" ? value : "";
    return /[#@[\]\n；;]|(?:项目|分类)\s*[：:]/.test(text);
  }
  function fileCacheKey(workspace, query) {
    const workspaceText = typeof workspace === "string" ? workspace : "";
    const queryText = typeof query === "string" ? query : "";
    return `${workspaceText}\0${queryText}`;
  }
  function projectCacheKey(workspace) {
    const workspaceText = typeof workspace === "string" ? workspace : "";
    return `${workspaceText}\0project`;
  }
  function normalizeProjectSuggestions(raw) {
    if (!Array.isArray(raw)) return [];
    const result = [];
    const seen = /* @__PURE__ */ new Set();
    for (const item of raw) {
      if (!isRecord(item)) continue;
      const name = normalizeProjectInput(typeof item.name === "string" ? item.name : "");
      if (name === "" || name.length > 40) continue;
      const key = name.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      const source = item.source === "used" || item.source === "workspace" || item.source === "folder" ? item.source : "folder";
      result.push({ name, source, count: toCount(item.count, 0) });
    }
    return result;
  }
  function normalizeWorkspaces(raw) {
    if (!Array.isArray(raw)) return [];
    const result = [];
    const seen = /* @__PURE__ */ new Set();
    for (const item of raw) {
      if (!isRecord(item)) continue;
      const path = typeof item.path === "string" ? item.path.trim() : "";
      if (path === "" || seen.has(path)) continue;
      seen.add(path);
      result.push({
        path,
        title: typeof item.title === "string" && item.title !== "" ? item.title : path,
        source: typeof item.source === "string" ? item.source : ""
      });
    }
    return result;
  }
  function normalizeTodos(raw) {
    if (!Array.isArray(raw)) return [];
    const result = [];
    for (const item of raw) {
      const todo = normalizeTodo(item);
      if (todo !== null) result.push(todo);
    }
    return result;
  }
  function normalizeStats(raw, todos) {
    const list = Array.isArray(todos) ? todos : [];
    let pending = 0;
    for (const todo of list) {
      if (todo.status !== "completed") pending += 1;
    }
    const computed = { total: list.length, pending, completed: list.length - pending };
    const source = isRecord(raw) ? raw : {};
    return {
      total: toCount(source.total, computed.total),
      pending: toCount(source.pending, computed.pending),
      completed: toCount(source.completed, computed.completed),
      archived: toCount(source.archived, 0)
    };
  }
  function extractNotices(value) {
    if (!isRecord(value) || !Array.isArray(value.notices)) return "";
    const parts = [];
    for (const notice of value.notices) {
      if (typeof notice === "string" && notice !== "") parts.push(notice);
      else if (isRecord(notice) && typeof notice.message === "string" && notice.message !== "") parts.push(notice.message);
    }
    return parts.join(t("notice.join"));
  }
  function notifyText(value, fallbackKey) {
    const text = extractNotices(value);
    if (text !== "") return text;
    return fallbackKey ? t(fallbackKey) : "";
  }
  function normalizeProject(value) {
    return typeof value === "string" ? value : "";
  }
  function normalizePriority(value) {
    return value === "high" || value === "medium" || value === "low" ? value : "";
  }
  function normalizeType(value) {
    return value === "bug" || value === "feature" || value === "improvement" || value === "question" || value === "chore" || value === "other" ? value : "";
  }
  function normalizeProjectInput(value) {
    if (typeof value !== "string") return "";
    const controlChars = /[\u0000-\u001f\u007f]/g;
    return value.replace(controlChars, " ").replace(/\s+/g, " ").trim();
  }
  function normalizeTitleInput(value) {
    if (typeof value !== "string") return "";
    return value.replace(/\s+/g, " ").trim();
  }
  function projectLabel(project) {
    const name = normalizeProject(project);
    return name === "" ? t("project.none") : name;
  }
  var PROJECT_TONES = ["business", "done", "success", "warn", "error"];
  function projectTone(project) {
    const name = normalizeProject(project);
    if (name === "") return "idle";
    let hash = 0;
    for (let index = 0; index < name.length; index += 1) {
      hash = hash * 31 + name.charCodeAt(index) | 0;
    }
    return PROJECT_TONES[Math.abs(hash) % PROJECT_TONES.length];
  }
  function compareProjectNames(left, right) {
    if (left === right) return 0;
    if (left === "") return 1;
    if (right === "") return -1;
    try {
      return String(left).localeCompare(String(right), "zh");
    } catch (error) {
      return String(left) < String(right) ? -1 : 1;
    }
  }
  function normalizeProjects(raw, todos) {
    const entries = [];
    if (Array.isArray(raw)) {
      for (const item of raw) {
        if (!isRecord(item)) continue;
        entries.push({
          name: normalizeProject(item.name),
          count: toCount(item.count, 0),
          pending: toCount(item.pending, 0),
          completed: toCount(item.completed, 0)
        });
      }
    }
    if (entries.length > 0) {
      entries.sort((left, right) => compareProjectNames(left.name, right.name));
      return entries;
    }
    const map = /* @__PURE__ */ new Map();
    for (const todo of Array.isArray(todos) ? todos : []) {
      const name = normalizeProject(todo && todo.project);
      const entry = map.get(name) || { name, count: 0, pending: 0, completed: 0 };
      entry.count += 1;
      if (todo.status === "completed") entry.completed += 1;
      else entry.pending += 1;
      map.set(name, entry);
    }
    return [...map.values()].sort((left, right) => compareProjectNames(left.name, right.name));
  }
  function groupByProject(items, getProject) {
    const map = /* @__PURE__ */ new Map();
    const groups = [];
    const list = Array.isArray(items) ? items : [];
    for (const item of list) {
      let project;
      try {
        project = normalizeProject(getProject(item));
      } catch (error) {
        project = "";
      }
      if (!map.has(project)) {
        const memberList = [];
        map.set(project, memberList);
        groups.push({ project, items: memberList });
      }
      map.get(project).push(item);
    }
    groups.sort((left, right) => compareProjectNames(left.project, right.project));
    return groups;
  }
  function groupTodosByProject(todos, direction) {
    const descending = direction === "desc";
    const groups = groupByProject(todos, (todo) => todo && todo.project);
    if (descending) {
      groups.sort((left, right) => {
        if (left.project === "" && right.project !== "") return 1;
        if (right.project === "" && left.project !== "") return -1;
        return -compareProjectNames(left.project, right.project);
      });
    }
    const compareCreatedAt = (left, right) => {
      const a = toMillis(left && left.createdAt);
      const b = toMillis(right && right.createdAt);
      if (a === null && b === null) return 0;
      if (a === null) return 1;
      if (b === null) return -1;
      return descending ? b - a : a - b;
    };
    for (const group of groups) group.items.sort(compareCreatedAt);
    return groups;
  }
  function pruneIdMap(current2, todos) {
    if (current2 === null || typeof current2 !== "object") return current2;
    const keys = Object.keys(current2);
    if (keys.length === 0) return current2;
    const alive = new Set((Array.isArray(todos) ? todos : []).map((todo) => todo.id));
    let changed = false;
    const next = {};
    for (const key of keys) {
      if (alive.has(key)) next[key] = true;
      else changed = true;
    }
    return changed ? next : current2;
  }
  function formatClock(value) {
    const ms = toMillis(value);
    if (ms === null) return EMPTY_TIME;
    const date = new Date(ms);
    return `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
  }
  function dateKeyOf(ms) {
    if (!Number.isFinite(ms)) return "";
    const date = new Date(ms);
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }
  function formatTokenUsage(usage) {
    if (usage === null || usage === void 0 || typeof usage !== "object") return "";
    const count = (value) => {
      const number = typeof value === "number" ? value : Number(value);
      return Number.isFinite(number) && number >= 0 ? Math.floor(number) : 0;
    };
    const input = count(usage.inputTokens);
    const output = count(usage.outputTokens);
    return `输入 ${input} / 输出 ${output}（共 ${input + output}）`;
  }
  function extractUsageText(state) {
    if (state === null || state === void 0 || typeof state !== "object") return t("extract.usageNone");
    const total = state.usageTotal === null || state.usageTotal === void 0 ? null : state.usageTotal;
    const last = state.lastUsage === null || state.lastUsage === void 0 ? null : state.lastUsage;
    const parts = [];
    if (last !== null) {
      const rendered = formatTokenUsage(last);
      parts.push(rendered === "" ? t("extract.usageUnknown") : t("extract.usageLast", { usage: rendered }));
    }
    if (total !== null && Number(total.runs) > 0) {
      const rendered = formatTokenUsage(total);
      if (rendered !== "") {
        parts.push(t("extract.usageTotal", { runs: Math.floor(Number(total.runs)), usage: rendered }));
      }
    }
    if (parts.length === 0) return t("extract.usageNone");
    return parts.join(" · ");
  }
  function buildCalendarCells(year, month) {
    const first = new Date(year, month, 1);
    const offset = (first.getDay() + 6) % 7;
    const start = new Date(year, month, 1 - offset);
    const todayKey = dateKeyOf(Date.now());
    const cells = [];
    for (let index = 0; index < CALENDAR_CELLS; index += 1) {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
      const ms = date.getTime();
      const key = dateKeyOf(ms);
      cells.push({
        ms,
        key,
        day: date.getDate(),
        inMonth: date.getFullYear() === year && date.getMonth() === month,
        isToday: key === todayKey
      });
    }
    return cells;
  }
  function calendarDayKey(todo, basis) {
    if (!isRecord(todo)) return "";
    const ms = toMillis(basis === "completedAt" ? todo.completedAt : todo.createdAt);
    return ms === null ? "" : dateKeyOf(ms);
  }
  function boardColumns(todos, groupBy) {
    if (groupBy === "project") {
      return groupByProject(todos, (todo) => todo && todo.project).map((group) => ({
        key: `project:${group.project}`,
        label: projectLabel(group.project),
        items: group.items,
        project: group.project,
        status: "",
        dot: ""
      }));
    }
    const pending = [];
    const completed = [];
    for (const todo of Array.isArray(todos) ? todos : []) {
      if (todo.status === "completed") completed.push(todo);
      else pending.push(todo);
    }
    const toLanes = (items) => groupByProject(items, (todo) => todo && todo.project).map((group) => ({
      key: `lane:${group.project}`,
      project: group.project,
      label: projectLabel(group.project),
      items: group.items
    }));
    const swimlane = groupBy === "status-project";
    return [
      {
        key: "status:pending",
        label: t("row.pending"),
        items: pending,
        project: void 0,
        status: "pending",
        dot: "pending",
        lanes: swimlane ? toLanes(pending) : void 0
      },
      {
        key: "status:completed",
        label: t("row.completed"),
        items: completed,
        project: void 0,
        status: "completed",
        dot: "completed",
        lanes: swimlane ? toLanes(completed) : void 0
      }
    ];
  }
  var GANTT_STEPS = [
    6e4,
    2 * 6e4,
    5 * 6e4,
    10 * 6e4,
    15 * 6e4,
    30 * 6e4,
    36e5,
    2 * 36e5,
    3 * 36e5,
    6 * 36e5,
    12 * 36e5,
    864e5,
    2 * 864e5,
    3 * 864e5,
    7 * 864e5,
    14 * 864e5,
    30 * 864e5,
    90 * 864e5,
    180 * 864e5,
    365 * 864e5
  ];
  function startOfDay(ms) {
    const date = new Date(ms);
    date.setHours(0, 0, 0, 0);
    return date.getTime();
  }
  function chooseTickStep(span) {
    if (span >= 1.5 * 864e5) {
      for (const step of GANTT_STEPS) {
        if (step >= 864e5 && span / step <= 10) return step;
      }
      return GANTT_STEPS[GANTT_STEPS.length - 1];
    }
    for (const step of GANTT_STEPS) {
      if (step < 864e5 && span / step <= 10) return step;
    }
    return 12 * 36e5;
  }
  function formatTickLabel(ms, span, step) {
    const date = new Date(ms);
    const monthDay = `${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
    if (span <= 864e5) return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
    if (step !== void 0 && step < 864e5) {
      return `${monthDay} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
    }
    if (span > 300 * 864e5) return `${date.getFullYear()}-${monthDay}`;
    return monthDay;
  }

  // src/client/detail.js
  function createDetailContent(deps) {
    const { renderFileChips } = deps;
    const renderDetailContent = (todo) => {
      const completed = todo.status === "completed";
      let durationText = EMPTY_TIME;
      if (completed) {
        durationText = formatDuration(todo.createdAt, todo.completedAt);
      } else {
        const elapsed = formatDuration(todo.createdAt, Date.now());
        if (elapsed !== EMPTY_TIME) durationText = t("table.elapsed", { duration: elapsed });
      }
      const estimate = normalizeEstimate(todo.estimateMinutes);
      const startMs = toMillis(todo.createdAt);
      const endMs = toMillis(todo.completedAt);
      const deviation = completed && estimate !== null && startMs !== null && endMs !== null ? estimateDeviation(estimate, endMs - startMs) : null;
      let deviationText = null;
      if (deviation !== null) {
        if (deviation.kind === "even") {
          deviationText = t("detail.deviationEven");
        } else if (deviation.kind === "over") {
          deviationText = t("estimate.over", { percent: Math.abs(deviation.percent) });
        } else if (deviation.kind === "under") {
          deviationText = t("estimate.under", { percent: Math.abs(deviation.percent) });
        }
      }
      return h(
        "dl",
        { className: "ttl-detail-list" },
        h("dt", { className: "ttl-detail-label" }, t("detail.status")),
        h("dd", { className: "ttl-detail-value" }, t(completed ? "row.completed" : "row.pending")),
        h("dt", { className: "ttl-detail-label" }, t("priority.label")),
        h(
          "dd",
          { className: "ttl-detail-value" },
          normalizePriority(todo.priority) === "" ? t("priority.none") : t(`priority.${normalizePriority(todo.priority)}`)
        ),
        h("dt", { className: "ttl-detail-label" }, t("type.label")),
        h(
          "dd",
          { className: "ttl-detail-value" },
          normalizeType(todo.type) === "" ? t("type.none") : t(`type.${normalizeType(todo.type)}`)
        ),
        h("dt", { className: "ttl-detail-label" }, t("detail.project")),
        h("dd", { className: "ttl-detail-value" }, projectLabel(normalizeProject(todo.project))),
        normalizeFiles(todo.files).length > 0 ? h("dt", { key: "detail-files-label", className: "ttl-detail-label" }, t("detail.files")) : null,
        normalizeFiles(todo.files).length > 0 ? h("dd", { key: "detail-files-value", className: "ttl-detail-value ttl-detail-files" }, renderFileChips(todo)) : null,
        h("dt", { className: "ttl-detail-label" }, t("detail.created")),
        h("dd", { className: "ttl-detail-value" }, formatTime(todo.createdAt)),
        h("dt", { className: "ttl-detail-label" }, t("detail.completed")),
        h("dd", { className: "ttl-detail-value" }, completed ? formatTime(todo.completedAt) : EMPTY_TIME),
        h("dt", { className: "ttl-detail-label" }, t("detail.updated")),
        h("dd", { className: "ttl-detail-value" }, formatTime(todo.updatedAt)),
        h("dt", { className: "ttl-detail-label" }, t("detail.duration")),
        h("dd", { className: "ttl-detail-value" }, durationText),
        h("dt", { className: "ttl-detail-label" }, t("detail.estimate")),
        h("dd", { className: "ttl-detail-value" }, formatEstimate(todo.estimateMinutes)),
        deviationText === null ? null : h("dt", { className: "ttl-detail-label" }, t("detail.deviation")),
        deviationText === null ? null : h("dd", { className: "ttl-detail-value" }, deviationText),
        h("dt", { className: "ttl-detail-label" }, t("detail.id")),
        h("dd", { className: "ttl-detail-value" }, h("span", { className: "ttl-detail-id" }, todo.id))
      );
    };
    return renderDetailContent;
  }

  // src/client/widgets.js
  function TextPlaceholder(props) {
    const titleKey = props && props.titleKey ? props.titleKey : "list.empty";
    const hintKey = props && props.hintKey ? props.hintKey : "";
    const actionKey = props && typeof props.actionKey === "string" ? props.actionKey : "";
    const onAction = props && typeof props.onAction === "function" ? props.onAction : null;
    const titleVars = props && isRecord(props.titleVars) ? props.titleVars : void 0;
    return h(
      "div",
      { className: "ttl-placeholder", role: "status" },
      h("p", { className: "ttl-placeholder-title" }, t(titleKey, titleVars)),
      hintKey !== "" ? h("p", { className: "ttl-placeholder-hint" }, t(hintKey)) : null,
      onAction === null || actionKey === "" ? null : h(
        "div",
        { className: "ttl-placeholder-action" },
        h("button", { type: "button", className: "ttl-button ttl-button-outline", onClick: onAction }, t(actionKey))
      )
    );
  }
  function Icon(props) {
    const size = props && Number.isFinite(props.size) ? props.size : 16;
    return h(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.3,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        focusable: "false",
        style: { display: "block" }
      },
      h("circle", { cx: 8, cy: 8, r: 6 }),
      h("path", { d: "M8 4.6V8l2.4 1.4" }),
      h("path", { d: "M2.6 8h1" }),
      h("path", { d: "M8 2.6v1" })
    );
  }
  function ToastIcon(props) {
    const kind = props && props.kind === "success" ? "success" : props && props.kind === "error" ? "error" : "info";
    const base = {
      width: 14,
      height: 14,
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.4,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false"
    };
    if (kind === "success") {
      return h("svg", base, h("circle", { cx: 8, cy: 8, r: 6.2 }), h("path", { d: "M5.3 8.2l1.9 1.9 3.6-3.9" }));
    }
    if (kind === "error") {
      return h("svg", base, h("circle", { cx: 8, cy: 8, r: 6.2 }), h("path", { d: "M8 4.7v4" }), h("path", { d: "M8 11.2h.01" }));
    }
    return h("svg", base, h("circle", { cx: 8, cy: 8, r: 6.2 }), h("path", { d: "M8 7.4v3.4" }), h("path", { d: "M8 4.9h.01" }));
  }
  function LoadingPlaceholder() {
    const bar = (small) => h("div", {
      className: small === true ? "ttl-skeleton-bar ttl-skeleton-bar-small" : "ttl-skeleton-bar"
    });
    const headBar = (width) => h("div", { className: "ttl-skeleton-bar ttl-skeleton-bar-small", style: { width } });
    const rows = [0, 1, 2, 3].map(
      (index) => h(
        "div",
        { key: index, className: "ttl-skeleton-row" },
        bar(true),
        bar(),
        bar(),
        bar(true),
        bar(true),
        bar(true),
        bar(true)
      )
    );
    return h(
      "div",
      { className: "ttl-skeleton", role: "status", "aria-live": "polite" },
      h("span", { className: "ttl-sr-only" }, t("list.loading")),
      h("div", { className: "ttl-skeleton-head" }, headBar("18%"), headBar("8%")),
      rows
    );
  }
  function EmptyPlaceholder(props) {
    const filter = props && typeof props.filter === "string" ? props.filter : "all";
    let titleKey = "list.empty";
    let hintKey = "list.emptyHint";
    if (filter === "pending") {
      titleKey = "list.emptyPending";
      hintKey = "list.emptyPendingHint";
    } else if (filter === "completed") {
      titleKey = "list.emptyCompleted";
      hintKey = "list.emptyCompletedHint";
    }
    const onAction = props && typeof props.onAction === "function" ? props.onAction : null;
    const actionKey = props && typeof props.actionKey === "string" ? props.actionKey : "list.emptyAction";
    return h(
      "div",
      { className: "ttl-placeholder", role: "status" },
      h("p", { className: "ttl-placeholder-title" }, t(titleKey)),
      h("p", { className: "ttl-placeholder-hint" }, t(hintKey)),
      onAction === null ? null : h(
        "div",
        { className: "ttl-placeholder-action" },
        h("button", { type: "button", className: "ttl-button ttl-button-outline", onClick: onAction }, t(actionKey))
      )
    );
  }
  function ErrorPlaceholder(props) {
    const message = props && typeof props.message === "string" ? props.message : "";
    return h(
      "div",
      { className: "ttl-placeholder ttl-placeholder-error", role: "alert" },
      h("p", { className: "ttl-placeholder-title" }, t("list.error")),
      message !== "" ? h("p", { className: "ttl-placeholder-hint" }, message) : null,
      h(
        "div",
        { className: "ttl-placeholder-action" },
        h(
          "button",
          { type: "button", className: "ttl-button ttl-button-outline", onClick: props && props.onRetry },
          t("list.retry")
        )
      )
    );
  }
  function ProjectBadge(props) {
    const project = normalizeProject(props && props.project);
    const className = project === "" ? "ttl-badge ttl-badge-project ttl-badge-project-none" : "ttl-badge ttl-badge-project";
    return h(
      "span",
      { className, title: projectLabel(project), "data-tone": projectTone(project) },
      h("span", { className: "ttl-project-dot", "aria-hidden": "true" }),
      h("span", { className: "ttl-project-name" }, projectLabel(project))
    );
  }
  function CheckIcon(props) {
    const checked = Boolean(props && props.checked);
    return h(
      "svg",
      {
        width: 12,
        height: 12,
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        focusable: "false"
      },
      checked ? h("path", { d: "M3.5 8.5l3 3 6-6.5" }) : null
    );
  }
  function CheckButton(props) {
    const checked = Boolean(props && props.checked);
    const disabled = Boolean(props && props.disabled);
    const label = props && typeof props.label === "string" ? props.label : "";
    const hover = props && typeof props.title === "string" && props.title !== "" ? props.title : void 0;
    const className = props && typeof props.className === "string" && props.className !== "" ? props.className : "";
    const onClick = props && typeof props.onClick === "function" ? props.onClick : null;
    return h(
      "button",
      {
        type: "button",
        className: className === "" ? "ttl-check" : `ttl-check ${className}`,
        role: "checkbox",
        "aria-checked": checked ? "true" : "false",
        "aria-label": label,
        title: hover,
        "data-checked": checked ? "true" : "false",
        disabled,
        onClick
      },
      h(CheckIcon, { checked })
    );
  }
  function GanttView(props) {
    const todos = props && Array.isArray(props.todos) ? props.todos : [];
    const range = props && typeof props.range === "string" ? props.range : "all";
    const nowMs = props && Number.isFinite(props.nowMs) ? props.nowMs : Date.now();
    const windowDays = range === "today" ? 1 : range === "7d" ? 7 : range === "30d" ? 30 : 0;
    const domainStart = windowDays > 0 ? startOfDay(nowMs - (windowDays - 1) * 864e5) : null;
    const domainEnd = windowDays > 0 ? nowMs : null;
    const entries = [];
    for (const todo of todos) {
      if (todo === null || todo === void 0) continue;
      const startRaw = toMillis(todo.createdAt);
      if (startRaw === null) continue;
      const completed = todo.status === "completed";
      let endRaw = completed ? toMillis(todo.completedAt) : nowMs;
      if (endRaw === null || endRaw < startRaw) endRaw = nowMs > startRaw ? nowMs : startRaw;
      if (windowDays > 0 && (endRaw < domainStart || startRaw > domainEnd)) continue;
      entries.push({
        todo,
        startRaw,
        endRaw,
        // 绘制范围裁剪到窗口内，避免出现负 left 或超过 100% 的条。
        start: windowDays > 0 ? Math.max(startRaw, domainStart) : startRaw,
        end: windowDays > 0 ? Math.min(endRaw, domainEnd) : endRaw,
        ongoing: !completed
      });
    }
    const emptyPlaceholder = () => h(TextPlaceholder, {
      titleKey: "gantt.empty",
      hintKey: "gantt.emptyHint",
      actionKey: props && typeof props.emptyActionKey === "string" ? props.emptyActionKey : "list.emptyAction",
      onAction: props && typeof props.onEmptyAction === "function" ? props.onEmptyAction : null
    });
    if (entries.length === 0) return emptyPlaceholder();
    let min = domainStart;
    let max = domainEnd;
    if (windowDays === 0) {
      min = Infinity;
      max = -Infinity;
      for (const entry of entries) {
        if (entry.start < min) min = entry.start;
        if (entry.end > max) max = entry.end;
      }
    }
    if (!Number.isFinite(min) || !Number.isFinite(max)) return emptyPlaceholder();
    let span = max - min;
    if (span <= 0) {
      min -= 18e5;
      max += 18e5;
      span = max - min;
    }
    const toPct = (ms) => {
      const pct = (ms - min) / span * 100;
      if (pct < 0) return 0;
      if (pct > 100) return 100;
      return pct;
    };
    const nowPct = nowMs >= min && nowMs <= max ? toPct(nowMs) : null;
    const step = chooseTickStep(span);
    const ticks = [];
    let tick;
    if (step >= 864e5) {
      tick = startOfDay(min);
      if (tick < min) tick += 864e5;
    } else {
      const offsetMs = -new Date(min).getTimezoneOffset() * 6e4;
      tick = Math.ceil((min + offsetMs) / step) * step - offsetMs;
    }
    let guard = 0;
    while (tick <= max && guard < 200) {
      ticks.push({ ms: tick, pct: toPct(tick) });
      tick += step;
      guard += 1;
    }
    const tickClass = (pct) => pct < 3 ? "ttl-gantt-tick-label ttl-gantt-tick-label-start" : "ttl-gantt-tick-label";
    const tickText = (tickEntry) => tickEntry.pct <= 90 ? formatTickLabel(tickEntry.ms, span, step) : "";
    const durationText = (entry) => formatDurationShort(entry.startRaw, entry.ongoing ? nowMs : entry.endRaw);
    const barAria = (entry) => {
      const todo = entry.todo;
      const endLabel = entry.ongoing ? t("gantt.ongoing") : t("gantt.barEndCompleted", { time: formatTime(todo.completedAt) });
      return t("gantt.barAria", {
        project: projectLabel(normalizeProject(todo.project)),
        title: todo.title === "" ? t("list.empty") : todo.title,
        start: formatTime(todo.createdAt),
        end: endLabel,
        duration: entry.ongoing ? t("table.elapsed", { duration: durationText(entry) }) : t("table.spent", { duration: durationText(entry) })
      });
    };
    const collapsedMap = props && props.collapsedProjects ? props.collapsedProjects : null;
    const isCollapsed = (project) => Boolean(collapsedMap && collapsedMap[project] === true);
    const toggleGroup = (project) => {
      if (props && typeof props.onToggleGroup === "function") props.onToggleGroup(project);
    };
    const groups = groupByProject(entries, (entry) => entry.todo.project);
    const ganttDetailIdOf = (todo) => `ttl-gantt-detail-${String(todo.id).replace(/[^A-Za-z0-9_-]/g, "-")}`;
    const ganttGroupIdOf = (project) => `ttl-gantt-group-${String(project).replace(/[^A-Za-z0-9_-]/g, "-") || "none"}`;
    const isExpanded = (todo) => Boolean(props && props.expandedIds && props.expandedIds[todo.id] === true);
    const toggleRow = (todo) => {
      if (todo === null || todo === void 0) return;
      if (props && typeof props.onToggleExpanded === "function") props.onToggleExpanded(todo);
    };
    const scrollRef = React.useRef(null);
    React.useEffect(() => {
      const node = scrollRef.current;
      if (!node) return;
      if (node.scrollWidth > node.clientWidth) node.scrollLeft = node.scrollWidth;
    }, [range]);
    let totalOngoing = 0;
    let totalSpentMs = 0;
    for (const entry of entries) {
      if (entry.ongoing) totalOngoing += 1;
      else totalSpentMs += entry.endRaw - entry.startRaw;
    }
    const head = h(
      "div",
      { className: "ttl-gantt-head" },
      h("div", { className: "ttl-gantt-head-label" }, t("gantt.axis")),
      h(
        "div",
        { className: "ttl-gantt-head-track" },
        ticks.map(
          (tickEntry) => h(
            "span",
            {
              key: `head-${tickEntry.ms}`,
              className: tickClass(tickEntry.pct),
              style: { left: `${tickEntry.pct}%` },
              "aria-hidden": "true"
            },
            tickText(tickEntry)
          )
        ),
        nowPct === null ? null : h("span", { className: "ttl-gantt-now-label" }, t("gantt.now"))
      ),
      h("div", { className: "ttl-gantt-head-duration" }, t("gantt.durationHeader"))
    );
    const footer = h(
      "div",
      { className: "ttl-gantt-footer" },
      h(
        "span",
        { className: "ttl-gantt-legend" },
        h("span", { className: "ttl-gantt-legend-swatch", "data-kind": "completed", "aria-hidden": "true" }),
        t("gantt.legendCompleted")
      ),
      h(
        "span",
        { className: "ttl-gantt-legend" },
        h("span", { className: "ttl-gantt-legend-swatch", "data-kind": "ongoing", "aria-hidden": "true" }),
        t("gantt.legendOngoing")
      ),
      nowPct === null ? null : h(
        "span",
        { className: "ttl-gantt-legend" },
        h("span", { className: "ttl-gantt-legend-swatch", "data-kind": "now", "aria-hidden": "true" }),
        t("gantt.legendNow")
      ),
      h(
        "span",
        { className: "ttl-gantt-footer-summary" },
        t("gantt.footerTotal", { count: entries.length }),
        totalOngoing > 0 ? ` · ${t("gantt.footerOngoing", { count: totalOngoing })}` : "",
        totalSpentMs > 0 ? ` · ${t("gantt.completedDuration", { duration: formatDurationShort(0, totalSpentMs) })}` : ""
      )
    );
    return h(
      "div",
      { className: "ttl-gantt" },
      h(
        "div",
        {
          ref: scrollRef,
          className: "ttl-gantt-scroll",
          role: "region",
          "aria-label": t("gantt.aria"),
          tabIndex: 0
        },
        h(
          "div",
          { className: "ttl-gantt-body" },
          nowPct === null ? null : h(
            "div",
            { className: "ttl-gantt-now-layer", "aria-hidden": "true" },
            h("div", { className: "ttl-gantt-now-line", style: { left: `calc(${nowPct}% - 2px)` } })
          ),
          head,
          groups.map((group) => {
            const collapsed = isCollapsed(group.project);
            const groupId = ganttGroupIdOf(group.project);
            let ongoingCount = 0;
            let spentMs = 0;
            for (const entry of group.items) {
              if (entry.ongoing) ongoingCount += 1;
              else spentMs += entry.endRaw - entry.startRaw;
            }
            return h(
              "div",
              { key: `gantt-group-${group.project}`, className: "ttl-gantt-group" },
              h(
                "div",
                { className: "ttl-gantt-group-head" },
                h(
                  "button",
                  {
                    type: "button",
                    className: "ttl-gantt-group-toggle",
                    "aria-expanded": collapsed ? "false" : "true",
                    "aria-controls": groupId,
                    onClick: () => toggleGroup(group.project)
                  },
                  h(
                    "span",
                    { className: "ttl-gantt-group-name" },
                    h("span", {
                      className: "ttl-gantt-caret",
                      "data-expanded": collapsed ? "false" : "true",
                      "aria-hidden": "true"
                    }),
                    h("span", { className: "ttl-gantt-group-project" }, projectLabel(group.project)),
                    h("span", { className: "ttl-gantt-group-count" }, t("gantt.groupCount", { count: group.items.length }))
                  ),
                  h(
                    "span",
                    { className: "ttl-gantt-group-summary" },
                    ongoingCount > 0 ? h("span", null, t("gantt.groupOngoing", { count: ongoingCount })) : null,
                    ongoingCount > 0 && spentMs > 0 ? h("span", { className: "ttl-gantt-group-sep", "aria-hidden": "true" }, "·") : null,
                    spentMs > 0 ? h("span", null, t("gantt.completedDuration", { duration: formatDurationShort(0, spentMs) })) : null
                  ),
                  h("span", { className: "ttl-gantt-duration-cell ttl-gantt-group-duration", "aria-hidden": "true" })
                )
              ),
              h(
                "div",
                { id: groupId, className: "ttl-gantt-group-body" },
                collapsed ? null : group.items.map((entry) => {
                  const aria = barAria(entry);
                  const todo = entry.todo;
                  const expanded = isExpanded(todo);
                  const editing = Boolean(props && props.editingId === todo.id);
                  const detailId = ganttDetailIdOf(todo);
                  const leftPct = toPct(entry.start);
                  const rightPct = toPct(entry.end);
                  const row = h(
                    "div",
                    {
                      key: todo.id,
                      className: expanded ? "ttl-gantt-row ttl-gantt-row-expanded" : "ttl-gantt-row",
                      "data-status": todo.status,
                      onClick: () => toggleRow(todo)
                    },
                    h(
                      "button",
                      {
                        type: "button",
                        className: "ttl-gantt-row-label",
                        "aria-expanded": expanded ? "true" : "false",
                        "aria-controls": detailId,
                        "aria-label": t("detail.toggleAria", {
                          action: expanded ? t("detail.collapse") : t("detail.expand"),
                          title: todo.title
                        }),
                        title: expanded ? t("detail.collapse") : t("detail.expand"),
                        onClick: (event) => {
                          if (event && typeof event.stopPropagation === "function") event.stopPropagation();
                          toggleRow(todo);
                        }
                      },
                      h("span", { className: "ttl-gantt-dot", "data-status": todo.status, "aria-hidden": "true" }),
                      h(
                        "span",
                        { className: "ttl-gantt-title", title: todo.title },
                        todo.title === "" ? t("list.empty") : todo.title
                      ),
                      h("span", {
                        className: "ttl-gantt-caret",
                        "data-expanded": expanded ? "true" : "false",
                        "aria-hidden": "true"
                      })
                    ),
                    h(
                      "div",
                      { className: "ttl-gantt-track" },
                      ticks.map(
                        (tickEntry) => h("span", {
                          key: `grid-${tickEntry.ms}`,
                          className: "ttl-gantt-grid",
                          style: { left: `${tickEntry.pct}%` },
                          "aria-hidden": "true"
                        })
                      ),
                      h("div", {
                        className: entry.ongoing ? "ttl-gantt-bar ttl-gantt-bar-ongoing" : "ttl-gantt-bar ttl-gantt-bar-completed",
                        style: { left: `${leftPct}%`, width: `${Math.max(rightPct - leftPct, 0)}%` },
                        role: "img",
                        "aria-label": aria,
                        title: aria
                      })
                    ),
                    h(
                      "div",
                      {
                        className: "ttl-gantt-duration-cell",
                        title: entry.ongoing ? t("gantt.elapsedTitle", { duration: durationText(entry) }) : t("table.spent", { duration: durationText(entry) })
                      },
                      entry.ongoing ? h("span", { className: "ttl-gantt-duration-dot", "aria-hidden": "true" }) : null,
                      h(
                        "span",
                        {
                          className: entry.ongoing ? "ttl-gantt-duration-text ttl-gantt-duration-ongoing" : "ttl-gantt-duration-text"
                        },
                        durationText(entry)
                      )
                    )
                  );
                  if (!expanded) return row;
                  const detail = h(
                    "div",
                    {
                      key: `${todo.id}-detail`,
                      id: detailId,
                      className: "ttl-gantt-row-detail",
                      role: "region",
                      "aria-label": t("detail.aria")
                    },
                    h(
                      "div",
                      { className: "ttl-gantt-row-detail-inner" },
                      props && typeof props.renderDetailContent === "function" ? props.renderDetailContent(todo) : null,
                      editing && props && typeof props.renderEditFields === "function" ? props.renderEditFields(todo) : null,
                      h(
                        "div",
                        { className: "ttl-gantt-row-detail-actions" },
                        props && typeof props.renderActions === "function" ? props.renderActions(todo) : null
                      )
                    )
                  );
                  return [row, detail];
                })
              )
            );
          })
        )
      ),
      footer
    );
  }
  function FileChip(props) {
    const path = typeof (props && props.path) === "string" ? props.path : "";
    if (path === "") return null;
    const label = props && typeof props.label === "string" && props.label !== "" ? props.label : fileBaseName(path);
    return h(
      "button",
      {
        type: "button",
        className: props && props.compact === true ? "ttl-file-chip ttl-file-chip-compact" : "ttl-file-chip",
        title: t("files.copyTitle", { path }),
        "aria-label": t("files.copyTitle", { path }),
        onClick: (event) => {
          if (event && typeof event.stopPropagation === "function") event.stopPropagation();
          if (props && typeof props.onCopy === "function") props.onCopy(path);
        }
      },
      h("span", { className: "ttl-file-chip-icon", "aria-hidden": "true" }, "📎"),
      h("span", { className: "ttl-file-chip-name" }, label)
    );
  }
  function ProjectPicker(props) {
    const value = normalizeProject(props && props.value);
    const options = props && Array.isArray(props.options) ? props.options : [];
    const custom = Boolean(props && props.custom);
    const disabled = Boolean(props && props.disabled);
    const groups = { used: [], workspace: [], folder: [] };
    for (const item of options) {
      if (item && groups[item.source] !== void 0 && item.name !== "") groups[item.source].push(item);
    }
    const known = options.some((item) => item && item.name === value);
    const showTemporary = !custom && value !== "" && !known;
    if (custom) {
      return h(
        "div",
        { className: "ttl-project-picker ttl-project-picker-custom" },
        h("input", {
          className: "ttl-input ttl-project-input",
          type: "text",
          value,
          placeholder: t("projects.customPlaceholder"),
          "aria-label": t("project.label"),
          disabled,
          onChange: (event) => {
            if (props && typeof props.onChange === "function") props.onChange(event.target.value);
          },
          onKeyDown: (event) => {
            if (props && typeof props.onInputKeyDown === "function") props.onInputKeyDown(event);
          }
        }),
        h(
          "button",
          {
            type: "button",
            className: "ttl-link ttl-project-back",
            disabled,
            onClick: () => {
              if (props && typeof props.onBackToList === "function") props.onBackToList();
            }
          },
          t("projects.backToList")
        )
      );
    }
    const renderGroup = (source, labelKey) => {
      const items = groups[source];
      if (items.length === 0) return null;
      return h(
        "optgroup",
        { key: source, label: t(labelKey) },
        items.map(
          (item) => h(
            "option",
            { key: `${source}:${item.name}`, value: item.name, title: item.name },
            source === "used" ? t("projects.countOption", { name: item.name, count: item.count }) : item.name
          )
        )
      );
    };
    return h(
      "div",
      { className: "ttl-project-picker" },
      h(
        "select",
        {
          className: "ttl-project-select",
          value,
          "aria-label": t("project.label"),
          disabled,
          onChange: (event) => {
            const next = event.target.value;
            if (next === PROJECT_CUSTOM) {
              if (props && typeof props.onCustom === "function") props.onCustom();
              return;
            }
            if (props && typeof props.onChange === "function") props.onChange(next);
          }
        },
        h("option", { value: "" }, t("project.none")),
        showTemporary ? h("option", { key: "temporary", value }, value) : null,
        renderGroup("used", "projects.groupUsed"),
        renderGroup("workspace", "projects.groupWorkspace"),
        renderGroup("folder", "projects.groupFolder"),
        h("option", { value: PROJECT_CUSTOM }, t("projects.custom"))
      )
    );
  }
  function SuggestionItems(props) {
    const kind = props && props.kind === "project" ? "project" : "file";
    const suggestions = props && Array.isArray(props.suggestions) ? props.suggestions : [];
    const active = props && typeof props.active === "number" && props.active >= 0 ? props.active : 0;
    if (props && props.loading) {
      return h(
        "div",
        { className: "ttl-file-suggest-status" },
        t(kind === "project" ? "chat.projectsLoading" : "chat.filesLoading")
      );
    }
    if (props && props.error) {
      return h(
        "div",
        { className: "ttl-file-suggest-status ttl-file-suggest-status-error" },
        t(kind === "project" ? "chat.projectsError" : "chat.filesError")
      );
    }
    if (suggestions.length === 0) {
      return h("div", { className: "ttl-file-suggest-status" }, t(kind === "project" ? "chat.projectsEmpty" : "chat.filesEmpty"));
    }
    return suggestions.map(
      (value, index) => h(
        "div",
        {
          key: value,
          className: index === active ? "ttl-file-suggest-item ttl-file-suggest-item-active" : "ttl-file-suggest-item",
          role: "option",
          "aria-selected": index === active ? "true" : "false",
          onMouseDown: (event) => {
            if (event && typeof event.preventDefault === "function") event.preventDefault();
          },
          onClick: () => {
            if (props && typeof props.onSelect === "function") props.onSelect(value);
          }
        },
        h("span", { className: "ttl-file-suggest-name" }, kind === "project" ? value : fileBaseName(value)),
        kind === "project" ? null : h("span", { className: "ttl-file-suggest-path" }, value)
      )
    );
  }
  function SuggestionDropdown(props) {
    const kind = props && props.kind === "project" ? "project" : "file";
    return h(
      "div",
      {
        className: "ttl-file-suggest",
        role: "listbox",
        "aria-label": t(kind === "project" ? "chat.projectsAria" : "chat.filesAria")
      },
      h("div", { className: "ttl-file-suggest-hint" }, t("chat.filesHint")),
      h(SuggestionItems, props)
    );
  }
  function ChatPanel(props) {
    const open = Boolean(props && props.open);
    const busy = Boolean(props && props.busy);
    const messages = props && Array.isArray(props.messages) ? props.messages : [];
    const input = props && typeof props.input === "string" ? props.input : "";
    const suggestions = props && Array.isArray(props.suggestions) ? props.suggestions : [];
    const suggestionsOpen = Boolean(props && props.suggestionsOpen);
    const suggestionsLoading = Boolean(props && props.suggestionsLoading);
    const suggestionsError = Boolean(props && props.suggestionsError);
    const suggestionsActive = props && typeof props.suggestionsActive === "number" && props.suggestionsActive >= 0 ? props.suggestionsActive : 0;
    const suggestionsKind = props && props.suggestionsKind === "project" ? "project" : "file";
    const workspaces = props && Array.isArray(props.workspaces) ? props.workspaces : [];
    const workspace = props && typeof props.workspace === "string" ? props.workspace : "";
    const selectedWorkspace = workspaces.find((item) => item && item.path === workspace) || null;
    const logRef = React.useRef(null);
    const blurTimerRef = React.useRef(null);
    const clearBlurTimer = () => {
      if (blurTimerRef.current !== null) {
        clearTimeout(blurTimerRef.current);
        blurTimerRef.current = null;
      }
    };
    React.useEffect(() => {
      const node = logRef.current;
      if (node !== null && node !== void 0 && typeof node.scrollTop === "number") {
        node.scrollTop = node.scrollHeight;
      }
    }, [messages.length, open]);
    React.useEffect(
      () => () => {
        clearBlurTimer();
      },
      []
    );
    const closeSuggest = () => {
      if (props && typeof props.onSuggestClose === "function") props.onSuggestClose();
    };
    const handleKeyDown = (event) => {
      if (!event) return;
      const composing = event.isComposing === true || event.nativeEvent && event.nativeEvent.isComposing === true;
      if (suggestionsOpen) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          if (props && typeof props.onSuggestMove === "function") props.onSuggestMove(1);
          return;
        }
        if (event.key === "ArrowUp") {
          event.preventDefault();
          if (props && typeof props.onSuggestMove === "function") props.onSuggestMove(-1);
          return;
        }
        if (event.key === "Escape") {
          event.preventDefault();
          closeSuggest();
          return;
        }
        if ((event.key === "Enter" || event.key === "Tab") && composing !== true) {
          event.preventDefault();
          if (suggestions.length > 0 && props && typeof props.onSuggestSelect === "function") {
            props.onSuggestSelect(suggestions[suggestionsActive]);
          } else {
            closeSuggest();
          }
          return;
        }
      }
      if (event.key === "Enter" && event.shiftKey !== true && composing !== true) {
        event.preventDefault();
        if (props && typeof props.onSend === "function") props.onSend();
      }
    };
    const bubbles = messages.map((message) => {
      const record = isRecord(message) ? message : {};
      const role = record.role === "user" ? "user" : "assistant";
      let text = typeof record.text === "string" ? record.text : "";
      if (role === "assistant" && record.welcome === true) text = t("chat.welcome");
      const pendingUndoCount = role === "assistant" && Array.isArray(record.undoFailed) && record.undoFailed.length > 0 ? record.undoFailed.length : null;
      const successes = Array.isArray(record.successes) ? record.successes : [];
      const canUndo = role === "assistant" && successes.length > 0 && record.undone !== true;
      const retryUndo = canUndo && pendingUndoCount !== null;
      const successFiles = [];
      if (role === "assistant") {
        for (const todo of successes) {
          if (!isRecord(todo)) continue;
          for (const path of normalizeFiles(todo.files)) {
            successFiles.push({ path, key: `${typeof todo.id === "string" ? todo.id : ""}:${path}` });
          }
        }
      }
      const key = record.id === void 0 ? `msg-${role}-${text.slice(0, 24)}` : record.id;
      return h(
        "div",
        { key, className: `ttl-chat-line ttl-chat-line-${role}` },
        h(
          "div",
          { className: `ttl-chat-bubble ttl-chat-bubble-${role}` },
          h("div", { className: "ttl-chat-text" }, text),
          successFiles.length > 0 ? h(
            "div",
            { className: "ttl-chat-files" },
            successFiles.map(
              (item) => h(FileChip, { key: item.key, path: item.path, compact: true, onCopy: props && props.onCopyFile })
            )
          ) : null,
          canUndo ? h(
            "button",
            {
              type: "button",
              className: "ttl-chat-undo",
              disabled: busy,
              "aria-label": retryUndo ? t("chat.undoRetryAria", { count: pendingUndoCount }) : t("chat.undoAria", { count: successes.length }),
              onClick: () => {
                if (props && typeof props.onUndo === "function") props.onUndo(record);
              }
            },
            retryUndo ? t("chat.undoRetry") : t("chat.undo")
          ) : null
        )
      );
    });
    return h(
      "section",
      { id: props && typeof props.id === "string" ? props.id : void 0, className: "ttl-chat", "aria-label": t("chat.ariaLabel") },
      h(
        "div",
        { className: "ttl-chat-headrow" },
        h(
          "button",
          {
            type: "button",
            className: "ttl-chat-head",
            "aria-expanded": open ? "true" : "false",
            "aria-controls": "ttl-chat-body",
            title: open ? t("chat.collapse") : t("chat.expand"),
            onClick: () => {
              if (props && typeof props.onToggle === "function") props.onToggle();
            }
          },
          h("span", { className: "ttl-chat-head-title" }, t("chat.title")),
          h("span", { className: "ttl-chat-head-hint" }, open ? t("chat.collapse") : t("chat.expand")),
          h(
            "svg",
            {
              width: 12,
              height: 12,
              viewBox: "0 0 16 16",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: 1.6,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              "aria-hidden": "true",
              focusable: "false",
              className: open ? "ttl-chat-chevron ttl-chat-chevron-open" : "ttl-chat-chevron",
              style: { display: "block", flex: "none" }
            },
            h("path", { d: "M6 4l4 4-4 4" })
          )
        ),
        workspaces.length > 0 ? h(
          "label",
          { className: "ttl-chat-workspace" },
          h("span", { className: "ttl-chat-workspace-label" }, t("chat.workspaceLabel")),
          h(
            "select",
            {
              className: "ttl-chat-workspace-select",
              value: workspace,
              "aria-label": t("chat.workspaceAria"),
              title: selectedWorkspace === null ? "" : selectedWorkspace.path,
              onChange: (event) => {
                if (props && typeof props.onWorkspaceChange === "function") {
                  props.onWorkspaceChange(event.target.value);
                }
              }
            },
            workspaces.map(
              (item) => h(
                "option",
                { key: item.path, value: item.path, title: item.path },
                item.title === "" ? item.path : item.title
              )
            )
          )
        ) : null
      ),
      open ? h(
        "div",
        { id: "ttl-chat-body", className: "ttl-chat-body" },
        h(
          "div",
          {
            ref: logRef,
            className: "ttl-chat-log",
            role: "log",
            "aria-live": "polite",
            "aria-label": t("chat.logAria")
          },
          bubbles
        ),
        h(
          "div",
          { className: "ttl-chat-compose" },
          suggestionsOpen ? h(SuggestionDropdown, {
            kind: suggestionsKind,
            loading: suggestionsLoading,
            error: suggestionsError,
            suggestions,
            active: suggestionsActive,
            onSelect: (value) => {
              if (props && typeof props.onSuggestSelect === "function") props.onSuggestSelect(value);
            }
          }) : null,
          h("textarea", {
            className: "ttl-input ttl-chat-input",
            rows: 2,
            value: input,
            placeholder: t("chat.placeholder"),
            "aria-label": t("chat.placeholder"),
            disabled: busy,
            onChange: (event) => {
              if (props && typeof props.onChange === "function") {
                props.onChange(event.target.value, event.target.selectionStart);
              }
            },
            onKeyDown: handleKeyDown,
            onBlur: () => {
              clearBlurTimer();
              blurTimerRef.current = setTimeout(() => {
                blurTimerRef.current = null;
                closeSuggest();
              }, 120);
            },
            onFocus: () => {
              clearBlurTimer();
            }
          }),
          h(
            "button",
            {
              type: "button",
              className: "ttl-button ttl-button-primary ttl-chat-send",
              disabled: busy || input.trim() === "",
              onClick: () => {
                if (props && typeof props.onSend === "function") props.onSend();
              }
            },
            busy ? t("chat.sending") : t("chat.send")
          )
        )
      ) : null
    );
  }

  // src/client/views/board.js
  function createBoardView(deps) {
    const { boardActionsId, boardGroupBy, boardLaneCollapsed, boardShowAllCompleted, busyId, confirmId, density, editingId, editingPriority, editingType, emptyActionKey, emptyColumnKey, handleColumnAdd, handleDelete, handleEmptyAction, handleLaneAdd, handleMoveProject, handleSetPriority, handleSetType, handleToggle, isBusy, nowMs, priorityBadge, prioritySelectControl, projectInput, projectSuggestions, renderEstimateControl, renderFileChips, setBoardActionsId, setBoardLaneCollapsed, setBoardShowAllCompleted, setConfirmId, setEditingPriority, setEditingType, startEdit, statusBadge, titleInput, typeBadge, typeSelectControl, visibleTodos } = deps;
    const renderBoardDuration = (todo) => {
      const completed = todo.status === "completed";
      const createdMs = toMillis(todo.createdAt);
      const endValue = completed ? todo.completedAt : new Date(nowMs);
      const endMs = toMillis(endValue);
      if (createdMs === null || endMs === null) return null;
      const duration = formatDurationShort(todo.createdAt, endValue);
      if (duration === EMPTY_TIME) return null;
      const label = completed ? t("board.spentAria", {
        created: formatTime(todo.createdAt),
        completed: formatTime(todo.completedAt),
        duration
      }) : t("board.elapsedAria", { created: formatTime(todo.createdAt), duration });
      return h(
        "span",
        { className: "ttl-board-duration" },
        h(
          "time",
          { dateTime: new Date(createdMs).toISOString(), "aria-label": label, title: label },
          t(completed ? "board.spent" : "board.elapsed", { duration })
        )
      );
    };
    const renderBoardCard = (todo, index) => {
      const isEditing = editingId === todo.id;
      const isConfirming = confirmId === todo.id;
      const actionsOpen = boardActionsId === todo.id;
      const completed = todo.status === "completed";
      const title = todo.title === "" ? t("board.untitled") : todo.title;
      const project = normalizeProject(todo.project);
      const files = normalizeFiles(todo.files);
      const duration = renderBoardDuration(todo);
      const showProject = boardGroupBy === "status";
      const showStatus = boardGroupBy === "project";
      const canMoveProject = boardGroupBy === "project" || boardGroupBy === "status-project";
      const moveTargets = canMoveProject ? projectSuggestions.filter((item) => item.name !== "").slice(0, 40) : [];
      const actionsId = `ttl-board-actions-${String(todo.id).replace(/[^A-Za-z0-9_-]/g, "-")}`;
      return h(
        "article",
        {
          key: todo.id,
          className: isEditing ? "ttl-board-card ttl-board-card-editing" : "ttl-board-card",
          "data-status": todo.status,
          // 入场错位：与表格同一节奏（前 7 张，12ms 一步）。
          style: { animationDelay: `${Math.min(index || 0, 6) * 12}ms` },
          role: "listitem",
          onKeyDown: (event) => {
            if (!event || event.key !== "Escape") return;
            if (actionsOpen || isConfirming) {
              event.stopPropagation();
              setBoardActionsId(null);
              setConfirmId(null);
            }
          }
        },
        isEditing ? h(
          "div",
          { className: "ttl-board-edit" },
          titleInput(todo),
          projectInput(todo),
          prioritySelectControl(editingPriority, setEditingPriority, busyId === todo.id),
          typeSelectControl(editingType, setEditingType, busyId === todo.id),
          renderEstimateControl("edit", busyId === todo.id)
        ) : [
          h(CheckButton, {
            key: "check",
            checked: completed,
            disabled: isBusy,
            label: t("board.checkAria", { title }),
            className: "ttl-board-check",
            onClick: () => {
              void handleToggle(todo);
            }
          }),
          h(
            "div",
            { key: "main", className: "ttl-board-card-main" },
            h("div", { className: "ttl-board-card-title", title }, title),
            h(
              "div",
              { className: "ttl-board-card-meta" },
              typeBadge(todo),
              priorityBadge(todo),
              showProject ? h(
                "span",
                { className: "ttl-board-project", title: projectLabel(project) },
                h("span", {
                  className: "ttl-project-dot",
                  "data-tone": projectTone(project),
                  "aria-hidden": "true"
                }),
                h("span", { className: "ttl-board-project-name" }, projectLabel(project))
              ) : null,
              showStatus ? statusBadge(todo) : null,
              duration
            ),
            files.length > 0 ? h("div", { className: "ttl-board-card-files" }, renderFileChips(todo, { max: 1, compact: true })) : null
          ),
          h(
            "button",
            {
              key: "more",
              type: "button",
              className: "ttl-board-more",
              "aria-expanded": actionsOpen ? "true" : "false",
              "aria-controls": actionsOpen ? actionsId : void 0,
              "aria-label": t("board.moreAria", { title }),
              title: t("board.more"),
              onClick: () => setBoardActionsId(actionsOpen ? null : todo.id)
            },
            "⋯"
          ),
          actionsOpen ? h(
            "div",
            {
              key: "actions",
              id: actionsId,
              className: "ttl-board-card-actions",
              role: "group",
              "aria-label": t("board.more")
            },
            h(
              "button",
              {
                type: "button",
                className: "ttl-board-action",
                onClick: () => {
                  setBoardActionsId(null);
                  startEdit(todo);
                }
              },
              t("row.edit")
            ),
            h(
              "label",
              { key: "priority", className: "ttl-board-move" },
              h("span", { className: "ttl-board-action-label" }, t("priority.label")),
              h(
                "select",
                {
                  className: "ttl-board-move-select",
                  value: normalizePriority(todo.priority),
                  "aria-label": t("priority.label"),
                  disabled: isBusy,
                  onChange: (event) => {
                    void handleSetPriority(todo, event.target.value);
                  }
                },
                PRIORITIES.map(
                  (entry) => h("option", { key: entry.value === "" ? "none" : entry.value, value: entry.value }, t(entry.labelKey))
                )
              )
            ),
            h(
              "label",
              { key: "type", className: "ttl-board-move" },
              h("span", { className: "ttl-board-action-label" }, t("type.label")),
              h(
                "select",
                {
                  className: "ttl-board-move-select",
                  value: normalizeType(todo.type),
                  "aria-label": t("type.label"),
                  disabled: isBusy,
                  onChange: (event) => {
                    void handleSetType(todo, event.target.value);
                  }
                },
                TYPES.map(
                  (entry) => h("option", { key: entry.value === "" ? "none" : entry.value, value: entry.value }, t(entry.labelKey))
                )
              )
            ),
            canMoveProject ? h(
              "label",
              { key: "move", className: "ttl-board-move" },
              h(
                "select",
                {
                  className: "ttl-board-move-select",
                  "aria-label": t("board.moveToProject"),
                  disabled: isBusy,
                  onChange: (event) => {
                    const value = event.target.value;
                    if (value === "") return;
                    void handleMoveProject(todo, value === BOARD_MOVE_UNCATEGORIZED ? "" : value);
                  }
                },
                h("option", { value: "" }, t("board.moveToPlaceholder")),
                h("option", { value: BOARD_MOVE_UNCATEGORIZED }, t("project.none")),
                moveTargets.map((item) => h("option", { key: item.name, value: item.name }, item.name))
              )
            ) : null,
            h(
              "button",
              {
                type: "button",
                className: "ttl-board-action ttl-board-action-danger",
                onClick: () => {
                  setBoardActionsId(null);
                  setConfirmId(todo.id);
                }
              },
              t("row.delete")
            )
          ) : null,
          isConfirming ? h(
            "div",
            { key: "confirm", className: "ttl-board-confirm", role: "group", "aria-label": t("row.confirmDelete") },
            h("p", { className: "ttl-board-confirm-text" }, t("board.deleteConfirm")),
            h(
              "button",
              {
                type: "button",
                className: "ttl-board-confirm-delete",
                disabled: isBusy,
                onClick: () => {
                  void handleDelete(todo);
                }
              },
              t("row.confirmDelete")
            ),
            h(
              "button",
              {
                type: "button",
                className: "ttl-board-confirm-cancel",
                disabled: isBusy,
                onClick: () => setConfirmId(null)
              },
              t("row.cancel")
            )
          ) : null
        ]
      );
    };
    const renderBoardLane = (column, lane) => {
      const laneKey = `${column.key}|${lane.key}`;
      const collapsed = boardLaneCollapsed[laneKey] === true;
      const actionLabel = t(collapsed ? "detail.expand" : "detail.collapse");
      const toggleAria = t("board.laneToggleAria", { action: actionLabel, name: lane.label });
      return h(
        "div",
        {
          key: lane.key,
          className: "ttl-board-lane",
          role: "group",
          "aria-label": t("board.laneAria", { name: lane.label, count: lane.items.length })
        },
        h(
          "div",
          { className: "ttl-board-lane-head" },
          h(
            "button",
            {
              type: "button",
              className: "ttl-board-lane-toggle",
              "aria-expanded": collapsed ? "false" : "true",
              "aria-label": toggleAria,
              title: toggleAria,
              onClick: () => setBoardLaneCollapsed((current2) => {
                const next = { ...current2 };
                if (next[laneKey] === true) delete next[laneKey];
                else next[laneKey] = true;
                return next;
              })
            },
            h("span", { className: "ttl-board-lane-caret", "aria-hidden": "true" }, collapsed ? "▸" : "▾"),
            h("span", { className: "ttl-board-lane-name" }, lane.label),
            h("span", { className: "ttl-board-lane-count" }, String(lane.items.length))
          ),
          column.status === "pending" ? h(
            "button",
            {
              type: "button",
              className: "ttl-board-add",
              "aria-label": t("board.addToLane", { project: lane.label }),
              title: t("board.addToLane", { project: lane.label }),
              onClick: () => handleLaneAdd(lane)
            },
            "+"
          ) : null
        ),
        collapsed ? null : h("div", { className: "ttl-board-list", role: "list" }, lane.items.map((todo, index) => renderBoardCard(todo, index)))
      );
    };
    const renderBoardColumn = (column) => {
      const total = column.items.length;
      const isCompletedColumn = column.status === "completed";
      const lanes = Array.isArray(column.lanes) ? column.lanes : null;
      const orderedItems = !lanes && isCompletedColumn && total > 1 ? column.items.slice().sort((left, right) => (toMillis(right.completedAt) || 0) - (toMillis(left.completedAt) || 0)) : column.items;
      const visibleItems = !lanes && isCompletedColumn && !boardShowAllCompleted ? orderedItems.slice(0, BOARD_COMPLETED_LIMIT) : orderedItems;
      const hiddenCount = total - visibleItems.length;
      const canAdd = column.project !== void 0 || column.status === "pending";
      return h(
        "div",
        {
          key: column.key,
          className: "ttl-board-column",
          role: "group",
          "aria-label": t("board.columnAria", { name: column.label, count: total }),
          "data-group": column.key
        },
        h(
          "header",
          { className: "ttl-board-column-head" },
          h(
            "h2",
            { className: "ttl-board-column-title" },
            column.dot !== "" ? h("span", { className: "ttl-board-dot", "data-status": column.dot, "aria-hidden": "true" }) : null,
            h("span", { className: "ttl-board-column-name" }, column.label)
          ),
          h("span", { className: "ttl-board-column-count", "aria-hidden": "true" }, String(total)),
          canAdd ? h(
            "button",
            {
              type: "button",
              className: "ttl-board-add",
              "aria-label": t("board.addToColumn", { name: column.label }),
              title: t("board.addToColumn", { name: column.label }),
              onClick: () => handleColumnAdd(column)
            },
            "+"
          ) : null
        ),
        h(
          "div",
          {
            className: "ttl-board-column-body",
            role: "group",
            tabIndex: 0,
            "aria-label": t("board.columnBodyAria", { name: column.label, count: total })
          },
          lanes ? lanes.length === 0 ? h("p", { className: "ttl-board-column-empty" }, t(emptyColumnKey(column))) : h("div", { className: "ttl-board-lanes" }, lanes.map((lane) => renderBoardLane(column, lane))) : visibleItems.length === 0 ? h("p", { className: "ttl-board-column-empty" }, t(emptyColumnKey(column))) : h("div", { className: "ttl-board-list", role: "list" }, visibleItems.map((todo, index) => renderBoardCard(todo, index))),
          !lanes && hiddenCount > 0 ? h(
            "button",
            {
              type: "button",
              className: "ttl-board-showmore",
              onClick: () => setBoardShowAllCompleted(true)
            },
            t("board.showAll", { count: total })
          ) : null,
          !lanes && isCompletedColumn && boardShowAllCompleted && total > BOARD_COMPLETED_LIMIT ? h(
            "button",
            {
              type: "button",
              className: "ttl-board-showmore",
              onClick: () => setBoardShowAllCompleted(false)
            },
            t("board.showRecent", { count: BOARD_COMPLETED_LIMIT })
          ) : null
        )
      );
    };
    const renderBoardView = () => {
      if (visibleTodos.length === 0) {
        return h(TextPlaceholder, {
          titleKey: "board.empty",
          actionKey: emptyActionKey,
          onAction: handleEmptyAction
        });
      }
      const columns = boardColumns(visibleTodos, boardGroupBy);
      return h(
        "div",
        {
          className: density === "compact" ? "ttl-board ttl-board-compact" : "ttl-board",
          role: "region",
          "aria-label": t("board.aria"),
          tabIndex: 0
        },
        columns.map(renderBoardColumn)
      );
    };
    return renderBoardView;
  }

  // src/client/views/calendar.js
  function createCalendarView(deps) {
    const { calendarBasis, calendarMonth, calendarSelectedDay, calendarYear, editingId, emptyActionKey, handleEmptyAction, projectInput, renderActionButtons, renderFileChips, setCalendarSelectedDay, statusBadge, titleInput, visibleTodos } = deps;
    const renderCalendarView = () => {
      if (visibleTodos.length === 0) {
        return h(TextPlaceholder, {
          titleKey: "calendar.empty",
          actionKey: emptyActionKey,
          onAction: handleEmptyAction
        });
      }
      const cells = buildCalendarCells(calendarYear, calendarMonth);
      const entriesByDay = {};
      for (const todo of visibleTodos) {
        const key = calendarDayKey(todo, calendarBasis);
        if (key === "") continue;
        if (!entriesByDay[key]) entriesByDay[key] = [];
        entriesByDay[key].push(todo);
      }
      const timeField = calendarBasis === "completedAt" ? "completedAt" : "createdAt";
      for (const key of Object.keys(entriesByDay)) {
        entriesByDay[key].sort((left, right) => {
          const a = toMillis(left[timeField]);
          const b = toMillis(right[timeField]);
          if (a === null && b === null) return 0;
          if (a === null) return 1;
          if (b === null) return -1;
          return a - b;
        });
      }
      const monthHasEntries = cells.some(
        (cell) => cell.inMonth && (entriesByDay[cell.key] || []).length > 0
      );
      const selectedEntries = calendarSelectedDay === null ? [] : entriesByDay[calendarSelectedDay] || [];
      const renderCell = (cell) => {
        const items = entriesByDay[cell.key] || [];
        const visible = items.slice(0, CALENDAR_MAX_ITEMS);
        const hidden = items.length - visible.length;
        const selected = calendarSelectedDay === cell.key;
        let className = "ttl-calendar-cell";
        if (!cell.inMonth) className += " ttl-calendar-cell-outside";
        if (cell.isToday) className += " ttl-calendar-cell-today";
        if (selected) className += " ttl-calendar-cell-selected";
        return h(
          "button",
          {
            key: cell.key,
            type: "button",
            className,
            "aria-pressed": selected ? "true" : "false",
            "aria-label": t("calendar.dayAria", { date: cell.key, count: items.length }),
            onClick: () => setCalendarSelectedDay(cell.key)
          },
          h("span", { className: "ttl-calendar-daynum", "aria-hidden": "true" }, String(cell.day)),
          h(
            "span",
            { className: "ttl-calendar-items", "aria-hidden": "true" },
            visible.map(
              (todo) => h(
                "span",
                {
                  key: todo.id,
                  className: todo.status === "completed" ? "ttl-calendar-item ttl-calendar-item-completed" : "ttl-calendar-item",
                  title: todo.title === "" ? t("list.empty") : todo.title
                },
                todo.title === "" ? t("list.empty") : todo.title
              )
            ),
            hidden > 0 ? h("span", { className: "ttl-calendar-more" }, t("calendar.more", { count: hidden })) : null
          )
        );
      };
      const renderDayItem = (todo) => {
        const completed = todo.status === "completed";
        const isEditing = editingId === todo.id;
        return h(
          "li",
          { key: todo.id, className: "ttl-calendar-entry", "data-status": todo.status },
          isEditing ? h("div", { className: "ttl-calendar-entry-edit" }, titleInput(todo), projectInput(todo)) : h(
            "div",
            { className: "ttl-calendar-entry-main" },
            h(
              "span",
              { className: "ttl-calendar-entry-title", title: todo.title === "" ? t("list.empty") : todo.title },
              todo.title === "" ? t("list.empty") : todo.title
            ),
            h("span", { className: "ttl-calendar-entry-badges" }, h(ProjectBadge, { project: normalizeProject(todo.project) }), statusBadge(todo))
          ),
          h(
            "div",
            { className: "ttl-calendar-entry-meta" },
            h("span", null, h("span", { className: "ttl-time-label" }, t("list.created")), formatTime(todo.createdAt)),
            h(
              "span",
              null,
              h("span", { className: "ttl-time-label" }, t("list.completed")),
              completed ? formatTime(todo.completedAt) : EMPTY_TIME
            )
          ),
          normalizeFiles(todo.files).length > 0 ? h("div", { className: "ttl-calendar-entry-files" }, renderFileChips(todo)) : null,
          h("div", { className: "ttl-calendar-entry-actions" }, renderActionButtons(todo, { showDetail: false }))
        );
      };
      return h(
        "section",
        { className: "ttl-calendar", "aria-label": t("calendar.aria") },
        h(
          "div",
          { className: "ttl-calendar-head" },
          h("h2", { className: "ttl-calendar-title" }, t("calendar.monthTitle", { year: calendarYear, month: calendarMonth + 1 }))
        ),
        h(
          "div",
          { className: "ttl-calendar-weekdays" },
          CALENDAR_WEEKDAY_KEYS.map((key) => h("span", { key, className: "ttl-calendar-weekday" }, t(key)))
        ),
        h("div", { className: "ttl-calendar-grid" }, cells.map(renderCell)),
        monthHasEntries ? null : h("p", { className: "ttl-calendar-month-empty" }, t("calendar.monthEmpty")),
        calendarSelectedDay === null ? null : h(
          "div",
          { className: "ttl-calendar-panel" },
          h(
            "h3",
            { className: "ttl-calendar-panel-title" },
            t("calendar.dayTitle", { date: calendarSelectedDay, count: selectedEntries.length })
          ),
          selectedEntries.length === 0 ? h("p", { className: "ttl-calendar-day-empty" }, t("calendar.dayEmpty")) : h("ul", { className: "ttl-calendar-day-list" }, selectedEntries.map(renderDayItem))
        )
      );
    };
    return renderCalendarView;
  }

  // src/client/views/gantt.js
  function renderGanttView(deps) {
    const { busyId, editingId, editingPriority, editingType, emptyActionKey, ganttCollapsedProjects, ganttExpandedIds, handleEmptyAction, nowMs, prioritySelectControl, projectInput, range, renderActionButtons, renderDetailContent, renderEstimateControl, setEditingPriority, setEditingType, titleInput, toggleGanttExpanded, toggleGanttGroup, typeSelectControl, visibleTodos } = deps;
    return h(GanttView, {
      todos: visibleTodos,
      range,
      nowMs,
      emptyActionKey,
      onEmptyAction: handleEmptyAction,
      expandedIds: ganttExpandedIds,
      onToggleExpanded: toggleGanttExpanded,
      collapsedProjects: ganttCollapsedProjects,
      onToggleGroup: toggleGanttGroup,
      editingId,
      renderDetailContent,
      renderEditFields: (todo) => h(
        "div",
        { className: "ttl-gantt-row-edit" },
        titleInput(todo),
        projectInput(todo),
        prioritySelectControl(editingPriority, setEditingPriority, busyId === todo.id),
        typeSelectControl(editingType, setEditingType, busyId === todo.id),
        renderEstimateControl("edit", busyId === todo.id)
      ),
      renderActions: (todo) => renderActionButtons(todo, { showDetail: false })
    });
  }

  // src/client/views/insights.js
  var MAX_BAR_ROWS = 6;
  var MAX_OLDEST_ROWS = 5;
  function spanMsOf(todo) {
    const completedMs = toMillis(todo.completedAt);
    if (completedMs === null) return null;
    const createdMs = toMillis(todo.createdAt);
    if (createdMs === null || completedMs < createdMs) return null;
    return completedMs - createdMs;
  }
  function aggregateSpans(entries, keyOf, labelOf) {
    const buckets = /* @__PURE__ */ new Map();
    for (const entry of entries) {
      const key = keyOf(entry.todo);
      const spanMs = entry.spanMs === null ? 0 : entry.spanMs;
      const bucket = buckets.get(key);
      if (bucket) {
        bucket.count += 1;
        bucket.spanMs += spanMs;
        continue;
      }
      buckets.set(key, { key, label: labelOf(key), count: 1, spanMs });
    }
    return [...buckets.values()].sort(
      (left, right) => right.spanMs - left.spanMs || right.count - left.count || (left.label < right.label ? -1 : left.label > right.label ? 1 : 0)
    ).slice(0, MAX_BAR_ROWS);
  }
  function createInsightsView(deps) {
    const { includeArchivedCount, insightsScope, nowMs, visibleTodos: todos } = deps;
    const renderCard = (key, label, value, hint) => h(
      "div",
      { key, className: "ttl-insights-card" },
      h("span", { className: "ttl-insights-card-label" }, label),
      h("span", { className: "ttl-insights-card-value" }, value),
      h("span", { className: "ttl-insights-card-hint" }, hint)
    );
    const renderPanel = (titleKey, body) => h(
      "section",
      { className: "ttl-insights-panel" },
      h("h3", { className: "ttl-insights-panel-title" }, t(titleKey)),
      body
    );
    const renderBars = (rows) => {
      if (rows.length === 0) return h("p", { className: "ttl-insights-note" }, t("insights.barsEmpty"));
      const maxSpanMs = rows[0].spanMs > 0 ? rows[0].spanMs : 1;
      return h(
        "ul",
        { className: "ttl-insights-bars" },
        rows.map(
          (row) => h(
            "li",
            { key: `bar:${row.key}`, className: "ttl-insights-bar" },
            h("span", { className: "ttl-insights-bar-label", title: row.label }, row.label),
            h(
              "span",
              { className: "ttl-insights-bar-value" },
              t("insights.rowValue", { count: row.count, duration: formatSpanMs(row.spanMs) })
            ),
            h(
              "span",
              { className: "ttl-insights-bar-track", "aria-hidden": "true" },
              h("span", {
                className: "ttl-insights-bar-fill",
                style: { width: `${Math.round(row.spanMs / maxSpanMs * 100)}%` }
              })
            )
          )
        )
      );
    };
    const renderOldest = (rows) => {
      if (rows.length === 0) return h("p", { className: "ttl-insights-note" }, t("insights.oldestEmpty"));
      return h(
        "ul",
        { className: "ttl-insights-list" },
        rows.map((todo) => {
          const title = todo.title === "" ? t("board.untitled") : todo.title;
          return h(
            "li",
            { key: todo.id, className: "ttl-insights-row" },
            h("span", { className: "ttl-insights-row-age" }, t("insights.ageValue", { age: formatAge(todo.createdAt, nowMs) })),
            h("span", { className: "ttl-insights-row-title", title }, title),
            h(ProjectBadge, { project: normalizeProject(todo.project) })
          );
        })
      );
    };
    const renderInsightsView = () => {
      if (todos.length === 0) {
        return h(
          "section",
          { className: "ttl-insights", role: "region", "aria-label": t("insights.aria") },
          h(
            "div",
            { className: "ttl-insights-empty" },
            h("div", null, t("insights.empty")),
            h("div", null, t("insights.emptyHint"))
          ),
          // 活跃条目为空但还有搁置项时也要说一句：这正是用户最容易以为「数据没了」的时刻。
          includeArchivedCount > 0 ? h("p", { className: "ttl-insights-note" }, t("insights.archivedNote", { count: includeArchivedCount })) : null
        );
      }
      const fromMs = insightsRangeStart(insightsScope, nowMs);
      const completed = [];
      let totalSpanMs = 0;
      for (const todo of todos) {
        if (todo.status !== "completed") continue;
        const completedMs = toMillis(todo.completedAt);
        if (completedMs === null) continue;
        if (fromMs !== null && completedMs < fromMs) continue;
        const spanMs = spanMsOf(todo);
        if (spanMs !== null) totalSpanMs += spanMs;
        completed.push({ todo, spanMs });
      }
      const completedCount = completed.length;
      const percents = [];
      for (const entry of completed) {
        const estimate = normalizeEstimate(entry.todo.estimateMinutes);
        if (estimate === null || entry.spanMs === null) continue;
        const deviation = estimateDeviation(estimate, entry.spanMs);
        if (deviation !== null) percents.push(deviation.percent);
      }
      const avgPercent = percents.length === 0 ? null : Math.round(percents.reduce((sum, value) => sum + value, 0) / percents.length);
      const percentText = avgPercent === null ? EMPTY_TIME : `${avgPercent > 0 ? "+" : ""}${avgPercent}%`;
      const projectRows = aggregateSpans(
        completed,
        (todo) => normalizeProject(todo.project),
        (key) => projectLabel(key)
      );
      const typeRows = aggregateSpans(
        completed,
        (todo) => normalizeType(todo.type),
        // 用模板字符串拼 key：静态审计把「t 后面紧跟单/双引号的残缺 key」判为未声明，
        // 因此这里绝不能写成前缀加号拼接。
        (key) => key === "" ? t("type.none") : t(`type.${key}`)
      );
      const oldest = todos.filter((todo) => todo.status !== "completed").map((todo) => ({ todo, createdMs: toMillis(todo.createdAt) })).filter((entry) => entry.createdMs !== null && (fromMs === null || entry.createdMs >= fromMs)).sort((left, right) => left.createdMs - right.createdMs).slice(0, MAX_OLDEST_ROWS).map((entry) => entry.todo);
      return h(
        "section",
        { className: "ttl-insights", role: "region", "aria-label": t("insights.aria") },
        h(
          "div",
          { className: "ttl-insights-grid" },
          renderCard("completed", t("insights.completed"), String(completedCount), t("insights.completedHint")),
          renderCard("totalSpan", t("insights.totalSpan"), formatSpanMs(totalSpanMs), t("insights.spanHint")),
          renderCard(
            "avgSpan",
            t("insights.avgSpan"),
            completedCount === 0 ? EMPTY_TIME : formatSpanMs(totalSpanMs / completedCount),
            t("insights.spanHint")
          ),
          renderCard(
            "estimate",
            t("insights.estimateTitle"),
            percents.length === 0 ? EMPTY_TIME : t("insights.estimateAvg", { percent: percentText }),
            percents.length === 0 ? t("insights.estimateNone") : t("insights.estimateCount", { count: percents.length })
          )
        ),
        h(
          "div",
          { className: "ttl-insights-columns" },
          renderPanel("insights.byProject", renderBars(projectRows)),
          renderPanel("insights.byType", renderBars(typeRows))
        ),
        renderPanel("insights.oldest", renderOldest(oldest)),
        includeArchivedCount > 0 ? h("p", { className: "ttl-insights-note" }, t("insights.archivedNote", { count: includeArchivedCount })) : null
      );
    };
    return renderInsightsView;
  }

  // src/client/views/table.js
  function renderEstimateLine(todo, completed) {
    const estimate = normalizeEstimate(todo.estimateMinutes);
    if (estimate === null) return null;
    const base = t("estimate.line", { value: formatEstimate(estimate) });
    let kind = "none";
    let text = base;
    if (completed) {
      const startMs = toMillis(todo.createdAt);
      const endMs = toMillis(todo.completedAt);
      const deviation = startMs === null || endMs === null ? null : estimateDeviation(estimate, endMs - startMs);
      if (deviation !== null && deviation.kind === "over") {
        kind = "over";
        text = `${base} · ${t("estimate.over", { percent: Math.abs(deviation.percent) })}`;
      } else if (deviation !== null && deviation.kind === "under") {
        kind = "under";
        text = `${base} · ${t("estimate.under", { percent: Math.abs(deviation.percent) })}`;
      }
    }
    return h("span", { className: "ttl-time-estimate", "data-deviation": kind }, text);
  }
  function createTableView(deps) {
    const { busyId, cancelEdit, confirmId, detailIdOf, direction, editingId, editingPriority, editingType, emptyActionKey, expandedIds, filter, handleArchive, handleDelete, handleEmptyAction, handleHeaderSort, handleUnarchive, listStatus, nowMs, priorityBadge, prioritySelectControl, projectInput, renderDetailContent, renderEstimateControl, renderFileChips, renderRowCheck, saveEdit, setConfirmId, setEditingPriority, setEditingType, setTableActionsId, sortBy, startEdit, statusBadge, tableActionsId, titleInput, toggleExpanded, typeBadge, typeSelectControl, visibleTodos } = deps;
    const pushTableRow = (rows, todo, index) => {
      const completed = todo.status === "completed";
      const archived = todo.archivedAt !== null && todo.archivedAt !== void 0;
      const isEditing = editingId === todo.id;
      const expanded = expandedIds[todo.id] === true;
      const actionsOpen = tableActionsId === todo.id;
      const isConfirming = confirmId === todo.id;
      const detailId = detailIdOf(todo);
      const menuId = `ttl-row-menu-${String(todo.id).replace(/[^A-Za-z0-9_-]/g, "-")}`;
      const duration = formatDurationShort(todo.createdAt, completed ? todo.completedAt : nowMs);
      const titleCell = isEditing ? h("td", { className: "ttl-td ttl-td-title" }, titleInput(todo)) : h(
        "td",
        { className: "ttl-td ttl-td-title" },
        h(
          "div",
          { className: "ttl-title-cell" },
          h(
            "button",
            {
              type: "button",
              className: "ttl-table-title-button",
              title: todo.title === "" ? t("list.empty") : todo.title,
              "aria-expanded": expanded ? "true" : "false",
              "aria-controls": detailId,
              onClick: () => toggleExpanded(todo)
            },
            todo.title === "" ? t("list.empty") : todo.title
          ),
          archived ? h("span", { className: "ttl-archived-badge" }, t("row.archivedBadge")) : null,
          normalizeFiles(todo.files).length > 0 ? renderFileChips(todo, { max: 1, compact: true }) : null
        )
      );
      rows.push(
        h(
          "tr",
          {
            key: todo.id,
            className: "ttl-table-row",
            "data-status": todo.status,
            "data-archived": todo.archivedAt ? "true" : void 0,
            // 入场错位：只给前 7 行加延迟（12ms 一步），长列表不用等。
            style: { animationDelay: `${Math.min(index || 0, 6) * 12}ms` },
            onKeyDown: (event) => {
              if (!event || event.key !== "Escape") return;
              if (isConfirming || actionsOpen) {
                event.preventDefault();
                event.stopPropagation();
                setConfirmId(null);
                setTableActionsId(null);
              }
            }
          },
          h("td", { className: "ttl-td ttl-td-check" }, renderRowCheck(todo)),
          titleCell,
          h(
            "td",
            { className: "ttl-td ttl-td-project" },
            isEditing ? projectInput(todo) : h(ProjectBadge, { project: normalizeProject(todo.project) })
          ),
          h(
            "td",
            { className: "ttl-td ttl-td-status" },
            isEditing ? h(
              "span",
              { className: "ttl-edit-status" },
              prioritySelectControl(editingPriority, setEditingPriority, busyId === todo.id),
              typeSelectControl(editingType, setEditingType, busyId === todo.id),
              // 行内编辑必须能改预计用时：表格是默认视图，缺了它「编辑预计」在默认视图里等于不存在。
              renderEstimateControl("edit", busyId === todo.id)
            ) : h("span", { className: "ttl-badge-row" }, statusBadge(todo), typeBadge(todo), priorityBadge(todo))
          ),
          h("td", { className: "ttl-td ttl-td-time" }, formatTime(todo.createdAt)),
          // 完成时间列双行：第一行时刻，第二行「用时 / 进行中」——时间账本的核心指标。
          h(
            "td",
            { className: "ttl-td ttl-td-time" },
            h("span", { className: "ttl-time-primary" }, completed ? formatTime(todo.completedAt) : EMPTY_TIME),
            duration === EMPTY_TIME ? null : h(
              "span",
              { className: "ttl-time-duration", "data-status": todo.status },
              t(completed ? "table.spent" : "table.elapsed", { duration })
            ),
            // 第三行：预计用时（有值才出现；已完成时附「超出 / 省下 X%」）。
            renderEstimateLine(todo, completed)
          ),
          h(
            "td",
            { className: "ttl-td ttl-td-actions" },
            isEditing ? h(
              "span",
              { className: "ttl-row-edit-actions" },
              h(
                "button",
                {
                  type: "button",
                  className: "ttl-link",
                  disabled: busyId === todo.id,
                  onClick: () => {
                    void saveEdit(todo);
                  }
                },
                t("row.save")
              ),
              h(
                "button",
                { type: "button", className: "ttl-link", disabled: busyId === todo.id, onClick: cancelEdit },
                t("row.cancel")
              )
            ) : h(
              "div",
              { className: "ttl-table-more" },
              h(
                "button",
                {
                  type: "button",
                  className: "ttl-row-more",
                  "aria-expanded": actionsOpen ? "true" : "false",
                  "aria-controls": actionsOpen ? menuId : void 0,
                  "aria-label": t("table.moreAria", { title: todo.title === "" ? t("list.empty") : todo.title }),
                  title: t("table.more"),
                  disabled: busyId === todo.id,
                  onClick: () => {
                    setConfirmId(null);
                    setTableActionsId(actionsOpen ? null : todo.id);
                  }
                },
                "⋯"
              ),
              actionsOpen ? h(
                "div",
                { id: menuId, className: "ttl-row-menu", role: "group", "aria-label": t("table.more") },
                isConfirming ? [
                  h(
                    "button",
                    {
                      key: "confirm",
                      type: "button",
                      className: "ttl-row-menu-item ttl-row-menu-item-danger",
                      disabled: busyId === todo.id,
                      onClick: () => {
                        void handleDelete(todo);
                      }
                    },
                    t("row.confirmDelete")
                  ),
                  h(
                    "button",
                    {
                      key: "cancel",
                      type: "button",
                      className: "ttl-row-menu-item",
                      onClick: () => setConfirmId(null)
                    },
                    t("row.cancel")
                  )
                ] : [
                  h(
                    "button",
                    {
                      key: "detail",
                      type: "button",
                      className: "ttl-row-menu-item",
                      "aria-expanded": expanded ? "true" : "false",
                      "aria-controls": detailId,
                      onClick: () => {
                        setTableActionsId(null);
                        toggleExpanded(todo);
                      }
                    },
                    t("table.detail")
                  ),
                  h(
                    "button",
                    {
                      key: "edit",
                      type: "button",
                      className: "ttl-row-menu-item",
                      disabled: busyId === todo.id,
                      onClick: () => {
                        setTableActionsId(null);
                        startEdit(todo);
                      }
                    },
                    t("row.edit")
                  ),
                  // 搁置 / 取回：已完成条目不给这一项（已完成不在搁置清单语义内）。
                  completed ? null : h(
                    "button",
                    {
                      key: "archive",
                      type: "button",
                      className: "ttl-row-menu-item",
                      disabled: busyId === todo.id,
                      onClick: () => {
                        setTableActionsId(null);
                        if (archived) {
                          void handleUnarchive(todo);
                        } else {
                          void handleArchive(todo);
                        }
                      }
                    },
                    t(archived ? "row.unarchive" : "row.archive")
                  ),
                  h(
                    "button",
                    {
                      key: "delete",
                      type: "button",
                      className: "ttl-row-menu-item ttl-row-menu-item-danger",
                      disabled: busyId === todo.id,
                      onClick: () => setConfirmId(todo.id)
                    },
                    t("row.delete")
                  )
                ]
              ) : null
            )
          )
        )
      );
      if (expanded) {
        rows.push(
          h(
            "tr",
            { key: `${todo.id}-detail`, className: "ttl-table-detail-row" },
            h(
              "td",
              { className: "ttl-td", colSpan: TABLE_COLUMNS.length },
              h(
                "div",
                {
                  id: detailId,
                  className: "ttl-row-detail",
                  role: "region",
                  "aria-label": t("detail.aria")
                },
                renderDetailContent(todo)
              )
            )
          )
        );
      }
    };
    const renderTableView = () => {
      if (visibleTodos.length === 0) {
        return h(EmptyPlaceholder, {
          filter,
          actionKey: emptyActionKey,
          onAction: handleEmptyAction
        });
      }
      const rows = [];
      if (sortBy === "project") {
        for (const group of groupTodosByProject(visibleTodos, direction)) {
          rows.push(
            h(
              "tr",
              { key: `table-group-${group.project}`, className: "ttl-table-group-row" },
              h(
                "td",
                { className: "ttl-td", colSpan: TABLE_COLUMNS.length },
                t("group.header", { project: projectLabel(group.project), count: group.items.length })
              )
            )
          );
          for (const [index, todo] of group.items.entries()) pushTableRow(rows, todo, index);
        }
      } else {
        for (const [index, todo] of visibleTodos.entries()) pushTableRow(rows, todo, index);
      }
      return h(
        "div",
        { className: "ttl-table-wrap" },
        h(
          "table",
          {
            className: "ttl-table",
            "aria-label": t("table.aria"),
            "aria-busy": listStatus === "loading" ? "true" : "false"
          },
          h(
            "colgroup",
            null,
            TABLE_COLUMNS.map((column) => h("col", { key: column.key, className: `ttl-col ttl-col-${column.key}` }))
          ),
          h(
            "thead",
            null,
            h(
              "tr",
              null,
              TABLE_COLUMNS.map((column) => {
                const active = column.sortBy !== null && sortBy === column.sortBy;
                const ariaSort = active ? direction === "asc" ? "ascending" : "descending" : "none";
                return h(
                  "th",
                  {
                    key: column.key,
                    scope: "col",
                    className: (column.sortBy === null ? "ttl-th" : "ttl-th ttl-th-sortable") + (column.align === "right" ? " ttl-th-right" : "") + ` ttl-th-${column.key}`,
                    "aria-sort": column.sortBy === null ? void 0 : ariaSort
                  },
                  column.srOnly === true ? h("span", { className: "ttl-sr-only" }, t(column.labelKey)) : column.sortBy === null ? h("span", null, t(column.labelKey)) : h(
                    "button",
                    {
                      type: "button",
                      className: active ? "ttl-th-button ttl-th-button-active" : "ttl-th-button",
                      title: t("table.sortTitle"),
                      "aria-label": t("table.sortAria", { column: t(column.labelKey) }),
                      onClick: () => handleHeaderSort(column.sortBy)
                    },
                    t(column.labelKey),
                    active ? h("span", { className: "ttl-th-arrow", "aria-hidden": "true" }, direction === "asc" ? "▲" : "▼") : null
                  )
                );
              })
            )
          ),
          h("tbody", null, rows)
        )
      );
    };
    return renderTableView;
  }

  // src/client/transfer.js
  function makeDownload(content, filename, mime) {
    const text = typeof content === "string" ? content : "";
    const name = typeof filename === "string" && filename !== "" ? filename : "todos.json";
    const type = typeof mime === "string" && mime !== "" ? mime : "application/octet-stream";
    try {
      if (typeof Blob !== "undefined" && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
        return { url: URL.createObjectURL(new Blob([text], { type })), name };
      }
    } catch {
    }
    return { url: `data:${type},${encodeURIComponent(text)}`, name };
  }
  function readFileText(file) {
    if (file && typeof file.text === "function") {
      return file.text().then((text) => String(text ?? ""));
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? ""));
      reader.onerror = () => reject(new Error("读取文件失败"));
      reader.readAsText(file, "utf-8");
    });
  }
  function countChip(labelKey, count) {
    const value = Number(count);
    return h(
      "span",
      { className: "ttl-transfer-count", key: labelKey },
      t(labelKey, { count: Number.isFinite(value) && value > 0 ? Math.floor(value) : 0 })
    );
  }
  function TransferDialog(props) {
    const {
      open,
      busy,
      applying,
      dirty,
      fileName,
      mode,
      preview,
      error,
      fileInputRef,
      onClose,
      onExport,
      onPickFile,
      onFileChange,
      onModeChange,
      onConfirm
    } = props;
    if (open !== true) return null;
    const record = isRecord(preview) ? preview : null;
    const summary = record !== null && isRecord(record.summary) ? record.summary : null;
    const invalid = record !== null && Array.isArray(record.invalid) ? record.invalid.slice(0, 5) : [];
    const invalidCount = record !== null && typeof record.invalidCount === "number" ? record.invalidCount : 0;
    const rowCount = record !== null && typeof record.rowCount === "number" ? record.rowCount : 0;
    const activeMode = TRANSFER_MODES.find((option) => option.value === mode) ?? TRANSFER_MODES[0];
    const canConfirm = summary !== null && busy !== true && applying !== true;
    const canDismissBackdrop = dirty !== true && busy !== true && applying !== true;
    const backdrop = (event) => {
      if (!canDismissBackdrop) return;
      if (event && event.target === event.currentTarget) onClose();
    };
    return h(
      "div",
      { className: "ttl-overlay", role: "presentation", onMouseDown: backdrop },
      h(
        "div",
        {
          className: "ttl-dialog",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "ttl-transfer-title",
          onKeyDown: (event) => {
            if (event && event.key === "Escape") {
              event.stopPropagation();
              if (canDismissBackdrop) onClose();
            }
          }
        },
        h(
          "div",
          { className: "ttl-dialog-head" },
          h("h2", { id: "ttl-transfer-title", className: "ttl-dialog-title" }, t("transfer.title")),
          h(
            "button",
            {
              type: "button",
              className: "ttl-dialog-close",
              onClick: onClose,
              disabled: busy === true,
              "aria-label": t("transfer.close"),
              autoFocus: true
            },
            "×"
          )
        ),
        h(
          "div",
          { className: "ttl-dialog-body" },
          // 导出
          h(
            "section",
            { className: "ttl-transfer-section" },
            h("h3", { className: "ttl-transfer-heading" }, t("transfer.exportTitle")),
            h("p", { className: "ttl-transfer-hint" }, t("transfer.exportHint")),
            h(
              "div",
              { className: "ttl-dialog-actions" },
              h(
                "button",
                {
                  type: "button",
                  className: "ttl-button ttl-button-outline",
                  disabled: busy === true,
                  onClick: () => onExport("json")
                },
                t("transfer.exportJson")
              ),
              h(
                "button",
                {
                  type: "button",
                  className: "ttl-button ttl-button-outline",
                  disabled: busy === true,
                  onClick: () => onExport("csv")
                },
                t("transfer.exportCsv")
              )
            )
          ),
          // 导入
          h(
            "section",
            { className: "ttl-transfer-section" },
            h("h3", { className: "ttl-transfer-heading" }, t("transfer.importTitle")),
            h("p", { className: "ttl-transfer-hint" }, t("transfer.importHint")),
            h(
              "div",
              { className: "ttl-dialog-actions" },
              h(
                "button",
                {
                  type: "button",
                  className: "ttl-button ttl-button-outline",
                  disabled: busy === true,
                  onClick: onPickFile
                },
                t("transfer.chooseFile")
              ),
              h(
                "span",
                { className: "ttl-transfer-file", title: typeof fileName === "string" ? fileName : "" },
                typeof fileName === "string" && fileName !== "" ? fileName : t("transfer.noFile")
              )
            ),
            h("input", {
              ref: fileInputRef,
              className: "ttl-file-input",
              type: "file",
              accept: ".json,.csv,application/json,text/csv",
              tabIndex: -1,
              "aria-label": t("transfer.chooseFile"),
              onChange: onFileChange
            }),
            typeof error === "string" && error !== "" ? h("p", { className: "ttl-transfer-error", role: "alert" }, error) : null,
            summary !== null ? h(
              "div",
              { className: "ttl-transfer-preview" },
              h("div", { className: "ttl-transfer-preview-title" }, t("transfer.previewTitle")),
              h(
                "div",
                { className: "ttl-transfer-counts" },
                countChip("transfer.previewAdded", summary.added),
                countChip("transfer.previewUpdated", summary.updated),
                countChip("transfer.previewSkipped", summary.skipped),
                Number(summary.removed) > 0 ? countChip("transfer.previewRemoved", summary.removed) : null,
                countChip("transfer.previewTotal", summary.total)
              ),
              rowCount > 0 || invalidCount > 0 ? h(
                "p",
                { className: "ttl-transfer-rows" },
                t("transfer.previewRows", { count: rowCount }),
                invalidCount > 0 ? ` · ${t("transfer.previewInvalid", { count: invalidCount })}` : ""
              ) : null,
              invalid.length > 0 ? h(
                "ul",
                { className: "ttl-transfer-invalid" },
                invalid.map((item, index) => h(
                  "li",
                  { key: `invalid-${index}` },
                  t("transfer.rowError", {
                    row: isRecord(item) ? Number(item.row) || 0 : 0,
                    message: isRecord(item) && typeof item.message === "string" ? item.message : ""
                  })
                ))
              ) : null,
              h(
                "div",
                { className: "ttl-transfer-mode" },
                h("span", { className: "ttl-transfer-mode-label" }, t("transfer.modeLabel")),
                h(
                  "select",
                  {
                    value: typeof mode === "string" ? mode : "merge",
                    disabled: busy === true,
                    "aria-label": t("transfer.modeLabel"),
                    onChange: (event) => onModeChange(event.target.value)
                  },
                  TRANSFER_MODES.map((option) => h(
                    "option",
                    { key: option.value, value: option.value },
                    t(option.labelKey)
                  ))
                )
              ),
              h("p", { className: "ttl-transfer-mode-hint" }, t(activeMode.hintKey))
            ) : h(
              "p",
              { className: "ttl-transfer-empty" },
              busy === true ? t("transfer.reading") : t("transfer.noPreview")
            )
          )
        ),
        h(
          "div",
          { className: "ttl-dialog-footer" },
          h(
            "button",
            {
              type: "button",
              className: "ttl-button ttl-button-primary",
              disabled: canConfirm !== true,
              onClick: onConfirm
            },
            applying === true ? t("transfer.importing") : t("transfer.confirm")
          )
        )
      )
    );
  }

  // src/client/prefs.js
  var DEFAULT_ENABLED = true;
  var DEFAULT_EXTRACT_AUTO = false;
  var DEFAULT_EXTRACT_MODEL = "";
  function normalizeUsageTotal(raw) {
    if (raw === null || raw === void 0 || typeof raw !== "object") return null;
    const count = (value) => {
      const number = typeof value === "number" ? value : Number(value);
      return Number.isFinite(number) && number >= 0 ? Math.floor(number) : 0;
    };
    return {
      runs: count(raw.runs),
      inputTokens: count(raw.inputTokens),
      outputTokens: count(raw.outputTokens)
    };
  }
  function normalizeUsageRun(raw) {
    if (raw === null || raw === void 0 || typeof raw !== "object") return null;
    const count = (value) => {
      const number = typeof value === "number" ? value : Number(value);
      return Number.isFinite(number) && number >= 0 ? Math.floor(number) : 0;
    };
    return { inputTokens: count(raw.inputTokens), outputTokens: count(raw.outputTokens) };
  }
  var current = null;
  function setQuickEntryPreference(preference) {
    current = preference;
  }
  function getQuickEntryPreference() {
    return current;
  }
  function createQuickEntryPreference(entry) {
    let state = {
      status: "loading",
      enabled: DEFAULT_ENABLED,
      placement: entry && typeof entry.placement === "string" ? entry.placement : "composer",
      busy: false,
      readError: "",
      writeError: "",
      // 提取相关：与上面的快速入口键共存于同一份快照。
      extractAuto: DEFAULT_EXTRACT_AUTO,
      extractModel: DEFAULT_EXTRACT_MODEL,
      extractBusy: false
    };
    let extractState = {
      status: "idle",
      available: false,
      code: "",
      message: "",
      provider: "",
      model: "",
      source: "",
      /** 累计消耗；null = 未知（不是 0）。 */
      usageTotal: null,
      /** 最近一次运行的消耗；null = 还没跑过或 provider 没上报。 */
      lastUsage: null,
      error: ""
    };
    const listeners = /* @__PURE__ */ new Set();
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
    const applyPreference = (enabled) => {
      if (enabled) entry.mount();
      else entry.unmount();
    };
    const adoptSettings = (value) => {
      const enabled = value && typeof value.quickEntry === "boolean" ? value.quickEntry : DEFAULT_ENABLED;
      const extractAuto = value && typeof value.extractAuto === "boolean" ? value.extractAuto : DEFAULT_EXTRACT_AUTO;
      const extractModel = value && typeof value.extractModel === "string" ? value.extractModel : DEFAULT_EXTRACT_MODEL;
      return { enabled, extractAuto, extractModel };
    };
    const load = () => {
      emit({ status: "loading", readError: "", writeError: "" });
      return request("/settings", {}).then((value) => {
        const adopted = adoptSettings(value);
        emit({ status: "ready", ...adopted });
        applyPreference(adopted.enabled);
        return state;
      }).catch((error) => {
        const message = messageOf(error);
        emit({ status: "ready", enabled: DEFAULT_ENABLED, readError: message });
        applyPreference(DEFAULT_ENABLED);
        return state;
      });
    };
    const write = (patch, options = {}) => {
      if (state.busy === true || state.extractBusy === true) return Promise.resolve(false);
      emit({ busy: options.applyToQuickEntry === true, extractBusy: options.applyToQuickEntry === true ? false : true, writeError: "" });
      return request("/settings/update", patch).then((value) => {
        const adopted = adoptSettings(value);
        emit({ busy: false, extractBusy: false, ...adopted });
        if (options.applyToQuickEntry === true) applyPreference(adopted.enabled);
        return true;
      }).catch((error) => {
        emit({ busy: false, extractBusy: false, writeError: messageOf(error) });
        return false;
      });
    };
    const setEnabled = (next) => write({ quickEntry: next === true }, { applyToQuickEntry: true });
    const setExtractAuto = (next) => write({ extractAuto: next === true });
    const setExtractModel = (next) => write({ extractModel: typeof next === "string" ? next : "" });
    const loadExtractState = () => {
      emitExtract({ status: "loading", error: "" });
      return request("/extract/state", {}).then((value) => {
        const next = {
          status: "ready",
          available: value && value.available === true,
          code: value && typeof value.code === "string" ? value.code : "",
          message: value && typeof value.message === "string" ? value.message : "",
          provider: value && typeof value.provider === "string" ? value.provider : "",
          model: value && typeof value.model === "string" ? value.model : "",
          source: value && typeof value.source === "string" ? value.source : "",
          usageTotal: normalizeUsageTotal(value && value.usageTotal),
          error: ""
        };
        emitExtract(next);
        if (value) emit({ extractAuto: value.auto === true, extractModel: typeof value.setting === "string" ? value.setting : "" });
        return extractState;
      }).catch((error) => {
        emitExtract({ status: "ready", available: false, error: messageOf(error) });
        return extractState;
      });
    };
    const extractOnce = (sessionId) => {
      if (state.extractBusy === true) return Promise.resolve({ ok: false, error: "正在提取" });
      emit({ extractBusy: true });
      return request("/extract", { sessionId }).then((value) => {
        const usage = normalizeUsageRun(value && value.usage);
        const usageTotal = normalizeUsageTotal(value && value.usageTotal);
        emit({ extractBusy: false });
        emitExtract({ usageTotal: usageTotal ?? extractState.usageTotal, lastUsage: usage });
        const summary = value && typeof value.summary === "string" ? value.summary : "";
        return { ok: true, summary, usage, usageTotal, value };
      }).catch((error) => {
        const failure = error && typeof error === "object" ? error.payload || error : null;
        const usage = normalizeUsageRun(failure && failure.usage);
        const usageTotal = normalizeUsageTotal(failure && failure.usageTotal);
        emit({ extractBusy: false });
        if (usage !== null || usageTotal !== null) emitExtract({ lastUsage: usage, usageTotal: usageTotal ?? extractState.usageTotal });
        return { ok: false, error: messageOf(error), usage, usageTotal };
      });
    };
    const resetUsage = () => {
      return request("/extract/usage/reset", {}).then((value) => {
        emitExtract({ usageTotal: normalizeUsageTotal(value && value.usageTotal) ?? { runs: 0, inputTokens: 0, outputTokens: 0 } });
        return true;
      }).catch(() => false);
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
      subscribe
    };
  }

  // src/client/panel.js
  var EMPTY_SUBSCRIBE = () => () => {
  };
  var EMPTY_SNAPSHOT = () => null;
  function TodoPanel() {
    const [todos, setTodos] = React.useState([]);
    const [stats, setStats] = React.useState({ total: 0, pending: 0, completed: 0, archived: 0 });
    const [timeFormat, setTimeFormat] = React.useState(TIME_FORMAT);
    const [listStatus, setListStatus] = React.useState("loading");
    const [listError, setListError] = React.useState("");
    const [refreshing, setRefreshing] = React.useState(false);
    const [filter, setFilter] = React.useState("all");
    const [sortBy, setSortBy] = React.useState("createdAt");
    const [direction, setDirection] = React.useState("desc");
    const [newTitle, setNewTitle] = React.useState("");
    const [creating, setCreating] = React.useState(false);
    const [busyId, setBusyId] = React.useState(null);
    const [editingId, setEditingId] = React.useState(null);
    const [editTitle, setEditTitle] = React.useState("");
    const [confirmId, setConfirmId] = React.useState(null);
    const [notice, setNotice] = React.useState(null);
    const [transferOpen, setTransferOpen] = React.useState(false);
    const [transferBusy, setTransferBusy] = React.useState(false);
    const [transferApplying, setTransferApplying] = React.useState(false);
    const [transferError, setTransferError] = React.useState("");
    const [transferFileName, setTransferFileName] = React.useState("");
    const [transferContent, setTransferContent] = React.useState("");
    const [transferMode, setTransferMode] = React.useState("merge");
    const [transferPreview, setTransferPreview] = React.useState(null);
    const [download, setDownload] = React.useState({ url: "", name: "" });
    const [expandedIds, setExpandedIds] = React.useState({});
    const [view, setView] = React.useState("table");
    const [range, setRange] = React.useState("all");
    const [projectFilter, setProjectFilter] = React.useState(null);
    const [projects, setProjects] = React.useState([]);
    const [newProject, setNewProject] = React.useState("");
    const [editingProject, setEditingProject] = React.useState("");
    const [newPriority, setNewPriority] = React.useState("");
    const [editingPriority, setEditingPriority] = React.useState("");
    const [newType, setNewType] = React.useState("");
    const [editingType, setEditingType] = React.useState("");
    const [typeFilter, setTypeFilter] = React.useState(null);
    const [newEstimate, setNewEstimate] = React.useState({ value: null, custom: false, text: "", invalid: false });
    const [editEstimate, setEditEstimate] = React.useState({ value: null, custom: false, text: "", invalid: false });
    const [insightsScope, setInsightsScope] = React.useState("week");
    const [chatOpen, setChatOpen] = React.useState(false);
    const [settingsOpen, setSettingsOpen] = React.useState(false);
    const quickPreference = getQuickEntryPreference();
    const quickPref = React.useSyncExternalStore(
      quickPreference === null ? EMPTY_SUBSCRIBE : quickPreference.subscribe,
      quickPreference === null ? EMPTY_SNAPSHOT : quickPreference.getSnapshot,
      quickPreference === null ? EMPTY_SNAPSHOT : quickPreference.getSnapshot
    );
    const quickPrefTitleKey = quickPref !== null && quickPref.placement === "sidebar" ? "pref.quickSidebarTitle" : "pref.quickTitle";
    const quickPrefDescKey = quickPref !== null && quickPref.placement === "sidebar" ? "pref.quickSidebarDesc" : "pref.quickDesc";
    const extractState = React.useSyncExternalStore(
      quickPreference === null ? EMPTY_SUBSCRIBE : quickPreference.subscribe,
      quickPreference === null ? EMPTY_SNAPSHOT : quickPreference.getExtractState,
      quickPreference === null ? EMPTY_SNAPSHOT : quickPreference.getExtractState
    );
    React.useEffect(() => {
      if (!settingsOpen || quickPreference === null) return;
      void quickPreference.loadExtractState();
    }, [settingsOpen, quickPreference]);
    const [chatInput, setChatInput] = React.useState("");
    const [chatBusy, setChatBusy] = React.useState(false);
    const [messages, setMessages] = React.useState(() => [{ id: 0, role: "assistant", welcome: true }]);
    const [boardGroupBy, setBoardGroupBy] = React.useState("status");
    const [boardActionsId, setBoardActionsId] = React.useState(null);
    const [tableActionsId, setTableActionsId] = React.useState(null);
    const [boardShowAllCompleted, setBoardShowAllCompleted] = React.useState(false);
    const [search, setSearch] = React.useState("");
    const [boardLaneCollapsed, setBoardLaneCollapsed] = React.useState({});
    const [density, setDensity] = React.useState("comfortable");
    const searchRef = React.useRef(null);
    const [nowMs, setNowMs] = React.useState(() => Date.now());
    const [calendarBasis, setCalendarBasis] = React.useState("createdAt");
    const [calendarYear, setCalendarYear] = React.useState(() => (/* @__PURE__ */ new Date()).getFullYear());
    const [calendarMonth, setCalendarMonth] = React.useState(() => (/* @__PURE__ */ new Date()).getMonth());
    const [calendarSelectedDay, setCalendarSelectedDay] = React.useState(null);
    const [ganttExpandedIds, setGanttExpandedIds] = React.useState({});
    const [ganttCollapsedProjects, setGanttCollapsedProjects] = React.useState({});
    const [fileSuggestions, setFileSuggestions] = React.useState([]);
    const [suggestOpen, setSuggestOpen] = React.useState(false);
    const [suggestLoading, setSuggestLoading] = React.useState(false);
    const [suggestError, setSuggestError] = React.useState(false);
    const [suggestActive, setSuggestActive] = React.useState(0);
    const [workspaces, setWorkspaces] = React.useState([]);
    const [workspace, setWorkspace] = React.useState("");
    const [projectSuggestions, setProjectSuggestions] = React.useState([]);
    const [newProjectCustom, setNewProjectCustom] = React.useState(false);
    const [editingProjectCustom, setEditingProjectCustom] = React.useState(false);
    const [suggestKind, setSuggestKind] = React.useState("file");
    const [suggestTarget, setSuggestTarget] = React.useState(null);
    const requestSeq = React.useRef(0);
    const mountedRef = React.useRef(true);
    const noticeSeq = React.useRef(0);
    const createInputRef = React.useRef(null);
    const filterRef = React.useRef(filter);
    const sortByRef = React.useRef(sortBy);
    const directionRef = React.useRef(direction);
    const viewRef = React.useRef(view);
    const projectFilterRef = React.useRef(projectFilter);
    const messageSeq = React.useRef(1);
    const filesCacheRef = React.useRef(/* @__PURE__ */ new Map());
    const suggestSeqRef = React.useRef(0);
    const suggestTimerRef = React.useRef(null);
    const suggestTokenRef = React.useRef(null);
    const workspaceRef = React.useRef("");
    const projectCacheRef = React.useRef(/* @__PURE__ */ new Map());
    const projectSeqRef = React.useRef(0);
    const suggestKindRef = React.useRef("file");
    const createBlurTimerRef = React.useRef(null);
    const transferInputRef = React.useRef(null);
    const downloadRef = React.useRef(null);
    React.useEffect(() => {
      mountedRef.current = true;
      return () => {
        mountedRef.current = false;
        requestSeq.current += 1;
      };
    }, []);
    const showNotice = React.useCallback((kind, text, undo) => {
      if (typeof text !== "string" || text === "") return;
      const action = undo && typeof undo.onClick === "function" ? { onClick: undo.onClick } : null;
      noticeSeq.current += 1;
      setNotice({ kind, text, id: noticeSeq.current, undo: action });
    }, []);
    const dismissNotice = React.useCallback(() => {
      setNotice(null);
    }, []);
    React.useEffect(() => {
      if (notice === null) return void 0;
      const base = notice.kind === "error" ? 6e3 : 3500;
      const delay = notice.undo !== null && notice.undo !== void 0 ? Math.max(base, 6e3) : base;
      const timer = setTimeout(() => {
        setNotice((current2) => current2 !== null && current2.id === notice.id ? null : current2);
      }, delay);
      return () => clearTimeout(timer);
    }, [notice]);
    React.useEffect(() => {
      if (download.url === "" || downloadRef.current === null) return void 0;
      downloadRef.current.click();
      const url = download.url;
      const timer = setTimeout(() => {
        try {
          if (typeof URL !== "undefined" && typeof URL.revokeObjectURL === "function") {
            URL.revokeObjectURL(url);
          }
        } catch {
        }
        if (mountedRef.current) setDownload({ url: "", name: "" });
      }, 2e3);
      return () => clearTimeout(timer);
    }, [download]);
    const loadList = React.useCallback(
      async (nextFilter, nextSortBy, nextDirection, nextProject, options) => {
        const quiet = Boolean(options && options.quiet);
        requestSeq.current += 1;
        const seq = requestSeq.current;
        if (mountedRef.current) {
          setRefreshing(true);
          setListError("");
          if (!quiet) setListStatus("loading");
        }
        try {
          const body = {
            filter: nextFilter,
            sortBy: nextSortBy,
            direction: nextDirection
          };
          if (nextProject !== null && nextProject !== void 0) body.project = nextProject;
          const value = await request("/list", body);
          if (!mountedRef.current || seq !== requestSeq.current) return;
          const nextTodos = normalizeTodos(value && value.todos);
          setTodos(nextTodos);
          setExpandedIds((current2) => pruneIdMap(current2, nextTodos));
          setGanttExpandedIds((current2) => pruneIdMap(current2, nextTodos));
          setStats(normalizeStats(value && value.stats, nextTodos));
          const nextProjects = normalizeProjects(value && value.projects, nextTodos);
          setProjects(nextProjects);
          const activeProject = projectFilterRef.current;
          if (activeProject !== null && activeProject !== "" && !nextProjects.some((item) => item.name === activeProject)) {
            setProjectFilter(null);
          }
          if (value && typeof value.timeFormat === "string" && value.timeFormat !== "") {
            setTimeFormat(value.timeFormat);
          }
          setListStatus("ready");
          setListError("");
          const repairNotices = extractNotices(value);
          if (repairNotices !== "") showNotice("info", repairNotices);
        } catch (error) {
          if (!mountedRef.current || seq !== requestSeq.current) return;
          const message = messageOf(error);
          setListStatus("error");
          setListError(message);
          showNotice("error", message);
        } finally {
          if (mountedRef.current && seq === requestSeq.current) setRefreshing(false);
        }
      },
      [showNotice]
    );
    React.useEffect(() => {
      filterRef.current = filter;
      sortByRef.current = sortBy;
      directionRef.current = direction;
      viewRef.current = view;
      projectFilterRef.current = projectFilter;
      const query = queryForView(view, filter, sortBy, direction);
      void loadList(query.filter, query.sortBy, query.direction, projectFilter);
    }, [view, filter, sortBy, direction, projectFilter, loadList]);
    React.useEffect(() => {
      if (view !== "board" && view !== "gantt" && view !== "insights") return void 0;
      setNowMs(Date.now());
      const timer = setInterval(() => {
        setNowMs(Date.now());
      }, 6e4);
      return () => {
        clearInterval(timer);
      };
    }, [view]);
    const reload = React.useCallback(
      (quiet) => {
        const query = queryForView(viewRef.current, filterRef.current, sortByRef.current, directionRef.current);
        return loadList(query.filter, query.sortBy, query.direction, projectFilterRef.current, {
          quiet: quiet !== false
        });
      },
      [loadList]
    );
    const fetchProjectSuggestions = (workspacePath, force) => {
      const workspaceValue = typeof workspacePath === "string" ? workspacePath : workspaceRef.current;
      const cache = projectCacheRef.current;
      const cacheKey = projectCacheKey(workspaceValue);
      if (force === true) cache.delete(cacheKey);
      else if (cache.has(cacheKey)) {
        setProjectSuggestions(cache.get(cacheKey));
        return Promise.resolve(cache.get(cacheKey));
      }
      projectSeqRef.current += 1;
      const seq = projectSeqRef.current;
      const body = {};
      if (workspaceValue !== "") body.workspace = workspaceValue;
      return request("/projects", body).then((value) => {
        const suggestions = normalizeProjectSuggestions(value && value.suggestions);
        cache.set(cacheKey, suggestions);
        if (cache.size > 50) cache.clear();
        if (seq === projectSeqRef.current) setProjectSuggestions(suggestions);
        return suggestions;
      }).catch(() => {
        if (seq === projectSeqRef.current) setProjectSuggestions([]);
        return [];
      });
    };
    React.useEffect(() => {
      void fetchProjectSuggestions("");
    }, []);
    React.useEffect(() => {
      if (filter === "archived" && view !== "table") setView("table");
    }, [filter, view]);
    const isBusy = busyId !== null || creating;
    const projectFiltered = projectFilter !== null && projectFilter !== void 0;
    const typeFiltered = typeFilter !== null && typeFilter !== void 0;
    const hasActiveFilter = filter !== "all" || projectFiltered || typeFiltered;
    const emptyActionKey = hasActiveFilter ? "list.clearFilterAction" : "list.emptyAction";
    const handleEmptyAction = () => {
      if (hasActiveFilter) {
        if (filter !== "all") setFilter("all");
        if (projectFiltered) setProjectFilter(null);
        if (typeFiltered) setTypeFilter(null);
        return;
      }
      if (createInputRef.current && typeof createInputRef.current.focus === "function") {
        createInputRef.current.focus();
      }
    };
    const handleCreate = async (event) => {
      if (event && typeof event.preventDefault === "function") event.preventDefault();
      if (creating) return;
      const rawTitle = newTitle;
      const title = rawTitle.trim();
      if (title === "") {
        showNotice("error", t("notice.titleRequired"));
        if (createInputRef.current && typeof createInputRef.current.focus === "function") createInputRef.current.focus();
        return;
      }
      if (newEstimate.invalid) {
        showNotice("error", t("estimate.invalid"));
        return;
      }
      const estimateMinutes = normalizeEstimate(newEstimate.value);
      closeFileSuggest();
      setCreating(true);
      try {
        if (hasTagMarkup(rawTitle)) {
          const body = { text: rawTitle };
          if (workspaceRef.current !== "") body.workspace = workspaceRef.current;
          if (newPriority !== "") body.priority = normalizePriority(newPriority);
          if (newType !== "") body.type = normalizeType(newType);
          if (estimateMinutes !== null) body.estimateMinutes = estimateMinutes;
          const value = await request("/quick-add", body);
          if (!mountedRef.current) return;
          const created = Array.isArray(value && value.created) ? value.created.map(normalizeTodo).filter((todo) => todo !== null) : [];
          const skipped = normalizeChatSkipped(value && value.skipped);
          const errors = normalizeChatErrors(value && value.errors);
          const parts = [];
          if (created.length > 0) parts.push(t("notice.quickAddCreated", { count: created.length }));
          for (const item of skipped) parts.push(t("notice.quickAddSkipped", { line: item.line, reason: item.reason }));
          for (const item of errors) {
            parts.push(
              t("notice.quickAddError", {
                title: item.title === "" ? "?" : item.title,
                message: item.message === "" ? item.code : item.message
              })
            );
          }
          if (parts.length === 0) parts.push(t("notice.quickAddEmpty"));
          showNotice(errors.length > 0 ? "error" : "success", parts.join(t("notice.join")));
          setNewTitle("");
          setNewProject("");
          setNewProjectCustom(false);
          setNewEstimate({ value: null, custom: false, text: "", invalid: false });
          if (createInputRef.current && typeof createInputRef.current.focus === "function") createInputRef.current.focus();
          if (created.length > 0) void fetchProjectSuggestions(workspaceRef.current, true);
          await reload(true);
        } else {
          const body = { title };
          const project = normalizeProjectInput(newProject);
          if (project !== "") body.project = project;
          const priority = normalizePriority(newPriority);
          if (priority !== "") body.priority = priority;
          const type = normalizeType(newType);
          if (type !== "") body.type = type;
          if (estimateMinutes !== null) body.estimateMinutes = estimateMinutes;
          const value = await request("/create", body);
          if (!mountedRef.current) return;
          setNewTitle("");
          setNewProject("");
          setNewProjectCustom(false);
          setNewPriority("");
          setNewType("");
          setNewEstimate({ value: null, custom: false, text: "", invalid: false });
          showNotice("success", notifyText(value, "notice.created"));
          if (createInputRef.current && typeof createInputRef.current.focus === "function") createInputRef.current.focus();
          void fetchProjectSuggestions(workspaceRef.current, true);
          await reload(true);
        }
      } catch (error) {
        showNotice("error", messageOf(error));
      } finally {
        if (mountedRef.current) setCreating(false);
      }
    };
    const handleToggle = async (todo) => {
      if (todo === null || todo === void 0 || busyId !== null) return;
      const action = todo.status === "completed" ? "uncomplete" : "complete";
      setBusyId(todo.id);
      try {
        const value = await request(`/${action}`, { id: todo.id });
        if (!mountedRef.current) return;
        if (action === "complete") {
          showNotice("success", notifyText(value, "notice.completed"), {
            onClick: () => {
              void handleToggle({ ...todo, status: "completed" });
            }
          });
        } else {
          showNotice("info", notifyText(value, "notice.uncompleted"));
        }
        await reload(true);
      } catch (error) {
        showNotice("error", messageOf(error));
      } finally {
        if (mountedRef.current) setBusyId(null);
      }
    };
    const cancelEdit = () => {
      setEditingId(null);
      setEditTitle("");
      setEditingProject("");
      setEditingProjectCustom(false);
      setEditingPriority("");
      setEditingType("");
      setEditEstimate({ value: null, custom: false, text: "", invalid: false });
    };
    const startEdit = (todo) => {
      if (busyId !== null || todo === null || todo === void 0) return;
      setConfirmId(null);
      setEditingId(todo.id);
      setEditTitle(typeof todo.title === "string" ? todo.title : "");
      setEditingProject(normalizeProject(todo.project));
      setEditingProjectCustom(false);
      setEditingPriority(normalizePriority(todo.priority));
      setEditingType(normalizeType(todo.type));
      setEditEstimate({ value: normalizeEstimate(todo.estimateMinutes), custom: false, text: "", invalid: false });
    };
    const saveEdit = async (todo) => {
      if (todo === null || todo === void 0 || busyId !== null) return;
      const title = normalizeTitleInput(editTitle);
      if (title === "") {
        showNotice("error", t("notice.titleRequired"));
        return;
      }
      const project = normalizeProjectInput(editingProject);
      if (project.length > 40) {
        showNotice("error", t("notice.projectTooLong"));
        return;
      }
      const priority = normalizePriority(editingPriority);
      const type = normalizeType(editingType);
      if (editEstimate.invalid) {
        showNotice("error", t("estimate.invalid"));
        return;
      }
      const estimateMinutes = normalizeEstimate(editEstimate.value);
      if (title === todo.title && project === normalizeProject(todo.project) && priority === normalizePriority(todo.priority) && type === normalizeType(todo.type) && estimateMinutes === normalizeEstimate(todo.estimateMinutes)) {
        cancelEdit();
        return;
      }
      setBusyId(todo.id);
      try {
        await request("/update", { id: todo.id, title, project, priority, type, estimateMinutes });
        if (!mountedRef.current) return;
        cancelEdit();
        showNotice("success", t("notice.updated"));
        void fetchProjectSuggestions(workspaceRef.current, true);
        await reload(true);
      } catch (error) {
        showNotice("error", messageOf(error));
      } finally {
        if (mountedRef.current) setBusyId(null);
      }
    };
    const handleEditKeyDown = (event, todo) => {
      if (!event) return;
      if (event.key === "Enter") {
        event.preventDefault();
        event.stopPropagation();
        void saveEdit(todo);
      } else if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        cancelEdit();
      }
    };
    const restoreDeleted = async (todo) => {
      if (todo === null || todo === void 0) return;
      try {
        const content = JSON.stringify([{
          id: todo.id,
          title: todo.title,
          project: todo.project,
          files: normalizeFiles(todo.files),
          status: todo.status,
          priority: todo.priority,
          type: todo.type,
          createdAt: todo.createdAt,
          completedAt: todo.completedAt,
          archivedAt: todo.archivedAt ?? null,
          estimateMinutes: todo.estimateMinutes ?? null,
          updatedAt: todo.updatedAt
        }]);
        await request("/import", { content, mode: "merge" });
        if (!mountedRef.current) return;
        showNotice("success", t("notice.restored"));
        void fetchProjectSuggestions(workspaceRef.current, true);
        await reload(true);
      } catch (error) {
        showNotice("error", messageOf(error));
      }
    };
    const handleArchive = async (todo) => {
      if (todo === null || todo === void 0 || busyId !== null) return;
      setBusyId(todo.id);
      try {
        await request("/archive", { id: todo.id });
        if (!mountedRef.current) return;
        setTableActionsId(null);
        showNotice("success", t("toast.archived", { title: todo.title === "" ? t("board.untitled") : todo.title }), {
          onClick: () => {
            void handleUnarchive(todo);
          }
        });
        await reload(true);
      } catch (error) {
        showNotice("error", t("toast.archiveFailed", { message: messageOf(error) }));
      } finally {
        if (mountedRef.current) setBusyId(null);
      }
    };
    const handleUnarchive = async (todo) => {
      if (todo === null || todo === void 0 || busyId !== null) return;
      setBusyId(todo.id);
      try {
        await request("/unarchive", { id: todo.id });
        if (!mountedRef.current) return;
        setTableActionsId(null);
        showNotice("success", t("toast.unarchived", { title: todo.title === "" ? t("board.untitled") : todo.title }), {
          onClick: () => {
            void handleArchive(todo);
          }
        });
        await reload(true);
      } catch (error) {
        showNotice("error", t("toast.unarchiveFailed", { message: messageOf(error) }));
      } finally {
        if (mountedRef.current) setBusyId(null);
      }
    };
    const handleDelete = async (todo) => {
      if (todo === null || todo === void 0 || busyId !== null) return;
      setBusyId(todo.id);
      try {
        await request("/delete", { id: todo.id });
        if (!mountedRef.current) return;
        setConfirmId(null);
        setTableActionsId(null);
        showNotice("success", t("notice.deleted"), {
          onClick: () => {
            void restoreDeleted(todo);
          }
        });
        void fetchProjectSuggestions(workspaceRef.current, true);
        await reload(true);
      } catch (error) {
        showNotice("error", messageOf(error));
      } finally {
        if (mountedRef.current) setBusyId(null);
      }
    };
    const pushMessage = (message) => {
      messageSeq.current += 1;
      const id = messageSeq.current;
      setMessages((current2) => current2.concat([Object.assign({}, message, { id })]));
    };
    const clearSuggestTimer = () => {
      if (suggestTimerRef.current !== null) {
        clearTimeout(suggestTimerRef.current);
        suggestTimerRef.current = null;
      }
    };
    const closeFileSuggest = () => {
      clearSuggestTimer();
      suggestTokenRef.current = null;
      setSuggestOpen(false);
      setSuggestActive(0);
      setSuggestTarget(null);
    };
    const requestFiles = (query) => {
      const cache = filesCacheRef.current;
      const activeWorkspace = workspaceRef.current;
      const cacheKey = fileCacheKey(activeWorkspace, query);
      if (cache.has(cacheKey)) {
        setFileSuggestions(cache.get(cacheKey));
        setSuggestLoading(false);
        setSuggestError(false);
        return;
      }
      suggestSeqRef.current += 1;
      const seq = suggestSeqRef.current;
      setSuggestLoading(true);
      setSuggestError(false);
      const body = { query, limit: 200 };
      if (activeWorkspace !== "") body.workspace = activeWorkspace;
      request("/files", body).then((value) => {
        if (seq !== suggestSeqRef.current) return;
        const files = normalizeFileSuggestions(value && value.files).slice(0, 12);
        cache.set(cacheKey, files);
        if (cache.size > 100) cache.clear();
        setFileSuggestions(files);
        setSuggestLoading(false);
      }).catch(() => {
        if (seq !== suggestSeqRef.current) return;
        setSuggestLoading(false);
        setSuggestError(true);
        setFileSuggestions([]);
      });
    };
    const scheduleFileRequest = (query) => {
      clearSuggestTimer();
      suggestTimerRef.current = setTimeout(() => {
        suggestTimerRef.current = null;
        requestFiles(query);
      }, 150);
    };
    const applyProjectMatches = (list, query) => {
      const needle = typeof query === "string" ? query.toLowerCase() : "";
      const names = [];
      for (const item of Array.isArray(list) ? list : []) {
        if (!isRecord(item)) continue;
        const name = normalizeProject(item.name);
        if (name === "") continue;
        if (needle !== "" && name.toLowerCase().indexOf(needle) === -1) continue;
        names.push(name);
        if (names.length >= 12) break;
      }
      setFileSuggestions(names);
      setSuggestLoading(false);
      setSuggestError(false);
    };
    const requestProjectMatches = (query) => {
      const activeWorkspace = workspaceRef.current;
      const cacheKey = projectCacheKey(activeWorkspace);
      const cached = projectCacheRef.current.get(cacheKey);
      if (cached !== void 0) {
        applyProjectMatches(cached, query);
        return;
      }
      suggestSeqRef.current += 1;
      const seq = suggestSeqRef.current;
      setSuggestLoading(true);
      setSuggestError(false);
      const body = {};
      if (activeWorkspace !== "") body.workspace = activeWorkspace;
      request("/projects", body).then((value) => {
        if (seq !== suggestSeqRef.current) return;
        const suggestions = normalizeProjectSuggestions(value && value.suggestions);
        projectCacheRef.current.set(cacheKey, suggestions);
        if (projectCacheRef.current.size > 50) projectCacheRef.current.clear();
        setProjectSuggestions(suggestions);
        applyProjectMatches(suggestions, query);
      }).catch(() => {
        if (seq !== suggestSeqRef.current) return;
        setSuggestLoading(false);
        setSuggestError(true);
        setFileSuggestions([]);
      });
    };
    const scheduleProjectRequest = (query) => {
      clearSuggestTimer();
      suggestTimerRef.current = setTimeout(() => {
        suggestTimerRef.current = null;
        requestProjectMatches(query);
      }, 150);
    };
    const handleTagInputChange = (value, caret, target) => {
      if (target === "create") setNewTitle(value);
      else setChatInput(value);
      const atToken = findAtToken(value, caret);
      const hashToken = findHashToken(value, caret);
      let token = null;
      let kind = "file";
      if (atToken !== null && hashToken !== null) {
        if (hashToken.start > atToken.start) {
          token = hashToken;
          kind = "project";
        } else {
          token = atToken;
          kind = "file";
        }
      } else if (hashToken !== null) {
        token = hashToken;
        kind = "project";
      } else if (atToken !== null) {
        token = atToken;
        kind = "file";
      }
      if (token === null) {
        if (suggestOpen && suggestTarget === target) closeFileSuggest();
        return;
      }
      suggestTokenRef.current = { start: token.start, end: token.end, query: token.query };
      suggestKindRef.current = kind;
      setSuggestKind(kind);
      setSuggestTarget(target);
      setSuggestOpen(true);
      setSuggestActive(0);
      if (kind === "project") scheduleProjectRequest(token.query);
      else scheduleFileRequest(token.query);
    };
    const handleChatInputChange = (value, caret) => handleTagInputChange(value, caret, "chat");
    const handleCreateTitleChange = (value, caret) => handleTagInputChange(value, caret, "create");
    const handleCreateKeyDown = (event) => {
      if (!event) return;
      const composing = event.isComposing === true || event.nativeEvent && event.nativeEvent.isComposing === true;
      if (suggestOpen && suggestTarget === "create") {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          moveFileSuggest(1);
          return;
        }
        if (event.key === "ArrowUp") {
          event.preventDefault();
          moveFileSuggest(-1);
          return;
        }
        if (event.key === "Escape") {
          event.preventDefault();
          closeFileSuggest();
          return;
        }
        if ((event.key === "Enter" || event.key === "Tab") && composing !== true) {
          event.preventDefault();
          if (fileSuggestions.length > 0) selectCreateSuggestion(fileSuggestions[suggestActive]);
          else closeFileSuggest();
          return;
        }
      }
    };
    const handleCreateBlur = () => {
      if (createBlurTimerRef.current !== null) {
        clearTimeout(createBlurTimerRef.current);
        createBlurTimerRef.current = null;
      }
      createBlurTimerRef.current = setTimeout(() => {
        createBlurTimerRef.current = null;
        if (suggestOpen && suggestTarget === "create") closeFileSuggest();
      }, 120);
    };
    const handleCreateFocus = () => {
      if (createBlurTimerRef.current !== null) {
        clearTimeout(createBlurTimerRef.current);
        createBlurTimerRef.current = null;
      }
    };
    const moveFileSuggest = (delta) => {
      setSuggestActive((current2) => {
        const length = fileSuggestions.length;
        if (length === 0) return 0;
        return (current2 + delta + length) % length;
      });
    };
    const applySuggestion = (target, item) => {
      const chosen = typeof item === "string" ? item : "";
      const token = suggestTokenRef.current;
      if (chosen === "" || token === null) {
        closeFileSuggest();
        return;
      }
      const current2 = target === "create" ? newTitle : chatInput;
      const setValue = target === "create" ? setNewTitle : setChatInput;
      const start = Math.max(0, Math.min(token.start, current2.length));
      const end = Math.max(start, Math.min(token.end, current2.length));
      const insertion = suggestKindRef.current === "project" ? formatProjectTag(chosen) : formatFileReference(chosen);
      setValue(`${current2.slice(0, start)}${insertion}${current2.slice(end)}`);
      closeFileSuggest();
    };
    const selectSuggestion = (item) => applySuggestion("chat", item);
    const selectCreateSuggestion = (item) => applySuggestion("create", item);
    const handleWorkspaceChange = (nextPath) => {
      const path = typeof nextPath === "string" ? nextPath : "";
      workspaceRef.current = path;
      setWorkspace(path);
      clearSuggestTimer();
      suggestTokenRef.current = null;
      suggestKindRef.current = "file";
      setSuggestKind("file");
      setFileSuggestions([]);
      setSuggestOpen(false);
      setSuggestActive(0);
      setSuggestLoading(false);
      setSuggestError(false);
      void fetchProjectSuggestions(path, true);
      if (chatOpen) requestFiles("");
    };
    const handleChatSend = async () => {
      if (chatBusy) return;
      const raw = chatInput;
      if (typeof raw !== "string" || raw.trim() === "") {
        pushMessage({ role: "assistant", text: t("chat.noInput") });
        return;
      }
      setChatBusy(true);
      setChatInput("");
      closeFileSuggest();
      pushMessage({ role: "user", text: raw.trim() });
      try {
        const body = { text: raw };
        if (workspaceRef.current !== "") body.workspace = workspaceRef.current;
        const value = await request("/quick-add", body);
        const created = Array.isArray(value && value.created) ? value.created.map(normalizeTodo).filter((todo) => todo !== null) : [];
        const skipped = normalizeChatSkipped(value && value.skipped);
        const errors = normalizeChatErrors(value && value.errors);
        const lines = [];
        if (created.length > 0) {
          lines.push(t("chat.success", { count: created.length }));
          for (const todo of created) {
            lines.push(
              t("chat.successLine", {
                project: projectLabel(normalizeProject(todo.project)),
                title: todo.title,
                time: formatClock(todo.createdAt)
              })
            );
          }
        }
        if (skipped.length > 0) {
          lines.push(t("chat.skippedHeader", { count: skipped.length }));
          for (const item of skipped) {
            lines.push(t("chat.skippedLine", { line: item.line, reason: item.reason }));
          }
        }
        if (errors.length > 0) {
          lines.push(t("chat.errorsHeader", { count: errors.length }));
          for (const item of errors) {
            lines.push(t("chat.errorsLine", { title: item.title, code: item.code, message: item.message }));
          }
        }
        if (lines.length === 0) lines.push(t("chat.noInput"));
        pushMessage({
          role: "assistant",
          text: lines.join("\n"),
          successes: created,
          undone: false
        });
        if (mountedRef.current) setChatBusy(false);
        if (created.length > 0) void fetchProjectSuggestions(workspaceRef.current, true);
        await reload(true);
      } catch (error) {
        pushMessage({ role: "assistant", text: t("chat.quickAddFailed", { message: messageOf(error) }) });
        if (mountedRef.current) setChatBusy(false);
      }
    };
    React.useEffect(() => {
      if (!chatOpen) return void 0;
      let cancelled = false;
      request("/workspaces", {}).then((value) => {
        if (cancelled || !mountedRef.current) return;
        const list = normalizeWorkspaces(value && value.workspaces);
        if (list.length === 0) {
          workspaceRef.current = "";
          setWorkspace("");
          setWorkspaces([]);
          return;
        }
        const active = value && typeof value.active === "string" ? value.active : "";
        const current2 = workspaceRef.current;
        const keep = current2 !== "" && list.some((item) => item.path === current2);
        if (!keep) {
          const fallback = list.some((item) => item.path === active) ? active : list[0].path;
          workspaceRef.current = fallback;
          setWorkspace(fallback);
        }
        setWorkspaces(list);
        void fetchProjectSuggestions(workspaceRef.current);
        requestFiles("");
      }).catch(() => {
        if (cancelled || !mountedRef.current) return;
        workspaceRef.current = "";
        setWorkspace("");
        setWorkspaces([]);
        setProjectSuggestions([]);
      });
      return () => {
        cancelled = true;
      };
    }, [chatOpen]);
    React.useEffect(
      () => () => {
        if (suggestTimerRef.current !== null) {
          clearTimeout(suggestTimerRef.current);
          suggestTimerRef.current = null;
        }
        if (createBlurTimerRef.current !== null) {
          clearTimeout(createBlurTimerRef.current);
          createBlurTimerRef.current = null;
        }
      },
      []
    );
    const handleChatUndo = async (message) => {
      if (!isRecord(message) || message.undone === true) return;
      const pending = Array.isArray(message.undoFailed) && message.undoFailed.length > 0 ? message.undoFailed : message.successes;
      if (!Array.isArray(pending) || pending.length === 0) return;
      if (chatBusy) return;
      setChatBusy(true);
      let removed = 0;
      const failedTodos = [];
      const failedDetails = [];
      for (const todo of pending) {
        if (todo === null || todo === void 0 || typeof todo.id !== "string" || todo.id === "") {
          failedTodos.push(todo);
          failedDetails.push(t("notice.unknownError"));
          continue;
        }
        try {
          await request("/delete", { id: todo.id });
          removed += 1;
        } catch (error) {
          failedTodos.push(todo);
          failedDetails.push(`${todo.title || todo.id}：${messageOf(error)}`);
        }
      }
      const allRemoved = failedTodos.length === 0;
      setMessages(
        (current2) => current2.map(
          (item) => item.id === message.id ? Object.assign({}, item, {
            undone: allRemoved,
            undoFailed: allRemoved ? [] : failedTodos
          }) : item
        )
      );
      if (allRemoved) {
        pushMessage({ role: "assistant", text: t("chat.undone", { count: removed }) });
      } else {
        pushMessage({
          role: "assistant",
          text: t("chat.undonePartial", {
            removed,
            failed: failedTodos.length,
            detail: failedDetails.join(t("notice.join"))
          })
        });
      }
      if (mountedRef.current) setChatBusy(false);
      await reload(true);
    };
    const toggleExpanded = (todo) => {
      if (todo === null || todo === void 0) return;
      setExpandedIds((current2) => {
        const next = Object.assign({}, current2);
        if (next[todo.id]) delete next[todo.id];
        else next[todo.id] = true;
        return next;
      });
    };
    const toggleGanttExpanded = (todo) => {
      if (todo === null || todo === void 0) return;
      setGanttExpandedIds((current2) => {
        const next = Object.assign({}, current2);
        if (next[todo.id]) delete next[todo.id];
        else next[todo.id] = true;
        return next;
      });
    };
    const toggleGanttGroup = (project) => {
      const key = typeof project === "string" ? project : "";
      setGanttCollapsedProjects((current2) => {
        const next = Object.assign({}, current2);
        if (next[key]) delete next[key];
        else next[key] = true;
        return next;
      });
    };
    const detailIdOf = (todo) => `ttl-detail-${String(todo.id).replace(/[^A-Za-z0-9_-]/g, "-")}`;
    const statusBadge = (todo) => h(
      "span",
      {
        className: todo.status === "completed" ? "ttl-badge ttl-status-badge ttl-badge-completed" : "ttl-badge ttl-status-badge"
      },
      t(todo.status === "completed" ? "row.completed" : "row.pending")
    );
    const priorityBadge = (todo) => {
      const priority = normalizePriority(todo && todo.priority);
      if (priority === "") return null;
      return h(
        "span",
        {
          className: `ttl-badge ttl-priority-badge ttl-priority-${priority}`,
          "data-priority": priority
        },
        h(
          "span",
          { className: "ttl-priority-arrow", "aria-hidden": "true" },
          priority === "high" ? "↑" : priority === "medium" ? "↗" : "↓"
        ),
        t(`priority.${priority}`)
      );
    };
    const typeBadge = (todo) => {
      const type = normalizeType(todo && todo.type);
      if (type === "") return null;
      return h(
        "span",
        {
          className: `ttl-badge ttl-type-badge ttl-type-${type}`,
          "data-type": type
        },
        t(`type.${type}`)
      );
    };
    const prioritySelectControl = (value, onChange, disabled) => h(
      "label",
      { className: "ttl-select ttl-priority-select" },
      h("span", null, t("priority.label")),
      h(
        "select",
        {
          value: normalizePriority(value),
          "aria-label": t("priority.label"),
          disabled,
          onChange: (event) => onChange(event.target.value)
        },
        PRIORITIES.map(
          (entry) => h("option", { key: entry.value === "" ? "none" : entry.value, value: entry.value }, t(entry.labelKey))
        )
      )
    );
    const typeSelectControl = (value, onChange, disabled) => h(
      "label",
      { className: "ttl-select ttl-type-select" },
      h("span", null, t("type.label")),
      h(
        "select",
        {
          value: normalizeType(value),
          "aria-label": t("type.label"),
          disabled,
          onChange: (event) => onChange(event.target.value)
        },
        TYPES.map(
          (entry) => h("option", { key: entry.value === "" ? "none" : entry.value, value: entry.value }, t(entry.labelKey))
        )
      )
    );
    const renderEstimateControl = (kind, disabled) => {
      const state = kind === "new" ? newEstimate : editEstimate;
      const setState = kind === "new" ? setNewEstimate : setEditEstimate;
      const label = t("estimate.label");
      if (state.custom) {
        return h(
          "label",
          { className: "ttl-select ttl-estimate-select" },
          h("span", null, label),
          h("input", {
            className: "ttl-input ttl-estimate-custom",
            type: "number",
            min: 1,
            max: MAX_ESTIMATE_MINUTES,
            inputMode: "numeric",
            value: state.text,
            placeholder: t("estimate.customPlaceholder"),
            "aria-label": t("estimate.aria"),
            "aria-invalid": state.invalid ? "true" : "false",
            disabled,
            onChange: (event) => {
              const text = event.target.value;
              const parsed = parseEstimateInput(text);
              setState({ value: parsed.ok ? parsed.minutes : state.value, custom: true, text, invalid: !parsed.ok });
            },
            onBlur: () => {
              if (state.text.trim() === "") setState({ value: null, custom: false, text: "", invalid: false });
            },
            onKeyDown: (event) => {
              if (event && event.key === "Enter") {
                event.preventDefault();
                event.stopPropagation();
              }
            }
          }),
          state.invalid ? h("span", { className: "ttl-estimate-error", role: "status" }, t("estimate.invalid")) : null
        );
      }
      const value = normalizeEstimate(state.value);
      const presetValues = ESTIMATE_PRESETS.filter((entry) => entry.value !== "").map((entry) => Number(entry.value));
      const customValue = value !== null && !presetValues.includes(value);
      return h(
        "label",
        { className: "ttl-select ttl-estimate-select" },
        h("span", null, label),
        h(
          "select",
          {
            value: value === null ? "" : String(value),
            "aria-label": t("estimate.aria"),
            disabled,
            onChange: (event) => {
              const next = event.target.value;
              if (next === ESTIMATE_CUSTOM) {
                setState({ value, custom: true, text: value === null ? "" : String(value), invalid: false });
                return;
              }
              setState({ value: next === "" ? null : Number(next), custom: false, text: "", invalid: false });
            }
          },
          ESTIMATE_PRESETS.map(
            (entry) => h("option", { key: entry.value === "" ? "none" : entry.value, value: entry.value }, t(entry.labelKey))
          ),
          customValue ? h("option", { key: "current", value: String(value) }, formatEstimate(value)) : null,
          h("option", { key: "custom", value: ESTIMATE_CUSTOM }, t("estimate.custom"))
        )
      );
    };
    const titleInput = (todo) => h("input", {
      className: "ttl-input ttl-edit-input",
      type: "text",
      value: editTitle,
      autoFocus: true,
      "aria-label": t("row.editInputAria"),
      disabled: busyId === todo.id,
      onChange: (event) => setEditTitle(event.target.value),
      onKeyDown: (event) => handleEditKeyDown(event, todo)
    });
    const projectInput = (todo) => h(ProjectPicker, {
      value: editingProject,
      options: projectSuggestions,
      custom: editingProjectCustom,
      disabled: busyId === todo.id,
      onChange: (value) => setEditingProject(value),
      onCustom: () => setEditingProjectCustom(true),
      onBackToList: () => setEditingProjectCustom(false),
      onInputKeyDown: (event) => handleEditKeyDown(event, todo)
    });
    const detailToggleButton = (todo) => {
      const expanded = expandedIds[todo.id] === true;
      return h(
        "button",
        {
          key: "detail-toggle",
          type: "button",
          className: "ttl-link",
          disabled: isBusy,
          "aria-expanded": expanded ? "true" : "false",
          "aria-controls": detailIdOf(todo),
          "aria-label": t("detail.toggleAria", {
            action: expanded ? t("detail.collapse") : t("detail.expand"),
            title: todo.title
          }),
          onClick: () => toggleExpanded(todo)
        },
        expanded ? t("detail.collapse") : t("table.detail")
      );
    };
    const renderActionButtons = (todo, options) => {
      const opts = options || {};
      const isEditing = editingId === todo.id;
      const isConfirming = confirmId === todo.id;
      const completed = todo.status === "completed";
      const toggleLabel = t(completed ? "row.uncomplete" : "row.complete");
      const buttons = [];
      if (isEditing) {
        buttons.push(
          h(
            "button",
            {
              key: "save",
              type: "button",
              className: "ttl-link",
              disabled: isBusy,
              onClick: () => {
                void saveEdit(todo);
              }
            },
            t("row.save")
          )
        );
        buttons.push(
          h(
            "button",
            { key: "cancel-edit", type: "button", className: "ttl-link", disabled: isBusy, onClick: cancelEdit },
            t("row.cancel")
          )
        );
        return buttons;
      }
      if (opts.showDetail === true) buttons.push(detailToggleButton(todo));
      if (opts.showToggle !== false) {
        buttons.push(
          h(
            "button",
            {
              key: "toggle",
              type: "button",
              className: "ttl-link",
              disabled: isBusy,
              "aria-label": t("row.toggleAria", { action: toggleLabel, title: todo.title }),
              onClick: () => {
                void handleToggle(todo);
              }
            },
            toggleLabel
          )
        );
      }
      buttons.push(
        h(
          "button",
          {
            key: "edit",
            type: "button",
            className: "ttl-link",
            disabled: isBusy,
            "aria-label": t("row.editAria"),
            onClick: () => startEdit(todo)
          },
          t("row.edit")
        )
      );
      if (isConfirming) {
        buttons.push(
          h(
            "button",
            {
              key: "confirm-delete",
              type: "button",
              className: "ttl-link ttl-link-danger",
              disabled: isBusy,
              "aria-label": t("row.confirmDeleteAria", { title: todo.title }),
              onClick: () => {
                void handleDelete(todo);
              }
            },
            t("row.confirmDelete")
          )
        );
        buttons.push(
          h(
            "button",
            { key: "cancel-delete", type: "button", className: "ttl-link", disabled: isBusy, onClick: () => setConfirmId(null) },
            t("row.cancel")
          )
        );
      } else {
        buttons.push(
          h(
            "button",
            {
              key: "delete",
              type: "button",
              className: "ttl-link ttl-link-danger",
              disabled: isBusy,
              onClick: () => {
                cancelEdit();
                setConfirmId(todo.id);
              }
            },
            t("row.delete")
          )
        );
      }
      return buttons;
    };
    const renderRowCheck = (todo) => {
      const completed = todo.status === "completed";
      return h(CheckButton, {
        checked: completed,
        disabled: isBusy,
        label: t("board.checkAria", { title: todo.title === "" ? t("list.empty") : todo.title }),
        title: t(completed ? "row.uncomplete" : "row.complete"),
        className: "ttl-row-check",
        onClick: () => {
          void handleToggle(todo);
        }
      });
    };
    const copyFilePath = (path) => {
      try {
        if (typeof navigator === "undefined" || navigator === null) return;
        const clipboard = navigator.clipboard;
        if (clipboard === null || clipboard === void 0 || typeof clipboard.writeText !== "function") return;
        const result = clipboard.writeText(path);
        if (result && typeof result.then === "function") {
          result.then(
            () => {
              if (mountedRef.current) showNotice("info", t("files.copied", { path }));
            },
            () => {
            }
          );
        } else if (mountedRef.current) {
          showNotice("info", t("files.copied", { path }));
        }
      } catch (error) {
      }
    };
    const renderFileChips = (todo, options) => {
      const files = normalizeFiles(todo && todo.files);
      if (files.length === 0) return null;
      const max = options && typeof options.max === "number" && options.max > 0 ? options.max : files.length;
      const visible = files.slice(0, max);
      const hidden = files.length - visible.length;
      const compact = Boolean(options && options.compact);
      return h(
        "span",
        {
          className: compact ? "ttl-file-chips ttl-file-chips-compact" : "ttl-file-chips",
          title: files.join("\n"),
          "aria-label": t("files.aria")
        },
        visible.map((path) => h(FileChip, { key: path, path, compact, onCopy: copyFilePath })),
        hidden > 0 ? h("span", { className: "ttl-file-more", title: files.slice(max).join("\n") }, t("files.more", { count: hidden })) : null
      );
    };
    const handleHeaderSort = (field) => {
      if (typeof field !== "string" || field === "") return;
      if (sortBy === field) setDirection(direction === "asc" ? "desc" : "asc");
      else {
        setSortBy(field);
        setDirection("asc");
      }
    };
    const emptyColumnKey = (column) => {
      if (filter !== "all") return "board.emptyColumnFiltered";
      if (column.status === "pending") return "board.emptyColumnPending";
      if (column.status === "completed") return "board.emptyColumnCompleted";
      return "board.emptyColumnProject";
    };
    const handleColumnAdd = (column) => {
      if (column && typeof column.project === "string") {
        setNewProject(column.project);
        setNewProjectCustom(false);
      }
      if (createInputRef.current && typeof createInputRef.current.focus === "function") {
        createInputRef.current.focus();
      }
    };
    const handleLaneAdd = (lane) => {
      if (lane && typeof lane.project === "string") {
        setNewProject(lane.project);
        setNewProjectCustom(false);
      }
      if (createInputRef.current && typeof createInputRef.current.focus === "function") {
        createInputRef.current.focus();
      }
    };
    const handlePanelKeyDown = (event) => {
      if (!event || event.defaultPrevented) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      const tag = target && typeof target.tagName === "string" ? target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || target && target.isContentEditable === true) return;
      if (event.key === "Escape" && settingsOpen) {
        event.preventDefault();
        setSettingsOpen(false);
        return;
      }
      if (event.key === "/") {
        event.preventDefault();
        if (searchRef.current && typeof searchRef.current.focus === "function") searchRef.current.focus();
        return;
      }
      if (event.key === "n" || event.key === "N") {
        event.preventDefault();
        if (createInputRef.current && typeof createInputRef.current.focus === "function") createInputRef.current.focus();
        return;
      }
      if (event.key === "f" || event.key === "F") {
        event.preventDefault();
        const index = FILTERS.findIndex((entry) => entry.value === filter);
        setFilter(FILTERS[(index + 1) % FILTERS.length].value);
      }
    };
    const handleMoveProject = async (todo, project) => {
      if (todo === null || todo === void 0 || busyId !== null) return;
      const nextProject = normalizeProject(project);
      const previousProject = normalizeProject(todo.project);
      if (nextProject === previousProject) {
        setBoardActionsId(null);
        return;
      }
      setBusyId(todo.id);
      try {
        await request("/update", { id: todo.id, project: nextProject });
        if (!mountedRef.current) return;
        setBoardActionsId(null);
        showNotice("success", t("board.moved", { project: projectLabel(nextProject) }), {
          onClick: () => {
            void handleMoveProject({ ...todo, project: nextProject }, previousProject);
          }
        });
        void fetchProjectSuggestions(workspaceRef.current, true);
        await reload(true);
      } catch (error) {
        showNotice("error", messageOf(error));
      } finally {
        if (mountedRef.current) setBusyId(null);
      }
    };
    const handleSetPriority = async (todo, value) => {
      if (todo === null || todo === void 0 || busyId !== null) return;
      const nextPriority = normalizePriority(value);
      const previousPriority = normalizePriority(todo.priority);
      if (nextPriority === previousPriority) return;
      setBusyId(todo.id);
      try {
        await request("/update", { id: todo.id, priority: nextPriority });
        if (!mountedRef.current) return;
        showNotice("success", t("priority.updated"), {
          onClick: () => {
            void handleSetPriority({ ...todo, priority: nextPriority }, previousPriority);
          }
        });
        await reload(true);
      } catch (error) {
        showNotice("error", messageOf(error));
      } finally {
        if (mountedRef.current) setBusyId(null);
      }
    };
    const handleSetType = async (todo, value) => {
      if (todo === null || todo === void 0 || busyId !== null) return;
      const nextType = normalizeType(value);
      const previousType = normalizeType(todo.type);
      if (nextType === previousType) return;
      setBusyId(todo.id);
      try {
        await request("/update", { id: todo.id, type: nextType });
        if (!mountedRef.current) return;
        showNotice("success", t("type.updated"), {
          onClick: () => {
            void handleSetType({ ...todo, type: nextType }, previousType);
          }
        });
        await reload(true);
      } catch (error) {
        showNotice("error", messageOf(error));
      } finally {
        if (mountedRef.current) setBusyId(null);
      }
    };
    const openTransfer = () => {
      if (transferBusy) return;
      setTransferError("");
      setTransferPreview(null);
      setTransferFileName("");
      setTransferContent("");
      setTransferMode("merge");
      setTransferOpen(true);
    };
    const closeTransfer = () => {
      if (transferBusy) return;
      setTransferOpen(false);
    };
    const runImportPreview = async (content, mode) => {
      setTransferBusy(true);
      setTransferError("");
      try {
        const value = await request("/import", { content, mode, dryRun: true });
        if (!mountedRef.current) return;
        setTransferPreview(value);
      } catch (error) {
        if (!mountedRef.current) return;
        setTransferPreview(null);
        setTransferError(messageOf(error));
      } finally {
        if (mountedRef.current) setTransferBusy(false);
      }
    };
    const handleTransferModeChange = (nextMode) => {
      if (transferBusy || transferContent === "") return;
      setTransferMode(nextMode);
      void runImportPreview(transferContent, nextMode);
    };
    const handleExport = async (format) => {
      if (transferBusy) return;
      setTransferBusy(true);
      setTransferError("");
      try {
        const value = await request("/export", { format });
        if (!mountedRef.current) return;
        setDownload(makeDownload(value.content, value.filename, value.mime));
        showNotice("success", t("transfer.exported", {
          count: Number(value.count) || 0,
          format: String(value.format || format).toUpperCase()
        }));
        setTransferOpen(false);
      } catch (error) {
        if (!mountedRef.current) return;
        setTransferError(messageOf(error));
      } finally {
        if (mountedRef.current) setTransferBusy(false);
      }
    };
    const handlePickFile = () => {
      const input = transferInputRef.current;
      if (input && typeof input.click === "function") input.click();
    };
    const handleImportFileChange = async (event) => {
      const target = event && event.target ? event.target : null;
      const files = target && target.files ? target.files : null;
      const file = files && files.length > 0 ? files[0] : null;
      if (target) target.value = "";
      if (file === null) return;
      let content = "";
      try {
        content = await readFileText(file);
      } catch (error) {
        if (mountedRef.current) setTransferError(t("transfer.readError", { message: messageOf(error) }));
        return;
      }
      if (!mountedRef.current) return;
      if (content.trim() === "") {
        setTransferPreview(null);
        setTransferError(t("transfer.emptyFile"));
        return;
      }
      setTransferFileName(typeof file.name === "string" ? file.name : "");
      setTransferContent(content);
      void runImportPreview(content, transferMode);
    };
    const handleRestoreBackup = async (backupFile) => {
      if (typeof backupFile !== "string" || backupFile === "") return;
      try {
        const value = await request("/restore", { file: backupFile });
        if (!mountedRef.current) return;
        showNotice("success", notifyText(value, "transfer.undone"));
        void fetchProjectSuggestions(workspaceRef.current, true);
        await reload(true);
      } catch (error) {
        showNotice("error", messageOf(error));
      }
    };
    const handleImportConfirm = async () => {
      if (transferBusy || transferContent === "") return;
      setTransferBusy(true);
      setTransferApplying(true);
      setTransferError("");
      try {
        const value = await request("/import", { content: transferContent, mode: transferMode });
        if (!mountedRef.current) return;
        setTransferOpen(false);
        setTransferPreview(null);
        setTransferContent("");
        setTransferFileName("");
        const backup = value && typeof value.backup === "string" ? value.backup : "";
        showNotice("success", notifyText(value, "transfer.imported"), backup === "" ? void 0 : {
          onClick: () => {
            void handleRestoreBackup(backup);
          }
        });
        void fetchProjectSuggestions(workspaceRef.current, true);
        await reload(true);
      } catch (error) {
        if (!mountedRef.current) return;
        setTransferError(messageOf(error));
      } finally {
        if (mountedRef.current) {
          setTransferBusy(false);
          setTransferApplying(false);
        }
      }
    };
    const shiftCalendarMonth = (delta) => {
      const total = calendarYear * 12 + calendarMonth + delta;
      setCalendarYear(Math.floor(total / 12));
      setCalendarMonth((total % 12 + 12) % 12);
      setCalendarSelectedDay(null);
    };
    const goToToday = () => {
      const now = /* @__PURE__ */ new Date();
      setCalendarYear(now.getFullYear());
      setCalendarMonth(now.getMonth());
      setCalendarSelectedDay(dateKeyOf(now.getTime()));
    };
    const searchQuery = normalizeSearch(search);
    const typeFilteredTodos = typeFilter === null || typeFilter === void 0 ? todos : todos.filter((todo) => normalizeType(todo.type) === typeFilter);
    const visibleTodos = searchQuery === "" ? typeFilteredTodos : typeFilteredTodos.filter((todo) => todoMatchesSearch(todo, searchQuery));
    const clearSearch = () => setSearch("");
    const renderDetailContent = createDetailContent({ renderFileChips });
    const viewDeps = {
      boardActionsId,
      boardGroupBy,
      boardLaneCollapsed,
      boardShowAllCompleted,
      busyId,
      calendarBasis,
      calendarMonth,
      calendarSelectedDay,
      calendarYear,
      cancelEdit,
      confirmId,
      density,
      detailIdOf,
      direction,
      editingId,
      editingPriority,
      editingType,
      emptyActionKey,
      emptyColumnKey,
      expandedIds,
      filter,
      ganttCollapsedProjects,
      ganttExpandedIds,
      handleArchive,
      handleColumnAdd,
      handleDelete,
      handleEmptyAction,
      handleUnarchive,
      handleHeaderSort,
      handleLaneAdd,
      handleMoveProject,
      handleSetPriority,
      handleSetType,
      handleToggle,
      includeArchivedCount: stats.archived,
      insightsScope,
      isBusy,
      listStatus,
      nowMs,
      priorityBadge,
      prioritySelectControl,
      projectInput,
      projectSuggestions,
      range,
      renderActionButtons,
      renderDetailContent,
      renderEstimateControl,
      renderFileChips,
      renderRowCheck,
      saveEdit,
      setBoardActionsId,
      setBoardLaneCollapsed,
      setBoardShowAllCompleted,
      setCalendarSelectedDay,
      setConfirmId,
      setEditingPriority,
      setEditingType,
      setInsightsScope,
      setTableActionsId,
      sortBy,
      startEdit,
      statusBadge,
      tableActionsId,
      titleInput,
      toggleExpanded,
      toggleGanttExpanded,
      toggleGanttGroup,
      typeBadge,
      typeSelectControl,
      visibleTodos
    };
    const renderTableView = createTableView(viewDeps);
    const renderBoardView = createBoardView(viewDeps);
    const renderCalendarView = createCalendarView(viewDeps);
    const renderInsightsView = createInsightsView(viewDeps);
    let listBody;
    if (listStatus === "loading" && todos.length === 0) {
      listBody = h(LoadingPlaceholder);
    } else if (listStatus === "error" && todos.length === 0) {
      listBody = h(ErrorPlaceholder, {
        message: listError,
        onRetry: () => {
          void reload(false);
        }
      });
    } else if (searchQuery !== "" && visibleTodos.length === 0 && todos.length > 0) {
      listBody = h(TextPlaceholder, {
        titleKey: "board.searchEmpty",
        titleVars: { query: searchQuery },
        hintKey: "board.searchEmptyHint",
        actionKey: "board.searchClear",
        onAction: clearSearch
      });
    } else if (typeFiltered && visibleTodos.length === 0 && todos.length > 0) {
      listBody = h(TextPlaceholder, {
        titleKey: "board.emptyColumnFiltered",
        actionKey: "list.clearFilterAction",
        onAction: handleEmptyAction
      });
    } else if (filter === "archived" && visibleTodos.length === 0) {
      listBody = h(TextPlaceholder, {
        titleKey: "list.emptyArchived",
        hintKey: "list.emptyArchivedHint",
        actionKey: "list.clearFilterAction",
        onAction: handleEmptyAction
      });
    } else if (view === "insights") {
      listBody = renderInsightsView();
    } else if (view === "gantt") {
      listBody = renderGanttView(viewDeps);
    } else if (view === "board") {
      listBody = renderBoardView(viewDeps);
    } else if (view === "calendar") {
      listBody = renderCalendarView(viewDeps);
    } else {
      listBody = renderTableView(viewDeps);
    }
    const archivedFiltered = filter === "archived";
    const scopedProject = projectFiltered ? projects.find((item) => item.name === projectFilter) || null : null;
    const filterCounts = archivedFiltered ? { all: todos.length, pending: 0, completed: 0, archived: todos.length } : scopedProject ? {
      all: scopedProject.count,
      pending: scopedProject.pending,
      completed: scopedProject.completed,
      // 分类筛选下也要给出该分类的搁置数（/list 的 projects[] 带 archived 分项），
      // 不能再硬编码 0 —— 那会让「搁置 0」和点进去的真实条数互相矛盾。
      archived: toCount(scopedProject.archived, 0)
    } : projectFiltered ? { all: 0, pending: 0, completed: 0, archived: 0 } : { all: stats.total, pending: stats.pending, completed: stats.completed, archived: stats.archived };
    const filterTabs = h(
      "div",
      { className: "ttl-seg", role: "group", "aria-label": t("filter.label") },
      FILTERS.map(
        (entry) => h(
          "button",
          {
            key: entry.value,
            type: "button",
            className: "ttl-seg-item",
            "aria-pressed": filter === entry.value ? "true" : "false",
            onClick: () => setFilter(entry.value)
          },
          t(entry.labelKey),
          h("span", { key: filterCounts[entry.value] || 0, className: "ttl-seg-count" }, String(filterCounts[entry.value] || 0))
        )
      )
    );
    const viewToggle = h(
      "div",
      { className: "ttl-seg", role: "group", "aria-label": t("view.aria") },
      VIEWS.map(
        (entry) => h(
          "button",
          {
            key: entry.value,
            type: "button",
            className: "ttl-seg-item",
            "aria-pressed": view === entry.value ? "true" : "false",
            disabled: archivedFiltered && entry.value !== "table",
            title: archivedFiltered && entry.value !== "table" ? t("archive.viewTableOnly") : void 0,
            onClick: () => setView(entry.value)
          },
          t(entry.labelKey)
        )
      )
    );
    const projectFilterSelect = h(
      "label",
      { className: "ttl-select" },
      h("span", null, t("project.filterLabel")),
      h(
        "select",
        {
          value: projectFilter === null ? PROJECT_FILTER_ALL : projectFilter,
          "aria-label": t("project.filterLabel"),
          onChange: (event) => {
            const next = event.target.value;
            setProjectFilter(next === PROJECT_FILTER_ALL ? null : next);
          }
        },
        h("option", { value: PROJECT_FILTER_ALL }, t("project.all")),
        h("option", { value: "" }, t("project.none")),
        projects.filter((item) => item.name !== "").map(
          (item) => h(
            "option",
            { key: item.name, value: item.name },
            t("project.count", { name: item.name, count: item.count })
          )
        )
      )
    );
    const typeFilterSelect = h(
      "label",
      { className: "ttl-select" },
      h("span", null, t("type.filterLabel")),
      h(
        "select",
        {
          value: typeFilter === null ? TYPE_FILTER_ALL : typeFilter,
          "aria-label": t("type.filterLabel"),
          onChange: (event) => {
            const next = event.target.value;
            setTypeFilter(next === TYPE_FILTER_ALL ? null : next);
          }
        },
        h("option", { value: TYPE_FILTER_ALL }, t("type.all")),
        h("option", { value: "" }, t("type.none")),
        TYPES.filter((entry) => entry.value !== "").map(
          (entry) => h("option", { key: entry.value, value: entry.value }, t(entry.labelKey))
        )
      )
    );
    const rangeSelect = h(
      "label",
      { className: "ttl-select" },
      h("span", null, t("gantt.rangeLabel")),
      h(
        "select",
        {
          value: range,
          "aria-label": t("gantt.rangeLabel"),
          onChange: (event) => setRange(event.target.value)
        },
        GANTT_RANGES.map(
          (entry) => h("option", { key: entry.value, value: entry.value }, t(entry.labelKey))
        )
      )
    );
    const insightsScopeSelect = h(
      "div",
      { className: "ttl-seg", role: "group", "aria-label": t("insights.scopeAria") },
      INSIGHTS_SCOPES.map(
        (entry) => h(
          "button",
          {
            key: entry.value,
            type: "button",
            className: "ttl-seg-item",
            "aria-pressed": insightsScope === entry.value ? "true" : "false",
            onClick: () => setInsightsScope(entry.value)
          },
          t(entry.labelKey)
        )
      )
    );
    const boardGroupSelect = h(
      "label",
      { className: "ttl-select" },
      h("span", null, t("board.groupBy")),
      h(
        "select",
        {
          value: boardGroupBy,
          "aria-label": t("board.groupBy"),
          onChange: (event) => {
            setBoardGroupBy(event.target.value);
            setBoardActionsId(null);
          }
        },
        BOARD_GROUPS.map(
          (entry) => h("option", { key: entry.value, value: entry.value }, t(entry.labelKey))
        )
      )
    );
    const densitySelect = h(
      "label",
      { className: "ttl-select" },
      h("span", null, t("board.density")),
      h(
        "select",
        {
          value: density,
          "aria-label": t("board.density"),
          onChange: (event) => setDensity(event.target.value)
        },
        BOARD_DENSITIES.map((entry) => h("option", { key: entry.value, value: entry.value }, t(entry.labelKey)))
      )
    );
    const searchInput = h(
      "label",
      { className: "ttl-search" },
      h("input", {
        ref: searchRef,
        type: "search",
        value: search,
        placeholder: t("board.searchPlaceholder"),
        "aria-label": t("board.search"),
        "aria-keyshortcuts": "/",
        title: t("board.search"),
        onChange: (event) => setSearch(event.target.value),
        onKeyDown: (event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            setSearch("");
          }
        }
      }),
      searchQuery === "" ? null : h(
        "span",
        { className: "ttl-search-count", "aria-live": "polite" },
        t("board.searchCount", { count: visibleTodos.length })
      )
    );
    const calendarBasisSelect = h(
      "label",
      { className: "ttl-select" },
      h("span", null, t("calendar.basisLabel")),
      h(
        "select",
        {
          value: calendarBasis,
          "aria-label": t("calendar.basisLabel"),
          onChange: (event) => setCalendarBasis(event.target.value)
        },
        CALENDAR_BASES.map(
          (entry) => h("option", { key: entry.value, value: entry.value }, t(entry.labelKey))
        )
      )
    );
    const calendarNav = h(
      "div",
      { className: "ttl-group ttl-calendar-nav" },
      h(
        "button",
        {
          type: "button",
          className: "ttl-button ttl-button-outline ttl-calendar-nav-button",
          "aria-label": t("calendar.prevMonth"),
          title: t("calendar.prevMonth"),
          onClick: () => shiftCalendarMonth(-1)
        },
        "‹"
      ),
      h(
        "button",
        { type: "button", className: "ttl-button ttl-button-outline ttl-calendar-nav-button", onClick: goToToday },
        t("calendar.today")
      ),
      h(
        "button",
        {
          type: "button",
          className: "ttl-button ttl-button-outline ttl-calendar-nav-button",
          "aria-label": t("calendar.nextMonth"),
          title: t("calendar.nextMonth"),
          onClick: () => shiftCalendarMonth(1)
        },
        "›"
      )
    );
    return h(
      "div",
      { className: "ttl-root", "data-dsh-todo-time-log": "panel", onKeyDown: handlePanelKeyDown },
      h(StyleSheet),
      // 下载锚点：makeDownload() 生成 blob URL 后由 effect 通过 ref 点击。
      h("a", {
        ref: downloadRef,
        className: "ttl-download-anchor",
        href: download.url === "" ? void 0 : download.url,
        download: download.name === "" ? void 0 : download.name,
        "aria-hidden": "true",
        tabIndex: -1
      }),
      h(
        "div",
        { className: "ttl-scroll" },
        h(
          "div",
          { className: "ttl-page" },
          // 页头：标题是唯一的一级信息，右侧只放两个次要入口（设置 / 数据）。
          h(
            "header",
            { className: "ttl-heading" },
            h(
              "div",
              { className: "ttl-heading-text" },
              h("h1", { className: "ttl-title" }, t("app.title")),
              h("p", { className: "ttl-subtitle" }, t("app.subtitle", { format: timeFormat }))
            ),
            h(
              "div",
              { className: "ttl-heading-actions" },
              quickPreference === null ? null : h(
                "button",
                {
                  type: "button",
                  className: "ttl-ghost-button ttl-settings-trigger",
                  "aria-controls": "ttl-settings-panel",
                  "aria-expanded": settingsOpen ? "true" : "false",
                  title: t("settings.open"),
                  onClick: () => setSettingsOpen((open) => !open)
                },
                h(
                  "svg",
                  {
                    className: "ttl-ghost-button-icon",
                    width: 12,
                    height: 12,
                    viewBox: "0 0 16 16",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 1.4,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    focusable: "false"
                  },
                  h("path", { d: "M2.5 5h11" }),
                  h("circle", { cx: 6, cy: 5, r: 1.7 }),
                  h("path", { d: "M2.5 11h11" }),
                  h("circle", { cx: 10, cy: 11, r: 1.7 })
                ),
                t("settings.open")
              ),
              h(
                "button",
                {
                  type: "button",
                  className: "ttl-ghost-button",
                  "aria-haspopup": "dialog",
                  "aria-expanded": transferOpen ? "true" : "false",
                  title: t("transfer.open"),
                  onClick: openTransfer
                },
                h(
                  "svg",
                  {
                    className: "ttl-ghost-button-icon",
                    width: 12,
                    height: 12,
                    viewBox: "0 0 16 16",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 1.4,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    focusable: "false"
                  },
                  h("path", { d: "M8 2v7m0 0l3-3m-3 3L5 6M3 12v1.5a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5V12" })
                ),
                t("transfer.open")
              )
            )
          ),
          // 设置卡：偏好存在 Host（todos.settings.json），这里只做开关与错误反馈。
          settingsOpen && quickPreference !== null ? h(
            "section",
            {
              className: "ttl-settings",
              id: "ttl-settings-panel",
              "aria-label": t("settings.title")
            },
            h(
              "div",
              { className: "ttl-settings-head" },
              h("span", { className: "ttl-settings-title" }, t("settings.title")),
              h("span", { className: "ttl-settings-hint" }, t("settings.hint"))
            ),
            h(
              "div",
              { className: "ttl-settings-body" },
              h(
                "div",
                { className: "ttl-pref-row" },
                h(
                  "div",
                  { className: "ttl-pref-text" },
                  h("div", { className: "ttl-pref-title" }, t(quickPrefTitleKey)),
                  h("div", { className: "ttl-pref-desc" }, t(quickPrefDescKey)),
                  quickPref !== null && quickPref.readError !== "" ? h(
                    "div",
                    { className: "ttl-pref-error", role: "alert" },
                    t("pref.readFailed", { message: quickPref.readError })
                  ) : null,
                  quickPref !== null && quickPref.writeError !== "" ? h(
                    "div",
                    { className: "ttl-pref-error", role: "alert" },
                    t("pref.saveFailed", { message: quickPref.writeError })
                  ) : null
                ),
                h(
                  "button",
                  {
                    type: "button",
                    className: "ttl-pref-switch",
                    role: "switch",
                    "aria-checked": quickPref !== null && quickPref.enabled ? "true" : "false",
                    "aria-label": t(quickPrefTitleKey),
                    "aria-busy": quickPref !== null && quickPref.busy ? "true" : "false",
                    "data-checked": quickPref !== null && quickPref.enabled ? "true" : "false",
                    disabled: quickPref === null || quickPref.status === "loading" || quickPref.busy,
                    onClick: () => {
                      if (quickPreference === null || quickPref === null) return;
                      void quickPreference.setEnabled(!quickPref.enabled);
                    }
                  },
                  h("span", { className: "ttl-pref-knob", "aria-hidden": "true" })
                )
              ),
              // 十八期：对话提取。开关默认关；模型行必须把「当前会用哪个模型」
              // 显示出来 —— 用户有权知道这一行会拿哪个模型去花钱。
              h(
                "div",
                { className: "ttl-extract-block" },
                h(
                  "div",
                  { className: "ttl-extract-head" },
                  h("span", { className: "ttl-extract-title" }, t("extract.title")),
                  h("span", { className: "ttl-extract-desc" }, t("extract.desc"))
                ),
                h(
                  "div",
                  { className: "ttl-pref-row" },
                  h(
                    "div",
                    { className: "ttl-pref-text" },
                    h("div", { className: "ttl-pref-title" }, t("extract.autoTitle")),
                    h("div", { className: "ttl-pref-desc" }, t("extract.autoDesc")),
                    extractState !== null && extractState.status === "ready" && extractState.available !== true ? h(
                      "div",
                      { className: "ttl-pref-error", role: "alert" },
                      t("extract.unavailable")
                    ) : null
                  ),
                  h(
                    "button",
                    {
                      type: "button",
                      className: "ttl-pref-switch",
                      role: "switch",
                      "aria-checked": quickPref !== null && quickPref.extractAuto ? "true" : "false",
                      "aria-label": t("extract.autoTitle"),
                      "aria-busy": quickPref !== null && quickPref.extractBusy ? "true" : "false",
                      "data-checked": quickPref !== null && quickPref.extractAuto ? "true" : "false",
                      disabled: quickPref === null || quickPref.status === "loading" || quickPref.extractBusy || extractState === null || extractState.available !== true,
                      onClick: () => {
                        if (quickPreference === null || quickPref === null) return;
                        void quickPreference.setExtractAuto(!quickPref.extractAuto);
                      }
                    },
                    h("span", { className: "ttl-pref-knob", "aria-hidden": "true" })
                  )
                ),
                h(
                  "div",
                  { className: "ttl-extract-model" },
                  h("span", { className: "ttl-extract-model-label" }, t("extract.modelLabel")),
                  extractState === null || extractState.status === "loading" ? h("span", { className: "ttl-extract-model-value", "data-tone": "muted" }, t("extract.modelBusy")) : extractState.available === true ? h(
                    "span",
                    { className: "ttl-extract-model-value", "data-tone": "active" },
                    t(extractState.source === "setting" ? "extract.modelPinned" : "extract.modelCurrent", {
                      model: `${extractState.provider}/${extractState.model}`
                    })
                  ) : h(
                    "span",
                    { className: "ttl-extract-model-value", "data-tone": "error" },
                    t("extract.modelUnknown", { message: extractState.message || extractState.error })
                  )
                ),
                h(
                  "div",
                  { className: "ttl-extract-actions" },
                  // 用量：这一行回答「花了多少钱」。本次与累计并列显示，
                  // 未知（provider 没上报 / 没有用量存储）显示为未知而不是 0。
                  h(
                    "div",
                    { className: "ttl-extract-usage" },
                    h("span", { className: "ttl-extract-usage-label" }, t("extract.usageLabel")),
                    h(
                      "span",
                      { className: "ttl-extract-usage-value" },
                      extractUsageText(extractState)
                    ),
                    extractState !== null && extractState.usageTotal !== null && extractState.usageTotal.runs > 0 && quickPreference !== null ? h(
                      "button",
                      {
                        type: "button",
                        className: "ttl-extract-usage-reset",
                        title: t("extract.usageResetHint"),
                        onClick: () => {
                          void quickPreference.resetUsage();
                        }
                      },
                      t("extract.usageReset")
                    ) : null
                  ),
                  // 「现在提取一次」需要当前会话 id，而面板是 root 作用域、拿不到会话；
                  // 所以这里给的是指路文案，真正的按钮在对话里的「待办」卡片上。
                  h("span", { className: "ttl-extract-note" }, t("extract.needSession"))
                )
              )
            )
          ) : null,
          // 捕获区：单条与批量共用同一位置；批量展开时不在列表上方再叠一层。
          chatOpen ? h(ChatPanel, {
            id: "ttl-chat-panel",
            open: true,
            busy: chatBusy,
            messages,
            input: chatInput,
            suggestions: fileSuggestions,
            suggestionsKind: suggestKind,
            workspaces,
            workspace,
            onWorkspaceChange: handleWorkspaceChange,
            suggestionsOpen: suggestOpen && suggestTarget === "chat",
            suggestionsLoading: suggestLoading,
            suggestionsError: suggestError,
            suggestionsActive: suggestActive,
            onToggle: () => setChatOpen(false),
            onChange: (value, caret) => handleChatInputChange(value, caret),
            onSend: () => {
              void handleChatSend();
            },
            onUndo: (message) => {
              void handleChatUndo(message);
            },
            onSuggestMove: moveFileSuggest,
            onSuggestClose: closeFileSuggest,
            onSuggestSelect: selectSuggestion,
            onCopyFile: copyFilePath
          }) : h(
            "form",
            // noValidate：预计用时的自定义数字框自带 min/max，浏览器原生校验会在 submit
            // 之前把提交拦掉，应用内的行内提示（role=status）就永远走不到。统一由 handleCreate 校验。
            { className: "ttl-composer", onSubmit: handleCreate, noValidate: true, "aria-label": t("create.aria") },
            h("input", {
              ref: createInputRef,
              className: "ttl-composer-input",
              type: "text",
              value: newTitle,
              placeholder: t("create.placeholder"),
              "aria-label": t("create.aria"),
              "aria-keyshortcuts": "n",
              disabled: creating,
              onChange: (event) => handleCreateTitleChange(event.target.value, event.target.selectionStart),
              onKeyDown: handleCreateKeyDown,
              onBlur: handleCreateBlur,
              onFocus: handleCreateFocus
            }),
            suggestOpen && suggestTarget === "create" ? h(
              "div",
              { className: "ttl-create-suggest" },
              h(SuggestionDropdown, {
                kind: suggestKind,
                loading: suggestLoading,
                error: suggestError,
                suggestions: fileSuggestions,
                active: suggestActive,
                onSelect: selectCreateSuggestion
              })
            ) : null,
            h(ProjectPicker, {
              value: newProject,
              options: projectSuggestions,
              custom: newProjectCustom,
              disabled: creating,
              onChange: (value) => setNewProject(value),
              onCustom: () => setNewProjectCustom(true),
              onBackToList: () => setNewProjectCustom(false),
              onInputKeyDown: (event) => {
                if (event && event.key === "Escape") {
                  event.preventDefault();
                  event.stopPropagation();
                  setNewProjectCustom(false);
                }
              }
            }),
            prioritySelectControl(newPriority, setNewPriority, creating),
            typeSelectControl(newType, setNewType, creating),
            renderEstimateControl("new", creating),
            h(
              "button",
              {
                type: "button",
                className: "ttl-ghost-button ttl-composer-batch",
                title: t("create.batchTitle"),
                "aria-expanded": "false",
                "aria-controls": "ttl-chat-panel",
                onClick: () => setChatOpen(true)
              },
              t("create.batch")
            ),
            h(
              "button",
              {
                type: "submit",
                className: "ttl-button ttl-button-primary",
                disabled: creating || newTitle.trim() === ""
              },
              creating ? t("create.actionBusy") : t("create.action")
            )
          ),
          // 数据区：视图切换与列表同属一张卡片。
          h(
            "div",
            { className: "ttl-data" },
            h(
              "div",
              { className: "ttl-toolbar" },
              // 第一行固定：视图切换 + 搜索。切视图时控件位置不变。
              h(
                "div",
                { className: "ttl-toolbar-row" },
                h("div", { className: "ttl-group" }, viewToggle),
                h(
                  "div",
                  { className: "ttl-group" },
                  searchInput,
                  h(
                    "span",
                    { className: "ttl-refreshing", "aria-live": "polite" },
                    refreshing && listStatus !== "loading" ? t("list.refreshing") : ""
                  )
                )
              ),
              // 第二行：左侧是当前视图专属控件，右侧始终是分类 / 类型筛选。
              h(
                "div",
                { className: "ttl-toolbar-row" },
                h(
                  "div",
                  { className: "ttl-group" },
                  view === "insights" ? insightsScopeSelect : view === "table" ? filterTabs : view === "board" ? h(React.Fragment, null, boardGroupSelect, densitySelect, filterTabs) : view === "gantt" ? rangeSelect : h(React.Fragment, null, calendarBasisSelect, calendarNav)
                ),
                h("div", { className: "ttl-group" }, projectFilterSelect, typeFilterSelect)
              )
            ),
            h(
              "div",
              { className: "ttl-list" },
              archivedFiltered ? h("p", { className: "ttl-archived-hint" }, t("archive.hint")) : null,
              listBody
            )
          )
        )
      ),
      // 瞬时提示：绝对定位浮层，出现/消失都不改变布局高度。
      h(
        "div",
        { className: "ttl-toast-host", "aria-live": "polite", "aria-atomic": "false" },
        notice === null ? null : h(
          "div",
          { key: notice.id, className: "ttl-toast", role: notice.kind === "error" ? "alert" : "status" },
          h(
            "span",
            { className: "ttl-toast-icon", "data-kind": notice.kind, "aria-hidden": "true" },
            h(ToastIcon, { kind: notice.kind })
          ),
          h("span", { className: "ttl-toast-text" }, notice.text),
          notice.undo ? h(
            "button",
            { type: "button", className: "ttl-toast-action", onClick: notice.undo.onClick },
            t("toast.undo")
          ) : null,
          h(
            "button",
            {
              type: "button",
              className: "ttl-toast-close",
              "aria-label": t("toast.dismiss"),
              title: t("toast.dismiss"),
              onClick: dismissNotice
            },
            "×"
          )
        )
      ),
      h(TransferDialog, {
        open: transferOpen,
        busy: transferBusy,
        applying: transferApplying,
        // 有文件 / 预览 / 改动过策略时，遮罩与 Esc 不再直接关闭（防误丢导入内容）。
        dirty: transferFileName !== "" || transferContent !== "" || transferPreview !== null,
        fileName: transferFileName,
        mode: transferMode,
        preview: transferPreview,
        error: transferError,
        fileInputRef: transferInputRef,
        onClose: closeTransfer,
        onExport: handleExport,
        onPickFile: handlePickFile,
        onFileChange: handleImportFileChange,
        onModeChange: handleTransferModeChange,
        onConfirm: handleImportConfirm
      })
    );
  }
  function createPanel() {
    class PanelBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { failed: false, message: "" };
      }
      static getDerivedStateFromError(error) {
        return { failed: true, message: messageOf(error) };
      }
      componentDidCatch(error) {
        if (typeof console !== "undefined" && typeof console.error === "function") {
          console.error("[dsh-todo-time-log] panel crashed:", error);
        }
      }
      render() {
        if (!this.state.failed) return this.props.children;
        return h(
          "div",
          { className: "ttl-root", "data-dsh-todo-time-log": "error" },
          h(StyleSheet),
          h(
            "div",
            { className: "ttl-scroll" },
            h(
              "div",
              { className: "ttl-page" },
              h(
                "div",
                { className: "ttl-placeholder ttl-placeholder-error", role: "alert" },
                h("p", { className: "ttl-placeholder-title" }, t("error.panel")),
                h("p", { className: "ttl-placeholder-hint" }, t("error.panelHint")),
                this.state.message !== "" ? h("p", { className: "ttl-error-detail" }, t("error.detail", { message: this.state.message })) : null
              )
            )
          )
        );
      }
    }
    function Panel() {
      return h(PanelBoundary, null, h(TodoPanel));
    }
    return Panel;
  }

  // src/client/quick.js
  var PANEL_ID = "dsh-todo-time-log";
  var POLL_MS = 6e4;
  var CLOCK_MS = 3e4;
  var NOTICE_MS = 6e3;
  function createQuickStore(ctx) {
    let state = {
      open: false,
      status: "idle",
      error: "",
      todos: [],
      pending: 0,
      notice: null,
      busyId: "",
      adding: false
    };
    const listeners = /* @__PURE__ */ new Set();
    let inFlight = null;
    let noticeSeq = 0;
    let noticeTimer = null;
    let triggerEl = null;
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
      if (typeof text !== "string" || text === "") return;
      clearNoticeTimer();
      noticeSeq += 1;
      const id = noticeSeq;
      emit({ notice: { id, kind, text, undo: typeof undo === "function" ? undo : null } });
      noticeTimer = setTimeout(() => {
        noticeTimer = null;
        if (state.notice !== null && state.notice.id === id) emit({ notice: null });
      }, NOTICE_MS);
    };
    const dismissNotice = () => {
      clearNoticeTimer();
      emit({ notice: null });
    };
    const focusTrigger = () => {
      if (triggerEl === null) return;
      try {
        if (typeof triggerEl.focus === "function") triggerEl.focus();
      } catch (ignored) {
      }
    };
    const load = (options) => {
      const quiet = Boolean(options && options.quiet);
      if (inFlight !== null) return inFlight;
      if (!quiet && state.todos.length === 0) emit({ status: "loading", error: "" });
      inFlight = request("/list", { filter: "pending", sortBy: "createdAt", direction: "asc" }).then((value) => {
        const todos = normalizeTodos(value && value.todos);
        emit({ todos, pending: todos.length, status: "ready", error: "" });
      }).catch((error) => {
        const message = messageOf(error);
        emit({
          status: state.todos.length > 0 ? "ready" : "error",
          error: state.todos.length > 0 ? "" : message
        });
        if (!quiet) showNotice("error", message);
      }).then(
        () => {
          inFlight = null;
        },
        () => {
          inFlight = null;
        }
      );
      return inFlight;
    };
    const complete = (todo) => {
      const id = todo && typeof todo.id === "string" ? todo.id : "";
      if (id === "" || state.busyId !== "") return Promise.resolve();
      emit({ busyId: id });
      return request("/complete", { id }).then((value) => {
        const remaining = state.todos.filter((item) => item.id !== id);
        emit({ todos: remaining, pending: remaining.length, busyId: "" });
        const duration = formatDurationShort(todo.createdAt, Date.now());
        const text = extractNotices(value) || t("quick.completed", { duration });
        showNotice("success", text, () => uncomplete(id));
      }).catch((error) => {
        emit({ busyId: "" });
        showNotice("error", messageOf(error));
      });
    };
    const uncomplete = (id) => {
      const target = typeof id === "string" ? id : "";
      if (target === "" || state.busyId !== "") return Promise.resolve();
      emit({ busyId: target });
      return request("/uncomplete", { id: target }).then((value) => {
        emit({ busyId: "" });
        showNotice("success", notifyText(value, "notice.uncompleted"));
        return load({ quiet: true });
      }).catch((error) => {
        emit({ busyId: "" });
        showNotice("error", messageOf(error));
      });
    };
    const add = (text) => {
      const raw = typeof text === "string" ? text : "";
      if (state.adding) return Promise.resolve(false);
      if (raw.trim() === "") return Promise.resolve(false);
      emit({ adding: true });
      return request("/quick-add", { text: raw }).then((value) => {
        const created = Array.isArray(value && value.created) ? value.created.map(normalizeTodo).filter((item) => item !== null) : [];
        const skipped = normalizeChatSkipped(value && value.skipped);
        const errors = normalizeChatErrors(value && value.errors);
        emit({ adding: false });
        if (created.length > 0) {
          showNotice("success", t("notice.quickAddCreated", { count: created.length }), () => undoAdd(created));
          return load({ quiet: true }).then(() => true);
        }
        if (errors.length > 0) {
          const first = errors[0];
          showNotice("error", t("notice.quickAddError", { title: first.title, message: first.message }));
          return false;
        }
        if (skipped.length > 0) {
          const first = skipped[0];
          showNotice("info", t("notice.quickAddSkipped", { line: first.line, reason: first.reason }));
          return false;
        }
        showNotice("info", t("notice.quickAddEmpty"));
        return false;
      }).catch((error) => {
        emit({ adding: false });
        showNotice("error", messageOf(error));
        return false;
      });
    };
    const undoAdd = (created) => {
      const ids = created.map((item) => item && typeof item.id === "string" ? item.id : "").filter((id) => id !== "");
      if (ids.length === 0) return Promise.resolve();
      let chain = Promise.resolve();
      for (const id of ids) {
        chain = chain.then(
          () => request("/delete", { id }).catch(() => {
          })
        );
      }
      return chain.then(() => {
        showNotice("success", t("chat.undone", { count: ids.length }));
        return load({ quiet: true });
      });
    };
    const open = () => {
      emit({ open: true });
      void load({ quiet: true });
    };
    const close = () => {
      emit({ open: false });
      dismissNotice();
      focusTrigger();
    };
    const toggle = () => {
      if (state.open) close();
      else open();
    };
    const setTrigger = (element) => {
      triggerEl = element;
    };
    const dispose = () => {
      clearNoticeTimer();
      triggerEl = null;
    };
    const openPanel = () => {
      emit({ open: false });
      dismissNotice();
      try {
        const layout = typeof ctx.get === "function" ? ctx.get("layout") : null;
        if (layout && typeof layout.selectPanel === "function") layout.selectPanel(PANEL_ID);
      } catch (ignored) {
      }
    };
    const extractOnce = (sessionId) => {
      if (typeof sessionId !== "string" || sessionId === "") {
        return Promise.resolve({ ok: false, error: t("extract.needSession") });
      }
      return request("/extract", { sessionId }).then((value) => {
        const summary = value && typeof value.summary === "string" ? value.summary : "";
        return { ok: true, summary };
      }).catch((error) => ({ ok: false, error: messageOf(error) }));
    };
    return {
      getSnapshot,
      subscribe,
      load,
      complete,
      uncomplete,
      add,
      extractOnce,
      open,
      close,
      toggle,
      setTrigger,
      openPanel,
      dismissNotice,
      dispose
    };
  }
  function QuickIcon(props) {
    const size = props && Number.isFinite(props.size) ? props.size : 16;
    return h(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.4,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        focusable: "false",
        className: "ttl-quick-icon"
      },
      h("path", { d: "M6.2 4.4h6.6" }),
      h("path", { d: "M6.2 8h6.6" }),
      h("path", { d: "M6.2 11.6h6.6" }),
      h("path", { d: "M3.1 4.1l.9 1 1.5-1.8" }),
      h("path", { d: "M3.1 7.7l.9 1 1.5-1.8" }),
      h("path", { d: "M3.1 11.3l.9 1 1.5-1.8" })
    );
  }
  function QuickCheck(props) {
    const disabled = Boolean(props && props.disabled);
    const label = props && typeof props.label === "string" ? props.label : "";
    const onClick = props && typeof props.onClick === "function" ? props.onClick : void 0;
    return h(
      "button",
      {
        type: "button",
        className: "ttl-quick-check",
        role: "checkbox",
        "aria-checked": "false",
        "aria-label": label,
        title: label,
        disabled,
        onClick
      },
      h(CheckIcon, { checked: false })
    );
  }
  function ExtractIcon() {
    return h(
      "svg",
      {
        width: 14,
        height: 14,
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.4,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        focusable: "false",
        className: "ttl-quick-icon"
      },
      h("path", { d: "M8 2v8m0 0l3-3m-3 3L5 10" }),
      h("path", { d: "M3 13h10" })
    );
  }
  function QuickProject(props) {
    const project = props && typeof props.project === "string" ? props.project : "";
    if (project === "") return null;
    const name = projectLabel(project);
    return h(
      "span",
      { className: "ttl-quick-project", "data-tone": projectTone(project), title: name },
      h("span", { className: "ttl-quick-project-dot", "aria-hidden": "true" }),
      h("span", { className: "ttl-quick-project-name" }, name)
    );
  }
  function QuickRow(props) {
    const todo = props && props.todo ? props.todo : null;
    if (todo === null) return null;
    const now = props && Number.isFinite(props.now) ? props.now : Date.now();
    const disabled = Boolean(props && props.disabled);
    const onComplete = props && typeof props.onComplete === "function" ? props.onComplete : null;
    const title = typeof todo.title === "string" ? todo.title : "";
    const elapsed = formatDurationShort(todo.createdAt, now);
    const label = t("row.toggleAria", { action: t("row.complete"), title });
    return h(
      "div",
      { className: "ttl-quick-row", role: "listitem" },
      h(QuickCheck, { disabled, label, onClick: onComplete === null ? void 0 : () => onComplete(todo) }),
      h(
        "div",
        { className: "ttl-quick-body" },
        h("div", { className: "ttl-quick-row-title", title }, title),
        h(
          "div",
          { className: "ttl-quick-row-meta" },
          h("span", { className: "ttl-quick-elapsed" }, t("board.elapsed", { duration: elapsed })),
          h("span", { className: "ttl-quick-age" }, t("quick.age", { age: formatAge(todo.createdAt, now) })),
          h(QuickProject, { project: todo.project })
        )
      )
    );
  }
  function QuickList(props) {
    const state = props && props.state ? props.state : {};
    const now = props && Number.isFinite(props.now) ? props.now : Date.now();
    const onRetry = props && typeof props.onRetry === "function" ? props.onRetry : null;
    const onComplete = props && typeof props.onComplete === "function" ? props.onComplete : null;
    if (state.status === "loading") {
      return h(
        "div",
        { className: "ttl-quick-skeleton", role: "status", "aria-label": t("list.loading") },
        h("div", { className: "ttl-quick-skeleton-row" }),
        h("div", { className: "ttl-quick-skeleton-row" })
      );
    }
    if (state.status === "error") {
      return h(
        "div",
        { className: "ttl-quick-state", role: "alert" },
        h("p", { className: "ttl-quick-state-title" }, t("list.error")),
        state.error !== "" ? h("p", { className: "ttl-quick-state-hint" }, state.error) : null,
        h(
          "button",
          { type: "button", className: "ttl-quick-retry", onClick: onRetry === null ? void 0 : onRetry },
          t("list.retry")
        )
      );
    }
    if (!Array.isArray(state.todos) || state.todos.length === 0) {
      return h(
        "div",
        { className: "ttl-quick-state" },
        h("p", { className: "ttl-quick-state-title" }, t("quick.empty")),
        h("p", { className: "ttl-quick-state-hint" }, t("quick.emptyHint"))
      );
    }
    return h(
      "div",
      { className: "ttl-quick-list", role: "list" },
      state.todos.map(
        (todo) => h(QuickRow, {
          key: typeof todo.id === "string" ? todo.id : String(todo.title),
          todo,
          now,
          disabled: state.busyId !== "",
          onComplete
        })
      )
    );
  }
  function QuickNotice(props) {
    const notice = props && props.notice ? props.notice : null;
    if (notice === null) return null;
    const dismiss = props && typeof props.onDismiss === "function" ? props.onDismiss : null;
    const kind = notice.kind === "success" || notice.kind === "error" ? notice.kind : "info";
    return h(
      "div",
      {
        className: "ttl-quick-notice",
        "data-kind": kind,
        role: kind === "error" ? "alert" : "status"
      },
      h("span", { className: "ttl-quick-notice-icon" }, h(ToastIcon, { kind })),
      h("span", { className: "ttl-quick-notice-text" }, notice.text),
      typeof notice.undo === "function" ? h(
        "button",
        {
          type: "button",
          className: "ttl-quick-notice-action",
          onClick: () => {
            if (dismiss !== null) dismiss();
            void notice.undo();
          }
        },
        t("chat.undo")
      ) : null,
      dismiss === null ? null : h(
        "button",
        {
          type: "button",
          className: "ttl-quick-notice-close",
          "aria-label": t("quick.close"),
          onClick: dismiss
        },
        "×"
      )
    );
  }
  function createQuickEntry(ctx) {
    const store = createQuickStore(ctx);
    let disposers = [];
    const warn2 = (slot, error) => {
      try {
        if (typeof console !== "undefined" && typeof console.warn === "function") {
          console.warn(`[dsh-todo-time-log] ${slot} slot setup failed:`, error);
        }
      } catch (ignored) {
      }
    };
    function QuickTrigger() {
      const state = React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
      const buttonRef = React.useRef(null);
      React.useEffect(() => {
        store.setTrigger(buttonRef.current);
        void store.load({ quiet: store.getSnapshot().status === "ready" });
        const timer = setInterval(() => {
          void store.load({ quiet: true });
        }, POLL_MS);
        return () => {
          clearInterval(timer);
          store.setTrigger(null);
          store.dispose();
        };
      }, []);
      const count = state.pending;
      const label = count > 0 ? t("quick.openAria", { count }) : t("quick.openAriaEmpty");
      return h(
        React.Fragment,
        null,
        h(QuickStyleSheet),
        h(
          "button",
          {
            ref: buttonRef,
            type: "button",
            className: "ttl-quick-trigger",
            "data-open": state.open ? "true" : "false",
            "aria-haspopup": "dialog",
            "aria-expanded": state.open ? "true" : "false",
            "aria-label": label,
            title: label,
            onClick: () => store.toggle(),
            onKeyDown: (event) => {
              if (event.key === "Escape" && state.open) {
                event.preventDefault();
                store.close();
              }
            }
          },
          h(QuickIcon),
          h("span", { className: "ttl-quick-label" }, t("quick.title")),
          count > 0 ? h("span", { className: "ttl-quick-count", "aria-hidden": "true" }, String(count)) : null
        )
      );
    }
    function QuickOverlay(props) {
      const state = React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
      const [draft, setDraft] = React.useState("");
      const [now, setNow] = React.useState(() => Date.now());
      const inputRef = React.useRef(null);
      const sessionId = props && typeof props.sessionId === "string" ? props.sessionId : "";
      const [extractBusy, setExtractBusy] = React.useState(false);
      const [extractNote, setExtractNote] = React.useState(null);
      const open = state.open;
      React.useEffect(() => {
        if (!open) return void 0;
        setNow(Date.now());
        void store.load({ quiet: true });
        const focusTimer = setTimeout(() => {
          const element = inputRef.current;
          if (element !== null && typeof element.focus === "function") element.focus();
        }, 0);
        const clock = setInterval(() => setNow(Date.now()), CLOCK_MS);
        return () => {
          clearTimeout(focusTimer);
          clearInterval(clock);
        };
      }, [open]);
      if (!open) return null;
      const submit = (event) => {
        if (event && typeof event.preventDefault === "function") event.preventDefault();
        const text = draft;
        if (text.trim() === "" || state.adding) return;
        void store.add(text).then((ok) => {
          if (ok) setDraft("");
        });
      };
      return h(
        React.Fragment,
        null,
        h(QuickStyleSheet),
        h(
          "div",
          {
            className: "ttl-quick-panel",
            role: "dialog",
            "aria-label": t("quick.title"),
            "aria-modal": "false",
            "data-dsh-todo-time-log": "quick",
            onKeyDown: (event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                store.close();
              }
            }
          },
          h(
            "div",
            { className: "ttl-quick-head" },
            h(
              "span",
              { className: "ttl-quick-head-title" },
              h(QuickIcon, { size: 14 }),
              h("span", null, t("quick.title")),
              h("span", { className: "ttl-quick-head-count" }, t("quick.pendingCount", { count: state.pending }))
            ),
            h(
              "button",
              {
                type: "button",
                className: "ttl-quick-close",
                "aria-label": t("quick.close"),
                title: t("quick.close"),
                onClick: () => store.close()
              },
              "×"
            )
          ),
          h(
            "form",
            { className: "ttl-quick-add", onSubmit: submit },
            h("input", {
              ref: inputRef,
              className: "ttl-quick-add-input",
              type: "text",
              value: draft,
              maxLength: 400,
              placeholder: t("quick.addPlaceholder"),
              "aria-label": t("quick.addAria"),
              disabled: state.adding,
              onChange: (event) => setDraft(event.target.value)
            }),
            h(
              "button",
              {
                type: "submit",
                className: "ttl-quick-add-action",
                disabled: state.adding || draft.trim() === ""
              },
              state.adding ? t("create.actionBusy") : t("create.action")
            )
          ),
          h(QuickList, {
            state,
            now,
            onRetry: () => {
              void store.load({ quiet: false });
            },
            onComplete: (todo) => {
              void store.complete(todo);
            }
          }),
          h(
            "div",
            { className: "ttl-quick-foot" },
            h(
              "button",
              { type: "button", className: "ttl-quick-link", onClick: () => store.openPanel() },
              t("quick.openPanel")
            ),
            h("span", { className: "ttl-quick-hint" }, t("quick.hint"))
          ),
          // 十八期：手动提取一次。放在这里而不是设置卡里，因为只有会话作用域
          // 拿得到当前 sessionId；不离开对话就能把这一段对话结算进账本。
          sessionId === "" ? null : h(
            "div",
            { className: "ttl-quick-extract" },
            h(
              "button",
              {
                type: "button",
                className: "ttl-quick-extract-action",
                disabled: extractBusy || state.adding,
                onClick: () => {
                  if (extractBusy) return;
                  setExtractBusy(true);
                  setExtractNote(null);
                  void store.extractOnce(sessionId).then((result) => {
                    setExtractBusy(false);
                    if (result.ok === true) {
                      setExtractNote({ kind: "success", text: t("extract.done", { summary: result.summary }) });
                      return store.load({ quiet: true }).then(() => void 0);
                    }
                    setExtractNote({
                      kind: "error",
                      text: t("extract.failed", { message: result.error || "" })
                    });
                    return void 0;
                  }).catch(() => {
                    setExtractBusy(false);
                  });
                }
              },
              h(ExtractIcon),
              extractBusy ? t("extract.nowBusy") : t("extract.now")
            ),
            extractNote === null ? null : h(
              "div",
              {
                className: "ttl-quick-extract-note",
                "data-kind": extractNote.kind,
                role: extractNote.kind === "error" ? "alert" : "status"
              },
              extractNote.text
            )
          ),
          h(QuickNotice, { notice: state.notice, onDismiss: () => store.dismissNotice() })
        )
      );
    }
    function mount() {
      if (disposers.length > 0) return false;
      const next = [];
      try {
        next.push(
          ctx.slots.inject(
            "conversation.composer.dock",
            () => ctx.slots.register({ name: "conversation.composer.dock", id: PANEL_ID, order: 40 }, QuickTrigger)
          )
        );
      } catch (error) {
        warn2("conversation.composer.dock", error);
      }
      try {
        next.push(
          ctx.slots.inject(
            "conversation.input.overlay",
            () => ctx.slots.register({ name: "conversation.input.overlay", id: PANEL_ID, order: 40 }, QuickOverlay)
          )
        );
      } catch (error) {
        warn2("conversation.input.overlay", error);
      }
      disposers = next.filter((dispose) => typeof dispose === "function");
      return true;
    }
    function unmount() {
      if (disposers.length === 0) return false;
      const pending = disposers;
      disposers = [];
      for (const dispose of pending) {
        try {
          dispose();
        } catch (ignored) {
        }
      }
      return true;
    }
    const isMounted = () => disposers.length > 0;
    return { placement: "composer", mount, unmount, isMounted, Trigger: QuickTrigger, Overlay: QuickOverlay };
  }

  // src/client/sidebar.js
  var TODO_SIDEBAR_KIND = "dsh-todo-time-log";
  var TODO_SIDEBAR_ID = "dsh-todo-time-log/sidebar";
  var TODO_GUIDE_ORDER = 15;
  var PANEL_ID2 = "dsh-todo-time-log";
  var POLL_MS2 = 6e4;
  var CLOCK_MS2 = 3e4;
  var NOTICE_MS2 = 6e3;
  function hasTodoSidebar(ctx) {
    try {
      if (!ctx || typeof ctx.get !== "function") return false;
      const tabs = ctx.get("sidebarRightTabs");
      return Boolean(tabs && typeof tabs.register === "function");
    } catch (ignored) {
      return false;
    }
  }
  function countTodos(todos) {
    let pending = 0;
    let completed = 0;
    for (const todo of todos) {
      if (todo.status === "completed") completed += 1;
      else pending += 1;
    }
    return { pending, completed };
  }
  function byCompletedDesc(left, right) {
    const a = String(left.completedAt || left.createdAt || "");
    const b = String(right.completedAt || right.createdAt || "");
    return b.localeCompare(a);
  }
  function TodoGlyph(props) {
    const size = props && Number.isFinite(props.size) ? props.size : 18;
    const className = props && typeof props.className === "string" && props.className !== "" ? props.className : "ttl-side-glyph";
    return h(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.4,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        focusable: "false",
        className
      },
      h("path", { d: "M6.2 4.4h6.6" }),
      h("path", { d: "M6.2 8h6.6" }),
      h("path", { d: "M6.2 11.6h6.6" }),
      h("path", { d: "M3.1 4.1l.9 1 1.5-1.8" }),
      h("path", { d: "M3.1 7.7l.9 1 1.5-1.8" }),
      h("path", { d: "M3.1 11.3l.9 1 1.5-1.8" })
    );
  }
  function ExtractGlyph() {
    return h(
      "svg",
      {
        width: 14,
        height: 14,
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.4,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        focusable: "false"
      },
      h("path", { d: "M8 2v8m0 0l3-3m-3 3L5 10" }),
      h("path", { d: "M3 13h10" })
    );
  }
  function createSidebarStore(ctx) {
    let state = {
      status: "loading",
      error: "",
      todos: [],
      pending: 0,
      completed: 0,
      archived: 0,
      view: "pending",
      busyId: "",
      adding: false,
      notice: null
    };
    const listeners = /* @__PURE__ */ new Set();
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
      if (typeof text !== "string" || text === "") return;
      clearNoticeTimer();
      noticeSeq += 1;
      const id = noticeSeq;
      emit({ notice: { id, kind, text, undo: typeof undo === "function" ? undo : null } });
      noticeTimer = setTimeout(() => {
        noticeTimer = null;
        if (state.notice !== null && state.notice.id === id) emit({ notice: null });
      }, NOTICE_MS2);
    };
    const dismissNotice = () => {
      clearNoticeTimer();
      emit({ notice: null });
    };
    const load = (options) => {
      const quiet = Boolean(options && options.quiet);
      if (inFlight !== null) return inFlight;
      if (!quiet && state.status !== "ready") emit({ status: "loading", error: "" });
      inFlight = request("/list", { filter: "all", sortBy: "createdAt", direction: "asc" }).then((value) => {
        const todos = normalizeTodos(value && value.todos);
        const counts = countTodos(todos);
        const rawArchived = value && value.stats ? value.stats.archived : 0;
        const archived = Number.isFinite(rawArchived) ? Math.max(0, Math.floor(rawArchived)) : 0;
        emit({
          todos,
          pending: counts.pending,
          completed: counts.completed,
          archived,
          status: "ready",
          error: ""
        });
      }).catch((error) => {
        const message = messageOf(error);
        emit({
          status: state.todos.length > 0 ? "ready" : "error",
          error: state.todos.length > 0 ? "" : message
        });
        if (!quiet) showNotice("error", message);
      }).then(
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
      const target = typeof id === "string" ? id : "";
      if (target === "" || state.busyId !== "") return Promise.resolve();
      emit({ busyId: target });
      return request("/uncomplete", { id: target }).then((value) => {
        emit({ busyId: "" });
        showNotice("success", notifyText(value, "notice.uncompleted"));
        return load({ quiet: true });
      }).catch((error) => {
        emit({ busyId: "" });
        showNotice("error", messageOf(error));
      });
    };
    const complete = (todo) => {
      const id = todo && typeof todo.id === "string" ? todo.id : "";
      if (id === "" || state.busyId !== "") return Promise.resolve();
      emit({ busyId: id });
      return request("/complete", { id }).then((value) => {
        const nowIso = (/* @__PURE__ */ new Date()).toISOString();
        const todos = state.todos.map(
          (item) => item.id === id ? Object.assign({}, item, { status: "completed", completedAt: nowIso, updatedAt: nowIso }) : item
        );
        const counts = countTodos(todos);
        emit({ todos, pending: counts.pending, completed: counts.completed, busyId: "" });
        const duration = formatDurationShort(todo.createdAt, Date.now());
        const text = extractNotices(value) || t("sidebar.completedNotice", { duration });
        showNotice("success", text, () => uncomplete(id));
        void load({ quiet: true });
      }).catch((error) => {
        emit({ busyId: "" });
        showNotice("error", messageOf(error));
      });
    };
    const undoAdd = (created) => {
      const ids = created.map((item) => item && typeof item.id === "string" ? item.id : "").filter((id) => id !== "");
      if (ids.length === 0) return Promise.resolve();
      let chain = Promise.resolve();
      for (const id of ids) {
        chain = chain.then(
          () => request("/delete", { id }).catch(() => {
          })
        );
      }
      return chain.then(() => {
        showNotice("success", t("chat.undone", { count: ids.length }));
        return load({ quiet: true });
      });
    };
    const add = (text) => {
      const raw = typeof text === "string" ? text : "";
      if (state.adding) return Promise.resolve(false);
      if (raw.trim() === "") return Promise.resolve(false);
      emit({ adding: true });
      return request("/quick-add", { text: raw }).then((value) => {
        const created = Array.isArray(value && value.created) ? value.created.map(normalizeTodo).filter((item) => item !== null) : [];
        const skipped = normalizeChatSkipped(value && value.skipped);
        const errors = normalizeChatErrors(value && value.errors);
        emit({ adding: false });
        if (created.length > 0) {
          if (state.view !== "pending") emit({ view: "pending" });
          showNotice("success", t("notice.quickAddCreated", { count: created.length }), () => undoAdd(created));
          return load({ quiet: true }).then(() => true);
        }
        if (errors.length > 0) {
          const first = errors[0];
          showNotice("error", t("notice.quickAddError", { title: first.title, message: first.message }));
          return false;
        }
        if (skipped.length > 0) {
          const first = skipped[0];
          showNotice("info", t("notice.quickAddSkipped", { line: first.line, reason: first.reason }));
          return false;
        }
        showNotice("info", t("notice.quickAddEmpty"));
        return false;
      }).catch((error) => {
        emit({ adding: false });
        showNotice("error", messageOf(error));
        return false;
      });
    };
    const setView = (next) => {
      const view = next === "completed" ? "completed" : "pending";
      if (state.view !== view) emit({ view });
    };
    const openPanel = () => {
      dismissNotice();
      try {
        const layout = typeof ctx.get === "function" ? ctx.get("layout") : null;
        if (layout && typeof layout.selectPanel === "function") layout.selectPanel(PANEL_ID2);
      } catch (ignored) {
      }
    };
    const extractOnce = (sessionId) => {
      if (typeof sessionId !== "string" || sessionId === "") {
        return Promise.resolve({ ok: false, error: t("extract.needSession") });
      }
      return request("/extract", { sessionId }).then((value) => {
        const summary = value && typeof value.summary === "string" ? value.summary : "";
        return { ok: true, summary };
      }).catch((error) => ({ ok: false, error: messageOf(error) }));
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
      dispose
    };
  }
  function ProjectTag(props) {
    const project = props && typeof props.project === "string" ? props.project : "";
    if (project === "") return null;
    const name = projectLabel(project);
    return h(
      "span",
      { className: "ttl-side-project", "data-tone": projectTone(project), title: name },
      h("span", { className: "ttl-side-project-dot", "aria-hidden": "true" }),
      h("span", { className: "ttl-side-project-name" }, name)
    );
  }
  function optionLabel(options, value) {
    if (value === "") return "";
    const found = options.find((option) => option.value === value);
    return found ? t(found.labelKey) : "";
  }
  function SidebarRow(props) {
    const todo = props && props.todo ? props.todo : null;
    if (todo === null) return null;
    const now = props && Number.isFinite(props.now) ? props.now : Date.now();
    const disabled = Boolean(props && props.disabled);
    const onToggle = props && typeof props.onToggle === "function" ? props.onToggle : null;
    const checked = todo.status === "completed";
    const title = typeof todo.title === "string" ? todo.title : "";
    const project = typeof todo.project === "string" ? todo.project : "";
    const priority = optionLabel(PRIORITIES, typeof todo.priority === "string" ? todo.priority : "");
    const type = optionLabel(TYPES, typeof todo.type === "string" ? todo.type : "");
    const duration = checked ? formatDurationShort(todo.createdAt, todo.completedAt || now) : formatDurationShort(todo.createdAt, now);
    const doneAge = checked ? formatAge(todo.completedAt || todo.createdAt, now) : "";
    const label = t("row.toggleAria", {
      action: t(checked ? "row.uncomplete" : "row.complete"),
      title
    });
    return h(
      "div",
      {
        className: "ttl-side-row",
        role: "listitem",
        "data-status": checked ? "completed" : "pending"
      },
      h(
        "button",
        {
          type: "button",
          className: "ttl-side-check",
          role: "checkbox",
          "aria-checked": checked ? "true" : "false",
          "data-checked": checked ? "true" : "false",
          "aria-label": label,
          title: label,
          disabled,
          onClick: onToggle === null ? void 0 : () => onToggle(todo)
        },
        h(CheckIcon, { checked })
      ),
      h(
        "div",
        { className: "ttl-side-row-main" },
        h("div", { className: "ttl-side-row-title", title }, title),
        h(
          "div",
          { className: "ttl-side-row-meta" },
          h(ProjectTag, { project }),
          priority === "" ? null : h("span", { className: "ttl-side-chip", "data-kind": "priority" }, priority),
          type === "" ? null : h("span", { className: "ttl-side-chip" }, type),
          h(
            "span",
            { className: "ttl-side-time" },
            checked ? t("sidebar.doneFor", { duration }) : t("board.elapsed", { duration })
          ),
          checked && doneAge !== "" ? h("span", { className: "ttl-side-time" }, t("sidebar.doneAt", { age: doneAge })) : null
        )
      )
    );
  }
  function SidebarList(props) {
    const state = props && props.state ? props.state : {};
    const now = props && Number.isFinite(props.now) ? props.now : Date.now();
    const completed = Boolean(props && props.completed);
    const visible = props && Array.isArray(props.visible) ? props.visible : [];
    const onRetry = props && typeof props.onRetry === "function" ? props.onRetry : null;
    const onToggle = props && typeof props.onToggle === "function" ? props.onToggle : null;
    if (state.status === "loading") {
      return h(
        "div",
        { className: "ttl-side-skeleton", role: "status", "aria-label": t("list.loading") },
        [0, 1, 2].map((index) => h("div", { key: String(index), className: "ttl-side-skeleton-row" }))
      );
    }
    if (state.status === "error") {
      return h(
        "div",
        { className: "ttl-side-state", role: "alert" },
        h("p", { className: "ttl-side-state-title" }, t("list.error")),
        state.error !== "" ? h("p", { className: "ttl-side-state-hint" }, state.error) : null,
        h(
          "button",
          { type: "button", className: "ttl-side-retry", onClick: onRetry === null ? void 0 : onRetry },
          t("list.retry")
        )
      );
    }
    if (visible.length === 0) {
      return h(
        "div",
        { className: "ttl-side-state" },
        h("p", { className: "ttl-side-state-title" }, t(completed ? "list.emptyCompleted" : "quick.empty")),
        h(
          "p",
          { className: "ttl-side-state-hint" },
          t(completed ? "list.emptyCompletedHint" : "quick.emptyHint")
        )
      );
    }
    return h(
      "div",
      { className: "ttl-side-list", role: "list" },
      visible.map(
        (todo) => h(SidebarRow, {
          key: typeof todo.id === "string" ? todo.id : String(todo.title),
          todo,
          now,
          disabled: state.busyId !== "",
          onToggle
        })
      )
    );
  }
  function SidebarNotice(props) {
    const notice = props && props.notice ? props.notice : null;
    if (notice === null) return null;
    const dismiss = props && typeof props.onDismiss === "function" ? props.onDismiss : null;
    const kind = notice.kind === "success" || notice.kind === "error" ? notice.kind : "info";
    return h(
      "div",
      {
        className: "ttl-side-notice",
        "data-kind": kind,
        role: kind === "error" ? "alert" : "status"
      },
      h("span", { className: "ttl-side-notice-icon" }, h(ToastIcon, { kind })),
      h("span", { className: "ttl-side-notice-text" }, notice.text),
      typeof notice.undo === "function" ? h(
        "button",
        {
          type: "button",
          className: "ttl-side-notice-action",
          onClick: () => {
            if (dismiss !== null) dismiss();
            void notice.undo();
          }
        },
        t("chat.undo")
      ) : null,
      dismiss === null ? null : h(
        "button",
        {
          type: "button",
          className: "ttl-side-notice-close",
          "aria-label": t("quick.close"),
          onClick: dismiss
        },
        "×"
      )
    );
  }
  function createTodoSidebar(ctx) {
    const store = createSidebarStore(ctx);
    let mounted = false;
    let typeDispose = null;
    let slotDisposers = [];
    const warn2 = (label, error) => {
      try {
        if (typeof console !== "undefined" && typeof console.warn === "function") {
          console.warn(`[dsh-todo-time-log] ${label} setup failed:`, error);
        }
      } catch (ignored) {
      }
    };
    const definition = {
      id: TODO_SIDEBAR_ID,
      kind: TODO_SIDEBAR_KIND,
      title: () => t("quick.title"),
      guide: [
        {
          id: "open",
          order: TODO_GUIDE_ORDER,
          title: () => t("quick.title"),
          description: () => t("sidebar.guideDesc"),
          icon: TodoGlyph
        }
      ]
    };
    function SidebarBody(props) {
      const state = React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
      const [draft, setDraft] = React.useState("");
      const [now, setNow] = React.useState(() => Date.now());
      const [extractBusy, setExtractBusy] = React.useState(false);
      const [extractNote, setExtractNote] = React.useState(null);
      const sessionId = props && typeof props.sessionId === "string" ? props.sessionId : "";
      const completed = state.view === "completed";
      React.useEffect(() => {
        setNow(Date.now());
        void store.load({ quiet: store.getSnapshot().status === "ready" });
        const clock = setInterval(() => setNow(Date.now()), CLOCK_MS2);
        const poll = setInterval(() => {
          void store.load({ quiet: true });
        }, POLL_MS2);
        return () => {
          clearInterval(clock);
          clearInterval(poll);
          store.dispose();
        };
      }, []);
      const visible = completed ? state.todos.filter((item) => item.status === "completed").slice().sort(byCompletedDesc) : state.todos.filter((item) => item.status === "pending");
      const submit = (event) => {
        if (event && typeof event.preventDefault === "function") event.preventDefault();
        const text = draft;
        if (text.trim() === "" || state.adding) return;
        void store.add(text).then((ok) => {
          if (ok) setDraft("");
        });
      };
      return h(
        React.Fragment,
        null,
        h(SidebarStyleSheet),
        h(
          "section",
          { className: "ttl-side-root", "data-dsh-todo-time-log": "sidebar" },
          h(
            "div",
            { className: "ttl-side-scroll" },
            h(
              "div",
              { className: "ttl-side-page" },
              h(
                "header",
                { className: "ttl-side-hero" },
                h(
                  "div",
                  { className: "ttl-side-hero-main" },
                  h("span", { className: "ttl-side-mark" }, h(TodoGlyph, { size: 18 })),
                  h("h2", { className: "ttl-side-title" }, t("quick.title"))
                ),
                h(
                  "button",
                  {
                    type: "button",
                    className: "ttl-side-open",
                    title: t("quick.openPanel"),
                    onClick: () => store.openPanel()
                  },
                  h("span", null, t("quick.openPanel")),
                  h("span", { className: "ttl-side-open-arrow", "aria-hidden": "true" }, "↗")
                )
              ),
              h(
                "form",
                { className: "ttl-side-add", onSubmit: submit },
                h("input", {
                  className: "ttl-side-add-input",
                  type: "text",
                  value: draft,
                  maxLength: 400,
                  placeholder: t("quick.addPlaceholder"),
                  "aria-label": t("quick.addAria"),
                  disabled: state.adding,
                  onChange: (event) => setDraft(event.target.value)
                }),
                h(
                  "button",
                  {
                    type: "submit",
                    className: "ttl-side-add-btn",
                    disabled: state.adding || draft.trim() === ""
                  },
                  state.adding ? t("create.actionBusy") : t("create.action")
                )
              ),
              h(
                "div",
                { className: "ttl-side-bar" },
                h(
                  "div",
                  { className: "ttl-side-tabs", role: "tablist", "aria-label": t("sidebar.tabsAria") },
                  h(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      className: "ttl-side-tab",
                      "aria-selected": completed ? "false" : "true",
                      onClick: () => store.setView("pending")
                    },
                    t("quick.pendingCount", { count: state.pending })
                  ),
                  h(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      className: "ttl-side-tab",
                      "aria-selected": completed ? "true" : "false",
                      onClick: () => store.setView("completed")
                    },
                    t("sidebar.completedTab", { count: state.completed })
                  )
                ),
                state.archived > 0 ? h("span", { className: "ttl-side-archived" }, t("sidebar.archivedNote", { count: state.archived })) : null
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
                  if (todo.status === "completed") void store.uncomplete(todo.id);
                  else void store.complete(todo);
                }
              }),
              sessionId === "" ? null : h(
                "div",
                { className: "ttl-side-extract" },
                h(
                  "button",
                  {
                    type: "button",
                    className: "ttl-side-extract-btn",
                    disabled: extractBusy || state.adding,
                    onClick: () => {
                      if (extractBusy) return;
                      setExtractBusy(true);
                      setExtractNote(null);
                      void store.extractOnce(sessionId).then((result) => {
                        setExtractBusy(false);
                        if (result.ok === true) {
                          setExtractNote({ kind: "success", text: t("extract.done", { summary: result.summary }) });
                          return store.load({ quiet: true }).then(() => void 0);
                        }
                        setExtractNote({
                          kind: "error",
                          text: t("extract.failed", { message: result.error || "" })
                        });
                        return void 0;
                      }).catch(() => {
                        setExtractBusy(false);
                      });
                    }
                  },
                  h(ExtractGlyph),
                  extractBusy ? t("extract.nowBusy") : t("extract.now")
                ),
                extractNote === null ? null : h(
                  "div",
                  {
                    className: "ttl-side-extract-note",
                    "data-kind": extractNote.kind,
                    role: extractNote.kind === "error" ? "alert" : "status"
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
        }
      }
      const pending = slotDisposers;
      slotDisposers = [];
      for (const dispose of pending) {
        try {
          dispose();
        } catch (ignored) {
        }
      }
      mounted = false;
    }
    function mount() {
      if (mounted) return false;
      let tabs = null;
      try {
        tabs = typeof ctx.get === "function" ? ctx.get("sidebarRightTabs") : null;
      } catch (ignored) {
        tabs = null;
      }
      if (!tabs || typeof tabs.register !== "function") {
        warn2("sidebarRightTabs", new Error("service unavailable"));
        return false;
      }
      try {
        if (typeof ctx.effect === "function") {
          ctx.effect(() => {
            typeDispose = tabs.register(definition);
            return () => {
              const dispose = typeDispose;
              typeDispose = null;
              if (dispose !== null) {
                try {
                  dispose();
                } catch (ignored) {
                }
              }
            };
          }, "dsh-todo-time-log: sidebar tab type");
        } else {
          typeDispose = tabs.register(definition);
        }
        slotDisposers = [
          ctx.slots.inject(
            "sidebar.right.pane.tab",
            () => ctx.slots.register(
              { name: "sidebar.right.pane.tab", key: TODO_SIDEBAR_ID },
              SidebarBody
            )
          )
        ].filter((dispose) => typeof dispose === "function");
        mounted = true;
        return true;
      } catch (error) {
        warn2("todo sidebar", error);
        release();
        return false;
      }
    }
    return {
      placement: "sidebar",
      mount,
      unmount: () => {
        const had = mounted || typeDispose !== null || slotDisposers.length > 0;
        if (!had) return false;
        release();
        return true;
      },
      isMounted: () => mounted,
      definition,
      Body: SidebarBody
    };
  }

  // src/client/sources.js
  function sessionWorkspaceOf(ctx, session) {
    try {
      if (session && typeof session === "object" && typeof session.cwd === "string" && session.cwd !== "") {
        return session.cwd;
      }
      if (!ctx || typeof ctx.get !== "function") return "";
      const sessions = ctx.get("sessions");
      const list = sessions && sessions.list;
      if (!list || typeof list.getSnapshot !== "function") return "";
      const snapshot = list.getSnapshot();
      const byId = snapshot && snapshot.byId;
      const sessionId = session && session.sessionId;
      if (byId === null || byId === void 0 || sessionId === void 0) return "";
      const summary = byId[sessionId];
      return summary && typeof summary.cwd === "string" ? summary.cwd : "";
    } catch (error) {
      return "";
    }
  }
  function readComposerDraftText() {
    try {
      if (typeof document === "undefined") return "";
      const active = document.activeElement;
      if (!active) return "";
      const host = active.isContentEditable ? active : active.closest ? active.closest('[contenteditable="true"]') : null;
      if (!host) return "";
      return String(host.textContent === null || host.textContent === void 0 ? "" : host.textContent);
    } catch (error) {
      return "";
    }
  }
  var TODO_DRAFT_GATE = /^\s*\/todo(?:\s|$)/i;
  function createTodoProjectSource(ctx) {
    return {
      trigger: "@",
      name: "dsh-todo-time-log.projects",
      // First group in the `@` menu: the platform renders every registered
      // source (files/sessions included, which a plugin cannot remove), so at
      // least keep the todo-category group on top and Enter-selectable.
      order: -100,
      // Group titles are suppressed: every row already carries a `section`,
      // and while the first candidates are still loading the platform would
      // otherwise print the raw source id (which is not an i18n key).
      showGroupTitle: false,
      async candidates(session, requestInfo) {
        const draft = readComposerDraftText();
        if (!TODO_DRAFT_GATE.test(draft)) return [];
        const info = requestInfo && typeof requestInfo === "object" ? requestInfo : {};
        const query = typeof info.query === "string" ? info.query : "";
        const signal = info.signal;
        try {
          if (signal && signal.aborted === true) return [];
          const workspace = sessionWorkspaceOf(ctx, session);
          const body = {};
          if (workspace !== "") body.workspace = workspace;
          const value = await request("/projects", body);
          if (signal && signal.aborted === true) return [];
          const suggestions = normalizeProjectSuggestions(value && value.suggestions);
          const needle = query.toLowerCase();
          const rows = [];
          for (const item of suggestions) {
            if (item.source === "folder") continue;
            if (needle !== "" && item.name.toLowerCase().indexOf(needle) === -1) continue;
            rows.push({
              name: item.name,
              label: item.name,
              description: item.source === "used" ? t("command.sourceUsed", { count: item.count }) : t("command.sourceWorkspace"),
              section: t("command.groupTodoProjects"),
              value: item.name
            });
            if (rows.length >= 8) break;
          }
          for (const entry of PRIORITIES) {
            if (entry.value === "") continue;
            const marker = `!${entry.value}`;
            const label = t(entry.labelKey);
            if (needle !== "" && label.toLowerCase().indexOf(needle) === -1 && marker.indexOf(needle) === -1) continue;
            rows.push({
              name: `__ttl_priority__:${entry.value}`,
              label,
              description: t("command.sourceMarker", { marker }),
              section: t("command.groupTodoPriorities"),
              value: `__ttl_priority__:${entry.value}`
            });
          }
          for (const entry of TYPES) {
            if (entry.value === "") continue;
            const marker = `^${entry.value}`;
            const label = t(entry.labelKey);
            if (needle !== "" && label.toLowerCase().indexOf(needle) === -1 && marker.indexOf(needle) === -1) continue;
            rows.push({
              name: `__ttl_type__:${entry.value}`,
              label,
              description: t("command.sourceMarker", { marker }),
              section: t("command.groupTodoTypes"),
              value: `__ttl_type__:${entry.value}`
            });
          }
          return rows;
        } catch (error) {
          return [];
        }
      },
      onPick(payload) {
        const pick = payload && typeof payload === "object" ? payload : {};
        const candidate = pick.candidate && typeof pick.candidate === "object" ? pick.candidate : {};
        const raw = typeof candidate.value === "string" && candidate.value !== "" ? candidate.value : typeof candidate.name === "string" ? candidate.name : "";
        if (raw === "") return { text: "" };
        if (raw.indexOf("__ttl_priority__:") === 0) {
          const value = raw.slice("__ttl_priority__:".length);
          const known = PRIORITIES.some((entry) => entry.value === value && value !== "");
          return { text: known ? `!${value} ` : "" };
        }
        if (raw.indexOf("__ttl_type__:") === 0) {
          const value = raw.slice("__ttl_type__:".length);
          const known = TYPES.some((entry) => entry.value === value && value !== "");
          return { text: known ? `^${value} ` : "" };
        }
        return { text: formatProjectTag(raw) };
      }
    };
  }
  function registerTodoProjectSource(ctx, source) {
    const warn2 = (error) => {
      try {
        if (typeof console !== "undefined" && typeof console.warn === "function") {
          console.warn("[dsh-todo-time-log] input trigger source registration failed:", error);
        }
      } catch (ignored) {
      }
    };
    try {
      if (ctx && typeof ctx.inject === "function") {
        try {
          ctx.inject(["inputTriggers"], (scope) => {
            try {
              scope.effect(() => scope.inputTriggers.registerSource(source));
            } catch (error) {
              warn2(error);
            }
          });
        } catch (error) {
          warn2(error);
        }
        return;
      }
      if (ctx && typeof ctx.get === "function") {
        const service = ctx.get("inputTriggers");
        if (service && typeof service.registerSource === "function" && typeof ctx.effect === "function") {
          ctx.effect(() => service.registerSource(source));
        }
      }
    } catch (error) {
      warn2(error);
    }
  }

  // src/client/app.js
  function warn(label, error) {
    try {
      if (typeof console !== "undefined" && typeof console.warn === "function") {
        console.warn(`[dsh-todo-time-log] ${label} setup failed:`, error);
      }
    } catch (ignored) {
    }
  }
  function createModule() {
    const Panel = createPanel();
    return {
      inject: ["slots"],
      apply(ctx) {
        ctx.slots.inject(
          "main",
          () => ctx.slots.register(
            {
              name: "main",
              key: "dsh-todo-time-log"
            },
            Panel
          )
        );
        ctx.slots.inject(
          "sidebar.panellist",
          () => ctx.slots.register(
            {
              name: "sidebar.panellist",
              id: "dsh-todo-time-log",
              order: 30,
              label: () => "待办时间日志"
            },
            Icon
          )
        );
        try {
          const entry = hasTodoSidebar(ctx) ? createTodoSidebar(ctx) : createQuickEntry(ctx);
          const quickPreference = createQuickEntryPreference(entry);
          setQuickEntryPreference(quickPreference);
          void quickPreference.load();
        } catch (error) {
          warn("quick entry", error);
        }
        try {
          registerTodoProjectSource(ctx, createTodoProjectSource(ctx));
        } catch (error) {
          warn("input trigger source", error);
        }
      }
    };
  }

  // src/client/index.js
  window.__ModuleLoader__.load({
    id: "dsh-todo-time-log",
    factory(require2) {
      setReact(require2("react"));
      return createModule();
    }
  });
})();
