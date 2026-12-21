codexPlus.extension((ctx) => {
"use strict";
// icons.js
// 20 × 20. The first entry is the fallback. A zero width means a filled silhouette.
const ICONS = {
  main: [
    { id: 'cube', name: '立方体', en: 'Cube', width: 1.32,
      body: '<path d="M8.72 2.94a2.79 2.79 0 0 1 2.56 0l4.38 2.27a2.43 2.43 0 0 1 1.31 2.16v5.26a2.43 2.43 0 0 1-1.31 2.16l-4.38 2.27a2.79 2.79 0 0 1-2.56 0l-4.38-2.27a2.43 2.43 0 0 1-1.31-2.16V7.37a2.43 2.43 0 0 1 1.31-2.16ZM3.51 6.03 10 9.46l6.49-3.43M10 9.46v7.7"/>' },
    { id: 'arc', name: '弧形 C+', en: 'C+ arc', width: 1.45,
      body: '<path d="M12.62 4.19A6.79 6.79 0 1 0 12.62 15.81M10.9 10h6.96M14.38 6.52v6.96"/>' },
    { id: 'code', name: '代码括号', en: 'Code brackets', width: 1.4,
      body: '<path d="M6.08 4.75 2.3 9.18c-.43.5-.43 1.14 0 1.64l3.78 4.43M13.92 4.75l3.78 4.43c.43.5.43 1.14 0 1.64l-3.78 4.43M7.17 10h5.66M10 7.17v5.66"/>' },
    { id: 'cloud', name: '云朵', en: 'Cloud', width: 1.34,
      body: '<path d="M6.3 15.8a4.34 4.34 0 0 1-1.42-8.45 5.63 5.63 0 0 1 10.88.82 3.94 3.94 0 0 1-1.2 7.63ZM7.66 10.75h4.68M10 8.41v4.68"/>' },
    { id: 'panel', name: '双加面板', en: 'Plus panel', width: 1.32,
      body: '<path d="M2.2 10c0-4.82 1.49-6.19 6.52-6.19h2.56c5.03 0 6.52 1.37 6.52 6.19s-1.49 6.19-6.52 6.19H8.72C3.69 16.19 2.2 14.82 2.2 10ZM5.03 10h3.9M6.98 8.05v3.9M11.07 10h3.9M13.02 8.05v3.9"/>' },
    { id: 'clover', name: '四叶', en: 'Clover', width: 1.34,
      body: '<path d="M10 4.98C12.62.7 19.3 5.04 15.02 10 19.3 12.62 14.96 19.3 10 15.02 7.38 19.3.7 14.96 4.98 10 .7 7.38 5.04.7 10 4.98Z"/><path d="M10 7.58v4.84M7.58 10h4.84"/>' },
    { id: 'pages', name: '叠页', en: 'Stacked pages', width: 1.31,
      body: '<path d="M2.33 9.38a2.44 2.44 0 0 1 2.44-2.44h5.85a2.44 2.44 0 0 1 2.44 2.44v5.85a2.44 2.44 0 0 1-2.44 2.44H4.77a2.44 2.44 0 0 1-2.44-2.44ZM7.04 4.27a2.44 2.44 0 0 1 2.38-1.94h5.81a2.44 2.44 0 0 1 2.44 2.44v5.81a2.44 2.44 0 0 1-1.94 2.38M5.46 12.3h4.48M7.7 10.06v4.48"/>' },
    { id: 'compass', name: '罗盘', en: 'Compass', width: 1.32,
      body: '<circle cx="10" cy="10" r="7.26"/><path d="M13.47 6.53 11.5 11.5 6.53 13.47 8.5 8.5Z"/>' },
    { id: 'corner', name: '开口圆框', en: 'Open square', width: 1.34,
      body: '<path d="M8.4 3.17H5.83a2.66 2.66 0 0 0-2.66 2.66v8.34a2.66 2.66 0 0 0 2.66 2.66h8.34a2.66 2.66 0 0 0 2.66-2.66v-2.6"/><path d="M10.90 5.9h6.4M14.1 2.7v6.4"/>' },
    { id: 'terminal', name: '终端', en: 'Terminal', width: 1.34,
      body: '<rect x="2.58" y="3.67" width="14.84" height="12.66" rx="2.85"/><path d="M6.1 7.55 8.66 10 6.1 12.45M10.85 12.45h3.12"/>' },
    { id: 'double', name: '双加号', en: 'Double plus', width: 1.53,
      body: '<path d="M2.65 12.35h9.9M7.6 7.40v9.9"/><path d="M11.73 5.34h5.78M14.62 2.45v5.78"/>' },
    { id: 'spark', name: '星芒', en: 'Sparkle', width: 1.31,
      body: '<path d="M8.58 4.16c.18-.58.99-.58 1.17 0 1.26 4.1 1.69 4.54 5.8 5.8.57.18.57.99 0 1.17-4.11 1.26-4.54 1.7-5.8 5.8-.18.58-.99.58-1.17 0-1.26-4.1-1.7-4.54-5.8-5.8-.58-.18-.58-.99 0-1.17 4.1-1.26 4.54-1.7 5.8-5.8Z"/><path d="M13.65 4.38h3.94M15.62 2.41v3.94"/>' },
    { id: 'house', name: '实心屋', en: 'Solid house', width: 0,
      body: '<path d="M2.52 8.34 8.9 2.9Q10 1.98 11.1 2.9l6.38 5.44c.77.65.37 1.9-.67 1.9h-.68v5.63a1.45 1.45 0 0 1-1.45 1.45h-2.63v-4.88a.86.86 0 0 0-.86-.86H8.81a.86.86 0 0 0-.86.86v4.88H5.32a1.45 1.45 0 0 1-1.45-1.45v-5.63h-.68c-1.04 0-1.44-1.25-.67-1.9Z"/>' },
    { id: 'book', name: '翻书', en: 'Open book', width: 1.37,
      body: '<path d="M10 5.52Q6.9 3.29 2.42 4.07v11.11Q6.89 14.43 10 16.61q3.11-2.18 7.58-1.43V4.07Q13.1 3.29 10 5.52Zm0 0v11.09"/>' },
    { id: 'minimal', name: '极简屋顶', en: 'Minimal roof', width: 1.54,
      body: '<path d="M3.45 15.47V9.06L10 3.61l6.55 5.45v6.41"/>' },
    { id: 'original', name: '原生', en: 'Original', width: 1.5,
      body: '<path d="M10 2.5v15M2.5 10h15M4.58333 4.58333l10.83334 10.83334M15.41667 4.58333 4.58333 15.41667"/>' },
  ],
  tasks: [
    { id: 'check', name: '勾选框', en: 'Checkbox', width: 1.34,
      body: '<path d="M10.48 3.17H5.83a2.66 2.66 0 0 0-2.66 2.66v8.34a2.66 2.66 0 0 0 2.66 2.66h8.34a2.66 2.66 0 0 0 2.66-2.66v-4.54M7.05 9.46l2.83 2.83 7.05-7.13"/>' },
    { id: 'list', name: '清单', en: 'Checklist', width: 1.34,
      body: '<path d="M2.83 6.1 4.52 7.8 7.5 4.6M10.55 6.23h6.6M2.83 13.55l1.69 1.7 2.98-3.21M10.55 13.68h6.6"/>' },
    { id: 'stack', name: '叠卡', en: 'Stacked cards', width: 1.34,
      body: '<rect x="2.85" y="6.05" width="11.1" height="11.1" rx="2.4"/><path d="M6.54 2.85h7.86a2.75 2.75 0 0 1 2.75 2.75v7.86M5.78 11.6l1.92 1.89 3.39-3.67"/>' },
    { id: 'board', name: '圆角看板', en: 'Rounded board', width: 1.34,
      body: '<rect x="3.17" y="3.17" width="13.66" height="13.66" rx="2.67"/><path d="M6.55 6.55v5.21M10 6.55v2.76M13.45 6.55v6.9"/>' },
    { id: 'done', name: '实心完成', en: 'Done', width: 0,
      body: '<path d="M10 2.3a7.7 7.7 0 1 0 0 15.4 7.7 7.7 0 0 0 0-15.4ZM5.45 10.51a.95.95 0 0 1 1.34-1.34l2.13 2.13 4.35-4.57a.95.95 0 0 1 1.38 1.31l-5.02 5.28a.95.95 0 0 1-1.36.02Z"/>' },
    { id: 'calendar', name: '日程', en: 'Calendar', width: 1.37,
      body: '<rect x="2.9" y="4.26" width="14.2" height="12.88" rx="2.4"/><path d="M6.54 2.55v3.31m6.92-3.31v3.31M3.13 8.44h13.74M6.56 12.51h3.45"/>' },
    { id: 'flag', name: '旗标', en: 'Flag', width: 1.43,
      body: '<path d="M4.03 17.27V3.96c5.14-3.79 7.02 3.02 12.2-.57v8.11c-5.18 3.59-7.06-3.22-12.2.57"/>' },
    { id: 'timer', name: '计时器', en: 'Stopwatch', width: 1.38,
      body: '<circle cx="10" cy="11.13" r="6.33"/><path d="M7.87 2.03h4.26M10 2.03V4.8m4.6 1.9 1.66-1.66M10 11.13l2.32-2.66"/>' },
    { id: 'minimal', name: '极简勾', en: 'Minimal tick', width: 1.68,
      body: '<path d="M3.48 10.19 8.04 14.61 16.52 5.39"/>' },
    { id: 'original', name: '原生', en: 'Original', width: 1.5,
      body: '<rect x="2.5" y="2.5" width="15" height="15" rx="1.66667"/><path d="M6.66667 5.83333v5.83334M10 5.83333v3.33334M13.33333 5.83333v7.5"/>' },
  ],
  extensions: [
    { id: 'modules', name: '圆角模块', en: 'Rounded modules', width: 1.27,
      body: '<rect x="3.15" y="3.15" width="5.35" height="5.35" rx="1.38"/><rect x="3.15" y="11.5" width="5.35" height="5.35" rx="1.38"/><rect x="11.5" y="11.5" width="5.35" height="5.35" rx="1.38"/><rect x="11.96" y="3.15" width="4.94" height="4.94" rx="1.18" transform="rotate(45 14.43 5.62)"/>' },
    { id: 'puzzle', name: '拼图', en: 'Puzzle', width: 1.29,
      body: '<path d="M3.1 6.95a2 2 0 0 1 2-2h2.2a2.42 2.42 0 1 1 4.68 0h1.22a2 2 0 0 1 2 2v1.03a2.42 2.42 0 1 1 0 4.68v2.27a2 2 0 0 1-2 2h-1.64a2.28 2.28 0 1 0-4.48 0H5.1a2 2 0 0 1-2-2v-1.79a2.28 2.28 0 1 0 0-4.48Z"/>' },
    { id: 'layers', name: '图层', en: 'Layers', width: 1.34,
      body: '<path d="M9.04 3.04a2.22 2.22 0 0 1 1.92 0l6.08 3.08a.86.86 0 0 1 0 1.53l-6.08 3.08a2.22 2.22 0 0 1-1.92 0L2.96 7.65a.86.86 0 0 1 0-1.53zM2.88 10.44 9 13.56a2.22 2.22 0 0 0 2 0l6.12-3.12M2.88 13.56 9 16.68a2.22 2.22 0 0 0 2 0l6.12-3.12"/>' },
    { id: 'add', name: '添加模块', en: 'Add module', width: 1.3,
      body: '<rect x="3.15" y="3.15" width="5.35" height="5.35" rx="1.38"/><rect x="3.15" y="11.5" width="5.35" height="5.35" rx="1.38"/><rect x="11.5" y="11.5" width="5.35" height="5.35" rx="1.38"/><path d="M11.54 5.82h5.26M14.17 3.19v5.26"/>' },
    { id: 'shapes', name: '几何组合', en: 'Solid shapes', width: 0,
      body: '<path d="M9.25 2.52a.88.88 0 0 1 1.5 0l3.23 5.59a.78.78 0 0 1-.67 1.17H6.69a.78.78 0 0 1-.67-1.17Z"/><rect x="2.63" y="11.16" width="6.14" height="6.14" rx="1.1"/><circle cx="14.12" cy="14.23" r="3.25"/>' },
    { id: 'plug', name: '插头', en: 'Plug', width: 1.43,
      body: '<path d="M7.02 2.39v4.64m5.96-4.64v4.64M4.65 7.03h10.7v2.09a5.35 5.35 0 0 1-10.7 0ZM10 14.47v3.14"/>' },
    { id: 'nodes', name: '节点', en: 'Connections', width: 1.35,
      body: '<circle cx="5.07" cy="10" r="2.53"/><circle cx="14.94" cy="5" r="2.46"/><circle cx="14.94" cy="15" r="2.46"/><path d="M7.32 8.86 12.75 6.11M7.32 11.14l5.43 2.75"/>' },
    { id: 'sliders', name: '调节杆', en: 'Sliders', width: 1.38,
      body: '<circle cx="7.33" cy="6.1" r="2.44"/><circle cx="12.67" cy="13.9" r="2.44"/><path d="M2.58 6.1h2.31m4.88 0h7.65M2.58 13.9h7.65m4.88 0h2.31"/>' },
    { id: 'minimal', name: '极简加号', en: 'Minimal plus', width: 1.56,
      body: '<path d="M3.69 10h12.62M10 3.69v12.62"/>' },
    // Keep the native compound path at 1x. Trace its centerlines for other weights.
    { id: 'original', name: '原生', en: 'Original', width: 1.14,
      body: '<path d="M9.43 18.18V4.13c0-.65-.52-1.14-1.17-1.14H2.99c-.65 0-1.17.49-1.17 1.14v12.88c0 .65.52 1.17 1.17 1.17h12.89c.65 0 1.13-.52 1.13-1.17v-5.27c0-.65-.48-1.17-1.13-1.17H1.82"/><rect x="10.365" y="2.765" width="6.86" height="6.86" rx="1.16" transform="rotate(45 13.795 6.195)"/>',
      normalFill: '<path d="M18.75 6.1875 Q18.75 5.4625 18.2875 4.9875 L15.0125 1.7125 Q14.5375 1.25 13.8125 1.25 Q13.075 1.25 12.6 1.7125 L10 4.325 L10 4.125 Q10 3.3875 9.5 2.8875 Q9 2.3875 8.2625 2.3875 L2.9875 2.3875 Q2.25 2.3875 1.75 2.8875 Q1.25 3.3875 1.25 4.125 L1.25 17.0125 Q1.25 17.75 1.75 18.25 Q2.25 18.75 2.9875 18.75 L15.875 18.75 Q16.55 18.75 17.075 18.25 Q17.6125 17.75 17.6125 17.0125 L17.6125 11.7375 Q17.6125 11 17.075 10.5 Q16.55 10 15.875 10 L15.675 10 L18.2875 7.4 Q18.75 6.925 18.75 6.1875 Z M2.9875 3.5875 L8.2625 3.5875 Q8.4625 3.5875 8.6625 3.75 Q8.8625 3.925 8.8625 4.125 L8.8625 10 L2.3875 10 L2.3875 4.125 Q2.3875 3.925 2.55 3.75 Q2.725 3.5875 2.9875 3.5875 Z M2.3875 17.0125 L2.3875 11.1375 L8.8625 11.1375 L8.8625 17.6125 L2.9875 17.6125 Q2.725 17.6125 2.55 17.45 Q2.3875 17.275 2.3875 17.0125 Z M16.4125 11.7375 L16.4125 17.0125 Q16.4125 17.275 16.25 17.45 Q16.075 17.6125 15.875 17.6125 L10 17.6125 L10 11.1375 L15.875 11.1375 Q16.075 11.1375 16.25 11.3375 Q16.4125 11.5375 16.4125 11.7375 Z M10 10 L10 8.0625 L11.9375 10 Z M17.4125 6.5875 L14.2125 9.8 Q14.0125 10 13.775 10 Q13.5375 10 13.4125 9.8 L10.1375 6.5875 Q10 6.3875 10 6.1625 Q10 5.925 10.1375 5.7875 L13.4125 2.525 Q13.5375 2.3875 13.775 2.3875 Q14.0125 2.3875 14.2125 2.525 L17.4125 5.7875 Q17.6125 5.925 17.6125 6.1625 Q17.6125 6.3875 17.4125 6.5875 Z"/>' },
  ],
};

// A lexical binding also keeps the function off window in a standalone iframe script.
const iconSvg = function iconSvg(group, id, weight = 'normal') {
  const choices = group === 'tasks' || group === 'extensions' ? ICONS[group] : ICONS.main;
  const icon = choices.find(option => option.id === id) || choices[0];
  const factor = weight === 'thin' ? 0.82 : weight === 'bold' ? 1.24 : 1;
  const fill = factor === 1 && icon.normalFill;
  const width = fill ? 0 : Math.round(icon.width * factor * 1000) / 1000;
  const paint = width
    ? 'fill="none" stroke="currentColor" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"'
    : 'fill="currentColor" fill-rule="evenodd" stroke="none"';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" ' + paint + '>' + (fill || icon.body) + '</svg>';
};

// model.js
// Shared by the desktop renderer and the isolated manager page.
const APP_KEY = 'user:hide-codexpp-sidebar-remix';
const SYSTEM = /mac/i.test(navigator.userAgentData?.platform || navigator.platform || navigator.userAgent) ? 'mac' : 'windows';
const SYSTEMS = ['windows','mac'];
const GROUPS = ['main','tasks','extensions'];
const ENTRIES = [...GROUPS, 'recommendations'];
const PRESETS = ['native','refined','compact','focus'];
const RUNNING_GROUP_DEFAULTS = {
  sidebarRunningGroup:true, sidebarRunningGroupKeepUnread:true, sidebarRunningGroupKeepRead:true
};
const RUNNING_GROUP_FIELDS = Object.keys(RUNNING_GROUP_DEFAULTS);
const MODES = ['rows','one','auto','focus'];
const VISIBILITY = ['show','more','hidden'];
const DENSITY = ['tight','regular','loose'];
const MARKS = ['native','color','simple'];
const WEIGHTS = ['thin','normal','bold'];
const SIZES = ['system','small','medium','large'];
const COLORS = ['system','accent','custom'];
const SIZE_PX = { small:14, medium:16, large:19 };
const HEIGHT = {tight:28, regular:30, loose:36};
const ZH = /^zh\b/i.test(document.documentElement.lang || navigator.language);
const tr = (zh,en) => ZH ? zh : en;
const names = {
  main:'Codex++', tasks:tr('任务面板','Tasks'), extensions:tr('拓展','Extensions'),
  recommendations:tr('推荐内容','Recommended')
};
const labels = {
  native:tr('原生','Native'), refined:tr('精致','Refined'), compact:tr('紧凑','Compact'), focus:tr('专注','Focus'),
  rows:tr('多行','Rows'), one:tr('一行','One row'), auto:tr('自动','Auto'),
  tight:tr('紧凑','Tight'), regular:tr('标准','Regular'), loose:tr('宽松','Roomy'),
  show:tr('常驻','Show'), more:tr('收纳','In more'), hidden:tr('隐藏','Hide'),
  color:tr('彩色','Color'),simple:tr('简约','Simple'),system:tr('跟随系统','System'),
  thin:tr('纤细','Thin'),normal:tr('标准','Regular'),bold:tr('加粗','Bold'),
  small:tr('小','S'),medium:tr('中','M'),large:tr('大','L'),
  accent:tr('强调色','Accent'),custom:tr('自定义','Custom'),
  windows:'Windows',mac:'Mac'
};
const shortcutText = SYSTEM === 'mac' ? '⌘ ⇧ J' : 'Ctrl + Shift + J';
const clone = value => JSON.parse(JSON.stringify(value));
const pairs = (keys, fn) => Object.fromEntries(keys.map(k => [k,fn(k)]));
const equal = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const isObject = x => x !== null && typeof x === 'object' && !Array.isArray(x);
function escapeText(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
}
function fallbackJSON(raw, fallback) {
  try { return JSON.parse(raw); } catch { return fallback; }
}
function appearancePreset(name) {
  const focus=name==='focus', native=name==='native', compact=name==='compact';
  return {
    layout:focus ? 'focus' : compact ? 'one' : 'rows',
    density:compact || focus ? 'tight' : 'regular',
    marks:native ? 'native' : focus ? 'simple' : 'color',
    order:[...ENTRIES], aliases:pairs(ENTRIES, () => ''),
    visibility:{main:'show',tasks:focus?'more':'show',extensions:focus?'more':'show',
      recommendations:native ? 'show' : compact ? 'more' : 'hidden'},
    connectedDot:!native, customIcons:!native,
    icons:pairs(GROUPS, k => focus ? 'minimal' : ICONS[k][0].id),
    weight:'normal', size:'system', ink:'system', color:'#3469d8'
  };
}
function preset(name='compact') {
  return {...appearancePreset(name),...RUNNING_GROUP_DEFAULTS};
}
function presetOf(p) {
  const appearance={...p};
  for (const k of RUNNING_GROUP_FIELDS) delete appearance[k];
  return PRESETS.find(id => equal(appearance,appearancePreset(id))) || 'custom';
}
function cleanName(s) {
  return Array.from(String(s).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff]/gu,'').trim()).slice(0,24).join('');
}
function requireShape(ok) {
  if (!ok) throw Error(tr('配置无效或版本不兼容，未应用更改','Invalid or incompatible settings. No changes applied.'));
}
function onlyKeys(o, keys, partial=false) {
  requireShape(isObject(o) && Object.keys(o).every(k=>keys.includes(k)) &&
    (partial || Object.keys(o).length===keys.length));
}
// Always rebuild a whitelist. Neither exported files nor backups include host state.
function profile(raw) {
  const p = preset();
  // Older v1 profiles omit the entire group. A partial group is invalid.
  if (isObject(raw) && RUNNING_GROUP_FIELDS.every(k=>!Object.hasOwn(raw,k))) {
    raw={...raw,...RUNNING_GROUP_DEFAULTS};
  }
  onlyKeys(raw,Object.keys(p));
  const choices = {layout:MODES,density:DENSITY,marks:MARKS,weight:WEIGHTS,size:SIZES,ink:COLORS};
  for (const [k,options] of Object.entries(choices)) {
    requireShape(options.includes(raw[k])); p[k]=raw[k];
  }
  requireShape(Array.isArray(raw.order) && raw.order.length===ENTRIES.length &&
    ENTRIES.every(k=>raw.order.includes(k)));
  p.order=raw.order.slice();
  onlyKeys(raw.aliases,ENTRIES); onlyKeys(raw.visibility,ENTRIES); onlyKeys(raw.icons,GROUPS);
  for (const k of ENTRIES) {
    requireShape(typeof raw.aliases[k]==='string' && cleanName(raw.aliases[k])===raw.aliases[k]);
    requireShape(VISIBILITY.includes(raw.visibility[k]));
    p.aliases[k]=raw.aliases[k]; p.visibility[k]=raw.visibility[k];
  }
  for (const k of GROUPS) {
    requireShape(ICONS[k].some(a=>a.id===raw.icons[k])); p.icons[k]=raw.icons[k];
  }
  for (const k of ['connectedDot','customIcons',...RUNNING_GROUP_FIELDS]) {
    requireShape(typeof raw[k]==='boolean'); p[k]=raw[k];
  }
  requireShape(typeof raw.color==='string' && /^#[a-f0-9]{6}$/i.test(raw.color));
  p.color=raw.color;
  return p;
}
function parsePrefs(raw) {
  requireShape(typeof raw==='string' && new TextEncoder().encode(raw).length<=32768);
  const envelope=fallbackJSON(raw,null);
  onlyKeys(envelope,['type','version','profiles']);
  requireShape(envelope.type==='codexpp-sidebar' && envelope.version===1);
  onlyKeys(envelope.profiles,SYSTEMS,true);
  const systems=SYSTEMS.filter(s=>Object.hasOwn(envelope.profiles,s));
  requireShape(systems.length>0);
  return pairs(systems, s=>profile(envelope.profiles[s]));
}
function pack(profiles,systems=SYSTEMS) {
  return JSON.stringify({type:'codexpp-sidebar',version:1,profiles:pairs(systems,s=>profile(profiles[s]))});
}
function readState(cfg={}) {
  const profiles=pairs(SYSTEMS,()=>preset());
  let imported=false, invalid=false;
  if (cfg.profiles) {
    try { Object.assign(profiles,parsePrefs(cfg.profiles)); imported=true; }
    catch { invalid=true; }
  }
  // Migrate v0.3 booleans, and continue honoring the six original MCP switches.
  const p=profiles[SYSTEM];
  if (!imported || cfg.device===SYSTEM) {
    for (const k of ENTRIES) {
      if (cfg[k]===true) p.visibility[k]='hidden';
      else if (cfg[k]===false && p.visibility[k]==='hidden') p.visibility[k]='show';
    }
    for (const k of ['connectedDot','customIcons']) if (typeof cfg[k]==='boolean') p[k]=cfg[k];
  }
  return {profiles,history:cleanHistory(fallbackJSON(cfg.history,[])),invalid};
}
function cleanHistory(list) {
  const history=[];
  if (Array.isArray(list)) for(const item of list) {
    if(history.length>=6)break;
    try {
      if (!Number.isSafeInteger(item.at) || item.at<0 || item.at>8640000000000000) continue;
      const snapshot=parsePrefs(item.data);
      if (SYSTEMS.every(s=>snapshot[s])) history.push({at:item.at,data:pack(snapshot)});
    } catch { /* Ignore a broken backup without affecting the active layout. */ }
  }
  return history;
}
function serializeState({profiles,history}) {
  const p=profiles[SYSTEM];
  return {
    ...pairs(ENTRIES,k=>p.visibility[k]==='hidden'),connectedDot:p.connectedDot,customIcons:p.customIcons,
    device:SYSTEM, profiles:pack(profiles), history:JSON.stringify(cleanHistory(history))
  };
}
function backup(history,previous,now=Date.now()) {
  const data=pack(previous);
  return [{at:now,data},...history.filter(h=>h.data!==data)].slice(0,6);
}
function tagFor(p,key) { return p.aliases[key] || names[key]; }
function paintFor(p) {
  return !p.customIcons || p.ink==='system' ? 'currentColor' :
    p.ink==='accent' ? 'var(--codex-plus-accent, var(--color-token-text-accent, #3982dc))' : p.color;
}
function getLayout(p,width,peek=false,available=ENTRIES) {
  const all=p.order.filter(k=>available.includes(k));
  const one=!peek && (p.layout==='one'||p.layout==='focus'||(p.layout==='auto' && width<260));
  let shown=peek ? all : all.filter(k=>p.visibility[k]==='show');
  if (!peek && p.layout==='focus') shown=shown.slice(0,1);
  if (one) shown=shown.slice(0,Math.max(0,Math.floor(width/28)-1));
  const tucked=all.filter(k=>!shown.includes(k) && p.visibility[k]!=='hidden');
  const more=one || tucked.length>0 || shown.length===0 || peek;
  const text=!one || width>=98+shown.length*28;
  return {one,shown,tucked,more,text};
}
function glyph(p,k) {
  if (k==='recommendations') return '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"><path d="M10 16.7 3.92 10.6C.1 6.5 5.55 1.4 9.12 4.84L10 5.7l.88-.86c3.57-3.44 9.02 1.66 5.2 5.76Z"/></svg>';
  return iconSvg(k,p.customIcons?p.icons[k]:'original',p.customIcons?p.weight:'normal');
}
const moreSvg='<svg viewBox="0 0 20 20" fill="currentColor"><circle cx="4" cy="10" r="1.25"/><circle cx="10" cy="10" r="1.25"/><circle cx="16" cy="10" r="1.25"/></svg>';

const PANEL_CSS = `
:host{display:block;min-width:0;max-width:100%;font:13px/1.52 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --tx:var(--color-token-text-primary,CanvasText);--muted:color-mix(in srgb,var(--tx) 63%,transparent);--line:color-mix(in srgb,var(--tx) 12%,transparent);
  --subtle:color-mix(in srgb,var(--tx) 4.5%,transparent);--hover:color-mix(in srgb,var(--tx) 7%,transparent);
  --blue:light-dark(#006dd5,#62acff);--tint:color-mix(in srgb,var(--blue) 9%,transparent);--on:light-dark(#fff,#383838);
  color:var(--tx);text-align:start;user-select:text;-webkit-app-region:no-drag;
}
*{box-sizing:border-box}
button,input,select,textarea {font:inherit;color:inherit;min-width:0;max-width:100%;border:1px solid var(--line);background:transparent;border-radius:8px;padding:5px 9px}
input,select,textarea {user-select:text}
input:focus-visible,select:focus-visible,textarea:focus-visible,button:focus-visible,summary:focus-visible,[draggable]:focus-visible {outline:2px solid var(--blue);outline-offset:1px}
button,select,summary {cursor:pointer} button{user-select:none;line-height:1.35;min-height:30px;transition:background .12s,border-color .12s}
button:hover:not(:disabled){background:var(--hover)}
button:disabled{opacity:.46;cursor:default}
button.primary,button.primary:hover:not(:disabled) {background:var(--tx);color:Canvas;border-color:var(--tx);font-weight:550}
button.link{background:none;border:0;color:var(--blue);padding:4px}
button[aria-pressed="true"]{background:var(--tint);border-color:var(--blue);color:var(--blue)}
button[role="switch"]{width:32px;height:19px;min-height:19px;flex:none;border-radius:20px;border:none;background:color-mix(in srgb,var(--tx) 18%,transparent);padding:2px;display:flex;align-items:center}
button[role="switch"][aria-checked=true]{background:var(--blue)}
button[role="switch"]:after{content:'';width:15px;height:15px;border-radius:50%;background:white;box-shadow:0 1px 2px #0002}
button[role="switch"][aria-checked=true]:after{margin-inline-start:auto}
button svg, .icon svg{display:block;pointer-events:none;width:100%;height:100%}
summary{font-weight:550;padding:10px 0}
h3,p{margin:0}
h3{font-size:13px;font-weight:600}
small,p,.muted,.status{font-size:12px;color:var(--muted);overflow-wrap:anywhere}
strong,b{font-weight:600}
label{min-width:0}
.wrap{container:cc / inline-size;max-width:860px;margin:0 auto;padding:2px 1px 10px}
.top,.bar,.setting,.title,.files,.actions,.tabs,.chips,.previewrow,.tile,.tools {display:flex;align-items:center;gap:8px;min-width:0}
.top,.bar,.setting,.title{justify-content:space-between;flex-wrap:wrap}
.top {margin-bottom:12px}
.bar{border-bottom:1px solid var(--line);margin:13px 0 16px}
.tabs{gap:18px}
.tabs button{border:0;border-radius:0;font-weight:500;color:var(--muted);padding:6px 0 9px;position:relative;background:none!important}
.tabs button[aria-pressed=true]{color:inherit;font-weight:600}
.tabs button[aria-pressed=true]:after{content:'';height:2px;position:absolute;inset:auto 0 -1px;background:var(--tx)}
.chips {gap:2px;background:var(--subtle);border-radius:9px;padding:3px;max-width:100%;flex-wrap:wrap}
.chips button{background:transparent;border:0;padding:4px 11px;flex:auto;min-height:25px;font-size:12px;color:var(--muted);white-space:nowrap;border-radius:7px}
.chips button[aria-pressed=true]{color:inherit;background:var(--on);box-shadow:0 1px 3px #0002;font-weight:550}
section{padding:14px 0;border-bottom:1px solid var(--line);display:grid;gap:11px;grid-template-columns:minmax(0,1fr)}
section:first-child{padding-top:0}
section:last-child{border-bottom:0}
.setting{min-height:28px}
.setting > div:first-child{flex:1;min-width:70px}
.setting p{margin-top:2px}
.running-group .setting{flex-wrap:nowrap}
.running-group .setting > div:first-child{min-width:0;overflow-wrap:anywhere}
.running-options{background:var(--subtle);border-radius:9px;padding:10px 12px}
.running-options .setting + .setting{border-top:1px solid var(--line);margin-top:10px;padding-top:10px}
.presets {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
.preset{display:grid;gap:6px;justify-items:center;min-width:0;text-align:center;padding:10px 3px 8px;border-radius:10px}
.preset > svg{width:49px;height:29px}
.preset b{font-size:12px}
.preview{background:var(--subtle);border-radius:11px;padding:10px 12px}
.preview>.title{font-size:11px;color:var(--muted);margin-bottom:6px}
.previewrow{width:min(100%,310px);font-size:13px;padding-inline:5px;min-height:var(--rh);gap:8px;margin:0 auto}
.previewrow.multi{gap:0}
.previewrow .part{display:flex;align-items:center;gap:8px;min-width:0;position:relative;flex:none;justify-content:center;width:28px}
.previewrow .part.first{flex:1;justify-content:flex-start;width:auto}
.previewrow .part span:last-child:not(.icon){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.previewrow .icon{width:var(--sz);height:var(--sz);display:block;flex:none}
.previewrow button{width:28px;height:26px;min-height:0;border:none;flex:none;padding:5px 6px}
.previewrow i{position:absolute;top:-1px;left:calc(var(--sz) - 3px);width:6px;height:6px;border-radius:50%;background:#169c5a}
.preview .fold{font-size:12px;color:var(--muted);margin:6px 0 0;display:flex;gap:10px;flex-wrap:wrap;overflow-wrap:anywhere}
.entry{display:grid;grid-template-columns:18px 18px minmax(58px,1fr) minmax(80px,auto) auto;gap:8px;align-items:center;position:relative}
.entry .icon{width:18px;height:18px}
.entry input{width:100%;padding:5px 7px}
.entry select{padding:5px}
.entry .grip{cursor:grab;color:var(--muted);display:grid;place-items:center;padding:7px 1px}
.grip svg{width:13px;height:16px}
.entry.drag{opacity:.45}
.entry.before:before,.entry.after:after{content:'';height:2px;background:var(--blue);position:absolute;left:1px;right:1px;top:-6px}
.entry.after:after{top:auto;bottom:-6px}
.tools {gap:0}
.tools button{width:23px;padding:3px;min-height:26px;border:0}
.tools svg{width:14px;height:14px}
.iconlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(65px,1fr));gap:6px;align-items:stretch}
.tile{flex-direction:column;gap:7px;justify-content:center;min-height:65px;padding:9px 2px 7px;line-height:1.25;border-color:transparent;border-radius:10px}
.tile:hover:not(:disabled){background:var(--subtle)}
.tile svg{width:23px;height:23px;flex:none}
.tile span{font-size:11px;max-width:100%;overflow-wrap:anywhere}
.tile[aria-pressed=true]{background:var(--tint);border-color:color-mix(in srgb,var(--blue) 65%,transparent)}
.swatch{width:24px;height:24px;border-radius:50%;padding:0;min-height:24px;background:var(--c)!important;position:relative;border:2px solid transparent}
.swatch[aria-pressed=true]{outline:1px solid var(--c);border-color:Canvas}
input[type=color]{padding:1px 2px;width:34px;height:26px}
.actions,.files{flex-wrap:wrap}
.files input{max-width:100%}
textarea{width:100%;min-height:76px;resize:vertical;overflow-wrap:anywhere;font:12px/1.4 ui-monospace,monospace}
.data{width:100%;font:12px/1.5 ui-monospace,monospace}
.cloud{display:grid;grid-template-columns:minmax(0,1fr);gap:9px}
.cloud label, .confirm{display:grid;gap:5px}
.confirm{padding:12px;border:1px solid var(--line);border-radius:10px;background:var(--subtle)}
.confirm p{color:inherit}
.status[data-error],.danger{color:light-dark(#b53228,#ff9085)}
.status{font-size:11px;padding:2px 0 8px;min-height:21px;max-width:100%}
.bottom{border-top:1px solid var(--line);padding:11px 0 0;margin-top:2px}
[hidden]{display:none!important}
@container cc (max-width:420px) {
  .entry{gap:5px;grid-template-columns:14px 16px minmax(35px,1fr) auto auto}
  .entry select,.entry input{font-size:12px;padding:4px 3px}
  .chips button{padding-inline:8px}
  .tools button{width:20px}
  .tabs{gap:13px}
  .preview{padding:8px}
  .preset svg{width:41px;height:25px}
  .setting .chips{max-width:100%}
}
@container cc (max-width:300px) {
  .running-options{padding-inline:8px}
  .presets{grid-template-columns:1fr 1fr}
  .entry{grid-template-columns:12px 15px minmax(38px,1fr) auto}
  .tools{grid-column:3/-1;justify-content:flex-end}
  .chips button{padding-inline:5px}
}
@media(prefers-reduced-motion:reduce){button{transition:none}}
`;

// view.js
const chip=(field,id,checked,label=labels[id],extra='')=>`<button type="button" data-do="${field}" data-id="${id}" aria-pressed="${checked}" ${extra}>${label}</button>`;
function choices(field,options,selected,title) {
  return `<div class="chips" role="group" aria-label="${title}">${options.map(id=>chip(field,id,id===selected)).join('')}</div>`;
}
function toggle(field,on,title,desc='') {
  const descId=field+'-description';
  const detail=desc?`<p id="${descId}">${desc}</p>`:'';
  const describedBy=desc?` aria-describedby="${descId}"`:'';
  return `<div class="setting"><div>${title}${detail}</div>
    <button type="button" role="switch" aria-label="${title}"${describedBy} aria-checked="${on}" data-do="${field}"></button></div>`;
}
function runningGroupForm(p) {
  const title=tr('侧栏进行中会话监控分组','Sidebar running conversations group');
  return `<section class="running-group">
    ${toggle('sidebarRunningGroup',p.sidebarRunningGroup,title,
      tr('在侧栏顶部置顶展示运行中会话、子任务与等待确认提醒，空闲自动隐藏。','Pin active chats, subagents, and approval alerts at the top of the sidebar; hides when idle.'))}
    ${p.sidebarRunningGroup?`<div class="running-options" role="group" aria-label="${title}">
      ${toggle('sidebarRunningGroupKeepUnread',p.sidebarRunningGroupKeepUnread,
        tr('在顶部分组保留未读会话','Keep unread chats in top group'),
        tr('后台完成后尚未查看的会话，以及手动标为未读的会话，都会留在顶部。','Keep unread results and chats you mark as unread at the top.'))}
      ${toggle('sidebarRunningGroupKeepRead',p.sidebarRunningGroupKeepRead,
        tr('在顶部分组保留已查看会话','Keep read chats in top group'),
        tr('查看后标题变灰，仍留在顶部。点「×」移除一条，或点「清空已读」批量移除。','Read chats stay at the top in grey. Use × to dismiss one or Clear read to remove all read chats.'))}
    </div>`:''}
  </section>`;
}
function fieldRow(p,field,values,title) {
  return `<div class="setting"><span>${title}</span>${choices(field,values,p[field],title)}</div>`;
}
function presetIcon(name) {
  const count={native:4,refined:3,compact:1,focus:1}[name];
  const row=(x,y,w,h,a)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="currentColor" opacity="${a}"/>`;
  let body='';
  for(let i=0;i<count;i++){
    const y=14-(count-1)*3.6+i*7.2;
    body+=row(3,y-2.3,4.6,4.6,1)+row(11,y-1.45,i%2?17:22,2.9,.55);
    if (name==='compact')body+=row(37,y-2,4,4,1)+row(44,y-2,4,4,1);
    if (name==='focus')for (let j=0;j<3;j++)body+=row(38+j*4,y-1,2,2,.8);
  }
  return '<svg aria-hidden="true" viewBox="0 0 52 28">'+body+'</svg>';
}
function previewHtml(p,width,opened) {
  const {shown,tucked,one,text,more}=getLayout(p,width);
  const size=p.customIcons?SIZE_PX[p.size]||16:16;
  const ellipsis=`<button data-do="fold" aria-expanded="${opened}" title="${tr('预览收纳内容','Preview tucked items')}" aria-label="${tr('更多','More')}">${moreSvg}</button>`;
  const part=(k,i)=>{
    const lead=(!one||i===0&&text);
    const label=escapeText(tagFor(p,k));
    return `<span class="part ${lead?'first':''}" title="${label}"><span class="icon" style="color:${k==='recommendations'?'inherit':paintFor(p)}">${glyph(p,k)}</span>${k==='main'&&!p.connectedDot?'<i></i>':''}${lead?'<span>'+label+'</span>':''}</span>`;
  };
  let content=one||!shown.length ? `<div class="previewrow multi">${shown.map(part).join('')}${more?ellipsis:''}</div>` :
    shown.map((k,i)=>`<div class="previewrow">${part(k,i)}${more&&!i?ellipsis:''}</div>`).join('');
  if(opened&&more)content+=`<div class="fold">${tucked.map(k=>'<span>'+escapeText(tagFor(p,k))+'</span>').join('')||tr('暂无收纳入口','No tucked items')}</div>`;
  return `<div class="title"><span>${tr('侧栏预览','Preview')} · ${labels[presetOf(p)]}</span><span>${one?labels.one:labels.rows}${tucked.length?' · '+labels.more+' '+tucked.length:''}</span></div><div style="--sz:${size}px;--rh:${HEIGHT[p.density]}px">${content}</div>`;
}
function layoutForm(p) {
  const selected=presetOf(p);
  const grip='<svg viewBox="0 0 12 16" fill="currentColor" aria-hidden="true">'+[3,8,13].map(y=>[3.5,8.5].map(x=>'<circle cx="'+x+'" cy="'+y+'" r="1.2"/>').join('')).join('')+'</svg>';
  const arrow=down=>'<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="'+(down?'M4 6l4 4 4-4':'M4 10l4-4 4 4')+'"/></svg>';
  const entries=p.order.map((k,i)=>{
    const name=names[k];
    const move=(down)=>`<button data-do="${down?'down':'up'}" data-id="${k}" aria-label="${down?tr('下移','Move down'):tr('上移','Move up')} ${name}" ${down?i===3?'disabled':'':i===0?'disabled':''}>${arrow(down)}</button>`;
    return `<div class="entry" data-row="${k}">
      <span class="grip" draggable="true" title="${tr('拖动排序','Drag to reorder')}">${grip}</span>
      <span class="icon" style="color:${k==='recommendations'?'inherit':paintFor(p)}" title="${name}">${glyph(p,k)}</span>
      <input data-name="${k}" aria-label="${name} ${tr('名称','name')}" value="${escapeText(p.aliases[k])}" placeholder="${name}" maxlength="48" autocomplete="off" spellcheck="false">
      <select data-vis="${k}" aria-label="${name} ${tr('位置','placement')}">${VISIBILITY.map(id=>`<option value="${id}" ${id===p.visibility[k]?'selected':''}>${labels[id]}</option>`).join('')}</select>
      <div class="tools">${move(false)}${move(true)}</div>
    </div>`;
  }).join('');
  const desc={
    native:tr('还原四个入口、原图标和正常连接绿点','Four native entries and the green status dot'),
    refined:tr('保留三行图标，隐藏正常绿点和推荐内容','Three rows, with the green dot and recommendations hidden'),
    compact:tr('常用入口合并为一行，推荐内容放入「更多」','One row, with recommendations in More'),
    focus:tr('仅保留首个常驻入口，其余常驻入口自动收纳','Only the first pinned item stays visible. The rest move to More.'),
    custom:tr('已自定义。选择预设会重设当前平台的名称、顺序和外观','A preset replaces names, order and appearance for this platform')
  }[selected];
  return `<section>
    <div class="title"><h3>${tr('布局预设','Presets')}</h3><button class="link" data-do="reset">${tr('恢复默认','Reset defaults')}</button></div>
    <div class="presets">${PRESETS.map(id=>chip('preset',id,selected===id,presetIcon(id)+'<b>'+labels[id]+'</b>','class="preset"')).join('')}</div>
    <p>${desc}</p>
  </section><section>
    ${fieldRow(p,'layout',MODES,tr('排列','Layout'))}
    ${p.layout==='auto'?'<p>'+tr('可用宽度小于 260 px 时合并为一行，宽度恢复后自动展开','Switches to one row below 260 px of available width')+'</p>':''}
    ${p.layout==='focus'&&selected!=='focus'?'<p>'+tr('仅首个常驻入口保留在外，其余入口自动收纳','Only the first pinned item stays visible')+'</p>':''}
    ${fieldRow(p,'density',DENSITY,tr('间距','Density'))}
    ${fieldRow(p,'marks',MARKS,tr('项目标识','Project marks'))}
    ${toggle('connectedDot',p.connectedDot,tr('隐藏正常连接绿点','Hide green connection dot'),tr('检查中、降级或断开时仍显示提醒','Keep checking, degraded and disconnected alerts'))}
  </section>
  ${runningGroupForm(p)}
  <section>
    <h3>${tr('入口与顺序','Entries and order')}</h3>
    <p>${tr('拖动左侧手柄排序。输入新名称，留空即可还原','Drag the handles to reorder. Clear a name to restore it.')}</p>
    ${entries}
    <p>${tr('收纳后可从「…」打开。隐藏后可按 ','Tucked items appear under “…”. To reveal all for 12 seconds, press ')}<b>${shortcutText}</b>${tr(' 临时展开 12 秒，Esc 收起','. Esc collapses them.')}</p>
  </section>`;
}
function iconsForm(p,group) {
  const swatches=['#3469d8','#8154c9','#bb3b74','#b45619','#16836b','#435572'];
  return `<section>
    ${toggle('customIcons',p.customIcons,tr('自定义侧栏图标','Use custom icons'),tr('关闭后保留搭配并显示原图标','Turn off to show native icons and keep your choices'))}
    <div class="chips">${GROUPS.map(k=>chip('group',k,group===k,names[k]+' · '+ICONS[k].length)).join('')}</div>
    <div class="iconlist">${ICONS[group].map(ic=>chip('icon',ic.id,p.customIcons&&p.icons[group]===ic.id,
      iconSvg(group,ic.id,p.weight)+'<span>'+escapeText(ZH?ic.name:ic.en)+'</span>','class="tile"')).join('')}</div>
    <p>${tr('点击图标立即应用。原生和实心图标保留自身笔画','Pick to apply. Native and solid icons keep their own strokes.')}</p>
  </section><section>
    ${fieldRow(p,'weight',WEIGHTS,tr('粗细','Stroke'))}
    ${fieldRow(p,'size',SIZES,tr('尺寸','Size'))}
    ${fieldRow(p,'ink',COLORS,tr('颜色','Color'))}
    ${p.ink==='custom'?`<div class="actions">
      ${swatches.map(c=>chip('swatch',c,p.color===c,'','class="swatch" aria-label="'+c+'" style="--c:'+c+'"')).join('')}
      <input type="color" data-color aria-label="${tr('自定义颜色','Pick a color')}" value="${p.color}">
      <input data-hex value="${p.color}" size="8" maxlength="7" aria-label="HEX" spellcheck="false">
    </div>`:''}
  </section>`;
}

// transfer.js
// Local transfer and optional, manually confirmed encrypted GitHub sync.
function transferForm(state,device) {
  const other=SYSTEMS.find(k=>k!==device);
  const history=state.history.map(({at,data},i)=>{
    const saved=parsePrefs(data);
    return `<div class="setting"><div><b>${escapeText(new Date(at).toLocaleString(ZH?'zh-CN':'en-US',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'}))}</b>
      <p>${SYSTEMS.map(s=>labels[s]+' · '+labels[presetOf(saved[s])]).join('　')}</p></div>
      <button data-do="restore" data-id="${i}">${tr('恢复','Restore')}</button></div>`;
  }).join('');
  return `<section>
    <h3>${tr('分开保存两台电脑的布局','Separate layouts for both platforms')}</h3>
    ${SYSTEMS.map(s=>`<div class="setting"><span>${labels[s]}${s===SYSTEM?' · '+tr('本机','This device'):''}</span>
      <span class="muted">${labels[presetOf(state.profiles[s])]} · ${labels[state.profiles[s].layout]}</span></div>`).join('')}
    <div class="actions"><button data-do="duplicate">${tr('复制 ','Copy ')+labels[device]+tr(' 布局到 ',' layout to ')+labels[other]}</button></div>
    <p>${tr('上方切换编辑对象。实际侧栏始终使用本机档案','Choose which profile to edit above. The actual sidebar uses the local profile.')}</p>
  </section><section>
    <h3>${tr('导出与导入','Export and import')}</h3>
    <div class="files">
      <select data-scope aria-label="${tr('导出范围','Export scope')}">
        <option value="both">Windows + Mac</option>
        ${SYSTEMS.map(s=>'<option value="'+s+'">'+labels[s]+'</option>').join('')}
      </select>
      <button data-do="export">${tr('导出 JSON','Export JSON')}</button>
      <button data-do="import">${tr('导入文件','Import file')}</button>
      <input hidden type="file" accept="application/json,.json" data-file>
    </div>
    <p>${tr('文件为明文，只含外观、入口名称和会话监控分组设置。导入前自动备份','Plain text file with appearance, entry names and running group settings only. Backed up before import.')}</p>
    <details data-transfer><summary>${tr('复制或粘贴配置文本','Copy or paste settings')}</summary>
      <textarea data-json aria-label="JSON" spellcheck="false" placeholder="JSON"></textarea>
      <div class="actions"><button data-do="copy">${tr('复制配置','Copy settings')}</button>
      <button data-do="paste">${tr('从文本导入','Import text')}</button></div></details>
  </section>
  <section>
    <details data-remote>
      <summary>${tr('加密同步到 GitHub Gist','Encrypted GitHub Gist sync')}</summary>
      <div class="cloud">
        <p>${tr('按需手动同步。请先在两台电脑用 GitHub CLI 登录同一个账号并授权 gist。只有点击下方操作才会连接 GitHub','Manual sync only. Sign in to the same account in GitHub CLI with gist access on both computers. Connections start only on request.')}</p>
        <p>${tr('Secret Gist 持链接者可读，上传前用 AES-256-GCM 加密。只同步外观、入口名称和会话监控分组设置，不含聊天、项目、备份或密钥','Anyone with the link can read a Secret Gist. AES-256-GCM encrypts appearance, entry names and running group settings first. Chats, projects, backups and keys are excluded.')}</p>
        <div class="actions"><button data-do="login">${tr('检查登录','Check login')}</button>
          <span data-login class="muted"></span></div>
        <div class="actions"><button data-do="create">${tr('新建加密 Gist','New encrypted Gist')}</button></div>
        <label>Gist ID<input class="data" data-gid spellcheck="false" autocomplete="off" maxlength="32"></label>
        <label>${tr('恢复密钥','Recovery key')}<input class="data" type="password" data-secret autocomplete="new-password" spellcheck="false" maxlength="43"></label>
        <p>${tr('请把 ID 和密钥保存在密码管理器中。离开设置后需重新输入。密钥遗失无法解密','Save the ID and key in a password manager. Re-enter after leaving settings. Lost keys cannot be recovered.')}</p>
        <div class="actions">
          <button data-do="read">${tr('读取云端','Read Gist')}</button>
          <button data-do="see">${tr('显示密钥','Show key')}</button>
          <button data-do="forget" class="link">${tr('清空凭据','Clear fields')}</button>
        </div>
        <div data-diff></div>
        <p data-result role="status"></p>
      </div>
    </details>
  </section>
  <section>
    <div class="title"><h3>${tr('自动备份','Backups')}</h3><span class="muted">${state.history.length} / 6</span></div>
    <p>${tr('最近 6 份本机快照，覆盖前会先保留当前两份档案','Six recent snapshots. Both profiles are backed up before restoring.')}</p>
    ${history||'<p>'+tr('首次调整后会在这里生成备份','Your first edit creates a backup')+'</p>'}
  </section>`;
}
function attachTransfers({root,find,getState,getDevice,replace,confirm,notify,backend,onIdle}) {
  let remote=null, login='', busy=false, created=false, disposed=false;
  const vals=()=>({id:find('[data-gid]').value.trim(),key:find('[data-secret]').value.trim()});
  function resetRemote() {remote=null;if(find('[data-diff]'))find('[data-diff]').replaceChildren();}
  function clear(){
    login='';created=false;resetRemote();
    for (const name of ['gid','secret']) {
      const input=find('[data-'+name+']');if(input)input.value='';
    }
    const pass=find('[data-secret]');
    if(pass)pass.type='password';
    if(find('[data-login]'))find('[data-login]').textContent='';
    if(find('[data-result]'))find('[data-result]').textContent='';
    if(find('[data-do="see"]'))find('[data-do="see"]').textContent=tr('显示密钥','Show key');
  }
  function summary(incoming) {
    return Object.keys(incoming).map(s=>labels[s]+' · '+labels[presetOf(incoming[s])]+' / '+labels[incoming[s].layout]).join('，');
  }
  function propose(incoming,source) {
    confirm(source+' · '+summary(incoming)+tr('。将替换对应档案并备份当前设置',' · Replace these profiles after a backup?'),()=>{
      replace(incoming);
    });
  }
  function localData() {
    const scope=find('[data-scope]').value;
    return pack(getState().profiles,scope==='both'?SYSTEMS:[scope]);
  }
  function exportText() {
    const value=localData();
    find('[data-transfer]').open=true;
    const area=find('[data-json]');area.value=value;area.focus();area.select();return value;
  }
  async function file(input) {
    const f=input.files?.[0];if(!f)return;
    input.value='';
    try {
      requireShape(f.size<=32768);
      const incoming=parsePrefs(await f.text());
      if(!disposed && input.isConnected)propose(incoming,tr('导入文件','Import file'));
    }catch(e){notify(e.message,true);}
  }
  function diff() {
    const area=find('[data-diff]');
    if (!remote || !area)return;
    const device=getDevice(), local=getState().profiles;
    const options=SYSTEMS.map(s=>{
      const p=remote.profiles[s];
      return `<div class="setting"><b>${labels[s]}</b><span class="muted">${!p?tr('暂无','Missing'):equal(p,local[s])?tr('相同','Same'):labels[presetOf(p)]+' · '+tr('有差异','Different')}</span></div>`;
    }).join('');
    area.innerHTML=`<div class="confirm">${options}
      <p>${tr('只更新所选平台，另一份档案保持原样','Only the selected profile is changed. The other profile is kept.')}</p>
      <div class="actions"><select data-cloud-device aria-label="${tr('同步平台','Sync platform')}">
      ${SYSTEMS.map(s=>'<option value="'+s+'" '+(s===device?'selected':'')+'>'+labels[s]+'</option>').join('')}
      <option value="both">Windows + Mac</option></select>
      <button data-do="pull">${tr('应用到本机','Apply locally')}</button>
      <button data-do="push" ${remote.revision?'':'disabled'}>${tr('更新云端','Update Gist')}</button></div>
      ${remote.revision?'':'<p>'+tr('需先重新读取云端，才能确认版本','Read the Gist again to confirm its revision')+'</p>'}</div>`;
  }
  async function send(op,params) {
    if(busy||disposed)return;
    const result=find('[data-result]');
    const controls=[...root.querySelectorAll('.cloud button,.cloud input,.wrap>.top button,.tabs button')];
    busy=true;controls.forEach(b=>b.disabled=true);
    result.textContent=tr('正在连接 GitHub…','Contacting GitHub…');
    try {
      const answer=await backend(op,params);
      if(disposed || !result.isConnected)return;
      if(op==='syncStatus') {
        login=answer.login;find('[data-login]').textContent='@'+login;
        result.textContent=tr('账号可用','Account ready');
      } else if(op==='syncRead') {
        remote={profiles:parsePrefs(answer.data),revision:answer.revision};
        result.textContent=tr('已读取，尚未更改本机设置','Loaded. Local settings unchanged.');diff();
      } else {
        if(op==='syncCreate'){
          created=true;find('[data-gid]').value=answer.id;find('[data-secret]').value=params.key;
          result.textContent=tr('创建成功。请将 Gist ID 和刚才保存的恢复密钥配对保存','Created. Keep the Gist ID with the key you saved.');
        } else result.textContent=tr('已更新云端','Gist updated');
        remote={profiles:parsePrefs(params.data),revision:answer.revision};diff();
      }
    } catch(e) {
      if(op!=='syncStatus')resetRemote();
      const m=String(e?.message||'').slice(0,150);
      const safe=/[一-鿿]/.test(m) && !/[A-Za-z0-9_-]{20}/.test(m);
      result.textContent=safe?m:tr('同步失败，请检查 GitHub CLI、gist 授权及网络后重新读取','Check GitHub CLI, gist permissions and the connection. Read again.');
      notify(result.textContent,true);
    }finally{
      busy=false;controls.forEach(b=>{if(b.isConnected)b.disabled=false;});
      if(!disposed)onIdle();
    }
  }
  function handle(action,id) {
    if(busy)return;
    switch(action) {
      case 'duplicate': {
        const s=getDevice(), t=SYSTEMS.find(k=>k!==s);
        propose({[t]:clone(getState().profiles[s])},tr('复制布局','Copy layout'));break;
      }
      case 'restore':propose(parsePrefs(getState().history[Number(id)].data),tr('恢复备份','Restore backup'));break;
      case 'export': {
        const data=exportText(), link=document.createElement('a');
        if(window!==window.top && window.codexPlusManager) {
          notify(tr('已选中 JSON，请复制或在 Codex 的插件设置页下载','JSON selected. Copy it, or use the in-app settings to download.'));
          break;
        }
        link.download='codexpp-sidebar-'+find('[data-scope]').value+'.json';
        link.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));
        try{link.click();} finally{setTimeout(()=>URL.revokeObjectURL(link.href),1500);}
        notify(tr('若没有下载，请复制下方文本','Copy the text below if download is blocked'));break;
      }
      case 'import':find('[data-file]').click();break;
      case 'paste':propose(parsePrefs(find('[data-json]').value),tr('导入配置','Import'));break;
      case 'copy': {
        exportText();
        let success=false;
        try{success=document.execCommand('copy');}catch{}
        notify(success?tr('已复制配置','Settings copied'):tr('已选中，请手动复制','Selected. Copy manually.'));break;
      }
      case 'login':login='';find('[data-login]').textContent='';send('syncStatus',{});break;
      case 'see':{
        const input=find('[data-secret]');input.type=input.type==='password'?'text':'password';
        find('[data-do="see"]').textContent=input.type==='text'?tr('隐藏密钥','Hide key'):tr('显示密钥','Show key');break;
      }
      case 'forget':clear();break;
      case 'read':resetRemote();send('syncRead',vals());break;
      case 'create':{
        if(!login) return notify(tr('请先检查登录账号','Check login first'),true);
        if(created||vals().key||vals().id)return notify(tr('请先妥善保存已有密钥，再清空凭据','Save the existing key and clear both fields first'),true);
        const data=pack(getState().profiles);
        const bytes=crypto.getRandomValues(new Uint8Array(32));
        const key=btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
        bytes.fill(0);
        const question=tr('先把下方密钥存进密码管理器。确认后将向 @','Save this key in a password manager. Confirm to create a Secret Gist under @')+login+
          tr(' 新建 Secret Gist，上传 Windows 和 Mac 加密配置。若提前关闭页面，可在该账号的 Gist 列表中查找新 ID',' with both encrypted profiles. Your Gist list contains its ID if this page closes.');
        confirm(question,()=>send('syncCreate',{data,login,key}),key);break;
      }
      case 'push':case 'pull':{
        if(!remote)return;
        const s=find('[data-cloud-device]').value;
        const systems=s==='both'?SYSTEMS:[s];
        if(action==='pull'){
          if(systems.some(key=>!remote.profiles[key]))return notify(tr('云端没有所选档案','Selected profile is missing'),true);
          propose(pairs(systems,key=>remote.profiles[key]),tr('使用云端配置','Apply remote profile'));
        } else {
          if(!remote.revision)return notify(tr('请先重新读取云端','Read the Gist first'),true);
          const merged={...remote.profiles,...pairs(systems,key=>getState().profiles[key])};
          const data=pack(merged,Object.keys(merged));
          const revision=remote.revision, target=vals();
          confirm(tr('用本机配置覆盖云端的 ','Replace these remote profiles with local settings? ')+systems.map(key=>labels[key]).join(' + ')+'？',()=>{
            if(remote?.revision===revision && equal(target,vals()))send('syncUpdate',{...target,data,revision});
            else notify(tr('凭据或版本有变，请重新读取','Read the Gist again before updating'),true);
          });
        }
        break;
      }
    }
  }
  return {handle,clear,file,resetRemote,canLeave:()=>!busy,destroy(){disposed=true;clear();}};
}

// controller.js
function mountPanel(container,cfg,env) {
  const host=document.createElement('div');
  host.setAttribute('data-codex-plus-ext',APP_KEY);
  host.dataset.ccSettings='';container.append(host);
  const root=host.attachShadow({mode:'open'}), find=selector=>root.querySelector(selector);
  const css=document.createElement('style');css.textContent=PANEL_CSS;root.append(css);
  const wrap=document.createElement('div');wrap.className='wrap';root.append(wrap);
  const tabNames={layout:tr('布局','Layout'),icons:tr('图标','Icons'),sync:tr('同步与备份','Sync & backup')};
  let state=readState(cfg), device=SYSTEM, tab='layout', group='main', fold=false;
  let drag='', disposed=false, pending=null, writing=false, lastBackup=0, action=null;
  let confirmed=clone(state), latestConfig=cfg, visibleNotice='',isError=false;
  let inFlight=null, external=null, mergedNotice=false;
  const current=()=>state.profiles[device];
  const undoPoint=()=>state.history.map(h=>parsePrefs(h.data)[device]).find(p=>!equal(p,current()));
  const currentWidth=()=>document.getElementById('codex-plus-sidebar-nav')?.clientWidth || 234;
  function notify(text,error=false) {
    visibleNotice=text;isError=error;
    const status=find('.status');
    if(status){status.textContent=text;status.toggleAttribute('data-error',error);}
  }
  function preview() {
    const box=find('.preview');
    if(box)box.innerHTML=previewHtml(current(),currentWidth(),fold);
  }
  function closeConfirm() {
    action=null;
    const node=find('[data-confirm]');
    if(node){node.replaceChildren();node.hidden=true;}
  }
  function ask(text,run,secret='') {
    action=run;
    const node=find('[data-confirm]');node.hidden=false;
    node.innerHTML=`<p>${escapeText(text)}</p><div class="actions">
      <button data-do="cancel">${tr('取消','Cancel')}</button>
      <button data-do="confirm" class="primary">${tr('确认','Confirm')}</button></div>`;
    if(secret) {
      const key=document.createElement('input');
      key.value=secret;key.readOnly=true;key.className='data';key.autocomplete='off';
      key.setAttribute('aria-label',tr('新恢复密钥','New recovery key'));
      key.addEventListener('focus',()=>key.select());
      const saved=document.createElement('label');
      saved.innerHTML='<input type="checkbox" data-key-saved> '+tr('我已保存密钥，确认创建','I have saved the key. Create the Gist.');
      const submit=find('[data-do="confirm"]');submit.disabled=true;
      saved.firstElementChild.onchange=e=>{submit.disabled=!e.target.checked;};
      node.querySelector('.actions').before(key,saved);
    }
    node.scrollIntoView({block:'nearest'});find('[data-do="cancel"]').focus({preventScroll:true});
  }
  function render(focusSelector) {
    if(disposed)return;
    action=null;
    const p=current();
    wrap.innerHTML=`
      <div class="top"><div><h3>${tr('侧栏外观','Sidebar appearance')}</h3>
        <small>${device===SYSTEM?tr('当前设备 · 即时应用','This device · Live'):tr('编辑另一台设备 · 仅预览','Other device · Preview only')}</small></div>
        ${choices('device',SYSTEMS,device,tr('编辑平台','Edit platform'))}</div>
      <div class="preview"></div>
      <div class="bar"><div class="tabs">${Object.entries(tabNames).map(([k,title])=>chip('tab',k,k===tab,title)).join('')}</div>
        <span class="status" role="status" aria-live="polite"></span></div>
      <div class="form">${tab==='layout'?layoutForm(p):tab==='icons'?iconsForm(p,group):transferForm(state,device)}</div>
      <div class="confirm" data-confirm hidden></div>
      ${tab!=='sync'?`<div class="bottom title"><small>${tr('自动保存 · 仅此平台','Autosave · Selected platform')}</small>
        <button data-do="undo" class="link" ${!undoPoint()?'disabled':''}>${tr('撤销上次修改','Undo last edit')}</button></div>`:''}`;
    preview();
    notify(visibleNotice,isError);
    if(focusSelector)find(focusSelector)?.focus({preventScroll:true});
  }
  function receiveExternal(next) {
    const fresh=readState(next);
    if(!equal(fresh,state)) {
      transfers.clear();state=fresh;confirmed=clone(fresh);latestConfig=next;lastBackup=0;
      render();notify(tr('已同步本机设置','Local settings refreshed'));
    }
    return fresh;
  }
  function flushExternal() {
    if(!external || disposed || !transfers.canLeave() || writing)return;
    const next=external;external=null;
    env.preview?.(receiveExternal(next).profiles[SYSTEM]);
  }
  function reconcile(base) {
    const fresh=readState(external);external=null;
    if(fresh.invalid)return;
    const mine=state.profiles;
    const merged=pairs(SYSTEMS,s=>equal(fresh.profiles[s],base.profiles[s])?mine[s]:fresh.profiles[s]);
    state={profiles:merged,history:backup(fresh.history,mine),invalid:false};
    pending=clone(state);mergedNotice=true;lastBackup=0;
    if(!disposed){env.preview?.(merged[SYSTEM]);render();}
  }
  // Keep at most one in-flight config write and one newest snapshot.
  async function drain() {
    if(writing)return;
    writing=true;
    while(pending) {
      const next=pending,base=confirmed;pending=null;
      try {
        const value=serializeState(next);inFlight=value;
        const result=await env.save(value);
        latestConfig=result?.profiles?result:value;
        confirmed=readState(latestConfig);
        if(external)reconcile(base);
        if(!pending && !disposed) {
          state=clone(confirmed);
          if(!equal(state.profiles,next.profiles)) {
            render();env.preview?.(state.profiles[SYSTEM]);
            notify(tr('宿主返回不同配置，请检查设置','Host returned different settings. Please review.'),true);
          } else if(mergedNotice) {
            mergedNotice=false;
            notify(tr('其他窗口也有修改，已合并并保留本地快照','Other window updated. Merged with a local backup.'));
          } else notify(tr('已保存','Saved'));
        }
      }catch{
        if(external) {
          latestConfig=external;confirmed=readState(external);external=null;pending=null;
        }
        if(!pending && !disposed){
          state=clone(confirmed);render();env.preview?.(state.profiles[SYSTEM]);
          notify(tr('未能保存，已还原到上次保存的设置','Save failed. Restored last saved settings.'),true);
        }
      }
    }
    writing=false;inFlight=null;
    if(disposed)env.afterClose?.(confirmed.profiles[SYSTEM]);
    else flushExternal();
  }
  function commit(profiles,{forceBackup=false,repaint=true,focus,applyLocal=device===SYSTEM}={}) {
    if(!transfers.canLeave())return;
    if(equal(profiles,state.profiles)&&!state.invalid){if(repaint)render(focus);return;}
    const now=Date.now();
    if(forceBackup||!lastBackup||now-lastBackup>900) {
      state.history=backup(state.history,state.profiles,now);lastBackup=forceBackup?0:now;
    }
    state={profiles,history:state.history,invalid:false};
    pending=clone(state);
    if(repaint)render(focus);else preview();
    notify(tr('正在保存…','Saving…'));
    if(applyLocal)env.preview?.(state.profiles[SYSTEM]);
    void drain();
  }
  const edit=(fn,options={})=>{
    const next=clone(state.profiles);fn(next[device]);
    next[device]=profile(next[device]);commit(next,options);
  };
  const replace=incoming=>{
    transfers.clear();commit({...state.profiles,...clone(incoming)},{forceBackup:true,applyLocal:true});
  };
  const transfers=attachTransfers({root,find,getState:()=>state,getDevice:()=>device,replace,confirm:ask,notify,backend:env.backend,onIdle:flushExternal});
  function move(k,target,focus) {
    edit(p=>{
      const from=p.order.indexOf(k);
      if(from<0||target<0||target>3)return;
      p.order.splice(from,1);p.order.splice(target,0,k);
    },{focus});
  }
  root.addEventListener('click',e=>{
    const button=e.target.closest?.('button[data-do]');
    if(!button||button.disabled||disposed)return;
    e.stopPropagation();e.preventDefault();
    const {do:op,id}=button.dataset;
    if(op==='confirm'){const run=action;closeConfirm();run?.();return;}
    closeConfirm();
    if(!transfers.canLeave())return;
    const selector='button[data-do="'+op+'"]'+(id?'[data-id="'+id+'"]':'');
    const focus=button.matches(':focus-visible')?selector:undefined;
    try {
      if(RUNNING_GROUP_FIELDS.includes(op)) {
        edit(p=>p[op]=!p[op],{focus,forceBackup:true});
        return;
      }
      switch(op){
        case 'cancel':return;
        case 'device':case 'tab':
          if((op==='device'?device:tab)===id)return;
          transfers.clear();fold=false;notify('');lastBackup=0;
          if(op==='device')device=id;else tab=id;
          render(focus);break;
        case 'group':group=id;render(focus);break;
        case 'fold':fold=!fold;preview();find('.preview button')?.focus({preventScroll:true});break;
        case 'preset':replace({[device]:{...current(),...appearancePreset(id)}});break;
        case 'reset':replace({[device]:preset()});break;
        case 'undo':{const old=undoPoint();if(old)replace({[device]:old});break;}
        case 'customIcons':case 'connectedDot':edit(p=>p[op]=!p[op],{focus});break;
        case 'up':case 'down':move(id,current().order.indexOf(id)+(op==='up'?-1:1),focus);break;
        case 'layout':case 'density':case 'marks':edit(p=>p[op]=id,{focus});break;
        case 'weight':case 'size':case 'ink':edit(p=>{p.customIcons=true;p[op]=id;},{focus});break;
        case 'icon':edit(p=>{p.customIcons=true;p.icons[group]=id;},{focus});break;
        case 'swatch':edit(p=>{p.customIcons=true;p.color=id;},{focus});break;
        default:transfers.handle(op,id);
      }
    } catch(err){notify(err.message,true);}
  });
  function live(input) {
    const p=clone(current());
    if(input.hasAttribute('data-name'))p.aliases[input.dataset.name]=cleanName(input.value);
    else if(input.hasAttribute('data-color') || input.hasAttribute('data-hex')) {
      if(!/^#[0-9a-f]{6}$/i.test(input.value))return;
      p.color=input.value;p.customIcons=true;
      if(input.hasAttribute('data-color'))find('[data-hex]').value=input.value;
    }else return;
    find('.preview').innerHTML=previewHtml(p,currentWidth(),fold);
    if(device===SYSTEM)env.preview?.(p);
  }
  root.addEventListener('input',e=>{
    if(e.target.hasAttribute('data-key-saved'))return;
    closeConfirm();
    if(e.target.matches('[data-gid],[data-secret]'))transfers.resetRemote();
    else if(!e.isComposing)live(e.target);
  });
  root.addEventListener('change',e=>{
    const input=e.target;
    if(input.hasAttribute('data-name')) {
      const alias=cleanName(input.value);input.value=alias;
      edit(p=>p.aliases[input.dataset.name]=alias,{repaint:false});
      const undo=find('[data-do="undo"]');if(undo)undo.disabled=!undoPoint();
    } else if(input.hasAttribute('data-vis')) {
      const k=input.dataset.vis;
      edit(p=>p.visibility[k]=input.value,{focus:'select[data-vis="'+k+'"]'});
    } else if(input.matches('[data-color],[data-hex]')) {
      if(!/^#[a-fA-F0-9]{6}$/.test(input.value)) {
        input.value=current().color;env.preview?.(state.profiles[SYSTEM]);preview();
        notify(tr('请输入六位十六进制颜色值','Use a six-digit hex color'),true);
      } else edit(p=>{p.customIcons=true;p.color=input.value;});
    } else if(input.hasAttribute('data-file'))void transfers.file(input);
    else if(input.hasAttribute('data-cloud-device'))closeConfirm();
  });
  root.addEventListener('keydown',e=>{
    if(e.isComposing)return;
    if(e.key==='Escape'&&action){e.stopPropagation();closeConfirm();return;}
    if(e.target.matches('input[data-name],input[data-hex]')){
      if(e.key==='Enter'){e.preventDefault();e.target.blur();}
      else if(e.key==='Escape'){
        e.preventDefault();e.stopPropagation();
        e.target.value=e.target.hasAttribute('data-name')?current().aliases[e.target.dataset.name]:current().color;
        live(e.target);e.target.blur();
      }
    }
  });
  function clearDrag(){
    root.querySelectorAll('.entry').forEach(el=>el.classList.remove('drag','before','after'));drag='';
  }
  root.addEventListener('dragstart',e=>{
    const item=e.target.closest('[data-row]');
    if(!item||!e.target.closest('.grip'))return;
    drag=item.dataset.row;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',drag);
    item.classList.add('drag');
  });
  root.addEventListener('dragover',e=>{
    const row=e.target.closest('[data-row]');
    if(!row||!drag)return;
    e.preventDefault();e.dataTransfer.dropEffect='move';
    for(const el of root.querySelectorAll('.entry'))el.classList.remove('after','before');
    if(row.dataset.row!==drag)row.classList.add(current().order.indexOf(row.dataset.row)>current().order.indexOf(drag)?'after':'before');
  });
  root.addEventListener('drop',e=>{
    const row=e.target.closest('[data-row]');
    if(!row||!drag)return;
    e.preventDefault();e.stopPropagation();
    const k=drag;clearDrag();move(k,current().order.indexOf(row.dataset.row));
  });
  root.addEventListener('dragend',clearDrag);
  const ro=new ResizeObserver(()=>{if(!disposed)preview();});
  const sidebar=document.getElementById('codex-plus-sidebar-nav');
  if(sidebar)ro.observe(sidebar);
  render();
  if(state.invalid)notify(tr('配置损坏，已回退。可从备份恢复','Invalid profile. You can restore a backup.'),true);
  return {
    sync(next) {
      if(disposed||!next)return false;
      if(writing||pending||!transfers.canLeave()) {
        if(!equal(readState(next),confirmed)&&(!inFlight||!equal(readState(next),readState(inFlight))))external=clone(next);
        return true;
      }
      receiveExternal(next);
      return false;
    },
    destroy(){
      if(disposed)return;
      disposed=true;ro.disconnect();transfers.destroy();closeConfirm();host.remove();
      env.preview?.(confirmed.profiles[SYSTEM]);
    }
  };
}

const SIDEBAR_CSS = `
/* Match the host row & type. Never reparent a host button or take over a click. */
#codex-plus-sidebar-nav[data-cc-layout] {
  position:relative; display:flex !important; flex-direction:column;
  align-items:stretch; gap:0; min-width:0; flex-wrap:nowrap;
}
#codex-plus-sidebar-nav[data-cc-layout="one"] {flex-direction:row;flex-wrap:wrap;align-items:center}
#codex-plus-sidebar-nav[data-cc-layout="one"] > :not([data-cc-item]):not([data-cc-more]) {flex-basis:100%}
#codex-plus-sidebar-nav > button[data-cc-item] {
  order:var(--cc-order); min-width:0; position:relative;
  height:var(--cc-height,var(--spacing-token-nav-row,30px)) !important;
  min-height:var(--cc-height,var(--spacing-token-nav-row,30px)) !important;
}
#codex-plus-sidebar-nav > button[data-cc-item][data-cc-off],
[data-codex-plus-rail][data-cc-off] {display:none !important}
#codex-plus-sidebar-nav[data-cc-layout="one"] > [data-cc-item] {
  box-sizing:border-box; flex:0 0 28px !important; width:28px !important; min-width:0 !important;
  justify-content:center; gap:0; padding-inline:0 !important; border-radius:8px;
}
#codex-plus-sidebar-nav[data-cc-layout="one"] > [data-cc-item] > span:first-child {
  justify-content:center; gap:0;
}
#codex-plus-sidebar-nav[data-cc-layout="one"] > [data-cc-item][data-cc-lead] {
  flex:1 1 0% !important; padding-inline:8px 2px !important;
}
#codex-plus-sidebar-nav[data-cc-layout="one"] > [data-cc-lead] > span:first-child {
  justify-content:flex-start;gap:var(--spacing-nav-row-content,8px);
}
#codex-plus-sidebar-nav[data-cc-layout="one"] > [data-cc-item]:not([data-cc-lead]) .truncate {
  display:none !important;
}
#codex-plus-sidebar-nav[data-cc-layout="one"]:not(:has([data-cc-lead])) {justify-content:space-evenly}
#codex-plus-sidebar-nav[data-cc-layout="one"] > button[data-cc-item="main"] .codex-plus-sidebar-nav-status {
  position:absolute; width:6px; height:6px; top:calc(50% - 10px); left:calc(50% + 4px);
  margin:0; pointer-events:auto;
}
#codex-plus-sidebar-nav[data-cc-layout="one"] > button[data-cc-lead] .codex-plus-sidebar-nav-status {
  left:calc(6px + var(--cc-icon, var(--icon-leading-size, 16px)));
}
#codex-plus-sidebar-nav[data-cc-layout="rows"] > button[data-cc-space] {padding-inline-end:34px !important}
[data-cc-more] {
  appearance:none; display:inline-flex;align-items:center;justify-content:center;
  position:relative; flex:0 0 28px; width:28px; height:var(--cc-height,28px); padding:0;
  margin:0; border:0; border-radius:8px; order:-1; cursor:pointer; color:inherit; background:transparent;
  -webkit-app-region:no-drag;
}
[data-cc-more] > svg {width:16px;height:16px;pointer-events:none}
[data-cc-more]:hover,[data-cc-more][aria-expanded="true"],[data-cc-more][data-cc-active] {
  background:color-mix(in srgb,currentColor 7%,transparent);
}
[data-cc-more]:focus-visible, [data-cc-popup] button:focus-visible {
  outline:2px solid var(--codex-plus-accent,#4285db);outline-offset:-2px;
}
#codex-plus-sidebar-nav[data-cc-layout="rows"]:has(> [data-cc-space]) > [data-cc-more] {
  position:absolute;right:1px;top:0;z-index:1;
}
[data-cc-more="rail"] {align-self:center;width:32px;min-height:30px}
[data-codex-plus-rail][data-cc-item] {translate:0 var(--cc-shift,0px)}
[data-cc-popup], div[data-cc-tip] {
  -webkit-app-region:no-drag; position:fixed; z-index:2147483644;
  color:var(--codex-plus-text-primary,CanvasText);background:var(--codex-plus-bg-surface,Canvas);
  border:1px solid color-mix(in srgb,currentColor 13%,transparent);border-radius:12px;
  box-sizing:border-box;box-shadow:0 6px 22px #0002,0 1px 3px #0001;
  font-family:inherit; font-size:12px; line-height:1.4;
}
[data-cc-popup] {width:min(198px,calc(100vw - 16px));max-height:calc(100vh - 16px);overflow:auto;padding:4px}
[data-cc-popup] button {
  width:100%;padding:7px 9px;min-height:31px;display:flex;align-items:center;gap:9px;
  border:0;background:transparent;color:inherit;text-align:left;cursor:pointer;border-radius:8px;
  font:inherit;overflow-wrap:anywhere;
}
[data-cc-popup] button:hover,[data-cc-popup] button:focus-visible {background:color-mix(in srgb,currentColor 7%,transparent)}
[data-cc-popup] svg {flex:0 0 16px;width:16px;height:16px}
[data-cc-popup] hr {border:0;border-top:1px solid color-mix(in srgb,currentColor 10%,transparent);margin:4px 7px}
[data-cc-popup] kbd {margin-left:auto;font:inherit;font-size:10px;opacity:.67;white-space:nowrap}
div[data-cc-tip] {pointer-events:none;border-radius:7px; padding:4px 8px;max-width:min(240px,95vw);overflow-wrap:anywhere}
[data-cc-project] {display:inline-block;vertical-align:middle;margin-inline:4px;flex-shrink:0;position:relative;
  width:5px;height:10px;border-radius:3px;background:var(--cc-hue);pointer-events:none}
[data-cc-project][data-mark="simple"] {width:6px;height:2px;background:currentColor;opacity:.4}
[data-cc-project][data-mark="native"] {display:none}
[data-app-action-sidebar-project-row] [data-cc-project-label]::after {
  content:'';display:inline-block;vertical-align:middle;margin-inline-start:7px;pointer-events:none;
  width:5px;height:10px;border-radius:3px;background:var(--cc-project-hue)
}
[data-app-action-sidebar-project-row] [data-cc-project-label="simple"]::after {
  width:6px;height:2px;background:currentColor;opacity:.4
}
@media(forced-colors:active) {
  [data-cc-more]:focus-visible,[data-cc-popup] button:focus-visible {outline-color:Highlight}
  [data-cc-item] :is(.codex-plus-sidebar-nav-icon,.codex-plus-rail-icon)::before {forced-color-adjust:none}
}

/* Agy Powertools v2.20.14 monitor group, MIT. Scoped to our two containers. */
@keyframes cc-pt-run-dot-pulse {0%,24.99%{opacity:.95}25%,100%{opacity:.28}}
[data-cc-activity-root],[data-cc-activity-portal] {
  --foreground:var(--color-token-text-primary,CanvasText);
  --secondary-foreground:var(--color-token-text-primary,CanvasText);
  --muted-foreground:var(--color-token-text-secondary,color-mix(in srgb,CanvasText 62%,transparent));
  --sidebar-muted:var(--color-token-list-hover-background,color-mix(in srgb,CanvasText 6%,transparent));
  --primary:var(--codex-plus-accent,var(--color-token-text-accent,#2885ed));
  --border:var(--color-token-border-light,color-mix(in srgb,CanvasText 15%,transparent));
  --popover:var(--color-token-bg-elevated-secondary,Canvas);
  --popover-foreground:var(--foreground);
  --pt-run-head-size:11px;
  --pt-run-head-color:var(--color-token-text-tertiary,var(--muted-foreground));
  --pt-run-title-color:var(--color-token-text-primary,CanvasText);
  font-family:inherit;
  font-size:12px;
  box-sizing:border-box;
  -webkit-app-region:no-drag;
  & *, & *::before, & *::after {box-sizing:border-box}
  & .truncate {white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
  .pt-run-group{
    display:flex;
    flex-direction:column;
    container-type:inline-size;
    gap:2px;
    margin:4px 0 2px;
    padding:2px 0;
    width:100%;
    min-width:0;
  }
  .pt-run-head{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:4px;
    padding:0;
    min-height:24px;
  }
  .pt-run-toggle{
    display:inline-flex;
    align-items:center;
    gap:4px;
    min-width:0;
    flex:1;
    padding:3px var(--pt-run-pad-x,8px);
    border:0;
    border-radius:8px;
    background:transparent;
    color:var(--pt-run-head-color,var(--muted-foreground));
    font:inherit;
    font-size:var(--pt-run-head-size,12px);
    font-weight:var(--pt-run-head-weight,var(--agy-fw-medium,500));
    letter-spacing:0;
    cursor:pointer;
    text-align:left;
    transition:color 140ms ease,background-color 140ms ease;
  }
  .pt-run-toggle:hover{color:var(--foreground);background:color-mix(in srgb,var(--sidebar-muted,var(--secondary)) 55%,transparent)}
  .pt-run-toggle:focus-visible{outline:2px solid var(--primary);outline-offset:-2px}
  .pt-run-chev{
    flex:none;
    opacity:.72;
    transition:transform 150ms ease,opacity 140ms ease;
  }
  .pt-run-toggle:hover .pt-run-chev{opacity:1}
  .pt-run-toggle[aria-expanded="true"] .pt-run-chev{transform:rotate(90deg)}
  .pt-run-count{
    margin-inline-start:auto;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    padding:0 2px;
    color:var(--muted-foreground);
    opacity:.78;
    font-size:11px;
    line-height:1;
    font-variant-numeric:tabular-nums;
    font-weight:var(--agy-fw-normal,400);
  }
  .pt-run-list{
    display:flex;
    flex-direction:column;
    gap:1px;
    max-height:196px;
    overflow-y:auto;
    overflow-x:hidden;
    padding:1px 0;
    /* Extend only the scrollport to the same edge as the project list. */
    margin-inline-end:calc(-1 * var(--cc-activity-inset));
    scrollbar-width:thin;
    scrollbar-color:color-mix(in srgb,var(--foreground) 14%,transparent) transparent;
  }
  .pt-run-list:is(:hover,:focus-within){
    scrollbar-color:color-mix(in srgb,var(--foreground) 30%,transparent) transparent;
  }
  @media (forced-colors:active){
    .pt-run-list,.pt-run-list:is(:hover,:focus-within){scrollbar-color:auto}
  }
  .pt-run-item{
    display:flex;
    flex-direction:column;
    gap:1px;
    width:100%;
    min-width:0;
    padding:5px var(--pt-run-pad-x,8px);
    border-radius:8px;
    text-decoration:none;
    color:var(--pt-run-title-color,var(--secondary-foreground,var(--foreground)));
    background:transparent;
    cursor:pointer;
    box-sizing:border-box;
    transition:background-color 140ms ease,color 140ms ease;
  }
  .pt-run-item:hover{
    color:var(--foreground);
    background:var(--sidebar-muted,var(--secondary));
  }
  .pt-run-item:focus-visible{
    outline:2px solid var(--primary);
    outline-offset:-2px;
  }
  .pt-run-item[aria-current="page"]{
    color:var(--foreground);
    background:color-mix(in srgb,var(--sidebar-muted,var(--secondary)) 92%,transparent);
  }
  .pt-run-item:hover .pt-run-title,
  .pt-run-item[aria-current="page"] .pt-run-title{
    color:var(--foreground);
  }
  .pt-run-item[aria-current="page"] .pt-run-title{
    font-weight:var(--agy-fw-medium,500);
  }
  .pt-run-item[data-status="read"]:not([aria-current="page"]){
    opacity:.56;
  }
  .pt-run-item[data-status="read"]:not([aria-current="page"]):hover{
    opacity:.88;
  }
  .pt-run-row{position:relative;min-width:0}
  .pt-run-row .pt-run-item{padding-inline-end:30px}
  .pt-run-clear-read,.pt-run-dismiss{
    border:0;
    border-radius:6px;
    background:transparent;
    color:var(--muted-foreground);
    font:inherit;
    font-size:11px;
    cursor:pointer;
  }
  .pt-run-clear-read{padding:3px 5px;flex:0 1 auto;min-width:0;max-width:50%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .pt-run-dismiss{position:absolute;inset-block-start:4px;inset-inline-end:4px;width:22px;height:22px;font-size:16px;opacity:0}
  .pt-run-row:hover .pt-run-dismiss,.pt-run-row:focus-within .pt-run-dismiss,
  .pt-run-side-row:hover .pt-run-dismiss,.pt-run-side-row:focus-within .pt-run-dismiss{opacity:1}
  @media (hover:none){.pt-run-dismiss{opacity:1}}
  .pt-run-clear-read:hover,.pt-run-dismiss:hover{color:var(--foreground);background:var(--sidebar-muted,var(--secondary))}
  .pt-run-clear-read:focus-visible,.pt-run-dismiss:focus-visible,.pt-run-side-question:focus-visible{outline:2px solid var(--primary);outline-offset:-2px}
  .pt-run-side-row{
    display:flex;
    align-items:center;
    gap:2px;
    min-width:0;
    margin-inline-start:16px;
  }
  .pt-run-side-question{
    display:flex;
    align-items:center;
    gap:6px;
    min-width:0;
    margin-inline-start:16px;
    padding:3px 8px;
    border-radius:6px;
    font-size:11px;
    color:var(--muted-foreground);
    text-decoration:none;
    transition:background-color 140ms ease,color 140ms ease,opacity 140ms ease;
  }
  .pt-run-side-row .pt-run-side-question{
    flex:1;
    margin-inline-start:0;
  }
  .pt-run-side-question:hover{color:var(--foreground);background:var(--sidebar-muted,var(--secondary))}
  .pt-run-side-question[data-status="read"]{opacity:.56}
  .pt-run-side-row:hover .pt-run-side-question[data-status="read"],
  .pt-run-side-row:focus-within .pt-run-side-question[data-status="read"],
  .pt-run-side-question[data-status="read"]:hover{opacity:1}
  .pt-run-side-dismiss{
    position:static;
    flex:none;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    width:20px;
    height:20px;
    padding:0;
    font-size:14px;
    line-height:1;
  }
  .pt-run-side-question .pt-run-title{font-size:inherit}
  .pt-run-top{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:6px;
    min-width:0;
  }
  .pt-run-title{
    flex:1;
    min-width:0;
    overflow:hidden;
    text-overflow:ellipsis;
    white-space:nowrap;
    font-size:var(--pt-run-title-size,13px);
    font-weight:var(--pt-run-title-weight,var(--agy-fw-normal,400));
    line-height:var(--pt-run-title-lh,1.3);
    color:var(--pt-run-title-color,var(--secondary-foreground,var(--foreground)));
  }
  .pt-run-badge{
    flex:none;
    display:inline-flex;
    align-items:center;
    height:16px;
    padding:0 6px;
    border-radius:9999px;
    font-size:11px;
    line-height:1;
    font-weight:var(--agy-fw-medium,500);
    white-space:nowrap;
    background:color-mix(in srgb,var(--foreground) 7%,transparent);
    color:var(--secondary-foreground);
  }
  .pt-run-badge[data-tone="subagent"],.pt-run-badge[data-tone="preview"]{
    background:color-mix(in srgb,var(--primary) 14%,transparent);
    color:var(--primary);
  }
  .pt-run-badge[data-tone="waiting"]{
    background:color-mix(in srgb,#F59E0B 16%,transparent);
    color:#925D06;
  }
  &[data-dark] .pt-run-badge[data-tone="waiting"]{
    background:color-mix(in srgb,#FBBF24 18%,transparent);
    color:#FBBF24;
  }
  .pt-run-status-wrap{
    flex:none;
    display:inline-flex;
    align-items:center;
    gap:6px;
  }
  .pt-run-unread-dot{
    flex:none;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    width:12px;
    height:12px;
  }
  .pt-run-unread-dot::after{
    content:'';
    width:6px;
    height:6px;
    border-radius:9999px;
    background:var(--primary);
  }
  .pt-run-spinner{
    flex:none;
    display:inline-grid;
    grid-template-columns:repeat(2,3px);
    grid-template-rows:repeat(2,3px);
    gap:2px;
    place-content:center;
    width:12px;
    height:12px;
    color:var(--muted-foreground);
  }
  .pt-run-spinner-dot{
    width:3px;
    height:3px;
    border-radius:9999px;
    background:currentColor;
    opacity:.28;
  }
  @media (prefers-reduced-motion: no-preference){
    .pt-run-spinner-dot{animation:cc-pt-run-dot-pulse 1.2s steps(1,end) infinite}
    .pt-run-spinner-dot:nth-child(2){animation-delay:.3s}
    .pt-run-spinner-dot:nth-child(4){animation-delay:.6s}
    .pt-run-spinner-dot:nth-child(3){animation-delay:.9s}
  }
  .pt-run-meta{
    display:flex;
    align-items:center;
    gap:6px;
    min-width:0;
    font-size:12px;
    line-height:1.25;
    color:var(--muted-foreground);
  }
  .pt-run-proj{
    display:inline-flex;
    align-items:center;
    gap:3px;
    min-width:0;
    overflow:hidden;
    text-overflow:ellipsis;
    white-space:nowrap;
  }
  .pt-run-steps{margin-inline-start:auto;
    flex:none;
    font-variant-numeric:tabular-nums;
    opacity:.85;
  }
  .pt-run-group[data-resizable="true"]{padding:2px 0 0}
  /* Keep the generous drag target separate from the neutral hairline. */
  .pt-run-resize{
    display:flex;
    align-items:center;
    justify-content:center;
    width:100%;
    height:10px;
    margin:2px 0 4px;
    padding:0;
    background:transparent;
    cursor:row-resize;
    touch-action:none;
    user-select:none;
  }
  .pt-run-resize-bar{
    width:100%;
    height:1px;
    border-radius:9999px;
    background:color-mix(in srgb,var(--foreground) 14%,transparent);
    transition:background-color 120ms ease;
  }
  .pt-run-resize:is(:hover,:focus-visible,[data-resizing]) .pt-run-resize-bar{
    background:color-mix(in srgb,var(--foreground) 32%,transparent);
  }
  .pt-run-resize:focus-visible{
    outline:1px solid var(--muted-foreground);
    outline-offset:-1px;
    border-radius:4px;
  }
  @media (forced-colors:active){.pt-run-resize-bar{background:CanvasText}}
  .pt-run-hover-card{
    position:fixed;
    top:0;
    left:0;
    z-index:9999;
    width:296px;
    max-width:min(320px,calc(100vw - 28px));
    padding:11px 13px;
    border-radius:10px;
    border:1px solid color-mix(in srgb,var(--border) 88%,transparent);
    background:var(--popover,var(--card,#18181b));
    color:var(--popover-foreground,var(--foreground));
    box-shadow:0 10px 28px rgba(0,0,0,.32),0 2px 8px rgba(0,0,0,.18);
    pointer-events:none;
    visibility:hidden;
    opacity:0;
    transform:translate3d(-4px,0,0);
    transition:opacity 120ms ease,transform 120ms ease;
    box-sizing:border-box;
  }
  .pt-run-hover-card[data-open="true"]{
    visibility:visible;
    opacity:1;
    transform:translate3d(0,0,0);
  }
  .pt-run-hc-title{
    font-size:13px;
    font-weight:var(--agy-fw-semibold,600);
    line-height:1.35;
    color:var(--foreground);
    display:-webkit-box;
    -webkit-line-clamp:2;
    -webkit-box-orient:vertical;
    overflow:hidden;
    word-break:break-word;
  }
  .pt-run-hc-meta{
    display:flex;
    flex-direction:column;
    gap:4px;
    margin-top:6px;
    font-size:11.5px;
    line-height:1.3;
    color:var(--muted-foreground);
  }
  .pt-run-hc-row{
    display:flex;
    align-items:center;
    gap:6px;
    min-width:0;
  }
  .pt-run-hc-row-icon{
    flex:none;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    width:12px;
    height:12px;
    color:var(--muted-foreground);
  }
  .pt-run-hc-row-text{
    min-width:0;
    overflow:hidden;
    text-overflow:ellipsis;
    white-space:nowrap;
  }
  .pt-run-hc-status-dot{
    width:6px;
    height:6px;
    border-radius:9999px;
    flex:none;
    background:var(--primary);
  }
  .pt-run-hc-status-dot[data-tone="waiting"]{background:#F59E0B}
  .pt-run-hc-status-dot[data-tone="stopping"]{background:var(--muted-foreground)}
  .pt-run-hc-preview{
    margin-top:8px;
    padding-top:8px;
    border-top:1px solid color-mix(in srgb,var(--border) 68%,transparent);
  }
  .pt-run-hc-prompt{
    font-size:12px;
    font-weight:var(--agy-fw-medium,500);
    line-height:1.38;
    color:var(--foreground);
    display:-webkit-box;
    -webkit-line-clamp:2;
    -webkit-box-orient:vertical;
    overflow:hidden;
    word-break:break-word;
  }
  .pt-run-hc-reply{
    margin-top:4px;
    font-size:11.5px;
    line-height:1.42;
    color:var(--muted-foreground);
    display:-webkit-box;
    -webkit-line-clamp:3;
    -webkit-box-orient:vertical;
    overflow:hidden;
    word-break:break-word;
  }
  .pt-run-hc-foot{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:8px;
    margin-top:6px;
    font-size:10.5px;
    line-height:1.2;
    color:color-mix(in srgb,var(--muted-foreground) 80%,transparent);
    font-variant-numeric:tabular-nums;
  }

  /* =========================================================
     3. 侧栏「未读 / 进行中」：保留双行项目显示，调小主副字号与行高
     ========================================================= */
  .pt-run-group {
    margin-bottom: 0 !important;
    padding-bottom: 0 !important;
  }



  .pt-run-item {
    gap: 1px !important;
    padding: 4px 8px !important;
  }

  /* 主标题字号调小至与原生「已置顶」一致（可按喜好微调 12px ~ 13px） */
  .pt-run-item .pt-run-title {
    font-size: 12.5px !important;
    line-height: 1.3 !important;
  }

  /* 下方项目名与步数字号同步收小，保持层次协调 */
  .pt-run-item .pt-run-meta {
    font-size: 11px !important;
    line-height: 1.2 !important;
  }

  .pt-run-item .pt-run-proj svg {
    width: 10px !important;
    height: 10px !important;
  }

  /* 将右侧悬停关闭按钮（×）上移并收紧尺寸，与上方主标题行对齐、不压到下方步数 */
  .pt-run-row > .pt-run-dismiss {
    inset-block-start: 2px !important;
    inset-inline-end: 4px !important;
    width: 18px !important;
    height: 18px !important;
    padding: 0 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
    line-height: 1 !important;
  }

  /* Keep the title out of the dismiss hit area, including at narrow widths. */
  .pt-run-row .pt-run-top {padding-inline-end:16px}
  /* The scroll gutter may be overlaid, reserved or absent depending on the OS. */
  .pt-run-list > * {flex-shrink:0;margin-inline-end:max(0px,100% - 100cqi)}
  .pt-run-item,.pt-run-side-question {border:0;text-align:start;font-family:inherit}
  .pt-run-side-question {flex:1;min-width:0;background:transparent}
  .pt-run-chev {display:inline-grid;place-items:center;width:13px;height:13px;line-height:10px;font-size:15px}
  .pt-run-top,.pt-run-meta {width:100%}
  .pt-run-list {overscroll-behavior:contain}
  .pt-run-meta {min-width:0}
  .pt-run-proj svg {flex:none}
  .pt-run-item[data-status=read][aria-current=page] .pt-run-title {color:var(--muted-foreground)}
  .pt-run-item[data-status=read][aria-current=page] .pt-run-meta {opacity:.8}
  .pt-run-dismiss:not(:hover):not(:focus-visible) {pointer-events:none}
  .pt-run-row:hover .pt-run-dismiss,.pt-run-side-row:hover .pt-run-dismiss {pointer-events:auto}
  @media (hover:none){.pt-run-dismiss{pointer-events:auto!important}}
  @media (prefers-reduced-motion:reduce){& * {transition:none!important;animation:none!important}}
}
[data-cc-activity-root] {
  --cc-activity-inset:18px;
  flex:0 0 auto;
  margin-inline:8px var(--cc-activity-inset);
  min-width:0;
  -webkit-user-select:none;
  user-select:none;
}
[data-cc-activity-root] [hidden],[data-cc-activity-root][hidden]{display:none!important}
[data-cc-activity-root][data-cc-has-nav] {
  anchor-name:--cc-nav-start;
  padding-block-start:var(--cc-nav-reserve,30px);
}
/* The host draws a separator on scroll. With More above the monitor it
   would cut through the navigation block, above our actual divider. */
[data-sidebar-primary-navigation]:has(+ [data-cc-activity-root][data-cc-has-nav])::after {
  content:none!important;
}
/* The desktop scroll pane clips fixed descendants with layout/paint containment
   and an edge mask. Keep its normal overflow scrolling and the outer sidebar's
   containment. Release only the pane adjacent to our active navigation slot. */
[data-cc-activity-root][data-cc-has-nav]+[data-app-action-sidebar-scroll] {
  contain:style!important;
  clip-path:none!important;
  mask-image:none!important;
}
[data-app-action-sidebar-scroll] [data-sidebar-primary-navigation][data-cc-above-activity] {
  position:fixed!important;
  position-anchor:--cc-nav-start;
  top:anchor(top);
  left:anchor(left);
  width:anchor-size(width);
  padding-inline:0!important;
  z-index:2;
}
[data-cc-activity-root] .pt-run-item[data-cc-opening] {
  background:var(--sidebar-muted);
  transition:none;
}
[data-cc-activity-portal] {position:fixed;inset:0;z-index:9999;pointer-events:none}
`;

// activity-state.js
// Adapted from Agy Powertools v2.20.14, lib/native-sidebar-monitor.js.
// https://github.com/WhiteBr1ck/agy-powertools/tree/v2.20.14
// Copyright (c) 2026 WhiteBr1ck and contributors. MIT, see LICENSE.
// Keep the original monitor's ordering and independent unread/read queues.
// The adapter supplies only the current window's sidebar metadata, never a chat transcript.
function createActivityGroup(env) {
  const uiText=tr;
  let sideQuestionSnapshot;
  const getUnreadItems=()=>env.unread();
  const getRunningItems=()=>env.running().slice();
  const retainedItems = new Map();
  const retainedSideQuestions = new Map();
  const lastSeenUnread = new Map();
  const lastSeenActive = new Map();
  const pendingFinish = new Map();
  const viewedFinished = new Map();
  const dismissed = new Map();
  const activeOrder = new Map();
  let nextActiveOrder = 1;
  let dismissedRev = 0;
  let activeSideQuestions = new Map();
  const unreadSideQuestions = new Map();
  const retainedLimit = 20;
  const retainedSideQuestionLimit = 40;
  const auxLimit = 64;
  let pointerInGroup = false;

  const keepReadEnabled = opts => Boolean(opts?.enabled && opts.sidebarRunningGroup && opts.sidebarRunningGroupKeepRead);
  const isActiveStatus = status => status === 'waiting' || status === 'stopping' || status === 'running';
  const pruneMap = (map, limit = auxLimit) => {
    while (map.size > limit) map.delete(map.keys().next().value);
  };
  const deleteDismissed = id => {
    if (dismissed.delete(id)) {
      dismissedRev++;
      sideQuestionSnapshot = null;
    }
  };

  const readSummaries = () => env.directory();
  const classifySummaryFinish = (id, byId) => {
    const row=byId?.[id];
    return !row ? 'unknown' : isActiveStatus(row.status) ? 'active' :
      (row.status === 'idle' || row.status === 'read') ? 'finished' : 'unknown';
  };
  const isInvalidated = (id, byId) => Boolean(byId?.[id]?.archived);
  const recordDismissed = (id, { atMs = 0, stepCount = 0, hard = false, fromActive = false, wasMarked = false } = {}) => {
    if (!id) return;
    const prev = dismissed.get(id);
    dismissed.set(id, {
      atMs: Math.max(prev?.atMs || 0, atMs || 0),
      stepCount: Math.max(prev?.stepCount || 0, stepCount || 0),
      hard: Boolean(hard || prev?.hard),
      fromActive: Boolean(fromActive),
      wasMarked: Boolean(wasMarked)
    });
    dismissedRev++;
    sideQuestionSnapshot = null;
    pruneMap(dismissed);
  };
  const isActiveDismissed = (id, item) => {
    const entry = dismissed.get(id);
    if (!entry || !entry.fromActive) return false;
    if ((item?.updatedAtMs || 0) > entry.atMs || (item?.stepCount || 0) > entry.stepCount) return false;
    if (!entry.hard && !entry.wasMarked && Boolean(item?.markedAsUnread)) return false;
    return true;
  };
  const noteViewedFinished = id => {
    if (!id || !keepReadEnabled(env.options?.()) || dismissed.has(id)) return false;
    if (retainedItems.has(id) && !lastSeenActive.has(id)) return false;
    const summaries = readSummaries();
    const dirById = env.directory() || null;
    if (isInvalidated(id, dirById, summaries)) return false;
    const dirEntry = dirById?.[id] || null;
    const fallback = lastSeenActive.get(id) || pendingFinish.get(id) || lastSeenUnread.get(id)?.item || {
      id,
      title: dirEntry?.title || id,
      projectId: dirEntry?.projectId || '',
      projectName: dirEntry?.projectName || '',
      status: 'read',
      activeSubagents: 0,
      stepCount: 0,
      updatedAtMs: dirEntry?.updatedAtMs || 0
    };
    viewedFinished.set(id, fallback);
    pruneMap(viewedFinished);
    return true;
  };
  const clearRetentionState = () => {
    retainedItems.clear();
    retainedSideQuestions.clear();
    lastSeenUnread.clear();
    lastSeenActive.clear();
    pendingFinish.clear();
    viewedFinished.clear();
    if (dismissed.size) { dismissed.clear(); dismissedRev++; }
    activeOrder.clear();
    activeSideQuestions.clear();
    unreadSideQuestions.clear();
    pointerInGroup = false;
    sideQuestionSnapshot = null;
  };
  const rememberRead = (item, keepRead) => {
    if (!item?.id) return;
    if (keepRead && retainedItems.has(item.id)) return;
    const { sideQuestions, carrierOnly, sideQuestionCarrier, ...parent } = item;
    retainedItems.set(item.id, { ...parent, status: 'read', activeSubagents: 0 });
  };
  const rememberReadSideQuestion = (parent, question) => {
    if (!parent?.id || !question?.id) return;
    const { sideQuestions, carrierOnly, sideQuestionCarrier, ...parentSnapshot } = parent;
    const existing = retainedSideQuestions.get(question.id);
    const cleanParent = { ...parentSnapshot, status: 'read', activeSubagents: 0 };
    retainedSideQuestions.delete(question.id);
    retainedSideQuestions.set(question.id, {
      parent: existing?.parent ? { ...existing.parent, ...cleanParent } : cleanParent,
      question: {
        ...(existing?.question || {}),
        ...question,
        id: question.id,
        parentId: parent.id,
        title: question.title || existing?.question?.title || '',
        updatedAtMs: question.updatedAtMs || existing?.question?.updatedAtMs || parent.updatedAtMs || 0,
        status: 'read'
      }
    });
    while (retainedSideQuestions.size > retainedSideQuestionLimit) {
      retainedSideQuestions.delete(retainedSideQuestions.keys().next().value);
    }
  };
  const removeUnreadSideQuestions = parentId => {
    sideQuestionSnapshot = null;
    for (const [id, entry] of unreadSideQuestions) {
      if (entry.parent.id === parentId) unreadSideQuestions.delete(id);
    }
  };
  const removeRetainedSideQuestions = parentId => {
    let removed = false;
    for (const [id, entry] of retainedSideQuestions) {
      if (entry.parent.id === parentId) {
        retainedSideQuestions.delete(id);
        removed = true;
      }
    }
    return removed;
  };
  function collectUnreadSideQuestions(running, enabled, activeId) {
    const focused = env.isWindowFocused();
    if (sideQuestionSnapshot?.running === running && sideQuestionSnapshot.enabled === enabled &&
        sideQuestionSnapshot.activeId === activeId && sideQuestionSnapshot.focused === focused &&
        sideQuestionSnapshot.dismissedRev === dismissedRev) return sideQuestionSnapshot.byParent;
    const byParent = new Map();
    sideQuestionSnapshot = { running, enabled, activeId, focused, dismissedRev, byParent };
    if (!enabled) {
      activeSideQuestions.clear();
      unreadSideQuestions.clear();
      return byParent;
    }
    const next = new Map();
    const suppressedActive = new Set();
    for (const parent of running) {
      if (parent?.id && !parent.preview && isActiveDismissed(parent.id, parent)) {
        suppressedActive.add(parent.id);
        continue;
      }
      for (const question of parent.sideQuestions || []) {
        next.set(question.id, { parent, question });
        unreadSideQuestions.delete(question.id);
        retainedSideQuestions.delete(question.id);
      }
    }
    for (const [id, entry] of activeSideQuestions) {
      if (suppressedActive.has(entry.parent.id)) continue;
      if (next.has(id) || (focused && entry.parent.id === activeId)) continue;
      retainedSideQuestions.delete(id);
      unreadSideQuestions.set(id, { parent: entry.parent, question: { ...entry.question, status: 'unread' } });
      if (unreadSideQuestions.size > retainedLimit) unreadSideQuestions.delete(unreadSideQuestions.keys().next().value);
    }
    activeSideQuestions = next;
    for (const entry of unreadSideQuestions.values()) {
      if (suppressedActive.has(entry.parent.id)) continue;
      const list = byParent.get(entry.parent.id) || [];
      list.push(entry);
      byParent.set(entry.parent.id, list);
    }
    return byParent;
  }

  const flushNonCurrentRetained = () => {
    if (pointerInGroup || !retainedItems.size || keepReadEnabled(env.options?.())) return false;
    const activeId = env.currentId?.() || '';
    let changed = false;
    for (const id of [...retainedItems.keys()]) {
      if (id !== activeId) {
        retainedItems.delete(id);
        changed = true;
      }
    }
    return changed;
  };

  const retainUnreadItem = item => {
    if (!item?.id || item.preview || item.carrierOnly) return;
    const opts = env.options?.() || {};
    const keepRead = keepReadEnabled(opts);
    if (!opts.enabled || !opts.sidebarRunningGroup || (!opts.sidebarRunningGroupKeepUnread && !keepRead)) return;
    if (item.status !== 'unread' && item.status !== 'read') return;
    if (dismissed.get(item.id)?.hard) return;
    deleteDismissed(item.id);
    if (keepRead) {
      if (item.status === 'unread') {
        if (item.sideQuestionCarrier) rememberRead(item, true);
        else lastSeenUnread.set(item.id, { item: lastSeenUnread.get(item.id)?.item || item, viewed: true });
      }
    } else {
      rememberRead(item, false);
    }
  };

  function getGroupItems(running = getRunningItems()) {
    const opts = env.options?.() || {};
    if (!opts.enabled || !opts.sidebarRunningGroup) {
      clearRetentionState();
      return [];
    }
    const keepUnread = Boolean(opts.sidebarRunningGroupKeepUnread);
    const keepRead = keepReadEnabled(opts);
    const unread = keepUnread || keepRead ? getUnreadItems() : [];
    const activeId = env.currentId?.() || '';
    const focused = env.isWindowFocused();
    const finishedChildren = collectUnreadSideQuestions(running, keepUnread || keepRead, activeId);
    const runningById = new Map();
    const unreadById = new Map();
    for (const item of running) {
      if (item?.id && !item.preview) runningById.set(item.id, item);
    }
    for (const item of unread) {
      if (item?.id && !runningById.has(item.id)) unreadById.set(item.id, item);
    }
    const isLive = id => runningById.has(id) || unreadById.has(id);

    for (const id of [...activeOrder.keys()]) {
      if (!runningById.has(id)) activeOrder.delete(id);
    }
    const newActive = [];
    for (const [id, item] of runningById) {
      if (!activeOrder.has(id)) newActive.push(item);
    }
    if (newActive.length > 1) {
      newActive.sort((a, b) => ((b.updatedAtMs || 0) - (a.updatedAtMs || 0)) || String(a.id).localeCompare(String(b.id)));
    }
    for (const item of newActive) activeOrder.set(item.id, nextActiveOrder++);

    for (const [id, entry] of [...dismissed.entries()]) {
      const runItem = runningById.get(id);
      if (runItem) {
        if (!entry.fromActive || !isActiveDismissed(id, runItem)) deleteDismissed(id);
        continue;
      }
      const unreadItem = unreadById.get(id);
      if (unreadItem) {
        const advanced = !entry.fromActive && (unreadItem.updatedAtMs || 0) > entry.atMs;
        const newlyMarked = !entry.hard && !entry.wasMarked && Boolean(unreadItem.markedAsUnread);
        if (advanced || newlyMarked) {
          deleteDismissed(id);
        } else {
          entry.fromActive = false;
          entry.atMs = Math.max(entry.atMs, unreadItem.updatedAtMs || 0);
          entry.wasMarked = Boolean(unreadItem.markedAsUnread);
        }
      }
    }

    let dirLoaded = false, cachedDirById = null;
    const getDirById = () => {
      if (!dirLoaded) {
        dirLoaded = true;
        cachedDirById = env.directory() || null;
      }
      return cachedDirById;
    };
    let summariesLoaded = false, cachedSummaries = null;
    const getSummaries = () => {
      if (!summariesLoaded) {
        summariesLoaded = true;
        cachedSummaries = readSummaries();
      }
      return cachedSummaries;
    };

    if (!keepUnread && !keepRead) {
      retainedItems.clear();
      retainedSideQuestions.clear();
      lastSeenUnread.clear();
      lastSeenActive.clear();
      pendingFinish.clear();
      viewedFinished.clear();
      if (dismissed.size) { dismissed.clear(); dismissedRev++; sideQuestionSnapshot = null; }
    } else {
      if (!keepRead) {
        retainedSideQuestions.clear();
        lastSeenActive.clear();
        pendingFinish.clear();
        viewedFinished.clear();
        if (dismissed.size) { dismissed.clear(); dismissedRev++; sideQuestionSnapshot = null; }
      }
      for (const [id, entry] of [...lastSeenUnread.entries()]) {
        if (isLive(id)) continue;
        lastSeenUnread.delete(id);
        const confirmed = viewedFinished.delete(id);
        if (dismissed.has(id)) continue;
        if ((id === activeId || (!keepRead && pointerInGroup) || (keepRead && (entry.viewed || confirmed)))
          && !isInvalidated(id, getDirById(), getSummaries())) {
          rememberRead(entry.item, keepRead);
        }
      }
      if (keepRead) {
        for (const [id, item] of [...lastSeenActive.entries()]) {
          if (runningById.has(id)) continue;
          lastSeenActive.delete(id);
          if (unreadById.has(id) || dismissed.has(id)) continue;
          const dir = getDirById(), summaries = getSummaries();
          if (isInvalidated(id, dir, summaries)) { viewedFinished.delete(id); continue; }
          if (viewedFinished.delete(id)) { rememberRead(item, true); continue; }
          if (id !== activeId || !focused) continue;
          const verdict = classifySummaryFinish(id, summaries);
          if (verdict === 'finished') rememberRead(item, true);
          else if (verdict === 'unknown') { pendingFinish.set(id, item); pruneMap(pendingFinish); }
        }
        for (const [id, item] of [...pendingFinish.entries()]) {
          if (isLive(id) || dismissed.has(id)) { pendingFinish.delete(id); continue; }
          const dir = getDirById(), summaries = getSummaries();
          if (isInvalidated(id, dir, summaries)) { pendingFinish.delete(id); viewedFinished.delete(id); continue; }
          if (viewedFinished.delete(id)) { pendingFinish.delete(id); rememberRead(item, true); continue; }
          const verdict = classifySummaryFinish(id, summaries);
          if (verdict === 'finished') { pendingFinish.delete(id); rememberRead(item, true); }
          else if (verdict === 'active') pendingFinish.delete(id);
        }
        for (const [id, fallback] of [...viewedFinished.entries()]) {
          if (isLive(id)) continue;
          viewedFinished.delete(id);
          if (dismissed.has(id) || !fallback || isInvalidated(id, getDirById(), getSummaries())) continue;
          rememberRead(fallback, true);
        }
      }
      const retainedHitUnread = new Set();
      for (const id of [...retainedItems.keys()]) {
        const invalidated = isInvalidated(id, getDirById(), getSummaries());
        if (keepRead && !invalidated && unreadById.has(id)) retainedHitUnread.add(id);
        if (isLive(id) || invalidated || (!keepRead && !pointerInGroup && id !== activeId)) {
          retainedItems.delete(id);
        }
      }
      if (keepRead) {
        for (const [id, item] of runningById) {
          if (!dismissed.has(id)) lastSeenActive.set(id, item);
        }
      }
      for (const [id, item] of unreadById) {
        if (dismissed.has(id)) { lastSeenUnread.delete(id); continue; }
        const prev = lastSeenUnread.get(id);
        const viewed = Boolean(keepRead && (prev?.viewed || retainedHitUnread.has(id) || viewedFinished.delete(id)));
        lastSeenUnread.set(id, { item, viewed });
      }
    }

    while (keepRead && retainedItems.size > retainedLimit) retainedItems.delete(retainedItems.keys().next().value);

    const rank = status => status === 'waiting' ? 0 : (status === 'unread' || status === 'read') ? 1 : status === 'stopping' ? 2 : 3;
    const seen = new Set();
    const merged = [];
    const retainedSideByParent = new Map();
    if (keepRead && retainedSideQuestions.size > 0) {
      for (const [sqId, entry] of [...retainedSideQuestions.entries()]) {
        if (activeSideQuestions.has(sqId) || unreadSideQuestions.has(sqId)) {
          retainedSideQuestions.delete(sqId);
          continue;
        }
        const parentId = entry?.parent?.id;
        if (!parentId || isInvalidated(parentId, getDirById(), getSummaries())) {
          retainedSideQuestions.delete(sqId);
          continue;
        }
        const list = retainedSideByParent.get(parentId) || [];
        list.push(entry);
        retainedSideByParent.set(parentId, list);
      }
    }
    const mergeSideQuestions = item => {
      const activeList = Array.isArray(item.sideQuestions) ? item.sideQuestions : [];
      const finished = finishedChildren.get(item.id) || [];
      const retained = retainedSideByParent.get(item.id) || [];
      if (!activeList.length && !finished.length && !retained.length) return item;
      const seenQ = new Set();
      const combined = [];
      const pushQuestion = q => {
        if (!q?.id || seenQ.has(q.id)) return;
        seenQ.add(q.id);
        combined.push(q);
      };
      for (const q of activeList) pushQuestion(q);
      for (const entry of finished) pushQuestion(entry.question);
      for (const entry of retained) pushQuestion(entry.question);
      return combined.length ? { ...item, sideQuestions: combined } : item;
    };
    const addItem = item => {
      seen.add(item.id);
      merged.push(mergeSideQuestions(item));
    };
    for (const item of running) {
      if (!item?.id || item.preview) continue;
      addItem(item);
    }
    if (keepUnread) {
      for (const item of unread) {
        if (!item?.id || seen.has(item.id)) continue;
        addItem(item);
      }
    }
    const dirById = (retainedItems.size > 0 || finishedChildren.size > 0 || retainedSideByParent.size > 0)
      ? getDirById()
      : null;
    const hydrateParent = item => {
      const fresh = dirById?.[item.id];
      return fresh ? {
        ...item,
        title: fresh.title || item.title,
        projectId: fresh.projectId || item.projectId,
        projectName: fresh.projectName || item.projectName,
        updatedAtMs: fresh.updatedAtMs || item.updatedAtMs
      } : item;
    };
    for (const item of retainedItems.values()) {
      if (!item?.id || seen.has(item.id)) continue;
      addItem(hydrateParent(item));
    }
    for (const [id, finished] of finishedChildren) {
      if (seen.has(id)) continue;
      if (isInvalidated(id, getDirById(), getSummaries())) {
        removeUnreadSideQuestions(id);
        continue;
      }
      const { sideQuestions, carrierOnly, ...parent } = finished[0].parent;
      addItem(hydrateParent({ ...parent, status: 'unread', activeSubagents: 0, sideQuestionCarrier: true }));
    }
    for (const [id, retained] of retainedSideByParent) {
      if (seen.has(id)) continue;
      const { sideQuestions, sideQuestionCarrier, ...parent } = retained[0].parent;
      addItem(hydrateParent({ ...parent, status: 'read', activeSubagents: 0, carrierOnly: true }));
    }
    if (!merged.length) return running;
    return merged.sort((a, b) => {
      const rankDiff = rank(a.status) - rank(b.status);
      if (rankDiff) return rankDiff;
      if (isActiveStatus(a.status)) {
        const orderDiff = (activeOrder.get(a.id) || 0) - (activeOrder.get(b.id) || 0);
        if (orderDiff) return orderDiff;
      }
      return ((b.updatedAtMs || 0) - (a.updatedAtMs || 0)) || String(a.id).localeCompare(String(b.id));
    });
  }

  function clearRead() {
    if (!keepReadEnabled(env.options())) return;
    const dirById = env.directory() || null;
    const dismissSnap = (id, snap, fromActive = false) => recordDismissed(id, {
      atMs: Math.max(snap?.updatedAtMs || 0, dirById?.[id]?.updatedAtMs || 0),
      stepCount: snap?.stepCount || 0,
      hard: false,
      fromActive,
      wasMarked: Boolean(snap?.markedAsUnread)
    });
    for (const [id, item] of retainedItems) dismissSnap(id, item, false);
    for (const entry of retainedSideQuestions.values()) {
      if (entry?.parent?.id && !lastSeenActive.has(entry.parent.id)) dismissSnap(entry.parent.id, entry.parent, false);
    }
    for (const [id, entry] of lastSeenUnread) {
      if (entry.viewed) { entry.viewed = false; dismissSnap(id, entry.item, false); }
    }
    for (const [id, fallback] of viewedFinished) dismissSnap(id, lastSeenActive.get(id) || fallback, lastSeenActive.has(id));
    for (const [id, item] of pendingFinish) dismissSnap(id, item, false);
    retainedItems.clear();
    retainedSideQuestions.clear();
    viewedFinished.clear();
    pendingFinish.clear();
  }
  function dismiss(item) {
    if (!keepReadEnabled(env.options?.())) return;
    const prevRetained = retainedItems.get(item.id);
    const removedParent = retainedItems.delete(item.id);
    const removedSides = removeRetainedSideQuestions(item.id);
    if (!removedParent && !removedSides) return;
    viewedFinished.delete(item.id);
    pendingFinish.delete(item.id);
    const dirEntry = env.directory()?.[item.id] || null;
    recordDismissed(item.id, {
      atMs: Math.max(prevRetained?.updatedAtMs || 0, item?.updatedAtMs || 0, dirEntry?.updatedAtMs || 0),
      stepCount: Math.max(prevRetained?.stepCount || 0, item?.stepCount || 0),
      hard: false,
      fromActive: lastSeenActive.has(item.id),
      wasMarked: Boolean((prevRetained || item)?.markedAsUnread)
    });
  }
  function viewedSide(item,question) {
    const unreadEntry = unreadSideQuestions.get(question.id);
    if (unreadSideQuestions.delete(question.id)) {
      sideQuestionSnapshot = null;
      if (keepReadEnabled(env.options?.()) && !dismissed.get(item.id)?.hard) {
        deleteDismissed(item.id);
        rememberReadSideQuestion(item, { ...(unreadEntry?.question || {}), ...question });
        const nativeUnread = lastSeenUnread.get(item.id);
        if (nativeUnread || (item.status === 'unread' && !item.sideQuestionCarrier)) {
          lastSeenUnread.set(item.id, { item: nativeUnread?.item || item, viewed: true });
        }
      }
    }
  }
  function header(items) {
    const keepRead=keepReadEnabled(env.options());
    const hasUnreadSide = item => Boolean(item.sideQuestions?.some(q => q.status === 'unread'));
    const hasReadSide = item => Boolean(item.sideQuestions?.some(q => q.status === 'read'));
    const hasRead = keepRead && items.some(item => item.status === 'read' || hasReadSide(item));
    const hasRunning = items.some(item => item.status !== 'unread' && item.status !== 'read');
    const hasUnread = items.some(item => item.status === 'unread' || item.status === 'read' || hasUnreadSide(item));
    const activeBadgeCount = items.filter(item => item.status !== 'read' || hasUnreadSide(item)).length;
    const groupTitle = hasUnread && !hasRunning
      ? (hasRead && activeBadgeCount === 0 ? uiText('已读', 'Read') : uiText('未读', 'Unread'))
      : (hasUnread && hasRunning ? uiText('未读 / 进行中', 'Unread / Running') : uiText('进行中', 'Running'));
    return { hasRead, activeBadgeCount, groupTitle };
  }
  return { items:getGroupItems, header, clearRead, dismiss, viewedSide, noteViewedFinished,
    reset:clearRetentionState,
    opened(item) {
      retainUnreadItem(item);
      if(!keepReadEnabled(env.options())) removeUnreadSideQuestions(item.id);
    },
    dismissSide(id){if(keepReadEnabled(env.options())) retainedSideQuestions.delete(id);},
    pointer(inside){
      const wasIn=pointerInGroup;
      pointerInGroup=inside;
      return !inside && wasIn && flushNonCurrentRetained();
    },
    // Persist only bounded identifiers during a renderer hot reload, never content.
    readIds:()=>Array.from(retainedItems.keys()),
    restoreRead(item){if(keepReadEnabled(env.options())&&!dismissed.has(item.id))rememberRead(item,true);}
  };
}

// activity-source.js
// Read-only Codex adapter. Ignore text previews, tool arguments, session paths and log contents
// in thread/list. Keep only the metadata needed by the monitor.
const activityId = id => typeof id==='string' && /^[a-z0-9][a-z0-9_~-]{0,127}$/i.test(id) ? id : '';
const activityLocalId = id => activityId(String(id||'').replace(/^local:/,''));
const activityActive = s => s==='running'||s==='waiting'||s==='stopping';
const activityMillis = v => {
  const n=typeof v==='string'&&/\D/.test(v)?Date.parse(v):Number(v);
  return Number.isFinite(n)&&n>0 ? (n<1e11?n*1000:n) : 0;
};
function activityProjectIndex(projects=[]) {
  const byId=new Map(), dirs=[];
  const tidy=path=>String(path||'').replace(/\\/g,'/').replace(/^\/\/\?\//,'').replace(/\/+$/,'');
  const key=path=>/^[a-z]:\//i.test(path)?path.toLowerCase():path;
  for(const p of projects) {
    if(!p?.name||!p.id)continue;
    byId.set(p.id,String(p.name));
    for(const root of Array.isArray(p.roots)?p.roots:[]) {
      const path=tidy(root?.path||root);
      if(path)dirs.push([key(path),String(p.name)]);
    }
  }
  dirs.sort((a,b)=>b[0].length-a[0].length);
  return row=>{
    if(byId.has(row.projectId))return byId.get(row.projectId);
    const cwd=tidy(row.cwd);
    if(!cwd)return '';
    const here=key(cwd),found=dirs.find(([base])=>here===base||here.startsWith(base+'/'));
    return found?.[1]||cwd.split('/').pop()||'';
  };
}
// Old threads can have spurious turn positions before desktop receipts existed.
// A threadStart receipt, unlike a turn position, is an explicit user action.
const ACTIVITY_RECEIPTS_SINCE=Date.parse('2026-11-10T08:45:10Z');
function eligibleReceipt(row,receipt) {
  if(!receipt||typeof receipt!=='object')return null;
  if(receipt.firstUnread===null||receipt.firstUnread?.type==='threadStart')return receipt;
  return activityMillis(row?.createdAt)>=ACTIVITY_RECEIPTS_SINCE?receipt:null;
}
function activityStatus(row){
  const type=row.status?.type||row.status,flags=row.status?.activeFlags;
  if(type==='waiting'||(Array.isArray(flags)&&flags.some(f=>f==='waitingOnApproval'||f==='waitingOnUserInput')))return 'waiting';
  if(type==='stopping')return 'stopping';
  return (type==='active'||type==='running'||type==='inProgress')?'running':'idle';
}
function activityEntry(row,receipt,project) {
  const id=activityId(row?.id);
  if(!id||row.archived||row.killed||row.ephemeral)return null;
  const role=row.source?.subAgent?.thread_spawn||row.source?.subAgent?.threadSpawn;
  const parentId=activityId(row.parentThreadId||role?.parent_thread_id||role?.parentThreadId||row.attachedToThreadId);
  if((row.source?.subAgent||row.agentRole||row.agentNickname)&&!parentId)return null;
  const status=activityStatus(row);
  const label=String(row.name||row.title||row.agentNickname||'').trim().replace(/\s+/g,' ');
  receipt=eligibleReceipt(row,receipt);
  const unread=receipt?.firstUnread;
  return {id, title:label||tr('新聊天','New chat'), projectName:project(row), projectId:row.projectId||'',
    status, stepCount:Math.max(0,Number(row.stepCount)||0),updatedAtMs:activityMillis(row.updatedAt??row.createdAt),
    markedAsUnread:unread?.type==='threadStart'||row.markedAsUnread===true,
    unread:receipt&&'firstUnread' in receipt?unread!=null:typeof row.unread==='boolean'?row.unread:null,
    revision:String(receipt?.revision??''), parentId, side:!!row.attachedToThreadId,
    activeSubagents:Math.max(0,Number(row.activeSubagents)||0)};
}
function aggregateActivity(rows) {
  // Subagents belong to the top-level chat. Do not turn ordinary forks into children.
  const all=new Map(rows.map(row=>[row.id,row])), parents=new Map(), rank={idle:0,running:1,stopping:2,waiting:3};
  for(const row of all.values())if(!row.parentId)parents.set(row.id,{...row});
  const counts=new Map();
  for(const row of all.values()){
    if(!row.parentId||!activityActive(row.status))continue;
    let ancestor=row.parentId;
    const seen=new Set([row.id]);
    while(ancestor&&!seen.has(ancestor)&&all.get(ancestor)?.parentId) {
      seen.add(ancestor);ancestor=all.get(ancestor).parentId;
    }
    const p=parents.get(ancestor);
    if(!p||seen.has(ancestor))continue;
    if(row.side) (p.sideQuestions||=[]).push({id:row.id,title:row.title,status:row.status,updatedAtMs:row.updatedAtMs});
    else {
      const n=(counts.get(ancestor)||0)+1;counts.set(ancestor,n);
      p.activeSubagents=Math.max(n,p.activeSubagents);
    }
    if(rank[row.status]>rank[p.status]&&!(row.status==='stopping'&&p.status==='running'))p.status=row.status;
    p.updatedAtMs=Math.max(p.updatedAtMs,row.updatedAtMs);
  }
  return parents;
}
function createActivitySource(ctx,onSupplement) {
  const service=name=>{try{return ctx.get?.(name)}catch{return undefined}};
  let local=null,fallback=null,connecting=null,retryAt=0,disposed=false;
  // A renderer reload can leave a bridge promise unresolved. Detach our timers/listeners
  // without cancelling the host request or changing the underlying conversation.
  const reads=new Set();
  function read(fn,timeout=4500,owner){
    if(disposed)return Promise.reject(Error('Monitor disposed'));
    return new Promise((resolve,reject)=>{
      const done=(cb,value)=>{
        if(!reads.delete(cancel))return;
        owner?.delete(cancel);clearTimeout(timer);cb(value);
      };
      const cancel=()=>done(reject,Error('Monitor read interrupted'));
      const timer=setTimeout(cancel,timeout);
      reads.add(cancel);owner?.add(cancel);
      try{Promise.resolve(fn()).then(value=>done(resolve,value),error=>done(reject,error));}
      catch(error){done(reject,error);}
    });
  }
  const base={useStateDbOnly:true,sortKey:'updated_at',sourceKinds:['vscode','cli','appServer','subAgentThreadSpawn']};
  // Keep exactly one set of caches per live local bridge. Public sessions have a
  // different cursor and ordering and must never share an audit with the local index.
  function createReader(host){
    const advanced=!!host;
    let stopped=false,head=null,index=activityProjectIndex(),projectsAt=0,loadedAt=0,loading;
    const liveReads=new Set(),queued=new Set();
    let tracking=new Map(),audit=null,auditAt=0,exactAt=0;
    let historyJob=null,exactJob=null,generation=0,jobId=0;
    const valid=()=>!disposed&&!stopped&&host?.disposed!==true;
    function enqueue(id){
      // A host that ignores includedThreadIds cannot drain this queue. Bound
      // discovery memory even if loaded ids churn throughout a long session.
      if(queued.size>=4096&&!queued.has(id))queued.delete(queued.values().next().value);
      queued.add(id);
    }
    const request=(kind,params)=>read(()=>host.sendRequest(kind,params),4500,liveReads);
    async function list(opts){
      let page;
      if(advanced)page=await request('thread/list',{...base,...opts});
      else {
        const sessions=service('sessions');
        if(!sessions?.list)throw Error('Thread list unavailable');
        page=await read(()=>sessions.list(opts),4500,liveReads);
      }
      if(!Array.isArray(page?.data))throw Error('Invalid thread list');
      return page;
    }
    // Auxiliary lists do not own the critical path. Only publish complete project
    // maps, and check off-page loaded ids once per refresh (active ones stay tracked).
    async function projects(){
      projectsAt=Date.now()+60000;
      const entries=[],seen=new Set();
      let cursor=null;
      try{
        while(valid()&&seen.size<10){
          const page=await request('project/list',{limit:100,cursor});
          if(!valid()||!Array.isArray(page?.data))return;
          entries.push(...page.data);
          cursor=page.nextCursor;
          if(!cursor){
            index=activityProjectIndex(entries);
            projectsAt=Date.now()+300000;
            return;
          }
          if(seen.has(cursor))return;
          seen.add(cursor);
        }
      }catch{ /* Project labels fall back to cwd. */ }
    }
    async function refreshLoaded(){
      loadedAt=Date.now()+15000;
      const ids=new Set(),seen=new Set();
      let cursor;
      try{
        while(valid()&&seen.size<10){
          const page=await request('thread/loaded/list',{limit:256,...(cursor?{cursor}:{})});
          if(!valid()||!Array.isArray(page?.data))break;
          for(const id of page.data)if(activityId(id))ids.add(id);
          cursor=page.nextCursor;
          if(!cursor||seen.has(cursor))break;
          seen.add(cursor);
        }
      }catch{ /* Existing active children remain tracked even on a partial response. */ }
      if(valid())for(const id of ids)enqueue(id);
    }
    function batch(){return {rows:new Map(),archived:new Set(),checked:new Set()};}
    function collect(out,page,filter){
      for(const row of page.data){
        const id=activityId(row?.id);
        if(!id||out.archived.has(id))continue;
        if(row.archived||row.killed){out.rows.delete(id);out.archived.add(id);continue;}
        const receipt=page.readStates?.[id];
        if(filter&&!filter(row,receipt))continue;
        const item=activityEntry(row,receipt,index);
        if(item&&!out.rows.has(id))out.rows.set(id,item);
      }
    }
    // Continuations are opportunistic: two pages per slice, one for old history.
    // A manual threadStart does not bump updatedAt. Crossing the legacy turn cutoff
    // is a reason to slow down, never to permanently ignore all older marks.
    async function history(cursorState,watch){
      const out=batch();
      try{
        for(let i=0;i<2&&valid()&&!interactionBusy;i++){
          const {cursor,seen}=cursorState;
          const page=await list({limit:100,cursor});
          if(!valid())break;
          collect(out,page,(r,s)=>!advanced||watch.has(r.id)||queued.has(r.id)||activityActive(activityStatus(r))||
            r.unread===true||r.markedAsUnread===true||eligibleReceipt(r,s)?.firstUnread!=null);
          seen.add(cursor);
          const next=page.nextCursor;
          if(!page.data.length||!next||seen.has(next)||seen.size>=512){
            audit=null;
            auditAt=Date.now()+60000;
            break;
          }
          cursorState.cursor=next;
          const last=activityMillis(page.data.at(-1)?.updatedAt);
          const cold=advanced&&last&&last<ACTIVITY_RECEIPTS_SINCE;
          cursorState.resumeAt=Date.now()+(cold?5000:1500);
          if(cold)break;
        }
      }catch{
        // A failed/expired cursor is not an archive and does not disable the bridge.
        audit=null;auditAt=Date.now()+30000;
      }
      return out;
    }
    // Follow every active child's parent chain. Use known edges to batch multiple
    // depths in a single request on subsequent ticks. Only a complete, scoped query
    // can establish absence; never infer it from a timeout or a truncated page.
    function ancestors(rows,ids){
      for(const row of rows.values()){
        if(!activityActive(row.status))continue;
        let id=row.parentId;
        for(let level=0;id&&level<10;level++){
          ids.add(id);id=rows.get(id)?.parentId;
        }
      }
    }
    async function exact(ids,known){
      const out=batch();
      try{
        for(let depth=0;depth<10&&valid()&&ids.length;depth++){
          for(let i=0;i<ids.length&&valid();i+=100){
            const subset=ids.slice(i,i+100),scope=new Set(subset),seen=new Set();
            let cursor;
            do{
              const page=await list({limit:100,includedThreadIds:subset,...(cursor?{cursor}:{})});
              if(!valid())return out;
              if(page.data.some(r=>!scope.has(r?.id))){
                exactAt=Date.now()+60000;return out;
              }
              collect(out,page);
              cursor=page.nextCursor;
              if(!cursor){
                for(const id of subset)out.checked.add(id);
                break;
              }
              if(seen.has(cursor)||!page.data.length||seen.size>=99)return out;
              seen.add(cursor);
            }while(valid());
          }
          const next=new Set();
          for(const [id,row] of out.rows)known.set(id,row);
          ancestors(known,next);
          ids=[...next].filter(id=>!known.has(id)&&!out.checked.has(id));
        }
      }catch{exactAt=Date.now()+3000;}
      return out;
    }
    // Never wait for a slow supplemental page to paint the recent activity. Keep
    // its bounded, normalized result for the next snapshot, not raw host responses.
    const stage=promise=>({promise,order:++jobId,newer:new Set()});
    // A newer head may report a read, an archive or a reactivation and then move
    // past that id again before an older request settles. Remember those ids on
    // the request itself; drop both stale rows and stale negative results.
    function supersede(job,batch,order=Infinity){
      if(!job||job.order>=order)return;
      for(const id of batch.rows.keys())job.newer.add(id);
      for(const id of batch.archived)job.newer.add(id);
      for(const id of batch.checked)job.newer.add(id);
    }
    async function within(job,deadline){
      if(!job)return;
      try{return await read(()=>job,Math.max(0,deadline-Date.now()),liveReads);}catch{return null;}
    }
    async function take(watch,full){
      const epoch=++generation,deadline=Date.now()+(full?32:16);
      // A notification id may only be supplied for one poll. Keep it until the
      // head or a scoped lookup has actually answered, even behind a slow batch.
      if(advanced)for(const id of watch)enqueue(id);
      const recent=head??=list({limit:advanced?48:100}).finally(()=>{head=null;});
      if(advanced&&Date.now()>=projectsAt)void projects();
      if(advanced&&!loading&&Date.now()>=loadedAt)loading=refreshLoaded().finally(()=>{loading=null;});
      const page=await recent;
      if(!valid())return null;
      const out=batch(),missing=new Set();
      const append=(extra,job)=>{
        for(const id of extra.archived)if(!job.newer.has(id)&&!out.rows.has(id))out.archived.add(id);
        for(const [id,r] of extra.rows){
          if(!job.newer.has(id)&&!out.rows.has(id)&&!out.archived.has(id))out.rows.set(id,r);
        }
      };
      if(full&&!audit&&!historyJob&&page.nextCursor&&Date.now()>=auditAt){
        audit={cursor:page.nextCursor,seen:new Set(),resumeAt:0};
      }
      if(audit&&!historyJob&&!interactionBusy&&(full||Date.now()>=audit.resumeAt))historyJob=stage(history(audit,watch));
      const tail=historyJob;
      let extra;
      if(tail)[extra]=await Promise.all([within(tail.promise,deadline),within(loading,deadline)]);
      else if(loading)await within(loading,deadline);
      if(!valid())return null;
      collect(out,page);
      supersede(tail,out);supersede(exactJob,out);
      if(extra){
        if(historyJob===tail)historyJob=null;
        append(extra,tail);supersede(exactJob,extra,tail.order);
      }
      if(advanced){
        const finish=async job=>{
          const details=await within(job.promise,deadline);
          if(!valid()||!details)return;
          if(exactJob===job)exactJob=null;
          append(details,job);supersede(historyJob,details,job.order);
          for(const id of details.checked){
            if(job.newer.has(id))continue;
            out.checked.add(id);queued.delete(id);
            if(!out.rows.has(id)&&!out.archived.has(id)&&watch.has(id))missing.add(id);
          }
        };
        if(exactJob)await finish(exactJob);
        if(valid()&&!exactJob&&Date.now()>=exactAt){
          const wanted=new Set([...watch,...tracking.keys(),...queued]);
          ancestors(out.rows,wanted);
          const ids=[...wanted].filter(id=>!out.rows.has(id)&&!out.archived.has(id)&&!out.checked.has(id));
          if(ids.length){
            exactJob=stage(exact(ids,new Map(out.rows)));
            await finish(exactJob);
          }
        }
        if(!valid())return null;
        if(epoch===generation){
          const keep=new Set(),now=Date.now();
          // An idle parent alone is inconclusive when a collapsed child's exact
          // query is still pending. Never overwrite a fresh or confirmed absence.
          for(const [id,prior] of tracking){
            if(!out.rows.has(id)&&!out.archived.has(id)&&!out.checked.has(id)&&prior.until>now){
              out.rows.set(id,prior.row);
            }
          }
          for(const [id,row] of out.rows){
            queued.delete(id);
            if(activityActive(row.status))keep.add(id);
          }
          for(const id of out.archived)queued.delete(id);
          ancestors(out.rows,keep);
          const next=new Map();
          for(const id of keep){
            const row=out.rows.get(id),prior=tracking.get(id);
            if(row)next.set(id,prior?.row===row?prior:{row,until:now+60000});
          }
          tracking=next;
        }
      }
      // Do not hold first paint for slow off-page lookups. Once they settle, the
      // monitor can consume the completed batch without waiting for the idle tick.
      if(onSupplement&&(loading||exactJob||historyJob)){
        const wake=()=>{if(valid()&&epoch===generation)onSupplement();};
        const jobs=[loading,exactJob?.promise,historyJob?.promise].filter(Boolean);
        for(const job of jobs)job.then(wake,()=>{});
      }
      return {rows:aggregateActivity([...out.rows.values()]),archived:out.archived,missing,advanced};
    }
    return {host,take,close(){
      stopped=true;audit=historyJob=exactJob=loading=null;
      for(const cancel of liveReads)cancel();
      queued.clear();tracking.clear();
    }};
  }
  async function localReader(){
    if(disposed||Date.now()<retryAt)return null;
    if(local&&local.host.disposed!==true)return local;
    if(!connecting){
      local?.close();local=null;
      connecting=read(()=>window.__codexPlusResolveLocalHostClient?.()).then(host=>{
        if(disposed)return null;
        if(host?.hostId==='local'&&host.disposed!==true&&typeof host.sendRequest==='function'){
          local=createReader(host);fallback?.close();fallback=null;
        }else retryAt=Date.now()+60000;
        return local;
      }).catch(()=>{retryAt=Date.now()+30000;return null;}).finally(()=>{connecting=null;});
    }
    return connecting;
  }
  async function snapshot(watch,full) {
    if(disposed)return null;
    const ids=new Set([...watch].filter(activityId)),reader=await localReader();
    if(disposed)return null;
    if(reader){
      try{return await reader.take(ids,full);}
      catch{
        if(disposed)return null;
        if(reader===local){
          reader.close();local=null;retryAt=Date.now()+30000;
        }
      }
    }
    if(disposed)return null;
    try{return await (fallback??=createReader(null)).take(ids,full);}
    catch(error){if(disposed)return null;throw error;}
  }
  // Count the user's messages, assistant messages and tool calls, once per event.
  // A sequence number also counts bookkeeping (usage, tool results, etc.); it isn't a step count.
  const counts=new Map();
  // Resume long histories after a renderer or extension reload in this tab.
  // Only keep the cursor of currently pinned threads, never event text. A saved
  // cursor is provisional: the first read always validates the overlapping event.
  const cursorKey='codexpp-sidebar:step-cursors:v1';
  let cursorsChecked=false;
  function resumeCursors(){
    if(cursorsChecked)return;
    cursorsChecked=true;
    try{
      const raw=sessionStorage.getItem(cursorKey);
      if(!raw)return;
      sessionStorage.removeItem(cursorKey);
      if(raw.length>6000)return;
      const entries=JSON.parse(raw),now=Date.now();
      if(!Array.isArray(entries))return;
      for(const entry of entries.slice(0,20)){
        if(!Array.isArray(entry))continue;
        const [id,count,last,turns,time]=entry;
        if(!activityId(id)||![count,last,turns,time].every(Number.isSafeInteger)||
           count<500||count>10000000||last<0||turns<0||turns>count||now<time||now-time>1800000)continue;
        counts.set(id,{count,last,turns,time,complete:false});
      }
    }catch{/* Storage is optional. */}
  }
  function saveCursors(ids){
    try{
      if(!cursorsChecked&&ids.length)return;
      const entries=[];
      for(const id of ids){
        const row=counts.get(id);
        if(row?.count>=500&&Number.isSafeInteger(row.last))
          entries.push([id,row.count,row.last,row.turns,row.time]);
        if(entries.length===20)break;
      }
      if(entries.length)sessionStorage.setItem(cursorKey,JSON.stringify(entries));
      else sessionStorage.removeItem(cursorKey);
    }catch{/* No storage permission or quota. */}
  }
  let interactionBusy=false;
  function setInteractionBusy(busy){interactionBusy=!!busy;}
  function checkInteraction(visible){
    if(interactionBusy||(visible&&!visible()))throw Object.assign(Error('Monitor interaction in progress'),{code:'MONITOR_BUSY'});
  }
  async function stepCount(id,stamp,final,visible){
    const query=service('sessionQuery');
    if(!activityId(id)||!query?.listEvents||disposed)return null;
    resumeCursors();
    const cached=counts.get(id),now=Date.now();
    if(cached?.complete&&cached.stamp===stamp&&cached.final===final&&
       (final||now-cached.time<12000))return cached.count;
    let count=cached?.count||0,last=cached?.last,turns=cached?.turns||0;
    const types=['user/message','assistant/message','tool/call'];
    // Overlap one event to detect a rewind or a host that does not support offsets.
    // Bound work per tick and resume an unusually long thread on the next attempt.
    for(let i=0;i<20&&!disposed;i++){
      checkInteraction(visible);
      const overlap=count&&last!=null?1:0,offset=count-overlap;
      const page=await read(()=>query.listEvents(id,{types,offset,limit:500}));
      if(disposed||!Array.isArray(page))throw Error('Invalid event page');
      if(overlap&&page[0]?.seq!==last){
        counts.delete(id);
        if(i>0)throw Error('Inconsistent event offset');
        count=0;turns=0;last=undefined;continue;
      }
      for(let j=overlap;j<page.length;j++)if(page[j]?.type==='user/message')turns++;
      count=offset+page.length;
      last=page.at(-1)?.seq??last;
      if(page.length===500&&last==null)throw Error('Missing sequence');
      const complete=page.length<500;
      counts.set(id,{count,last,turns,stamp,time:now,final:final&&complete,complete});
      if(counts.size>128)counts.delete(counts.keys().next().value);
      if(complete)return count;
    }
    checkInteraction(visible);
    throw Error('More step pages pending');
  }
  async function preview(id) {
    const query=service('sessionQuery');
    if(disposed||!activityId(id)||!query?.listEvents)return null;
    const events=await read(()=>query.listEvents(id,{types:['user/message','assistant/message'],fromEnd:true,limit:24}));
    if(disposed||!Array.isArray(events))return null;
    const last=events.at(-1);
    let user=events.findLast(e=>e.type==='user/message');
    if(!user&&events.length===24){
      const tail=await read(()=>query.listEvents(id,{types:['user/message'],fromEnd:true,limit:1}));
      if(disposed)return null;
      user=tail?.[0];
    }
    const known=counts.get(id);
    const turnCount=known?.complete?known.turns:0;
    return {prompt:String(user?.data?.text||'').slice(0,200),turnCount,turnNumber:turnCount,
      assistantPreview:last?.type==='assistant/message'?String(last.data?.text||'').slice(0,200):'',
      timeMs:activityMillis(last?.time)};
  }
  return {snapshot,stepCount,preview,setInteractionBusy,saveCursors,dispose(){
    disposed=true;local?.close();fallback?.close();local=fallback=null;counts.clear();
    for(const cancel of reads)cancel();
  }};
}

// activity-controls.js
// Adapted from Agy Powertools v2.20.14, lib/native-sidebar-monitor.js.
// https://github.com/WhiteBr1ck/agy-powertools/tree/v2.20.14
// Copyright (c) 2026 WhiteBr1ck and contributors. MIT, see LICENSE.
function createActivityControls({root,handle,list,loadPreview,owned}) {
  const win=window, doc=document, uiText=tr;
  const AUTO_ROWS=5, MIN_LIST_HEIGHT=88;
  // The legacy pixel value may have been recorded by a click without a drag.
  // Start in automatic mode and retain only explicit new overrides.
  const LIST_HEIGHT_STORAGE_KEY='codexpp-sidebar:monitor-height:v2';
  const previewCache=new Map();
  let disposed=false, hoverCard=null, hoveredAnchor=null, hoverTimer, hoverSessionId=0, lastHide=0;
  let portal=null;
  function cleanPreviewText(raw) {
    return String(raw || '')
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[`*_~#>]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function formatHoverTime(ms, nowMs = Date.now()) {
    const val = Number(ms);
    if (!Number.isFinite(val) || val <= 0) return '';
    const d = new Date(val);
    if (Number.isNaN(d.getTime())) return '';
    const pad = n => String(n).padStart(2, '0');
    const hhmm = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    const now = new Date(nowMs);
    if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()) {
      return hhmm;
    }
    return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${hhmm}`;
  }
  const createSvgIcon = kind => {
    if (typeof doc?.createElementNS !== 'function') return null;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = doc.createElementNS(ns, 'svg');
    svg.setAttribute?.('width', '12');
    svg.setAttribute?.('height', '12');
    svg.setAttribute?.('viewBox', '0 0 16 16');
    svg.setAttribute?.('fill', 'none');
    svg.setAttribute?.('stroke', 'currentColor');
    svg.setAttribute?.('stroke-width', '1.4');
    svg.setAttribute?.('stroke-linecap', 'round');
    svg.setAttribute?.('stroke-linejoin', 'round');
    svg.setAttribute?.('aria-hidden', 'true');
    const path = doc.createElementNS(ns, 'path');
    if (kind === 'folder') {
      path.setAttribute?.('d', 'M2 4.2A1.2 1.2 0 0 1 3.2 3h3.1l1.3 1.4h5.2A1.2 1.2 0 0 1 14 5.6v6.2a1.2 1.2 0 0 1-1.2 1.2H3.2A1.2 1.2 0 0 1 2 11.8V4.2Z');
      svg.append?.(path);
    } else {
      const circle = doc.createElementNS(ns, 'circle');
      circle.setAttribute?.('cx', '8');
      circle.setAttribute?.('cy', '8');
      circle.setAttribute?.('r', '5.75');
      path.setAttribute?.('d', 'M8 4.8V8l2.2 1.4');
      svg.append?.(circle);
      svg.append?.(path);
    }
    return svg;
  };
  const positionHoverCard = anchor => {
    if (!hoverCard || !anchor || typeof anchor.getBoundingClientRect !== 'function') return;
    const rect = anchor.getBoundingClientRect();
    if (!rect || (!rect.width && !rect.height)) return;
    const groupRect = anchor.closest?.('.pt-run-group,aside,nav,[data-testid="sidebar"]')?.getBoundingClientRect?.() || rect;
    const vw = Math.max(320, Number(win?.innerWidth) || doc?.documentElement?.clientWidth || 1280);
    const vh = Math.max(240, Number(win?.innerHeight) || doc?.documentElement?.clientHeight || 800);
    const cr = typeof hoverCard.getBoundingClientRect === 'function' ? hoverCard.getBoundingClientRect() : null;
    const cw = Math.max(220, Number(cr?.width || hoverCard.offsetWidth || 296));
    const ch = Math.max(64, Number(cr?.height || hoverCard.offsetHeight || 120));
    const gap = 10, pad = 10;
    let left = Math.max(rect.right, groupRect.right || rect.right) + gap;
    if (left + cw > vw - pad && rect.left - cw - gap >= pad) {
      left = rect.left - cw - gap;
    }
    left = Math.max(pad, Math.min(vw - cw - pad, left));
    const top = Math.max(pad, Math.min(vh - ch - pad, rect.top - 4));
    if (hoverCard.style) {
      hoverCard.style.left = `${Math.round(left)}px`;
      hoverCard.style.top = `${Math.round(top)}px`;
    }
  };

  const renderHoverCardContent = (item, preview) => {
    const card = ensureHoverCard();
    if (!card || typeof doc?.createElement !== 'function') return;
    while (card.firstChild) card.firstChild.remove?.();
    card.textContent = '';

    const titleEl = doc.createElement('div');
    titleEl.className = 'pt-run-hc-title';
    titleEl.textContent = item.title || item.id;
    card.append?.(titleEl);

    const metaEl = doc.createElement('div');
    metaEl.className = 'pt-run-hc-meta';
    const appendMetaRow = (iconNode, textStr) => {
      const row = doc.createElement('div');
      row.className = 'pt-run-hc-row';
      const iconWrap = doc.createElement('span');
      iconWrap.className = 'pt-run-hc-row-icon';
      if (iconNode) iconWrap.append?.(iconNode);
      const txt = doc.createElement('span');
      txt.className = 'pt-run-hc-row-text';
      txt.textContent = textStr;
      row.append?.(iconWrap);
      row.append?.(txt);
      metaEl.append?.(row);
    };

    if (item.projectName) {
      appendMetaRow(createSvgIcon('folder'), item.projectName);
    }
    const updatedStr = formatHoverTime(item.updatedAtMs);
    if (updatedStr) {
      appendMetaRow(createSvgIcon('clock'), `${uiText('更新于', 'Updated')} ${updatedStr}`);
    }
    if (item.status === 'running' || item.preview) {
      const sp = doc.createElement('span');
      sp.className = 'pt-run-spinner';
      for (let i = 0; i < 4; i++) {
        const d = doc.createElement('span');
        d.className = 'pt-run-spinner-dot';
        sp.append?.(d);
      }
      const statusLabel = item.activeSubagents > 0
        ? `${uiText('进行中', 'Working')} (${uiText(`${item.activeSubagents} 子任务`, `${item.activeSubagents} sub`)})`
        : uiText('进行中', 'Working');
      appendMetaRow(sp, statusLabel);
    } else if (item.status && item.status !== 'idle' && item.status !== 'read') {
      const dot = doc.createElement('span');
      dot.className = 'pt-run-hc-status-dot';
      if (item.status === 'waiting') dot.setAttribute?.('data-tone', 'waiting');
      else if (item.status === 'stopping') dot.setAttribute?.('data-tone', 'stopping');
      const label = item.status === 'waiting'
        ? uiText('待确认', 'Waiting')
        : item.status === 'stopping'
          ? uiText('停止中', 'Stopping')
          : uiText('未读', 'Unread');
      appendMetaRow(dot, label);
    }
    if (metaEl.children?.length) card.append?.(metaEl);

    const promptText = cleanPreviewText(preview?.prompt);
    const replyText = cleanPreviewText(preview?.assistantPreview || preview?.progressText);
    if (promptText || replyText) {
      const prevBox = doc.createElement('div');
      prevBox.className = 'pt-run-hc-preview';
      prevBox.setAttribute?.('data-testid', 'agy-sidebar-hover-preview');
      if (promptText) {
        const pEl = doc.createElement('div');
        pEl.className = 'pt-run-hc-prompt';
        pEl.textContent = promptText;
        prevBox.append?.(pEl);
      }
      if (replyText) {
        const rEl = doc.createElement('div');
        rEl.className = 'pt-run-hc-reply';
        rEl.textContent = replyText;
        prevBox.append?.(rEl);
      }
      const footLeft = preview?.turnCount > 0 ? `${preview.turnNumber || preview.turnCount} / ${preview.turnCount}` : '';
      const footRight = formatHoverTime(preview?.timeMs || item.updatedAtMs);
      if (footLeft || footRight) {
        const footEl = doc.createElement('div');
        footEl.className = 'pt-run-hc-foot';
        const leftSpan = doc.createElement('span');
        leftSpan.textContent = footLeft;
        const rightSpan = doc.createElement('span');
        rightSpan.textContent = footRight;
        footEl.append?.(leftSpan);
        footEl.append?.(rightSpan);
        prevBox.append?.(footEl);
      }
      card.append?.(prevBox);
    }
    card.setAttribute?.('aria-hidden', 'false');
    card.setAttribute?.('data-open', 'true');
    positionHoverCard(hoveredAnchor);
  };

  function ensureHoverCard() {
    if(hoverCard?.isConnected)return hoverCard;
    portal=owned('div','activity-portal');
    hoverCard=doc.createElement('div');
    hoverCard.className='pt-run-hover-card';
    hoverCard.setAttribute('role','tooltip');
    hoverCard.id='cc-sidebar-activity-preview';
    portal.append(hoverCard);
    doc.body.append(portal);
    return hoverCard;
  }
  function hideHoverCard() {
    clearTimeout(hoverTimer);hoverSessionId++;
    if(hoverCard){lastHide=Date.now();portal?.remove();portal=null;hoverCard=null;}
    hoveredAnchor?.removeAttribute('aria-describedby');hoveredAnchor=null;
  }
  function hover(item,anchor,focus=false) {
    if(disposed||activeResizeCleanup||hoveredAnchor===anchor)return;
    hideHoverCard();
    const seq=hoverSessionId;
    hoveredAnchor=anchor;
    const valid=()=>!disposed&&hoverSessionId===seq&&anchor.isConnected&&
      (anchor.matches(':hover')||anchor===doc.activeElement);
    hoverTimer=setTimeout(async()=>{
      if(!valid())return;
      const key=[item.id,item.stepCount||0,item.updatedAtMs||0].join(':');
      const cached=previewCache.get(key);
      renderHoverCardContent(item,cached);
      anchor.setAttribute('aria-describedby',hoverCard.id);
      if(cached){previewCache.delete(key);previewCache.set(key,cached);return;}
      try{
        const preview=await loadPreview(item.id);
        if(preview&&valid()){
          previewCache.set(key,preview);
          if(previewCache.size>40)previewCache.delete(previewCache.keys().next().value);
          renderHoverCardContent(item,preview);
        }
      }catch{/* A read-only preview is optional. */}
    },focus||Date.now()-lastHide<360?0:150);
  }
  const maxListHeightLimit=()=>Math.max(480,Math.min(900,Math.floor((win.innerHeight||900)*0.72)));
  const clampListHeight=n=>Math.max(MIN_LIST_HEIGHT,Math.min(maxListHeightLimit(),Math.round(n)));
  // The CSS cap covers the first paint. Measure the actual rows after layout, so
  // the same number of conversations fits across fonts, zoom levels and badges.
  let automaticHeight=196, available=Infinity, manualHeight=null, activeResizeCleanup=null;
  try{
    const n=Number(win.localStorage.getItem(LIST_HEIGHT_STORAGE_KEY));
    if(Number.isFinite(n)&&n>0)manualHeight=clampListHeight(n);
  }catch{}
  const limit=()=>manualHeight??automaticHeight;
  function setListHeight(value,persist=false){
    manualHeight=value==null?null:clampListHeight(value);
    if(persist)try{
      if(manualHeight==null)win.localStorage.removeItem(LIST_HEIGHT_STORAGE_KEY);
      else win.localStorage.setItem(LIST_HEIGHT_STORAGE_KEY,String(manualHeight));
    }catch{}
    const px=Math.min(available,limit())+'px';
    if(list.style.maxHeight!==px)list.style.maxHeight=px;
    handle.setAttribute('aria-valuenow',String(Math.round(limit())));
    handle.setAttribute('aria-valuemax',String(maxListHeightLimit()));
    handle.setAttribute('aria-valuemin',String(MIN_LIST_HEIGHT));
  }
  // Observe only the leading conversations. An attached question belongs to its
  // parent and should not displace another conversation from the five-row budget.
  let sample=[],threadCount=0;
  const measure=new ResizeObserver(fit);
  function trackRows(){
    const rows=[];
    let count=0;
    for(let row=list.firstElementChild;row;row=row.nextElementSibling){
      if(row.firstElementChild?.classList.contains('pt-run-item')){
        if(count===AUTO_ROWS)break;
        count++;
      }
      rows.push(row);
    }
    if(rows.length===sample.length&&rows.every((el,i)=>sample[i]===el))return;
    measure.disconnect();
    sample=rows;threadCount=count;
    for(const row of rows)measure.observe(row,{box:'border-box'});
  }
  function fit(){
    if(disposed||list.hidden||!root.isConnected)return;
    const parent=root.parentElement;
    const top=root.getBoundingClientRect().top-parent.getBoundingClientRect().top;
    const reserved=parseFloat(root.style.getPropertyValue('--cc-nav-reserve'))||0;
    available=Math.max(48,parent.clientHeight-top-reserved-152);
    if(threadCount){
      const first=sample[0].getBoundingClientRect(),last=sample.at(-1).getBoundingClientRect();
      const style=win.getComputedStyle(list);
      const pad=parseFloat(style.paddingBlockStart)+parseFloat(style.paddingBlockEnd);
      const step=first.height+(parseFloat(style.rowGap)||0);
      const size=last.bottom-first.top+pad+(AUTO_ROWS-threadCount)*step;
      if(first.height>0&&Number.isFinite(size))automaticHeight=size;
    }
    setListHeight(manualHeight);
  }
  function startResize(event){
    if(disposed||activeResizeCleanup||event.button!==0||event.isPrimary===false)return;
    event.preventDefault();event.stopPropagation();hideHoverCard();
    const before=manualHeight, startHeight=list.getBoundingClientRect().height||limit();
    const startY=event.clientY, id=event.pointerId;
    const pointer=id!=null;
    const body=doc.body.style;
    const previousCursor=body.cursor, previousSelect=body.userSelect;
    const listeners=new AbortController();
    const bind=(target,type,fn)=>target.addEventListener(type,fn,{signal:listeners.signal,capture:true});
    const ours=e=>!pointer||e.pointerId===id;
    let moved=false;
    function move(e){
      if(!ours(e)||!Number.isFinite(e.clientY))return;
      const delta=e.clientY-startY;
      // A click must never save the height of a short list as a permanent cap.
      if(!moved&&Math.abs(delta)<3)return;
      moved=true;
      setListHeight(startHeight+delta);
    }
    function finish(commit){
      if(listeners.signal.aborted)return;
      listeners.abort();
      activeResizeCleanup=null;
      // Always release visual state, even if the last move already set the height.
      delete handle.dataset.resizing;
      body.cursor=previousCursor;body.userSelect=previousSelect;
      try{if(pointer&&handle.hasPointerCapture(id))handle.releasePointerCapture(id);}catch{}
      if(!moved)return;
      if(commit&&!disposed)setListHeight(manualHeight,true);
      else setListHeight(before);
    }
    const cancel=()=>finish(false);
    activeResizeCleanup=cancel;
    handle.dataset.resizing='true';
    body.cursor='row-resize';body.userSelect='none';
    bind(win,pointer?'pointermove':'mousemove',move);
    bind(win,pointer?'pointerup':'mouseup',e=>{if(ours(e))finish(true);});
    bind(win,'blur',cancel);
    bind(win,'keydown',e=>{if(e.key==='Escape'){e.preventDefault();cancel();}});
    if(pointer){
      bind(win,'pointercancel',e=>{if(ours(e))cancel();});
      bind(handle,'lostpointercapture',e=>{if(ours(e))cancel();});
      try{handle.setPointerCapture(id);}catch{}
    }
  }
  handle.onpointerdown=startResize;
  handle.onmousedown=startResize;
  handle.ondblclick=event=>{event.preventDefault();activeResizeCleanup?.();setListHeight(null,true);};
  handle.onkeydown=event=>{
    if(activeResizeCleanup)return;
    if(event.key==='ArrowDown')setListHeight(limit()+24,true);
    else if(event.key==='ArrowUp')setListHeight(limit()-24,true);
    else if(event.key==='Home'||event.key==='0')setListHeight(null,true);
    else return;
    event.preventDefault();event.stopPropagation();
  };
  list.onscroll=hideHoverCard;
  return {icon:createSvgIcon, hover, hide:hideHoverCard, fit,trackRows,
    cancel(){activeResizeCleanup?.();hideHoverCard();},
    destroy(){disposed=true;activeResizeCleanup?.();measure.disconnect();sample=[];hideHoverCard();previewCache.clear();}
  };
}

// activity-view.js
// Agy monitor layout adapted to the Codex sidebar. Keep keyed DOM nodes in place while
// the native thread list updates, so focus, scroll and an in-progress resize survive.
function createActivityView({owned,open,clear,dismiss,pointer,loadPreview,expanded}) {
  const el=(tag,cls,text)=>{
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text!=null)node.textContent=text;
    if(tag==='button')node.type='button';
    return node;
  };
  const label=(node,value)=>node.setAttribute('aria-label',value);
  const text=(node,value)=>{if(node.textContent!==value)node.textContent=value;};
  const root=owned('div','activity-root'), group=el('section','pt-run-group');
  const head=el('div','pt-run-head'),toggle=el('button','pt-run-toggle');
  const heading=el('span','truncate'),chevron=el('span','pt-run-chev','›'),count=el('span','pt-run-count');
  chevron.setAttribute('aria-hidden','true');
  const clearButton=el('button','pt-run-clear-read',tr('清空已读','Clear read'));
  const list=el('div','pt-run-list'),handle=el('div','pt-run-resize');
  const controls=createActivityControls({root,handle,list,loadPreview,owned});
  const byKey=new Map();
  const visible=new Set();
  const visibility=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    if(closed)return;
    let added=false;
    for(const {target,isIntersecting} of entries){
      const id=target.dataset.ccThread;
      if(byKey.get(id)?.action!==target)continue;
      if(isIntersecting){visible.add(id);added=true;}else visible.delete(id);
    }
    if(added&&!collapsed)expanded();
  },{root:list,rootMargin:'8px 0px'}):null;
  let collapsed=false,scroll=null,activeId='',lastTop=-1,closed=false,openingNode=null;
  let primary=null,primaryHeight=0;
  const canAnchor=CSS.supports('position-anchor: --cc-nav-start')&&CSS.supports('width:anchor-size(width)');
  const fit=()=>{
    if(closed||!root.isConnected)return;
    const h=root.parentElement.clientHeight;
    const top=root.getBoundingClientRect().top-root.parentElement.getBoundingClientRect().top;
    if(lastTop!==top||h!==lastHeight){lastTop=top;lastHeight=h;controls.fit();}
  };
  let lastHeight=0;
  const resize=new ResizeObserver(entries=>{
    if(primary)for(const e of entries)if(e.target===primary){
      const h=e.borderBoxSize?.[0]?.blockSize??e.contentRect.height;
      if(h!==primaryHeight){
        primaryHeight=h;
        root.style.setProperty('--cc-nav-reserve',h+'px');
        lastTop=-1;
      }
    }
    fit();
  });
  label(group,tr('进行中会话监控','Running conversations'));
  toggle.append(heading,chevron,count);
  clearButton.title=clearButton.textContent;
  head.append(toggle,clearButton);
  list.setAttribute('role','list');
  list.id='cc-sidebar-activity-items';toggle.setAttribute('aria-controls',list.id);
  handle.setAttribute('role','separator');
  handle.setAttribute('aria-orientation','horizontal');
  label(handle,tr('调整监控分组高度','Resize monitor group height'));
  handle.tabIndex=0;
  handle.title=tr('拖动调整高度，双击恢复自动伸缩（最多 5 个会话）','Drag to resize, double-click to fit up to 5 chats');
  const bar=el('span','pt-run-resize-bar');bar.setAttribute('aria-hidden','true');
  handle.append(bar);
  group.append(head,list,handle);root.append(group);
  function fold(){
    toggle.setAttribute('aria-expanded',String(!collapsed));
    group.dataset.resizable=String(!collapsed);
    list.hidden=handle.hidden=collapsed;
  }
  fold();
  toggle.onclick=()=>{
    collapsed=!collapsed;controls.cancel();fold();
    if(!collapsed){controls.fit();expanded();}
  };
  clearButton.onclick=()=>{
    controls.hide();toggle.focus({preventScroll:true});clear();
  };
  group.onpointerenter=()=>pointer(true);
  group.onpointerleave=()=>{controls.hide();pointer(false);};
  function badge(item){
    const {status,activeSubagents:n}=item;
    if(status==='read')return null;
    if(status==='unread'){
      const dot=el('span','pt-run-unread-dot');
      dot.setAttribute('role','img');label(dot,tr('未读','Unread'));return dot;
    }
    if(status==='waiting'||status==='stopping'){
      const chip=el('span','pt-run-badge',status==='waiting'?tr('待确认','Waiting'):tr('停止中','Stopping'));
      chip.dataset.tone=status;return chip;
    }
    const out=el('span','pt-run-status-wrap'),spin=el('span','pt-run-spinner');
    label(spin,tr('进行中','Working'));spin.setAttribute('role','img');
    for(let i=0;i<4;i++)spin.append(el('span','pt-run-spinner-dot'));
    if(n>0){
      const chip=el('span','pt-run-badge',tr(n+' 子任务',n+' sub'));
      chip.dataset.tone='subagent';out.append(chip);
    }
    out.append(spin);return out;
  }
  function makeRow(key,side){
    const wrap=el('div',side?'pt-run-side-row':'pt-run-row');
    wrap.setAttribute('role','listitem');
    const action=el('button',side?'pt-run-side-question':'pt-run-item');
    const line=side?action:el('span','pt-run-top'), title=el('span','pt-run-title');
    const meta=el('span','pt-run-meta'),proj=el('span','pt-run-proj');
    const project=el('span','truncate'),steps=el('span','pt-run-steps');
    if(side){
      const mark=el('span','pt-run-side-mark','↳');mark.setAttribute('aria-hidden','true');
      line.append(mark,title);
    }else{
      proj.append(controls.icon('folder'),project);meta.append(proj,steps);
      line.append(title);action.append(line,meta);
    }
    const close=el('button','pt-run-dismiss'+(side?' pt-run-side-dismiss':''),'×');
    close.title=side?tr('移除','Remove'):tr('移除已查看会话','Dismiss read chat');
    label(close,close.title);
    wrap.append(action,close);
    const rec={key,wrap,action,line,title,meta,proj,project,steps,close};
    action.onclick=event=>{
      if(event.button||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
      event.preventDefault();event.stopPropagation();
      controls.hide();open(rec.item,rec.question);
    };
    if(!side){
      visibility?.observe(action);
      action.onpointerenter=()=>controls.hover(rec.item,action);
      action.onpointerleave=controls.hide;
      action.onpointerdown=controls.hide;
      action.onfocus=()=>{if(action.matches(':focus-visible'))controls.hover(rec.item,action,true);};
      action.onblur=controls.hide;
    }
    close.onclick=event=>{
      event.stopPropagation();controls.hide();toggle.focus({preventScroll:true});
      dismiss(rec.item,rec.question);
    };
    return rec;
  }
  function update(rec,item,question,keepRead) {
    const r=question||item;
    const {action,title,meta,project,proj,steps,line,close,wrap}=rec;
    const last=rec.question||rec.item;
    rec.item=item;rec.question=question;
    const canDismiss=keepRead&&r.status==='read';
    const isCurrent=activeId===r.id;
    if(last&&last.status===r.status&&last.activeSubagents===r.activeSubagents&&last.title===r.title&&
      last.projectName===r.projectName&&last.stepCount===r.stepCount&&
      rec.current===isCurrent&&rec.dismissible===canDismiss)return;
    rec.current=isCurrent;rec.dismissible=canDismiss;
    if(close.hidden===canDismiss)close.hidden=!canDismiss;
    if(!question)wrap.classList.toggle('pt-run-row',canDismiss);
    if(action.dataset.status!==r.status)action.dataset.status=r.status;
    if(action.dataset.ccThread!==r.id)action.dataset.ccThread=r.id;
    if(isCurrent){
      if(!action.hasAttribute('aria-current'))action.setAttribute('aria-current','page');
    }else if(action.hasAttribute('aria-current'))action.removeAttribute('aria-current');
    text(title,r.title||r.id);
    const badgeKey=r.status+'-'+(r.activeSubagents||0);
    if(rec.badgeKey!==badgeKey){
      rec.badge?.remove();rec.badge=badge(r);rec.badgeKey=badgeKey;
      if(rec.badge)line.append(rec.badge);
    }
    if(!question){
      const n=item.stepCount;
      if(meta.hidden!==(!item.projectName&&!n))meta.hidden=!item.projectName&&!n;
      if(proj.hidden!==!item.projectName)proj.hidden=!item.projectName;
      if(steps.hidden!==!n)steps.hidden=!n;
      text(project,item.projectName||'');
      text(steps,n>0?tr(n+' 步',n+(n===1?' step':' steps')):'');
    }
  }
  function setSteps(id,n){
    const rec=byKey.get(id);
    if(rec)update(rec,{...rec.item,stepCount:n},null,!rec.close.hidden);
  }
  function opening(id){
    const node=id&&byKey.get(id)?.action;
    if(openingNode===node)return;
    openingNode?.removeAttribute('data-cc-opening');
    openingNode=node||null;
    openingNode?.setAttribute('data-cc-opening','');
  }
  // Keep the native primary menu attached to its React owner and preserve menu
  // positioning, focus, keyboard events and its own resize handling.
  function setPrimary(node){
    if(primary===node)return;
    if(primary){
      resize.unobserve(primary);
      primary.removeAttribute('data-cc-above-activity');
    }
    primary=node;primaryHeight=0;
    root.style.removeProperty('--cc-nav-reserve');
    root.toggleAttribute('data-cc-has-nav',!!node);
    if(!node)return;
    node.setAttribute('data-cc-above-activity','');
    resize.observe(node);
  }
  function unmount(){
    if(!root.parentElement&&!scroll)return;
    setPrimary(null);opening('');
    controls.cancel();resize.disconnect();scroll=null;root.remove();lastTop=-1;
  }
  function anchor(next) {
    if(!next?.parentElement||!byKey.size){unmount();return;}
    const parent=next.parentElement;
    if(scroll!==next||root.parentElement!==parent||root.nextElementSibling!==next){
      setPrimary(null);
      scroll=next;resize.disconnect();
      parent.insertBefore(root,next);
      resize.observe(parent);
      if(root.previousElementSibling)resize.observe(root.previousElementSibling);
      lastTop=-1;
    }
    if(canAnchor){
      const first=next.firstElementChild;
      const lead=first?.hasAttribute('data-sidebar-primary-navigation')?first:first?.firstElementChild;
      setPrimary(lead?.hasAttribute('data-sidebar-primary-navigation')?lead:null);
      if(primary&&!primary.hasAttribute('data-cc-above-activity'))primary.setAttribute('data-cc-above-activity','');
    }
    const dark=document.documentElement.matches('.dark,[data-theme="dark"]')||
      (document.documentElement.style.colorScheme==='dark');
    root.toggleAttribute('data-dark',dark);
  }
  function render(next,items,info,id,keepRead){
    activeId=id;
    const keys=new Set();
    let prev=null;
    function place(item,q) {
      const key=q?item.id+'/'+q.id:item.id;
      if(keys.has(key))return;
      keys.add(key);
      let rec=byKey.get(key);
      if(!rec){rec=makeRow(key,!!q);byKey.set(key,rec);}
      update(rec,item,q,keepRead);
      const pos=prev?prev.nextElementSibling:list.firstElementChild;
      if(pos!==rec.wrap)list.insertBefore(rec.wrap,pos);
      prev=rec.wrap;
    }
    for(const item of items){
      place(item);
      for(const q of item.sideQuestions||[])place(item,q);
    }
    for(const [key,rec] of byKey)if(!keys.has(key)){
      visibility?.unobserve(rec.action);visible.delete(key);
      if(rec.wrap.contains(document.activeElement))toggle.focus({preventScroll:true});
      if(rec.action.hasAttribute('aria-describedby'))controls.hide();
      rec.wrap.remove();byKey.delete(key);
    }
    text(heading,info.groupTitle);text(count,String(info.activeBadgeCount));
    if(clearButton.hidden===info.hasRead)clearButton.hidden=!info.hasRead;
    controls.trackRows();
    anchor(next);
  }
  return {render,anchor,fit,setSteps,opening,inView:id=>!visibility||visible.has(id),
    hide:controls.hide,root,get collapsed(){return collapsed;},
    destroy(){closed=true;visibility?.disconnect();visible.clear();unmount();controls.destroy();byKey.clear();}};
}

// activity-monitor.js
const ACTIVITY_ROW='[data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-id]';
// Maintain only the rows that actually change. In particular, a timestamp or folder update
// must not walk every chat or re-query the application for the current conversation.
function createActivityRows(){
  const rows=new Map(), byNode=new Map(), byId=new Map(), dirty=new Set();
  let root=null;
  const read=node=>{
    if(!root?.contains(node)||!node.matches(ACTIVITY_ROW))return null;
    const attr=k=>node.getAttribute('data-app-action-sidebar-thread-'+k);
    if((attr('host-id')||'local')!=='local'||(attr('kind')||'local')!=='local')return null;
    const id=activityLocalId(attr('id'));
    if(!id)return null;
    const selected=node.getAttribute('aria-current')==='page'||attr('active')==='true';
    let indicator=node.dataset.sidebarIndicator,labels='',spinner=false,dot=false;
    const desc=(node.getAttribute('aria-describedby')||'').split(/\s+/).filter(i=>i.endsWith('-description'))
      .map(i=>document.getElementById(i)?.textContent||'').join(' ');
    if(!indicator)for(const el of node.querySelectorAll('[data-sidebar-indicator],[role=status][aria-label],[data-loading-indicator],.bg-unread[aria-hidden=true]')){
      indicator=indicator||el.dataset.sidebarIndicator;
      if(el.hasAttribute('data-loading-indicator'))spinner=true;
      if(el.classList.contains('bg-unread'))dot=true;
      if(el.hasAttribute('aria-label'))labels+=' '+el.getAttribute('aria-label');
    }
    const cue=labels+' '+desc;
    const waiting=indicator==='approval'||indicator==='input'||/待审批|等待输入|需要用户输入|等待确认|needs (?:approval|input)|waiting for (?:approval|input)/i.test(cue);
    const stopping=indicator==='stopping'||/停止中|正在停止|\bstopping\b/i.test(cue);
    const running=indicator==='working'||spinner;
    const unread=indicator==='unread'||/未读|\bunread\b/i.test(desc)||dot;
    return {id,node,selected,status:waiting?'waiting':stopping?'stopping':running?'running':'idle',unread,title:attr('title')||''};
  };
  const same=(a,b)=>a===b||!!(a&&b&&a.node===b.node&&a.id===b.id&&a.selected===b.selected&&
    a.status===b.status&&a.unread===b.unread&&a.title===b.title);
  const markTree=node=>{
    if(node.nodeType!==1)return;
    if(byNode.has(node)||node.matches(ACTIVITY_ROW))dirty.add(node);
    if(node.childElementCount)for(const el of node.querySelectorAll(ACTIVITY_ROW))dirty.add(el);
  };
  function mark(records){
    for(const rec of records){
      const target=rec.target.nodeType===1?rec.target:rec.target.parentElement;
      if(!target)continue;
      const row=byNode.has(target)?target:target.closest(ACTIVITY_ROW);
      if(row){dirty.add(row);continue}
      if(rec.type==='childList'){
        for(const node of rec.removedNodes)markTree(node);
        for(const node of rec.addedNodes)markTree(node);
      }
    }
    return dirty.size>0;
  }
  function flush(){
    if(!dirty.size)return false;
    const ids=new Set();
    for(const node of dirty){
      const old=byNode.get(node),next=read(node);
      if(same(old,next))continue;
      if(old){
        const bucket=byId.get(old.id);
        bucket.delete(node);
        if(!bucket.size)byId.delete(old.id);
        byNode.delete(node);ids.add(old.id);
      }
      if(next){
        byNode.set(node,next);
        if(!byId.has(next.id))byId.set(next.id,new Map());
        byId.get(next.id).set(node,next);ids.add(next.id);
      }
    }
    dirty.clear();
    let changed=false;
    for(const id of ids){
      const prev=rows.get(id),bucket=byId.get(id);
      if(!bucket){rows.delete(id);changed=true;continue}
      let joined;
      for(const r of bucket.values()){
        if(!joined){joined=r;continue}
        joined={id,node:r.selected?r.node:joined.node,selected:r.selected||joined.selected,
          status:activityActive(r.status)?r.status:joined.status,unread:r.unread||joined.unread,title:r.title||joined.title};
      }
      if(!same(prev,joined)){rows.set(id,joined);changed=true;}
    }
    return changed;
  }
  function attach(next){
    root=next;rows.clear();byNode.clear();byId.clear();dirty.clear();
    if(root){markTree(root);flush();}
  }
  return {rows,attach,mark,flush};
}

// A committed native read receipt can lag the selected row. Track which revision was
// actually opened. A new turn or an explicit mark-unread invalidates that observation.
function createActivityMonitor(ctx,owned) {
  const storeKey='codexpp-sidebar:read-activity:v1';
  const live=createActivityRows(), dom=live.rows;
  let prefs=null,disposed=false,source=null,epoch=0,scroll=null,native=new Map();
  let dir=Object.create(null),running=[],unread=[],items=[],selected='',lastSelected='',focused=false,view=null;
  let pendingOpen,openTimer,domTimer,pollTimer,pollDue=0,inFlight=false,recheck=false,nextSweep=0;
  let stepTimer,stepBusy=false,observer=null,lastSnapshot=0,failures=0;
  let resumeTimer=null,forceDom=false,busy=false;
  let pendingRestore=[],restoreUntil=0,previousStored='';
  const acknowledged=new Map(),unseen=new Set(),misses=new Map(),steps=new Map(),absent=new Set(),notified=new Set();
  const options=()=>({enabled:true,...prefs});
  const model=createActivityGroup({options,currentId:()=>selected,isWindowFocused:()=>focused,
    directory:()=>dir,running:()=>running,unread:()=>unread});
  const enabled=()=>!!prefs?.sidebarRunningGroup&&!disposed;
  const valid=e=>e===epoch&&enabled();
  const isFocused=()=>!document.hidden&&document.hasFocus();
  const current=()=>{
    if(pendingOpen&&dom.get(pendingOpen.id)?.selected)return pendingOpen.id;
    let active='';
    for(const r of dom.values())if(r.selected){
      if(active&&r.id!==active){active='';break;}
      active=r.id;
    }
    if(active&&(!pendingOpen||active!==selected))return active;
    let id='';
    try{id=activityLocalId(ctx.currentSessionId?.());}catch{}
    return id||active;
  };
  function restore(){
    if(!prefs.sidebarRunningGroupKeepRead)return;
    try{
      const raw=JSON.parse(sessionStorage.getItem(storeKey)||'[]');
      if(Array.isArray(raw)){
        pendingRestore=raw.filter(activityId).slice(-20);
        restoreUntil=Date.now()+60000;
      }
    }catch{}
  }
  function remember(){
    const ids=prefs?.sidebarRunningGroupKeepRead?[...new Set([...pendingRestore,...model.readIds()])].slice(-20):[];
    const next=JSON.stringify(ids);
    if(next===previousStored)return;
    previousStored=next;
    try{
      if(ids.length)sessionStorage.setItem(storeKey,next);
      else sessionStorage.removeItem(storeKey);
    }catch{}
  }
  function watchIds(){
    const ids=new Set([...pendingRestore,...model.readIds(),...unseen,...acknowledged.keys()]);
    for(const i of [...running,...unread,...items])ids.add(i.id);
    if(selected)ids.add(selected);
    for(const r of dom.values())if(r.unread||activityActive(r.status))ids.add(r.id);
    return ids;
  }
  function forget(id){
    steps.delete(id);unseen.delete(id);acknowledged.delete(id);misses.delete(id);absent.add(id);native.delete(id);
  }
  function accept(snap){
    if(!snap)return;
    const watch=watchIds();
    for(const [id,row] of snap.rows){
      misses.delete(id);absent.delete(id);
      if(row.unread===false&&native.get(id)?.unread===true)unseen.delete(id);
      if(row.status==='idle'&&watch.has(id)&&!row.projectName)row.projectName=native.get(id)?.projectName||'';
    }
    for(const id of snap.archived)forget(id);
    for(const id of snap.missing){
      const count=(misses.get(id)||0)+1;
      misses.set(id,count);
      if(count>=2&&!dom.has(id))forget(id);
    }
    for(const [id,row] of native)if(watch.has(id)&&!snap.rows.has(id)&&!absent.has(id))snap.rows.set(id,row);
    native=snap.rows;
    if(pendingRestore.length){
      const remaining=[];
      if(prefs.sidebarRunningGroupKeepRead){
        for(const id of pendingRestore){
          const row=native.get(id);
          if(!row&&!absent.has(id)&&Date.now()<restoreUntil)remaining.push(id);
          if(row&&row.status==='idle'&&!row.unread&&!dom.get(id)?.unread)model.restoreRead(row);
        }
      }
      pendingRestore=remaining;
    }
    lastSnapshot=Date.now();
  }
  function display() {
    if(!enabled()||!view)return;
    // Agy retains a snapshot on read. Codex finishes counting later, so always
    // overlay the latest count without changing that snapshot or its ordering.
    items=model.items().map(x=>{
      const count=steps.get(x.id)?.n;
      return count!=null&&count!==x.stepCount?{...x,stepCount:count}:x;
    });
    const info=model.header(items);
    view.render(scroll,items,info,selected,prefs.sidebarRunningGroupKeepRead);
    remember();
    requestSteps();
  }
  function combine(fresh,now=current()){
    if(!enabled()||!view)return;
    const prior=dir;dir=Object.create(null);running=[];unread=[];
    selected=now;focused=isFocused();
    const moved=selected!==lastSelected, opened=pendingOpen?.id===selected?pendingOpen:null;
    if(opened)endOpen();
    for(const id of absent)dir[id]={id,archived:true};
    const interesting=watchIds();
    for(const id in prior)if(prior[id].unread||activityActive(prior[id].status))interesting.add(id);
    for(const r of native.values())if(activityActive(r.status)||r.unread||r.markedAsUnread)interesting.add(r.id);
    for(const id of interesting){
      const base=native.get(id),hint=dom.get(id),prev=prior[id];
      if(absent.has(id))continue;
      // Only retain a missing DOM row if it was actually pinned. A collapse is not completion.
      if(!base&&!hint&&!prev)continue;
      if(!base&&!hint&&!activityActive(prev?.status)&&!prev?.unread&&!items.some(x=>x.id===id))continue;
      const row={...(base||prev||{id,projectName:'',updatedAtMs:Date.now(),activeSubagents:0})};
      if(hint?.title)row.title=hint.title;
      if(!row.title)row.title=tr('新聊天','New chat');
      if(steps.has(id))row.stepCount=steps.get(id).n??row.stepCount;
      // A native spinner or dot can appear after the most recent index poll.
      // Give a newly collapsed row the same state until a fresh poll confirms it.
      const collapsed=!hint&&!fresh?.has(id);
      let status=collapsed&&activityActive(prev?.status)?prev.status:base?.status||'idle';
      if(hint?.status==='waiting'||(status!=='waiting'&&activityActive(hint?.status)))status=hint.status;
      const active=activityActive(status),finished=activityActive(prev?.status)&&!active;
      const here=id===selected&&focused;
      const readHere=here||opened?.id===id;
      const sign=(base?.revision||'')+'@'+(base?.updatedAtMs||0);
      const marked=!!base?.markedAsUnread;
      // Collapsing the project or losing the bridge is not evidence of a read.
      const unknown=collapsed||(!hint&&base?.unread==null);
      const nativeUnread=!!(base?.unread||hint?.unread||marked||(unknown&&prev?.unread));
      row.status=status;row.unread=false;
      dir[id]=row;
      if(active){
        unseen.delete(id);acknowledged.delete(id);
        running.push(row);continue;
      }
      const ack=acknowledged.get(id);
      if(ack&&(!nativeUnread||ack.sign!==sign||(!ack.manual&&marked)))acknowledged.delete(id);
      if(finished){
        // Don't drop a completion just because the window was in the background.
        if(readHere)model.noteViewedFinished(id);
        else unseen.add(id);
      }
      if(!prefs.sidebarRunningGroupKeepRead&&!prefs.sidebarRunningGroupKeepUnread){
        unseen.delete(id);continue;
      }
      const manualHolding=marked&&(!moved||!prev?.markedAsUnread)&&!opened;
      const seen=readHere&&!manualHolding;
      if(seen) {
        unseen.delete(id);
        if(prev?.unread||(opened?.id===id&&opened.item.status==='unread')||(nativeUnread&&!acknowledged.has(id))){
          model.opened({...row,status:'unread'});
          if(nativeUnread)acknowledged.set(id,{sign,manual:marked});
        }
      }
      if(!seen&&(unseen.has(id)||(nativeUnread&&!acknowledged.has(id)))){
        row.status='unread';row.unread=true;unread.push(row);
      }else if(prev?.unread&&!nativeUnread&&!unseen.has(id)&&prefs.sidebarRunningGroupKeepRead){
        // A native mark-as-read or a second window may have consumed the receipt.
        model.opened({...row,status:'unread'});
      }
    }
    if(opened?.question)model.viewedSide(opened.item,opened.question);
    lastSelected=selected;
    while(acknowledged.size>64)acknowledged.delete(acknowledged.keys().next().value);
    while(absent.size>128)absent.delete(absent.values().next().value);
    display();
  }
  // Idle reads yield to navigation. An interrupted step scan resumes from its own cursor.
  function pauseReads(ms=320){
    clearTimeout(resumeTimer);
    if(!busy){busy=true;source?.setInteractionBusy?.(true);}
    clearTimeout(stepTimer);stepTimer=null;
    resumeTimer=setTimeout(()=>{
      resumeTimer=null;if(!enabled())return;
      busy=false;source?.setInteractionBusy?.(false);requestSteps();
    },ms);
  }
  function dueStep(){
    const now=Date.now();
    return items.find(r=>{
      if(!view.inView(r.id))return false;
      const entry=steps.get(r.id);
      if(entry?.retryAt>now)return false;
      const final=!activityActive(r.status);
      if(!entry||entry.final!==final)return true;
      if(final)return entry.stamp!==r.updatedAtMs;
      return now-entry.at>=(entry.stamp!==r.updatedAtMs?12000:45000);
    });
  }
  function requestSteps() {
    if(stepBusy||stepTimer||busy||!enabled()||!scroll||view?.collapsed||document.hidden||!dueStep())return;
    const e=epoch;
    stepTimer=setTimeout(async()=>{
      stepTimer=null;
      if(!valid(e)||busy||!scroll||view?.collapsed||document.hidden)return;
      const item=dueStep();
      if(!item)return;
      stepBusy=true;
      const final=!activityActive(item.status),id=item.id;
      try{
        const n=await source.stepCount(id,item.updatedAtMs,final,
          ()=>valid(e)&&!!scroll&&!document.hidden&&!view.collapsed&&view.inView(id));
        if(!valid(e)||absent.has(id))return;
        steps.set(id,{n,stamp:item.updatedAtMs,final,at:Date.now()});
        if(steps.size>128)steps.delete(steps.keys().next().value);
        if(n!=null&&dir[id]&&n!==dir[id].stepCount){
          dir[id]={...dir[id],stepCount:n};
          items=items.map(x=>x.id===id?{...x,stepCount:n}:x);
          view.setSteps(id,n);
        }
      }catch(error){
        if(valid(e)&&error?.code!=='MONITOR_BUSY')steps.set(id,{...steps.get(id),retryAt:Date.now()+30000});
      }finally{if(valid(e)){stepBusy=false;requestSteps();}}
    },80);
  }
  function schedule(delay=0){
    if(!enabled())return;
    if(inFlight){if(delay<500)recheck=true;return;}
    const due=Date.now()+delay;
    if(pollTimer&&pollDue<=due)return;
    clearTimeout(pollTimer);pollDue=due;
    pollTimer=setTimeout(poll,delay);
  }
  function drain(){
    if(observer)live.mark(observer.takeRecords());
    return live.flush();
  }
  async function poll(){
    pollTimer=null;
    if(!enabled()||inFlight)return;
    if(busy&&lastSnapshot){schedule(350);return;}
    const e=epoch;
    inFlight=true;
    const full=lastSnapshot>0&&Date.now()>=nextSweep&&!document.hidden&&
      (prefs.sidebarRunningGroupKeepUnread||prefs.sidebarRunningGroupKeepRead);
    try{
      const watching=watchIds();
      for(const id of notified)watching.add(id);
      notified.clear();
      const result=await source.snapshot(watching,full);
      if(!valid(e)||!result)return;
      if(full)nextSweep=Date.now()+180000;
      failures=0;
      const fresh=new Set(result.rows.keys());
      accept(result);drain();combine(fresh);
    }catch{
      if(valid(e)){failures++;if(drain())combine();}
    }finally{
      if(valid(e)){
        inFlight=false;
        const delay=recheck?240:document.hidden||!scroll?45000:failures?Math.min(45000,2000*2**failures):
          [...misses.values()].some(n=>n===1)?1100:running.length?6000:items.length?12000:18000;
        recheck=false;schedule(delay);
      }
    }
  }
  function onDom(force=false){
    if(!enabled())return;
    forceDom=forceDom||force;
    if(domTimer)return;
    domTimer=setTimeout(()=>{
      domTimer=null;if(!enabled())return;
      const changed=drain(),requested=forceDom;
      forceDom=false;
      if(!changed&&!requested)return;
      const now=current();
      const moved=now!==selected;
      combine(undefined,now);
      if(changed&&!moved&&Date.now()-lastSnapshot>800)schedule(140);
    },pendingOpen||force?0:16);
  }
  function endOpen(){
    clearTimeout(openTimer);pendingOpen=null;view?.opening('');
  }
  function open(item,question){
    const id=question?.id||item.id;
    if(!activityId(id)||!enabled())return;
    const entry=dom.get(id)?.node;
    const destination='/local/'+encodeURIComponent(id);
    const navigate=()=>{
      window.dispatchEvent(new MessageEvent('message',{source:window,origin:window.location.origin,
        data:{type:'navigate-to-route',path:destination}}));
    };
    clearTimeout(openTimer);
    const intent=pendingOpen={id,item,question};
    const start=performance.now(),origin=selected;
    let routed=false;
    pauseReads();
    try{
      if(entry?.isConnected&&activityLocalId(entry.dataset.appActionSidebarThreadId)===id){
        const link=entry.querySelector('[data-interactive-row-link]:not([tabindex="-1"])');
        const target=link||entry;
        let nativeEvent;
        const capture=e=>{nativeEvent=e;};
        target.addEventListener('click',capture,{once:true,capture:true});
        try{target.click();}finally{target.removeEventListener('click',capture,true);}
        // A consumed click may be waiting for the host to load the thread. Do not
        // send a second navigation and discard the native pending-question state.
        routed=!!nativeEvent?.defaultPrevented;
      }else{routed=true;navigate();}
    }catch{endOpen();return;}
    if(pendingOpen!==intent)return;
    view.opening(id);
    const verify=()=>{
      if(!enabled()||pendingOpen!==intent)return;
      const changed=drain();
      const now=current();
      if(now===id){combine(undefined,now);return;}
      if(now&&now!==origin){endOpen();combine(undefined,now);return;}
      if(changed)combine(undefined,now);
      const elapsed=performance.now()-start;
      // Keep native click semantics. An inert row gets one route fallback, never a
      // second click. A subsequent user choice wins over any outstanding callback.
      if(!routed&&elapsed>=84){
        routed=true;navigate();onDom(true);
      }
      if(elapsed>=2800){
        endOpen();
        ctx.toast?.(tr('会话未打开，请从项目列表重试','Chat did not open. Try the project list.'),{type:'warn'});
        schedule();return;
      }
      const delay=elapsed<84?Math.ceil(85-elapsed):elapsed<220?100:elapsed<900?230:500;
      openTimer=setTimeout(verify,Math.min(delay,Math.ceil(2800-elapsed)));
    };
    queueMicrotask(verify);
  }
  function scan(){
    if(!enabled()||!view)return;
    const list=scroll?.isConnected&&scroll.hasAttribute('data-app-action-sidebar-scroll')?scroll:
      document.querySelector('[data-app-action-sidebar-scroll]');
    if(scroll!==list){
      observer?.disconnect();
      scroll=list;live.attach(scroll);
      if(scroll){
        observer.observe(scroll,{subtree:true,childList:true,attributes:true,characterData:true,
          attributeFilter:['aria-current','aria-describedby','data-app-action-sidebar-thread-active',
            'data-app-action-sidebar-thread-title','data-app-action-sidebar-thread-row','data-app-action-sidebar-thread-id',
            'data-app-action-sidebar-thread-host-id','data-app-action-sidebar-thread-kind',
            'data-loading-indicator','data-sidebar-indicator','aria-label']});
      }
      combine();schedule(40);
    }else if(scroll){
      view.anchor(scroll);
      if(pendingOpen)onDom(true);
    }
  }
  let listeners;
  const checkpoint=()=>source?.saveCursors(items.map(r=>r.id));
  function start(){
    const e=++epoch;
    source=createActivitySource(ctx,()=>{if(valid(e)&&scroll&&!document.hidden)schedule(120);});
    restore();
    view=createActivityView({
      owned,open,loadPreview:id=>source.preview(id),expanded:requestSteps,
      clear(){pendingRestore=[];model.clearRead();display();},
      dismiss(item,question){if(question)model.dismissSide(question.id);else model.dismiss(item);display();},
      pointer(inside){if(model.pointer(inside))display();}
    });
    observer=new MutationObserver(records=>{
      if(!enabled())return;
      if(live.mark(records))onDom();
      if(view&&scroll&&records.some(r=>r.type==='childList'&&(r.target===scroll||r.target===scroll.firstElementChild)))view.anchor(scroll);
    });
    listeners=new AbortController();
    const bind=(el,name,fn)=>el.addEventListener(name,fn,{signal:listeners.signal});
    const focus=()=>{if(!enabled())return;view.hide();onDom(true);if(!document.hidden)schedule(120);};
    bind(window,'focus',focus);bind(window,'blur',focus);bind(document,'visibilitychange',focus);
    bind(window,'pagehide',checkpoint);
    bind(window,'resize',()=>{view.hide();view.fit();});
    bind(window,'popstate',()=>onDom(true));
    if(window.navigation?.addEventListener)bind(window.navigation,'currententrychange',()=>onDom(true));
    bind(document,'pointerdown',event=>{
      if(scroll?.contains(event.target)&&event.target?.closest?.(ACTIVITY_ROW)){
        endOpen();pauseReads();
      }
    });
    bind(document,'keydown',e=>{if(e.key==='Escape')view?.hide();});
    scan();schedule();
  }
  function stop(reset) {
    if(reset)source?.saveCursors([]);else checkpoint();
    epoch++;listeners?.abort();observer?.disconnect();observer=null;
    clearTimeout(pollTimer);clearTimeout(domTimer);clearTimeout(stepTimer);clearTimeout(openTimer);clearTimeout(resumeTimer);
    pollTimer=domTimer=stepTimer=resumeTimer=pendingOpen=null;
    inFlight=stepBusy=recheck=forceDom=busy=false;lastSnapshot=nextSweep=failures=0;
    view?.destroy();view=null;source?.dispose();source=null;
    if(reset)try{sessionStorage.removeItem(storeKey)}catch{}
    pendingRestore=[];previousStored='';scroll=null;live.attach(null);native.clear();
    model.reset();acknowledged.clear();unseen.clear();misses.clear();steps.clear();absent.clear();notified.clear();
    dir=Object.create(null);items=[];running=[];unread=[];lastSelected=selected='';
  }
  // Native lifecycle messages are cheap. Avoid session/event or agent/status,
  // which enable a separate history reader. Coalesce bursts into one indexed read.
  if(typeof ctx.on==='function'){
    const notify=event=>{
      if(!enabled()||document.hidden||!scroll)return;
      const id=activityLocalId(event?.threadId||event?.thread?.id);
      if(id&&notified.size<100)notified.add(id);
      schedule(Math.max(120,550-(Date.now()-lastSnapshot)));
    };
    for(const event of ['thread/started','turn/started','turn/completed','item/tool/requestUserInput',
       'item/commandExecution/requestApproval','item/fileChange/requestApproval','item/permissions/requestApproval',
       'serverRequest/resolved','item/tool/userInputAnswered']){
      try{ctx.on('codex/'+event,notify);}catch{/* DOM observation and the index remain available. */}
    }
  }
  return {
    apply(p){
      if(disposed)return;
      const prior=prefs;prefs=p;
      if(!enabled()){if(view||!prior)stop(true);return;}
      if(!view){start();return;}
      if(!p.sidebarRunningGroupKeepRead){pendingRestore=[];previousStored='';}
      combine();scan();
    },
    scan,
    destroy(){disposed=true;stop(false);}
  };
}

// runtime.js
const NAV='codex-plus-sidebar-nav';
const ids={main:'codex-plus-rail-nav',tasks:'codex-plus-rail-tasks',extensions:'codex-plus-rail-extensions',recommendations:'codex-plus-rail-sponsor'};
const home='#'+NAV+' > button:not([data-codex-plus-ext]):is([aria-label="Codex++"],[data-codex-plus-sidebar-entry="codex-plus-rail-nav"],[data-cc-item="main"])';
const dot=':is('+home+',#codex-plus-rail-nav) .codex-plus-sidebar-nav-status';
const bridge=':is([title*="桥接降级"],[title*="bridge degraded" i])';
function fixedRules() {
  const alert=':is([data-status="degraded"],[data-status="checking"],[data-status="ok"]'+bridge+')';
  const fail=':is([data-status="failed"],[data-status="error"],[data-status="offline"])';
  const red='var(--codex-plus-danger,#dc2626)', amber='var(--codex-plus-warning,#d97706)';
  // Third-party entries may clone a hidden host button, including our data-cc-* attributes.
  // Narrow the inherited layout selectors once without mutating the foreign button.
  const layout=SIDEBAR_CSS.replace(/\[data-cc-(?:item(?:="main")?|lead|space)\]/g,'$&:where(:not([data-codex-plus-ext]))');
  return layout+`
    ${dot}${alert}, ${dot}[data-cc-degraded][data-status="ok"],
    :root:has(${home} .codex-plus-sidebar-nav-status${alert}) #codex-plus-rail-nav .codex-plus-sidebar-nav-status[data-status="ok"] {
      display:block !important;background:${amber} !important;box-shadow:none!important;border-radius:50%;
    }
    ${dot}${fail}, :root:has(${home} .codex-plus-sidebar-nav-status${fail}) #codex-plus-rail-nav .codex-plus-sidebar-nav-status[data-status="ok"] {
      display:block !important;background:${red} !important;box-shadow:none!important;border-radius:50%;
    }
    :root:has(${dot}${alert}) [data-cc-more][data-cc-alert]::after,
    :root:has(${dot}[data-cc-degraded]) [data-cc-more][data-cc-alert]::after,
    :root:has(${dot}${fail}) [data-cc-more][data-cc-alert]::after {
      content:'';border-radius:50%;width:6px;height:6px;position:absolute;top:4px;right:4px;background:${amber}
    }
    :root:has(${dot}${fail}) [data-cc-more][data-cc-alert]::after {background:${red}}
  `;
}
function hostRules(p,icons) {
  let css='';
  if (p.density!=='regular') css+=' #'+NAV+'{--cc-height:'+HEIGHT[p.density]+'px}';
  // The health override must also win for a raw "ok" on a degraded rail.
  if (p.connectedDot) css+=dot+'[data-status="ok"]:not([data-cc-degraded]):not('+bridge+'){display:none !important}';
  if (p.customIcons) for (const k of GROUPS) {
    const target=':is(#'+ids[k]+',#'+NAV+' > [data-codex-plus-sidebar-entry="'+ids[k]+'"]:not([data-codex-plus-ext])'+(k==='main'?','+home:'')+') :is(.codex-plus-sidebar-nav-icon,.codex-plus-rail-icon)';
    const size=SIZE_PX[p.size];
    css+=target+'{color:'+paintFor(p)+'!important;'+(size?'--cc-icon:'+size+'px;width:var(--cc-icon)!important;height:var(--cc-icon)!important;flex-basis:var(--cc-icon)!important;':'')+'}';
    if (size) css+=target+'>svg{height:100%!important;width:100%!important}';
    if (p.icons[k]==='original') continue;
    const key=k+'/'+p.icons[k]+'/'+p.weight;
    if(!icons.has(key))icons.set(key,encodeURIComponent(glyph(p,k)));
    const url=icons.get(key);
    css+=`
      @supports (mask-image:url("")) or (-webkit-mask-image:url("")) {
        ${target} {position:relative}
        ${target}::before {content:"";position:absolute;inset:0;background:currentColor;pointer-events:none;
          --cc-glyph:url("data:image/svg+xml,${url}") center/contain no-repeat;
          -webkit-mask:var(--cc-glyph);mask:var(--cc-glyph)}
        ${target} > svg {visibility:hidden!important}
      }`;
  }
  if (p.customIcons && SIZE_PX[p.size]) css+='#'+NAV+'{--cc-icon:'+SIZE_PX[p.size]+'px}';
  return css;
}
function attachSidebar(ctx) {
  const sheet=new CSSStyleSheet(), appearance=new CSSStyleSheet(), icons=new Map();
  const savedText=new WeakMap(), listeners=new AbortController();
  const palette=['#3786de','#1ca489','#b27ade','#db7944','#d2699d','#599749','#5880bc','#c2963d'];
  let fallbackLabels=new Set();
  const projectColor=id=>{
    let index=0;
    for(const char of String(id||''))index=(31*index+char.codePointAt(0))>>>0;
    return palette[index%palette.length];
  };
  // The panel validates backup history when opened. Rendering needs only the active layout.
  const currentProfile=cfg=>readState({...cfg,history:undefined}).profiles[SYSTEM];
  let active=currentProfile(ctx.config), panel=null, peek=false, temporary='', disposed=false;
  let wide, rail, menu, tip, tipTimer, peekTimer, jumpTimer, jumpCount=0, lastRules='', navWidth=0;
  let lastMarks, observedNav, bridgeWatch, resumeResize=0;
  const owned=(type,id) => {
    const el=document.createElement(type);
    el.setAttribute('data-codex-plus-ext',APP_KEY);
    if(id)el.setAttribute('data-cc-'+id,'');
    return el;
  };
  const bind=(target,event,fn,capture=false)=>target.addEventListener(event,fn,{capture,signal:listeners.signal});
  const activity=createActivityMonitor(ctx,owned);
  const setAttr=(el,k,v)=>{
    if (v===undefined || v===null || v===false) {
      if (el.hasAttribute(k)) el.removeAttribute(k);
    } else if(el.getAttribute(k)!==String(v)) el.setAttribute(k,String(v));
  };
  const style=(el,k,v)=>{
    if (el.style.getPropertyValue(k)!==v) el.style.setProperty(k,v);
  };
  function updateName(b,k) {
    const span=b.querySelector('.truncate');
    if (!savedText.has(b)) savedText.set(b,{text:span?.textContent,aria:b.getAttribute('aria-label')});
    const original=savedText.get(b),alias=active.aliases[k];
    if(span && original.text==null)original.text=span.textContent;
    if(span && span.textContent!==(alias||original.text)) span.textContent=alias||original.text;
    setAttr(b,'aria-label',alias||original.aria);
  }
  function release(group) {
    if(!group)return;
    group.observer.disconnect();
    group.tipObserver?.disconnect();
    if(group.rail)for(const {node} of Object.values(group.items))resize.unobserve(node);
    if (menu?.group===group) dismiss();
    group.more?.remove();
    if(!group.rail) group.parent.removeAttribute('data-cc-layout');
    for(const {node,b} of Object.values(group.items)) {
      node.querySelector('[data-cc-degraded]')?.removeAttribute('data-cc-degraded');
      const prev=savedText.get(b);
      if(prev) {
        setAttr(b,'aria-label',prev.aria);
        const span=b.querySelector('.truncate');
        if(span && prev.text!=null && span.textContent!==prev.text)span.textContent=prev.text;
        savedText.delete(b);
      }
      for(const attr of ['item','off','lead','space','tip']) node.removeAttribute('data-cc-'+attr);
      node.style.removeProperty('--cc-order');
      if(group.rail)node.style.removeProperty('--cc-shift');
    }
  }
  function refreshStyle() {
    // Name previews, ordering, project marks and session options never alter icon CSS.
    const p=active;
    const key=[p.density,p.connectedDot,p.customIcons && [p.size,p.weight,paintFor(p),...GROUPS.map(k=>p.icons[k])].join('/')].join('|');
    if(key!==lastRules) {appearance.replaceSync(hostRules(p,icons));lastRules=key;}
    if(lastMarks!==p.marks) {
      if(lastMarks!=null)document.querySelectorAll('[data-cc-project][data-codex-plus-ext="'+APP_KEY+'"]').forEach(node=>setAttr(node,'data-mark',p.marks));
      lastMarks=p.marks;
      projectsDirty=true;
    }
  }
  const projectRow='[data-app-action-sidebar-project-row]';
  let projectBoundary=null,projectRoot=null,projectsDirty=true;
  const hasProject=n=>n.nodeType===1 && (n.matches(projectRow) || n.querySelector(projectRow));
  // Limit observation to the sidebar. Ignore title text, chat spinners and status classes.
  // takeRecords() also covers a host redraw followed by an immediate synchronous scan.
  function changedProjects(records){
    if(projectsDirty)return;
    for(const m of records) {
      const el=m.target;
      if(m.type==='attributes'){
        if(m.attributeName==='style' && !el.hasAttribute('data-cc-project-label'))continue;
        if(m.attributeName==='class' && !el.hasAttribute('data-cc-project-label') && !el.matches('span.truncate'))continue;
        if(m.attributeName!=='data-app-action-sidebar-project-row' && !el.closest(projectRow))continue;
      }else {
        if(m.addedNodes.length<=1 && m.removedNodes.length<=1 &&
           m.addedNodes[0]?.nodeType!==1 && m.removedNodes[0]?.nodeType!==1)continue;
        if(!el.closest(projectRow) && !Array.prototype.some.call(m.addedNodes,hasProject) &&
           !Array.prototype.some.call(m.removedNodes,hasProject))continue;
      }
      projectsDirty=true;return;
    }
  }
  const projectsObserver=new MutationObserver(changedProjects);
  // The current Codex replaces [data-marquee-text] with a flat, truncated label.
  // When the host has no suffix slot, decorate only that label with a pseudo-element.
  function refreshProjectLabels(){
    const enabled=!disposed && active.marks!=='native';
    const boundary=enabled ? observedNav?.closest('nav') || rail?.parent.closest('nav') || document : null;
    if(boundary!==projectBoundary || (projectRoot && !projectRoot.isConnected)){
      projectsObserver.disconnect();projectBoundary=boundary;projectsDirty=true;
      projectRoot=boundary?.querySelector('[data-app-action-sidebar-scroll]') || boundary;
      // On older shells without a nav boundary use the legacy scan, never observe the whole chat.
      if(projectRoot && projectRoot!==document)projectsObserver.observe(projectRoot,{subtree:true,childList:true,attributes:true,
        attributeFilter:['data-app-action-sidebar-project-row','data-app-action-sidebar-project-id',
          'data-app-action-sidebar-project-label','data-cc-project','data-marquee-text',
          'data-cc-project-label','class','style']});
    }
    if(!projectsDirty && projectRoot!==document){
      changedProjects(projectsObserver.takeRecords());
      if(!projectsDirty)return;
    }
    const visible=new Set();
    if(projectRoot) {
      for(const row of projectRoot.querySelectorAll(projectRow)){
        if(row.querySelector('[data-cc-project], [data-marquee-text]'))continue;
        const label=row.querySelector(':scope > div:first-child span.truncate');
        if(!label||label.closest('button,[data-codex-plus-ext]'))continue;
        const key=row.getAttribute('data-app-action-sidebar-project-id')||row.getAttribute('data-app-action-sidebar-project-label');
        if(!key)continue;
        setAttr(label,'data-cc-project-label',active.marks);
        style(label,'--cc-project-hue',projectColor(key));
        visible.add(label);
      }
    }
    for(const label of fallbackLabels)if(!visible.has(label)){
      label.removeAttribute('data-cc-project-label');label.style.removeProperty('--cc-project-hue');
    }
    fallbackLabels=visible;
    projectsObserver.takeRecords();projectsDirty=false;
  }
  function position(node,anchor,kind) {
    const rect=anchor.getBoundingClientRect();
    const zoom=Math.min(3,Math.max(.5,rect.width/(anchor.offsetWidth||rect.width)||1));
    node.style.zoom=String(zoom);
    const box=node.getBoundingClientRect();
    const left=kind==='rail'?rect.right+6:kind==='tip'?(rect.left+rect.right-box.width)/2:rect.right-box.width;
    const top=kind==='rail'?rect.top:rect.bottom+box.height+10<innerHeight?rect.bottom+4:rect.top-box.height-4;
    node.style.left=Math.round(Math.max(6,Math.min(innerWidth-box.width-6,left))/zoom)+'px';
    node.style.top=Math.round(Math.max(6,Math.min(innerHeight-box.height-6,top))/zoom)+'px';
  }
  function hideTip(){
    if(tipTimer){clearTimeout(tipTimer);tipTimer=null;}
    tip?.remove();tip=null;
  }
  function showTip(e) {
    if(menu || (!wide?.parent.contains(e.target) && !rail?.more?.contains(e.target)))return;
    const b=e.target?.closest?.('[data-cc-tip-label],#codex-plus-sidebar-nav > button[data-cc-tip]:not([data-codex-plus-ext])');
    if(!b || b.contains(e.relatedTarget))return;
    hideTip();
    tipTimer=setTimeout(()=>{
      tipTimer=null;
      if (!b.isConnected||menu||!b.offsetWidth)return;
      tip=owned('div','tip');tip.setAttribute('role','tooltip');
      tip.textContent=b.getAttribute('aria-label');
      document.body.append(tip);position(tip,b,'tip');
    },340);
  }
  function syncRailTooltip(){
    if(!rail || disposed)return;
    const tooltip=document.getElementById('codex-plus-rail-tooltip');
    if(!tooltip)return;
    const item=Object.entries(rail.items).find(([,item])=>item.b.getAttribute('aria-describedby')===tooltip.id);
    if(!item)return;
    const [k,{b}]=item, label=active.aliases[k]||savedText.get(b)?.aria;
    const tip=tooltip.querySelector('[role=tooltip]');
    if(label && tip && tip.textContent!==label)tip.textContent=label;
  }
  // v2.9.13 can display raw "ok" on the collapsed rail while the bridge is down.
  // Mirror its read-only failure threshold; never touch the host status or issue probes.
  function syncBridge(){
    if(disposed)return;
    const degraded=Number(window.__codexPlusBridgeHealth?.failures)>=3;
    if(wide?.dot)setAttr(wide.dot,'data-cc-degraded',degraded?'':null);
    if(rail?.dot)setAttr(rail.dot,'data-cc-degraded',degraded?'':null);
  }
  // The health counter has no DOM event. Keep its safety check only while a dot can be shown.
  function watchBridge(){
    if(disposed || document.hidden || (!wide?.dot && !rail?.dot)) {
      if(typeof bridgeWatch==='function'){bridgeWatch();bridgeWatch=null;}
    }else if(!bridgeWatch && ctx.setInterval){
      bridgeWatch=ctx.setInterval(()=>{if(!document.hidden)syncBridge();},1500) || true;
    }
  }
  function dismiss(focus=false) {
    hideTip();
    if(!menu)return;
    const {popup,group}=menu;menu=null;
    popup.remove();group.more?.setAttribute('aria-expanded','false');
    if(focus)group.more?.focus({preventScroll:true});
  }
  function reveal(force=!peek){
    clearTimeout(peekTimer);dismiss();peek=force;scan(true);
    if(peek)peekTimer=setTimeout(()=>reveal(false),12000);
  }
  function settingsJump(group) {
    clearTimeout(jumpTimer); jumpCount=0;
    const panelSelector='[data-codex-plus-settings-panel="'+APP_KEY+'"]';
    const select='button[data-codex-extensions-select="installed:'+APP_KEY+'"]';
    const target='button[data-codex-extensions-settings="'+APP_KEY+'"]';
    if(!document.querySelector(panelSelector) && !document.querySelector(select))group.items.extensions?.b.click();
    let chosen=false;
    function visit() {
      if(disposed)return;
      const slot=document.querySelector(panelSelector);
      if(slot) {
        const tab=document.querySelector('button[role="tab"][data-codex-extensions-tab="settings"]');
        if(tab && tab.getAttribute('aria-selected')!=='true')tab.click();
        if(tab)tab.focus({preventScroll:true});
        else {
          slot.scrollIntoView({block:'nearest'});
          slot.querySelector('[data-cc-settings]')?.shadowRoot?.querySelector('[data-do="tab"][aria-pressed="true"]')?.focus({preventScroll:true});
        }
        return;
      }
      if (!chosen) {
        const row=document.querySelector(target)||document.querySelector(select);
        if(row){chosen=true;row.click();}
      }
      if (++jumpCount<25) jumpTimer=setTimeout(visit,100);
      else ctx.toast(tr('请在拓展列表中打开「Codex++ 侧栏定制」的设置','Open Codex++ Sidebar Customizer settings in Extensions'));
    }
    visit();
  }
  function openMenu(group) {
    if(menu?.group===group){dismiss(true);return;}
    dismiss();
    const popup=owned('div','popup'), anchor=group.more;
    popup.setAttribute('role','menu');popup.setAttribute('aria-label',anchor.getAttribute('aria-label'));
    anchor.setAttribute('aria-expanded','true');menu={group,popup};
    function entry(text,run,icon='',short='') {
      const btn=owned('button');btn.type='button';btn.setAttribute('role','menuitem');
      if(icon)btn.innerHTML=icon;
      const span=document.createElement('span');span.textContent=text;btn.append(span);
      if(short){const kbd=document.createElement('kbd');kbd.textContent=short;btn.append(kbd);}
      btn.onclick=e=>{e.stopPropagation();dismiss();run();};popup.append(btn);
    }
    const {shown,tucked,one}=group.layout;
    for(const k of tucked)entry(tagFor(active,k),()=>group.items[k]?.b.click(),glyph(active,k));
    if(tucked.length)popup.append(document.createElement('hr'));
    if(peek || ENTRIES.some(k=>active.visibility[k]==='hidden')) {
      entry(peek?tr('结束临时展开','End preview'):tr('临时展开全部','Reveal all'),()=>reveal(),'',shortcutText);
    }
    if(!group.rail && !peek) {
      const label=temporary?tr('恢复已存布局','Restore saved layout'):
        one?tr('临时切换到多行','Temporarily show rows'):tr('临时切换到一行','Temporarily use one row');
      entry(label,()=>{temporary=temporary?'':one?'rows':'one';scan(true);});
    }
    entry(tr('自定义侧栏…','Customize sidebar…'),()=>settingsJump(group));
    popup.addEventListener('keydown',e=>{
      if(e.key==='Tab'){dismiss(true);return;}
      const all=[...popup.querySelectorAll('button')],i=all.indexOf(document.activeElement);
      const dest=({ArrowDown:(i+1)%all.length,ArrowUp:(i+all.length-1)%all.length,Home:0,End:all.length-1})[e.key];
      if(typeof dest==='number'){e.preventDefault();e.stopPropagation();all[dest].focus();}
    });
    document.body.append(popup);position(popup,anchor,group.rail?'rail':'popup');
    popup.querySelector('button')?.focus({preventScroll:true});
  }
  function syncActive(group) {
    if(!group.more)return;
    const active=group.layout.tucked.some(k=>group.items[k].b.getAttribute('aria-current')==='page');
    setAttr(group.more,'data-cc-active',active?'':null);
  }
  function syncMore(group) {
    const {shown,more}=group.layout;
    const hasAlert=!shown.includes('main');
    if(!more && !temporary && !hasAlert) {
      if(menu?.group===group)dismiss();
      group.more?.remove();group.more=null;return;
    }
    if(!group.more) {
      const button=owned('button','more');button.type='button';
      button.dataset.ccMore=group.rail?'rail':'wide';
      button.innerHTML=moreSvg;button.setAttribute('aria-label',tr('更多 Codex++ 入口','More Codex++ actions'));
      button.setAttribute('aria-haspopup','menu');button.setAttribute('aria-expanded','false');
      button.setAttribute('data-cc-tip-label','');
      button.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openMenu(group);});
      group.more=button;
    }
    const b=group.more;
    setAttr(b,'data-cc-alert',hasAlert?'':null);
    syncActive(group);
    if(group.rail) {
      const last=Object.values(group.items).at(-1)?.node;
      if(last && last.nextElementSibling!==b) last.after(b);
    } else if(b.parentNode!==group.parent)group.parent.append(b);
  }
  function draw(group,width) {
    const p=temporary?{...active,layout:temporary}:active;
    const available=Object.keys(group.items);
    const layout=getLayout(p,group.rail?640:width,peek,available);
    if(group.rail){layout.one=false;layout.more=layout.tucked.length>0||!layout.shown.length||peek;}
    if(menu?.group===group && !equal(layout,group.layout))dismiss();
    group.layout=layout;
    const {one,shown,text}=layout;
    if(!group.rail)setAttr(group.parent,'data-cc-layout',one?'one':'rows');
    for (const [k,{node,b}] of Object.entries(group.items)) {
      const i=shown.indexOf(k);
      setAttr(node,'data-cc-item',k);
      setAttr(node,'data-cc-off',i<0?'':null);
      if(!group.rail) {
        style(node,'--cc-order',String(i-6));
        setAttr(node,'data-cc-lead',one && i===0 && text?'':null);
        setAttr(node,'data-cc-tip',one && (i!==0 || !text)?'':null);
        setAttr(node,'data-cc-space',!one && i===0 && (layout.more || temporary || !shown.includes('main'))?'':null);
      }
      updateName(b,k);
    }
    syncMore(group);
    if(group.rail) {
      group.railNodes=available.map(k=>group.items[k].node);
      group.railNext=group.railNodes.map(node=>node.nextElementSibling);
      group.railCount=group.parent.childElementCount;
      const original=available.filter(k=>shown.includes(k));
      // Reading offsetTop after writes forces layout. Native order never needs a measurement.
      const offsets=group.measured && original.some((k,i)=>shown[i]!==k) ? original.map(k=>group.items[k].node.offsetTop) : null;
      for (let i=0;i<original.length;i++) {
        const k=original[i];
        style(group.items[k].node,'--cc-shift',offsets?(offsets[shown.indexOf(k)]-offsets[i])+'px':'0px');
      }
    }
    group.observer.takeRecords();group.dirty=false;
  }
  const resize=new ResizeObserver(entries=>{
    if(disposed)return;
    let wideChanged=false,railChanged=false;
    for(const item of entries) {
      if(item.target===wide?.parent && item.contentRect.width>0) {
        const next=Math.round(item.contentRect.width);
        if(next!==navWidth){navWidth=next;wideChanged=true;}
      }else if(rail && item.target.parentElement===rail.parent)railChanged=true;
    }
    // These observations run after layout but before paint. Keep this pass local:
    // measuring a newly mounted nav must not trigger a second activity scan.
    if(railChanged && rail){
      rail.measured=true;
      rail=collect(rail,rail.parent,true,true);
    }
    if(wideChanged && wide){
      const previous=wide.layout;
      dismiss();
      wide=collect(wide,wide.parent,false,true);
      if(wide && (previous.one!==wide.layout.one || previous.shown.length!==wide.layout.shown.length)){
        // A change in row count also changes the observed height. Re-arm at the
        // next frame's start to avoid a resize loop without delaying this paint.
        const target=wide.parent;
        resize.unobserve(target);
        resumeResize=requestAnimationFrame(()=>{
          resumeResize=0;
          if(!disposed && observedNav===target)resize.observe(target);
        });
      }
    }
  });
  const buttonAttrs=['aria-label','data-codex-plus-sidebar-entry','data-codex-plus-ext','id','style','class',
    'data-cc-layout','data-cc-item','data-cc-off','data-cc-lead','data-cc-tip','data-cc-space','data-cc-more'];
  function layoutChanged(group,records){
    if(!records.length)return false;
    // The host calls insertBefore even for existing rail entries. Ignore moves that
    // leave all four wrappers and their neighbours exactly where they already were.
    if(!group.rail || group.railNodes.length!==ENTRIES.length ||
       group.parent.childElementCount!==group.railCount || records.some(m=>m.target!==group.parent))return true;
    return group.railNodes.some((n,i)=>n.parentElement!==group.parent || n.nextElementSibling!==group.railNext[i]);
  }
  function collect(group,parent,isRail,force) {
    if(!parent) {release(group);return null;}
    // The host writes data-active, aria-current and status on every pass. They are synced
    // separately, so frame scans do not walk the buttons or redraw an unchanged layout.
    if(group?.parent===parent && !group.dirty && !layoutChanged(group,group.observer.takeRecords())) {
      if(force)draw(group,isRail?640:navWidth||234);
      else syncActive(group);
      return group;
    }
    const items={};
    for(const k of ENTRIES) {
      let node=isRail?document.getElementById(ids[k]):parent.querySelector(':scope > button:not([data-codex-plus-ext])[data-codex-plus-sidebar-entry="'+ids[k]+'"]');
      if(!node && !isRail && k==='main'){
        // An older label-only button can already carry our alias on the next refresh.
        const prev=group?.items.main?.b;
        node=parent.querySelector(':scope > button:not([data-codex-plus-ext])[aria-label="Codex++"]');
        if(!node && prev?.parentElement===parent && !prev.hasAttribute('data-codex-plus-ext') &&
            !prev.hasAttribute('data-codex-plus-sidebar-entry') && savedText.get(prev)?.aria==='Codex++')node=prev;
      }
      if(!node || node.parentElement!==parent) continue;
      const b=isRail ? node.querySelector(':scope > button') : node;
      if(b)items[k]={node,b};
    }
    if(!Object.keys(items).length){release(group);return null;}
    if(group?.parent!==parent || ENTRIES.some(k=>group.items[k]?.b!==items[k]?.b || group.items[k]?.node!==items[k]?.node)) {
      // A deep clone already displays the alias. Preserve the true label for reset/unload.
      if(group)for(const [k,{node,b}] of Object.entries(items)){
        const prev=group.items[k]?.b, original=savedText.get(prev);
        if(prev!==b && original && node.getAttribute('data-cc-item')===k &&
            b.getAttribute('aria-label')===prev.getAttribute('aria-label'))savedText.set(b,{...original});
      }
      release(group);group={parent,items,rail:isRail};
      const options={subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:buttonAttrs};
      group.observer=new MutationObserver(records=>{if(layoutChanged(group,records))group.dirty=true;});
      if(isRail){
        // Codex++ excludes its tooltip from page scans. Observe only its ownership change.
        group.tipObserver=new MutationObserver(syncRailTooltip);
        group.observer.observe(parent,{childList:true});
        for(const {b,node} of Object.values(items)){
          group.tipObserver.observe(b,{attributes:true,attributeFilter:['aria-describedby']});
          group.observer.observe(node,options);
          resize.observe(node);
        }
      }else group.observer.observe(parent,options);
    }
    // A host clone may include an inert copy of our popup trigger without its click listener.
    for(const el of parent.querySelectorAll(':scope > [data-cc-more][data-codex-plus-ext="'+APP_KEY+'"]')){
      if(el!==group.more)el.remove();
    }
    group.dot=items.main?.b.querySelector('.codex-plus-sidebar-nav-status');
    // Never force synchronous document layout or font resolution during ctx.init.
    // Use the provisional width until the first ResizeObserver delivery.
    draw(group,isRail?640:navWidth||234);
    return group;
  }
  function scan(force=false) {
    if(disposed)return;
    const root=document.getElementById(NAV);
    if(root!==observedNav) {
      if(resumeResize){cancelAnimationFrame(resumeResize);resumeResize=0;}
      if(observedNav)resize.unobserve(observedNav);
      observedNav=root;navWidth=0;
      if(root)resize.observe(root);
    }
    wide=collect(wide,root,false,force===true);
    rail=collect(rail,document.getElementById(ids.main)?.parentElement,true,force===true);
    syncBridge();watchBridge();syncRailTooltip();
    activity.scan();
    if(menu && !menu.group.more?.isConnected)dismiss();
    if(tip && !tip.isConnected)hideTip();
  }
  function apply(p) {
    if(disposed)return;
    const relayout=!!temporary || peek || p.layout!==active.layout ||
      ENTRIES.some((k,i)=>p.order[i]!==active.order[i] || p.aliases[k]!==active.aliases[k] || p.visibility[k]!==active.visibility[k]);
    temporary=''; clearTimeout(peekTimer);peek=false;dismiss();active=p;
    activity.apply(active);
    refreshStyle();scan(relayout);refreshProjectLabels();
  }
  ctx.effect(()=>{
    sheet.replaceSync(fixedRules());
    refreshStyle();
    document.adoptedStyleSheets.push(sheet,appearance);
    scan();refreshProjectLabels();
    activity.apply(active);
    bind(document,'keydown',e=>{
      if(e.key==='Escape' && (menu||peek)){
        e.preventDefault();e.stopPropagation();if(menu)dismiss(true);else reveal(false);
      }
    },true);
    bind(document,'pointerdown',e=>{
      if(menu && !menu.popup.contains(e.target) && !menu.group.more.contains(e.target))dismiss();
    },true);
    bind(document,'pointerover',showTip,true);
    bind(document,'pointerout',e=>{if((tip||tipTimer) && !e.target?.closest?.('[data-cc-tip],[data-cc-tip-label]')?.contains(e.relatedTarget))hideTip();},true);
    bind(document,'scroll',e=>{if((menu||tip||tipTimer) && !menu?.popup.contains(e.target))dismiss();},true);
    bind(document,'visibilitychange',()=>{watchBridge();if(!document.hidden)syncBridge();});
    bind(window,'blur',()=>{dismiss();if(peek)reveal(false);});
    bind(window,'resize',()=>{dismiss();scan(!!rail);});
    return ()=>{
      disposed=true;activity.destroy();listeners.abort();watchBridge();resize.disconnect();refreshProjectLabels();
      if(resumeResize)cancelAnimationFrame(resumeResize);
      clearTimeout(peekTimer);clearTimeout(jumpTimer);dismiss();release(wide);release(rail);
      panel?.destroy();panel=null;
      const sheets=document.adoptedStyleSheets;
      for(const own of [sheet,appearance]){
        const i=sheets.indexOf(own);
        if(i>=0)sheets.splice(i,1);
      }
    };
  });
  ctx.onScan(refreshProjectLabels,{phase:'deferred'});
  ctx.onScan(scan,{phase:'light'});
  ctx.registerShortcut({key:'Mod+Shift+J',run:({event}={})=>{if(!event?.repeat)reveal();}});
  ctx.registerSlot({slot:'projectRow.suffix',render({container,projectId,label}) {
    const mark=owned('span','project');mark.setAttribute('aria-hidden','true');
    mark.style.setProperty('--cc-hue',projectColor(projectId||label));
    mark.dataset.mark=active.marks;container.append(mark);
    return ()=>mark.remove();
  }});
  ctx.registerSettingsPanel({render({container,config,saveConfig}) {
    const mounted=mountPanel(container,config,{
      save:saveConfig,preview:apply,backend:(name,args)=>ctx.backend.call(name,args),
      afterClose:p=>{if(!disposed && !panel)apply(p);}
    });
    panel=mounted;
    return ()=>{mounted.destroy();if(panel===mounted)panel=null;};
  }});
  ctx.onConfigUpdate(next=>{
    if(!panel?.sync(next))apply(currentProfile(next));
    return true;
  });
}
attachSidebar(ctx);
});
