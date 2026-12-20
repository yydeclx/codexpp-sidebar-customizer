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
function preset(name='compact') {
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
function presetOf(p) { return PRESETS.find(id => equal(p,preset(id))) || 'custom'; }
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
  for (const k of ['connectedDot','customIcons']) {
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
  return `<div class="setting"><div>${title}${desc?'<p>'+desc+'</p>':''}</div><button type="button" role="switch" aria-label="${title}" aria-checked="${on}" data-do="${field}"></button></div>`;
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
  </section><section>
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
    <p>${tr('文件为明文，只含外观和入口名称。导入前自动备份','Plain text file with appearance and entry names only. Backed up before import.')}</p>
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
        <p>${tr('Secret Gist 持链接者可读，上传前用 AES-256-GCM 加密。只同步外观和入口名称，不含聊天、项目、备份或密钥','Anyone with the link can read a Secret Gist. AES-256-GCM encrypts appearance and entry names first. Chats, projects, backups and keys are excluded.')}</p>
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
  function commit(profiles,{forceBackup=false,repaint=true,focus}={}) {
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
    if(device===SYSTEM||forceBackup)env.preview?.(state.profiles[SYSTEM]);
    void drain();
  }
  const edit=(fn,options={})=>{
    const next=clone(state.profiles);fn(next[device]);
    next[device]=profile(next[device]);commit(next,options);
  };
  const replace=incoming=>{
    transfers.clear();commit({...state.profiles,...clone(incoming)},{forceBackup:true});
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
      switch(op){
        case 'cancel':return;
        case 'device':case 'tab':
          if((op==='device'?device:tab)===id)return;
          transfers.clear();fold=false;notify('');lastBackup=0;
          if(op==='device')device=id;else tab=id;
          render(focus);break;
        case 'group':group=id;render(focus);break;
        case 'fold':fold=!fold;preview();find('.preview button')?.focus({preventScroll:true});break;
        case 'preset':case 'reset':replace({[device]:preset(op==='reset'?'compact':id)});break;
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
`;

// runtime.js
const NAV='codex-plus-sidebar-nav';
const ids={main:'codex-plus-rail-nav',tasks:'codex-plus-rail-tasks',extensions:'codex-plus-rail-extensions',recommendations:'codex-plus-rail-sponsor'};
function hostRules(p) {
  const home='#'+NAV+' > button:is([aria-label="Codex++"],[data-codex-plus-sidebar-entry="codex-plus-rail-nav"])';
  const dot=':is('+home+',#codex-plus-rail-nav) .codex-plus-sidebar-nav-status';
  const bridge=':is([title*="桥接降级"],[title*="bridge degraded" i])';
  const alert=':is([data-status="degraded"],[data-status="checking"],[data-status="ok"]'+bridge+')';
  const fail=':is([data-status="failed"],[data-status="error"],[data-status="offline"])';
  const red='var(--codex-plus-danger,#dc2626)', amber='var(--codex-plus-warning,#d97706)';
  let css=SIDEBAR_CSS;
  if (p.density!=='regular') css+=' #'+NAV+'{--cc-height:'+HEIGHT[p.density]+'px}';
  if (p.connectedDot) css+=dot+'[data-status="ok"]:not('+bridge+'){display:none !important}';
  css+=`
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
  if (p.customIcons) for (const k of GROUPS) {
    const target=':is(#'+ids[k]+',#'+NAV+' > [data-codex-plus-sidebar-entry="'+ids[k]+'"]'+(k==='main'?','+home:'')+') :is(.codex-plus-sidebar-nav-icon,.codex-plus-rail-icon)';
    const size=SIZE_PX[p.size];
    css+=target+'{color:'+paintFor(p)+'!important;'+(size?'--cc-icon:'+size+'px;width:var(--cc-icon)!important;height:var(--cc-icon)!important;flex-basis:var(--cc-icon)!important;':'')+'}';
    if (size) css+=target+'>svg{height:100%!important;width:100%!important}';
    if (p.icons[k]==='original') continue;
    const url=encodeURIComponent(glyph(p,k));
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
  const sheet=new CSSStyleSheet(), savedText=new WeakMap(), listeners=new AbortController();
  const palette=['#3786de','#1ca489','#b27ade','#db7944','#d2699d','#599749','#5880bc','#c2963d'];
  let fallbackLabels=new Set();
  const projectColor=id=>{
    let index=0;
    for(const char of String(id||''))index=(31*index+char.codePointAt(0))>>>0;
    return palette[index%palette.length];
  };
  let active=readState(ctx.config).profiles[SYSTEM], panel=null, peek=false, temporary='', disposed=false;
  let wide, rail, menu, tip, tipTimer, peekTimer, jumpTimer, jumpCount=0, lastRules='', navWidth=0;
  const owned=(type,id) => {
    const el=document.createElement(type);
    el.setAttribute('data-codex-plus-ext',APP_KEY);
    if(id)el.setAttribute('data-cc-'+id,'');
    return el;
  };
  const bind=(target,event,fn,capture=false)=>target.addEventListener(event,fn,{capture,signal:listeners.signal});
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
    if(span && span.textContent!==(alias||original.text)) span.textContent=alias||original.text;
    setAttr(b,'aria-label',alias||original.aria);
  }
  function release(group) {
    if(!group)return;
    group.tipObserver?.disconnect();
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
    const rules=hostRules(active);
    if(rules!==lastRules) {sheet.replaceSync(rules);lastRules=rules;}
    document.querySelectorAll('[data-cc-project]').forEach(node=>setAttr(node,'data-mark',active.marks));
    refreshProjectLabels();
  }
  // The current Codex replaces [data-marquee-text] with a flat, truncated label.
  // When the host has no suffix slot, decorate only that label with a pseudo-element.
  function refreshProjectLabels(){
    const visible=new Set();
    if(!disposed && active.marks!=='native') {
      for(const row of document.querySelectorAll('[data-app-action-sidebar-project-row]')){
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
  function hideTip(){clearTimeout(tipTimer);tip?.remove();tip=null;}
  function showTip(e) {
    const b=e.target?.closest?.('[data-cc-tip-label],#codex-plus-sidebar-nav > button[data-cc-tip]');
    if(!b || b.contains(e.relatedTarget) || menu)return;
    hideTip();
    tipTimer=setTimeout(()=>{
      if (!b.isConnected||menu||!b.offsetWidth)return;
      tip=owned('div','tip');tip.setAttribute('role','tooltip');
      tip.textContent=b.getAttribute('aria-label');
      document.body.append(tip);position(tip,b,'tip');
    },340);
  }
  function syncRailTooltip(){
    const tooltip=document.getElementById('codex-plus-rail-tooltip');
    if(!tooltip||!rail)return;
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
    for(const group of [wide,rail]) {
      const dot=group?.items.main?.b.querySelector('.codex-plus-sidebar-nav-status');
      if(dot)setAttr(dot,'data-cc-degraded',degraded?'':null);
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
    clearTimeout(peekTimer);dismiss();peek=force;scan();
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
      entry(label,()=>{temporary=temporary?'':one?'rows':'one';scan();});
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
  function syncMore(group) {
    const {shown,tucked,more}=group.layout;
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
    setAttr(b,'data-cc-active',tucked.some(k=>group.items[k].b.getAttribute('aria-current')==='page')?'':null);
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
      const original=available.filter(k=>shown.includes(k));
      const offsets=original.map(k=>group.items[k].node.offsetTop);
      for (let i=0;i<original.length;i++) {
        const k=original[i];
        style(group.items[k].node,'--cc-shift',(offsets[shown.indexOf(k)]-offsets[i])+'px');
      }
    }
  }
  const resize=new ResizeObserver(entries=>{
    if(disposed||!wide)return;
    for(const item of entries) if(item.target===wide.parent && item.contentRect.width>0) {
      const next=Math.round(item.contentRect.width);
      if(next!==navWidth){navWidth=next;dismiss();draw(wide,navWidth);}
    }
  });
  function collect(group,parent,isRail) {
    if(!parent) {release(group);return null;}
    const items={};
    for(const k of ENTRIES) {
      const node=isRail?document.getElementById(ids[k]):parent.querySelector(':scope > button[data-codex-plus-sidebar-entry="'+ids[k]+'"]') ||
        (k==='main'?parent.querySelector(':scope > button[aria-label="Codex++"]'):null);
      if(!node || node.parentElement!==parent) continue;
      const b=isRail ? node.querySelector(':scope > button') : node;
      if(b)items[k]={node,b};
    }
    if(!Object.keys(items).length){release(group);return null;}
    if(group?.parent!==parent || ENTRIES.some(k=>group.items[k]?.b!==items[k]?.b)) {
      release(group);group={parent,items,rail:isRail};
      if(isRail){
        // Codex++ excludes its tooltip from page scans. Observe only its ownership change.
        group.tipObserver=new MutationObserver(syncRailTooltip);
        for(const {b} of Object.values(items))group.tipObserver.observe(b,{attributes:true,attributeFilter:['aria-describedby']});
      }
    }
    draw(group,isRail?640:navWidth||parent.clientWidth||234);
    return group;
  }
  function scan() {
    if(disposed)return;
    const root=document.getElementById(NAV);
    if(root!==(wide?.parent||null)) {resize.disconnect();navWidth=0;if(root)resize.observe(root);}
    wide=collect(wide,root,false);
    rail=collect(rail,document.getElementById(ids.main)?.parentElement,true);
    syncBridge();syncRailTooltip();
    if(menu && !menu.group.more?.isConnected)dismiss();
    if(tip && !tip.isConnected)hideTip();
  }
  function apply(p) {
    if(disposed)return;
    temporary=''; clearTimeout(peekTimer);peek=false;dismiss();active=p;
    refreshStyle();scan();
  }
  ctx.effect(()=>{
    document.adoptedStyleSheets.push(sheet);
    refreshStyle();scan();
    bind(document,'keydown',e=>{
      if(e.key==='Escape' && (menu||peek)){
        e.preventDefault();e.stopPropagation();if(menu)dismiss(true);else reveal(false);
      }
    },true);
    bind(document,'pointerdown',e=>{
      if(menu && !menu.popup.contains(e.target) && !menu.group.more.contains(e.target))dismiss();
    },true);
    bind(document,'pointerover',showTip,true);
    bind(document,'pointerout',e=>{if(!e.target?.closest?.('[data-cc-tip],[data-cc-tip-label]')?.contains(e.relatedTarget))hideTip();},true);
    bind(document,'scroll',e=>{if(!menu?.popup.contains(e.target))dismiss();},true);
    bind(window,'blur',()=>{dismiss();if(peek)reveal(false);});
    bind(window,'resize',()=>{dismiss();scan();});
    return ()=>{
      disposed=true;listeners.abort();resize.disconnect();refreshProjectLabels();
      clearTimeout(peekTimer);clearTimeout(jumpTimer);dismiss();release(wide);release(rail);
      panel?.destroy();panel=null;
      const sheets=document.adoptedStyleSheets,i=sheets.indexOf(sheet);
      if(i>=0)sheets.splice(i,1);
    };
  });
  ctx.onScan(refreshProjectLabels,{phase:'deferred'});
  ctx.onScan(scan,{phase:'light'});
  ctx.setInterval?.(()=>{if(!document.hidden)syncBridge();},1500);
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
    if(!panel?.sync(next))apply(readState(next).profiles[SYSTEM]);
    return true;
  });
}
attachSidebar(ctx);
});
