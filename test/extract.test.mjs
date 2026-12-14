// Conversation extraction: pure-function contract (no Host, no LLM, no disk).
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AUTO_FAILURE_LIMIT,
  MAX_EXTRACT_ITEMS,
  assembleStreamText,
  buildExtractUserMessage,
  collectTranscript,
  createExtractBreaker,
  dedupeExtractedItems,
  extractKey,
  extractStreamUsage,
  extractSystemPrompt,
  formatUsage,
  groupTranscriptTurns,
  normalizeExtractedItem,
  parseExtractResponse,
  pluckJsonObject,
  renderTranscript,
  renderTranscriptTurns,
  resolveExtractModel,
  textOfContent,
} from '../lib/extract.js';

const T0 = '2026-11-21T02:00:00.000Z';
const T1 = '2026-11-21T03:30:00.000Z';

function event(type, time, data) {
  return { type, seq: 1, time: Date.parse(time), data };
}

function userLine(text, at = T0) {
  return event('user/message', at, { content: [{ type: 'text', text }], source: { kind: 'user' } });
}

function assistantLine(text, at = T0) {
  return event('assistant/message', at, { message: { content: [{ type: 'text', text }] } });
}

test('textOfContent joins text blocks and ignores non-text blocks', () => {
  assert.equal(textOfContent('hi'), 'hi');
  assert.equal(textOfContent([{ type: 'text', text: 'a' }, { type: 'image' }, { type: 'text', text: 'b' }]), 'a\nb');
  assert.equal(textOfContent(null), '');
});

test('collectTranscript keeps only user/assistant lines with their own event time', () => {
  const events = [
    userLine('帮我加个开关', T0),
    event('tool/call', T1, { name: 'edit', arguments: '{}' }),
    assistantLine('开关加好了，跑通了', T1),
  ];
  const { lines, truncated } = collectTranscript(events);
  assert.equal(lines.length, 2);
  assert.deepEqual(lines[0], { role: 'user', at: T0, text: '帮我加个开关' });
  assert.deepEqual(lines[1], { role: 'assistant', at: T1, text: '开关加好了，跑通了' });
  assert.equal(truncated, false);
});

test('collectTranscript drops lines without a usable timestamp', () => {
  const { lines } = collectTranscript([{ type: 'user/message', time: 'nope', data: { content: 'x' } }]);
  assert.equal(lines.length, 0);
});

test('collectTranscript keeps the TAIL when over budget', () => {
  const events = [];
  for (let index = 0; index < 50; index += 1) {
    events.push(userLine(`第 ${index} 条消息内容`, new Date(Date.parse(T0) + index * 1000).toISOString()));
  }
  const { lines, truncated } = collectTranscript(events, { maxChars: 400 });
  assert.equal(truncated, true);
  assert.ok(lines.length > 0 && lines.length < events.length);
  // The survivors must be the most recent ones, in ascending order.
  assert.match(lines[lines.length - 1].text, /第 49 条/);
  assert.ok(Date.parse(lines[0].at) < Date.parse(lines[lines.length - 1].at));
});

test('collectTranscript clamps one very long line', () => {
  const { lines } = collectTranscript([userLine('x'.repeat(5000))], { maxLineChars: 100 });
  assert.equal(lines.length, 1);
  assert.ok(lines[0].text.length <= 101);
});

test('renderTranscript is `[ISO] role: text` per line', () => {
  assert.equal(renderTranscript([{ role: 'user', at: T0, text: 'hi' }]), `[${T0}] user: hi`);
  assert.equal(renderTranscript([]), '');
});

test('extractSystemPrompt states the no-invention rule and the shape', () => {
  const prompt = extractSystemPrompt();
  assert.match(prompt, /不要猜/);
  assert.match(prompt, /completedAt/);
  assert.match(prompt, /\{"items":/);
  assert.match(prompt, new RegExp(String(MAX_EXTRACT_ITEMS)));
});

test('buildExtractUserMessage notes truncation and renders turns', () => {
  const lines = [
    { role: 'user', at: T0, text: '加个开关' },
    { role: 'assistant', at: T0, text: '先看看代码' },
    { role: 'assistant', at: T1, text: '开关加好了' },
  ];
  const body = buildExtractUserMessage(lines, { truncated: true });
  assert.match(body, /只保留了最近的轮次/);
  assert.match(body, /【第 1 轮】/);
  assert.match(body, /用户要求：加个开关/);
  // 中间的「先看看代码」是执行旁白，必须不出现在 prompt 里。
  assert.doesNotMatch(body, /先看看代码/);
  assert.match(body, /该轮最后回复：开关加好了/);
  assert.doesNotMatch(buildExtractUserMessage(lines), /只保留了最近的轮次/);
});

test('groupTranscriptTurns: 一轮 = 一个用户请求 + 该轮最后一条助手回复', () => {
  const turns = groupTranscriptTurns([
    { role: 'user', at: T0, text: '任务 A' },
    { role: 'assistant', at: T0, text: '步骤 1' },
    { role: 'assistant', at: T0, text: '步骤 2' },
    { role: 'assistant', at: T1, text: 'A 完成' },
    { role: 'user', at: T1, text: '任务 B' },
    { role: 'assistant', at: T1, text: 'B 完成' },
  ]);
  assert.equal(turns.length, 2);
  assert.equal(turns[0].request.text, '任务 A');
  assert.equal(turns[0].answer.text, 'A 完成', '只保留该轮最后一条回复');
  assert.equal(turns[1].request.text, '任务 B');
  assert.equal(turns[1].answer.text, 'B 完成');
});

test('groupTranscriptTurns: 未回复的轮次 answer 为 null；开头孤立回复也保留', () => {
  const turns = groupTranscriptTurns([
    { role: 'assistant', at: T0, text: '开场白' },
    { role: 'user', at: T1, text: '还没回复的任务' },
  ]);
  assert.equal(turns.length, 2);
  assert.equal(turns[0].request, null);
  assert.equal(turns[0].answer.text, '开场白');
  assert.equal(turns[1].request.text, '还没回复的任务');
  assert.equal(turns[1].answer, null);
});

test('renderTranscriptTurns: 缺请求 / 缺回复都如实标注，不伪造内容', () => {
  const body = renderTranscriptTurns([
    { request: null, answer: { role: 'assistant', at: T0, text: '开场白' } },
    { request: { role: 'user', at: T1, text: '任务' }, answer: null },
  ]);
  assert.match(body, /用户要求缺失/);
  assert.match(body, /该轮尚未给出回复/);
});

test('extractSystemPrompt: 明确禁止把执行步骤当待办', () => {
  const prompt = extractSystemPrompt({ project: 'dsh-todo-time-log' });
  assert.match(prompt, /绝不能把助手为了完成这个目标而做的中间步骤当作待办/);
  assert.match(prompt, /跑测试/);
  assert.match(prompt, /这不是我要做的事/);
  // 分类由调用方固定，模型不得自己编。
  assert.match(prompt, /dsh-todo-time-log/);
  assert.match(prompt, /不要输出 project 字段/);
  assert.doesNotMatch(extractSystemPrompt(), /「[^」]*」）/);
});

test('normalizeExtractedItem: 外部 project 覆盖模型输出', () => {
  const result = normalizeExtractedItem(
    { title: '做点什么', project: '模型瞎猜的分类', createdAt: T0, completedAt: null },
    { project: '真实工作区' },
  );
  assert.equal(result.ok, true);
  assert.equal(result.item.project, '真实工作区', '分类必须来自调用方');
});

test('normalizeExtractedItem: 没给外部 project 时才用回复里的（兼容旧行为）', () => {
  const result = normalizeExtractedItem({ title: 'x', project: '旧分类', createdAt: T0, completedAt: null });
  assert.equal(result.item.project, '旧分类');
});

test('parseExtractResponse: project 透传给每一条', () => {
  const result = parseExtractResponse(
    JSON.stringify({ items: [{ title: 'a', createdAt: T0 }, { title: 'b', createdAt: T0 }] }),
    { project: '工作区名' },
  );
  assert.deepEqual(result.items.map((item) => item.project), ['工作区名', '工作区名']);
});

test('extractStreamUsage: 取最后一个 usage，缺字段按 0，非法值忽略', () => {
  assert.deepEqual(
    extractStreamUsage([
      { type: 'text-delta', text: 'x' },
      { type: 'usage', usage: { inputTokens: 10, outputTokens: 2 } },
      { type: 'usage', usage: { inputTokens: 100, outputTokens: 20 } },
    ]),
    { inputTokens: 100, outputTokens: 20 },
    '取最后一次（provider 按尝试多次上报）',
  );
  assert.deepEqual(extractStreamUsage([{ type: 'usage', usage: { inputTokens: 5 } }]), {
    inputTokens: 5,
    outputTokens: 0,
  });
  assert.equal(extractStreamUsage([{ type: 'text-delta', text: 'x' }]), null, '没有 usage 就是未知，不是 0');
  assert.equal(extractStreamUsage([]), null);
  assert.equal(extractStreamUsage([{ type: 'usage', usage: { inputTokens: -3 } }]), null);
  assert.equal(extractStreamUsage([{ type: 'usage', usage: null }]), null);
  // 小数向下取整成整数 token
  assert.deepEqual(extractStreamUsage([{ type: 'usage', usage: { inputTokens: 10.7, outputTokens: 3.2 } }]), {
    inputTokens: 10,
    outputTokens: 3,
  });
});

test('formatUsage: 人类可读，未知返回空串', () => {
  assert.equal(formatUsage({ inputTokens: 1234, outputTokens: 56 }), '输入 1234 / 输出 56（共 1290）');
  assert.equal(formatUsage(null), '');
  assert.equal(formatUsage(undefined), '');
});

test('pluckJsonObject tolerates prose and fences', () => {
  assert.deepEqual(pluckJsonObject('好的：{"items":[]} 完毕'), { items: [] });
  assert.deepEqual(pluckJsonObject('```json\n{"a":{"b":1}}\n```'), { a: { b: 1 } });
  assert.deepEqual(pluckJsonObject('{"s":"含有 } 的字符串"}'), { s: '含有 } 的字符串' });
  assert.equal(pluckJsonObject('没有 JSON'), null);
  assert.equal(pluckJsonObject('{坏掉的'), null);
  assert.equal(pluckJsonObject(null), null);
});

test('normalizeExtractedItem accepts a well-formed item', () => {
  const result = normalizeExtractedItem({
    title: '  加个提取开关  ',
    project: ' 前端 ',
    createdAt: T0,
    completedAt: T1,
    evidence: '开关已经加好了',
  });
  assert.equal(result.ok, true);
  assert.equal(result.item.title, '加个提取开关');
  assert.equal(result.item.project, '前端');
  assert.equal(result.item.createdAt, T0);
  assert.equal(result.item.completedAt, T1);
});

test('normalizeExtractedItem keeps an unfinished item pending', () => {
  const result = normalizeExtractedItem({ title: '写文档', createdAt: T0, completedAt: null });
  assert.equal(result.ok, true);
  assert.equal(result.item.completedAt, null);
});

test('normalizeExtractedItem rejects rather than repairing', () => {
  assert.equal(normalizeExtractedItem({ title: '' }).reason, 'TITLE_EMPTY');
  assert.equal(normalizeExtractedItem({ title: 'x', createdAt: null }).reason, 'CREATED_AT_INVALID');
  // An unusable end time must NOT be demoted to "still pending".
  assert.equal(
    normalizeExtractedItem({ title: 'x', createdAt: T0, completedAt: 'bogus' }).reason,
    'COMPLETED_AT_INVALID',
  );
  assert.equal(
    normalizeExtractedItem({ title: 'x', createdAt: T1, completedAt: T0 }).reason,
    'COMPLETED_BEFORE_CREATED',
  );
  assert.equal(normalizeExtractedItem(null).reason, 'ITEM_NOT_OBJECT');
});

test('normalizeExtractedItem treats empty string as "not finished"', () => {
  const result = normalizeExtractedItem({ title: 'x', createdAt: T0, completedAt: '' });
  assert.equal(result.ok, true);
  assert.equal(result.item.completedAt, null);
});

test('parseExtractResponse: malformed reply writes nothing', () => {
  const result = parseExtractResponse('抱歉，我不能…');
  assert.equal(result.ok, false);
  assert.equal(result.code, 'EXTRACT_RESPONSE_INVALID');
  assert.ok(result.excerpt.length > 0);
});

test('parseExtractResponse: missing items array is a shape error', () => {
  const result = parseExtractResponse('{"other":[]}');
  assert.equal(result.ok, false);
  assert.equal(result.code, 'EXTRACT_RESPONSE_SHAPE');
});

test('parseExtractResponse: good items in, bad items out, order preserved', () => {
  const reply = JSON.stringify({
    items: [
      { title: '成立项一', createdAt: T0, completedAt: T1 },
      { title: '', createdAt: T0 },
      { title: '成立项二', createdAt: T1, completedAt: null },
      { title: '倒序项', createdAt: T1, completedAt: T0 },
    ],
  });
  const result = parseExtractResponse(reply);
  assert.equal(result.ok, true);
  assert.deepEqual(result.items.map((item) => item.title), ['成立项一', '成立项二']);
  assert.equal(result.rejected.length, 2);
  assert.equal(result.truncated, false);
});

test('parseExtractResponse caps items at MAX_EXTRACT_ITEMS', () => {
  const items = [];
  for (let index = 0; index < MAX_EXTRACT_ITEMS + 5; index += 1) {
    items.push({ title: `项 ${index}`, createdAt: T0, completedAt: null });
  }
  const result = parseExtractResponse(JSON.stringify({ items }));
  assert.equal(result.ok, true);
  assert.equal(result.items.length, MAX_EXTRACT_ITEMS);
  assert.equal(result.truncated, true);
});

test('parseExtractResponse accepts a bare array', () => {
  const result = parseExtractResponse(JSON.stringify([{ title: 'x', createdAt: T0 }]));
  assert.equal(result.ok, true);
  assert.equal(result.items.length, 1);
});

test('parseExtractResponse: empty items is a valid empty run', () => {
  const result = parseExtractResponse('{"items":[]}');
  assert.equal(result.ok, true);
  assert.deepEqual(result.items, []);
});

test('extractKey ignores case and spacing', () => {
  assert.equal(extractKey(' Add   Switch ', 'Frontend'), extractKey('add switch', 'frontend'));
});

test('dedupeExtractedItems: existing records win, first occurrence wins', () => {
  const existing = [{ title: '加开关', project: '前端' }];
  const items = [
    { title: '加开关', project: ' 前端 ', createdAt: T0, completedAt: null, evidence: '' },
    { title: '写文档', project: '', createdAt: T0, completedAt: null, evidence: '' },
    { title: '写文档', project: '', createdAt: T1, completedAt: null, evidence: '' },
  ];
  const result = dedupeExtractedItems(items, existing);
  assert.deepEqual(result.items.map((item) => item.title), ['写文档']);
  assert.equal(result.duplicates, 2);
});

test('dedupeExtractedItems tolerates junk input', () => {
  const result = dedupeExtractedItems([], null);
  assert.deepEqual(result.items, []);
  assert.equal(result.duplicates, 0);
});

test('resolveExtractModel: explicit provider/model wins', () => {
  const result = resolveExtractModel({ setting: 'openai/gpt-4o', selection: { provider: 'x', model: 'y' } });
  assert.deepEqual(result, { ok: true, provider: 'openai', model: 'gpt-4o', source: 'setting' });
});

test('resolveExtractModel: bare model id borrows the default provider', () => {
  const result = resolveExtractModel({ setting: 'gpt-4o', selection: { provider: 'openai', model: 'other' } });
  assert.deepEqual(result, { ok: true, provider: 'openai', model: 'gpt-4o', source: 'setting' });
});

test('resolveExtractModel: bare model id without a default provider is refused', () => {
  const result = resolveExtractModel({ setting: 'gpt-4o', selection: null });
  assert.equal(result.ok, false);
  assert.equal(result.code, 'EXTRACT_MODEL_AMBIGUOUS');
});

test('resolveExtractModel: empty setting follows the Host default', () => {
  const result = resolveExtractModel({ setting: '', selection: { provider: 'deepseek', model: 'deepseek-v4' } });
  assert.deepEqual(result, { ok: true, provider: 'deepseek', model: 'deepseek-v4', source: 'default' });
});

test('resolveExtractModel: no default is refused, never guessed', () => {
  for (const selection of [null, {}, { provider: 'deepseek' }, { model: 'm' }]) {
    const result = resolveExtractModel({ setting: '', selection });
    assert.equal(result.ok, false);
    assert.equal(result.code, 'MODEL_UNAVAILABLE');
  }
});

test('assembleStreamText joins only text deltas', () => {
  const text = assembleStreamText([
    { type: 'block-start', index: 0, blockType: 'text' },
    { type: 'text-delta', index: 0, text: '{"items":' },
    { type: 'reasoning-delta', index: 0, text: 'ignored' },
    { type: 'text-delta', index: 0, text: '[]}' },
  ]);
  assert.equal(text, '{"items":[]}');
  assert.equal(assembleStreamText(null), '');
});

test('breaker opens after the limit and closes on success', () => {
  const breaker = createExtractBreaker(2);
  assert.equal(breaker.allows(), true);
  assert.equal(breaker.fail(), false);
  assert.equal(breaker.fail(), true);
  assert.equal(breaker.allows(), false);
  breaker.succeed();
  assert.equal(breaker.allows(), true);
  assert.deepEqual(breaker.snapshot(), { failures: 0, open: false });
});

test('breaker limit falls back to the documented default', () => {
  const breaker = createExtractBreaker(0);
  for (let index = 0; index < AUTO_FAILURE_LIMIT - 1; index += 1) assert.equal(breaker.fail(), false);
  assert.equal(breaker.fail(), true);
});
