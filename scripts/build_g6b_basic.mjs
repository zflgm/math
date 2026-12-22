// 把 g6b-math 的六下基础课（14 课教案 + 动画）整理成可部署到站点 /g6b/basic/ 的静态页面。
// 用法：node scripts/build_g6b_basic.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.resolve(ROOT, '..', 'g6b-math');
const OUT = path.join(ROOT, 'public', 'g6b', 'basic');

const units = [
  {
    id: '01',
    title: '比例',
    desc: '从比到比例、正比例与比例尺，把“关系”写成式子，再用来解决实际问题。',
    lessons: [
      { code: 'U1-01', title: '比的意义与比值', anim: '比的意义.html', plan: 'U1-01_比的意义与比值_final.md', brief: '认识比、前项后项与比值，会说清比表示什么关系。', learn: true },
      { code: 'U1-02', title: '比的基本性质与化简比', anim: 'U1-02_比的基本性质.html', plan: 'U1-02_比的基本性质与化简比_final.md', brief: '比的基本性质，化成最简整数比。' },
      { code: 'U1-03', title: '比例的意义和基本性质', anim: 'U1-03_比例的意义和基本性质.html', plan: 'U1-03_比例的意义和基本性质_final.md', brief: '判断两个比能否组成比例，认识内项与外项。' },
      { code: 'U1-04', title: '解比例', anim: 'U1-04_解比例.html', plan: 'U1-04_解比例_final.md', brief: '根据比例的基本性质求未知项。' },
      { code: 'U1-05', title: '正比例', anim: 'U1-05_正比例.html', plan: 'U1-05_正比例_final.md', brief: '正比例的意义、判断方法与图像。' },
      { code: 'U1-06', title: '比例尺', anim: 'U1-06_比例尺.html', plan: 'U1-06_比例尺_final.md', brief: '数值比例尺、线段比例尺与图上距离。' },
      { code: 'U1-07', title: '图形的放大与缩小', anim: 'U1-07_图形的放大与缩小.html', plan: 'U1-07_图形的放大与缩小_final.md', brief: '按指定比放大或缩小图形，形状不变、大小改变。' },
      { code: 'U1-08', title: '用比和比例解决实际问题', anim: 'U1-08_用比和比例解决实际问题.html', plan: 'U1-08_用比和比例解决实际问题_final.md', brief: '按比例分配与正比例应用，第一单元整理复习。' },
    ],
  },
  {
    id: '02',
    title: '扇形统计图',
    desc: '读懂扇形统计图，知道部分与整体的关系，并能根据问题选择合适的统计图。',
    lessons: [
      { code: 'U2-01', title: '扇形统计图的认识与计算', anim: 'U2-01_扇形统计图的认识与计算.html', plan: 'U2-01_扇形统计图的认识与计算_final.md', brief: '扇形表示部分占整体的百分比，会读图、会算数量。' },
      { code: 'U2-02', title: '统计图的选择与整理复习', anim: 'U2-02_统计图的选择与整理复习.html', plan: 'U2-02_统计图的选择与整理复习_final.md', brief: '条形、折线、扇形统计图的特点与选择。' },
    ],
  },
  {
    id: '03',
    title: '圆柱与圆锥',
    desc: '用可旋转、可暂停的 3D 动画看展开图、切拼与倒水实验，理解公式是怎么来的。',
    lessons: [
      { code: 'U3-01', title: '圆柱的认识与表面积', anim: 'U3-01_圆柱的认识与表面积.html', plan: 'U3-01_圆柱的认识与表面积_final.md', brief: '侧面展开图、底面周长与高，推导表面积。' },
      { code: 'U3-02', title: '圆柱的体积', anim: 'U3-02_圆柱的体积_3D样板.html', plan: 'U3-02_圆柱的体积_final.md', brief: '把圆柱切拼成近似长方体，理解 V=Sh。' },
      { code: 'U3-03', title: '圆锥的认识与体积', anim: 'U3-03_圆锥的认识与体积.html', plan: 'U3-03_圆锥的认识与体积_final.md', brief: '等底等高倒水实验，理解 V=1/3Sh。' },
      { code: 'U3-04', title: '圆柱和圆锥整理与复习', anim: 'U3-04_圆柱和圆锥整理与复习.html', plan: 'U3-04_圆柱和圆锥整理与复习_final.md', brief: '表面积与体积综合对比、整理与复习。' },
    ],
  },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function inline(s) {
  let t = esc(s);
  t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  return t;
}

function mdToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*$/.test(line)) { i++; continue; }
    if (/^\s*```/.test(line)) {
      i++;
      const buf = [];
      while (i < lines.length && !/^\s*```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    if (/^\s*\|/.test(line) && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|/.test(lines[i + 1])) {
      const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
      const head = cells(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(cells(lines[i++]));
      out.push('<div class="table-wrap"><table><thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' +
        rows.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const lvl = h[1].length;
      out.push(`<h${lvl}>${inline(h[2])}</h${lvl}>`);
      i++;
      continue;
    }
    if (/^\s*---+\s*$/.test(line)) { out.push('<hr>'); i++; continue; }
    if (/^\s*>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^\s*>\s?/, ''));
      out.push(`<blockquote>${buf.map(inline).join('<br>')}</blockquote>`);
      continue;
    }
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const items = [];
      let ordered = false;
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        const m = lines[i].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
        if (!items.length) ordered = /\d+\./.test(m[2]);
        items.push({ sub: m[1].length >= 2, text: m[3] });
        i++;
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>` + items.map((it) => `<li${it.sub ? ' class="sub"' : ''}>${inline(it.text)}</li>`).join('') + `</${tag}>`);
      continue;
    }
    const buf = [];
    while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^\s*(```|#|\||>|---+)/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
      buf.push(lines[i++]);
    }
    if (buf.length) out.push(`<p>${buf.map(inline).join('<br>')}</p>`);
    else i++;
  }
  return out.join('\n');
}

function planMeta(md, fallbackTitle) {
  const title = (md.match(/^#\s+(.+)$/m) || [,''])[1].replace(/（教案.*?）|\(教案.*?\)/g, '').trim() || fallbackTitle;
  const pages = (md.match(/\|\s*教材页码\s*\|\s*([^|]+)\|/) || [,''])[1].replace(/（[^）]*）|\([^)]*\)/g, '').trim();
  return { title, pages };
}

const planHtmlShell = (title, unitTitle, body, backHref) => `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} · 教案｜六年级下册数学基础课</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
  :root { --ink:#1f2937; --muted:#64748b; --line:#e2e8f0; --blue:#2563eb; --bg:#f5f7fb; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--ink); font:16px/1.8 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; }
  .topbar { position:sticky; top:0; z-index:5; display:flex; align-items:center; justify-content:space-between; gap:12px; padding:10px 22px; background:rgba(255,255,255,.96); border-bottom:1px solid var(--line); backdrop-filter:blur(8px); }
  .topbar a { color:var(--blue); text-decoration:none; font-weight:600; font-size:14px; }
  .topbar .actions { display:flex; gap:10px; align-items:center; }
  .topbar button { border:1px solid #cbd5e1; background:#fff; color:var(--ink); border-radius:8px; padding:6px 12px; font-size:13px; cursor:pointer; }
  .topbar button:hover { border-color:var(--blue); color:var(--blue); }
  .crumb { color:var(--muted); font-size:13px; }
  main { max-width:960px; margin:26px auto 64px; padding:0 18px; }
  article { background:#fff; border:1px solid var(--line); border-radius:14px; padding:34px 42px 44px; box-shadow:0 4px 18px rgba(15,23,42,.04); }
  h1 { font-size:28px; margin:0 0 18px; padding-bottom:14px; border-bottom:2px solid #dbeafe; }
  h2 { font-size:20px; margin:30px 0 12px; padding-left:10px; border-left:4px solid var(--blue); }
  h3 { font-size:17px; margin:22px 0 8px; color:#1e40af; }
  h4 { font-size:16px; margin:18px 0 6px; }
  p { margin:8px 0; }
  ul, ol { padding-left:1.6em; margin:8px 0; }
  li { margin:5px 0; }
  li.sub { margin-left:1.1em; font-size:15px; color:#334155; }
  hr { border:0; border-top:1px solid var(--line); margin:24px 0; }
  blockquote { margin:12px 0; padding:8px 14px; border-left:3px solid #93c5fd; background:#eff6ff; color:#334155; }
  code { background:#f1f5f9; border-radius:4px; padding:1px 5px; font-size:.92em; font-family:ui-monospace,SFMono-Regular,Consolas,monospace; }
  pre { background:#0f172a; color:#e2e8f0; padding:16px 18px; border-radius:10px; overflow:auto; line-height:1.6; }
  pre code { background:none; padding:0; color:inherit; font-size:13px; }
  .table-wrap { overflow-x:auto; margin:12px 0; }
  table { border-collapse:collapse; width:100%; font-size:15px; }
  th, td { border:1px solid var(--line); padding:8px 11px; text-align:left; vertical-align:top; }
  th { background:#eff6ff; color:#1e3a8a; }
  a { color:var(--blue); }
  @media print {
    body { background:#fff; font-size:12.5pt; }
    .topbar { display:none; }
    main { max-width:none; margin:0; padding:0; }
    article { border:0; box-shadow:none; padding:0; }
    h2, h3 { break-after:avoid; }
    table, pre, blockquote { break-inside:avoid; }
  }
</style>
</head>
<body>
<div class="topbar">
  <div><a href="/g6b/basic/">← 六下基础课</a> <span class="crumb"> / ${esc(unitTitle)}</span></div>
  <div class="actions"><button onclick="window.print()">打印教案</button></div>
</div>
<main><article>
${body}
</article></main>
</body>
</html>`;

const pageStyle = `
  :root { --ink:#1f2937; --muted:#64748b; --line:#e2e8f0; --blue:#2563eb; --blue-dark:#1d4ed8; --bg:#f5f7fb; --soft:#eff6ff; }
  * { box-sizing:border-box; }
  body { margin:0; background:var(--bg); color:var(--ink); font:16px/1.7 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; }
  .wrap { max-width:1020px; margin:0 auto; padding:0 20px; }
  header.hero { background:linear-gradient(135deg,#1e3a8a,#2563eb 55%,#3b82f6); color:#fff; padding:44px 0 40px; }
  header.hero .wrap { display:flex; flex-direction:column; gap:8px; }
  .kicker { font-size:13px; letter-spacing:.12em; opacity:.85; }
  header.hero h1 { margin:0; font-size:32px; line-height:1.3; }
  header.hero p { margin:4px 0 0; max-width:760px; opacity:.94; font-size:15px; }
  .hero-meta { display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; }
  .pill { display:inline-flex; align-items:center; padding:4px 12px; border-radius:999px; background:rgba(255,255,255,.16); border:1px solid rgba(255,255,255,.28); font-size:13px; }
  .crumb { margin:22px 0 0; font-size:14px; }
  .crumb a { color:var(--blue); text-decoration:none; }
  .unit-nav { display:flex; flex-wrap:wrap; gap:10px; margin:18px 0 6px; }
  .unit-nav a { text-decoration:none; color:var(--ink); background:#fff; border:1px solid var(--line); border-radius:999px; padding:7px 15px; font-size:14px; transition:.15s; }
  .unit-nav a:hover, .unit-nav a.active { background:var(--blue); border-color:var(--blue); color:#fff; }
  main { padding-bottom:64px; }
  .unit-block { margin-top:30px; }
  .unit-head { display:flex; flex-wrap:wrap; align-items:baseline; gap:10px 14px; margin-bottom:12px; }
  .unit-head h2 { margin:0; font-size:22px; }
  .unit-head .no { color:var(--blue); font-weight:700; }
  .unit-head p { margin:0; color:var(--muted); font-size:14px; flex:1 1 100%; }
  .lesson-list { display:flex; flex-direction:column; gap:10px; }
  .lesson { display:grid; grid-template-columns:76px 1fr auto; gap:14px; align-items:center; background:#fff; border:1px solid var(--line); border-radius:12px; padding:14px 16px; box-shadow:0 2px 8px rgba(15,23,42,.03); }
  .lesson .code { font-weight:700; color:var(--blue); font-size:14px; letter-spacing:.02em; }
  .lesson .info h3 { margin:0 0 3px; font-size:17px; }
  .lesson .info p { margin:0; color:var(--muted); font-size:13.5px; }
  .lesson .info .pages { display:inline-block; margin-top:5px; font-size:12.5px; color:#475569; background:#f1f5f9; border-radius:5px; padding:1px 7px; }
  .lesson .btns { display:flex; gap:8px; flex-wrap:wrap; justify-content:flex-end; }
  .btn { display:inline-flex; align-items:center; justify-content:center; text-decoration:none; border-radius:9px; padding:8px 14px; font-size:14px; font-weight:600; white-space:nowrap; border:1px solid transparent; transition:.15s; }
  .btn-primary { background:var(--blue); color:#fff; }
  .btn-primary:hover { background:var(--blue-dark); }
  .btn-ghost { background:#fff; color:var(--ink); border-color:#cbd5e1; }
  .btn-ghost:hover { border-color:var(--blue); color:var(--blue); }
  .note { margin-top:34px; background:#fff; border:1px solid var(--line); border-radius:12px; padding:16px 18px; color:#475569; font-size:14px; }
  .note strong { color:var(--ink); }
  .cards { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px; margin-top:26px; }
  .card { display:block; text-decoration:none; color:var(--ink); background:#fff; border:1px solid var(--line); border-radius:14px; padding:18px 18px 16px; box-shadow:0 2px 8px rgba(15,23,42,.03); transition:.15s; }
  .card:hover { border-color:#93c5fd; transform:translateY(-2px); box-shadow:0 8px 22px rgba(37,99,235,.10); }
  .card .u { color:var(--blue); font-size:13px; font-weight:700; }
  .card h2 { margin:4px 0 6px; font-size:20px; }
  .card p { margin:0 0 12px; color:var(--muted); font-size:13.5px; min-height:44px; }
  .card .more { color:var(--blue); font-size:14px; font-weight:600; }
  footer { border-top:1px solid var(--line); padding:20px 0 30px; color:var(--muted); font-size:13px; }
  footer a { color:var(--blue); text-decoration:none; }
  .bank-entry { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px 16px; margin:16px 0 0; background:#eff6ff; border:1px solid #bfdbfe; border-radius:12px; padding:12px 16px; text-align:left; }
  .bank-entry span { color:#1e3a8a; font-size:14px; }
  .bank-entry b { font-weight:700; }
  @media (max-width:760px) {
    header.hero h1 { font-size:26px; }
    .lesson { grid-template-columns:1fr; gap:8px; }
    .lesson .btns { justify-content:flex-start; }
    .cards { grid-template-columns:1fr; }
  }
`;

// 第三单元题库入口（仅第 3 单元区块显示；由 build_g6b_u3.mjs 生成 /g6b/u3/）
const BANK_ENTRY = `<div class="bank-entry"><span><b>第三单元题库</b>　60 道：精讲 35 题 ＋ 作业·变式 25 题，支持按知识点筛选、答案折叠。</span><a class="btn btn-primary" href="/g6b/u3/">进入第三单元题库 →</a></div>`;

const pageShell = ({ title, desc, body, homeLink = true }) => `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>${pageStyle}</style>
</head>
<body>
${body}
<footer><div class="wrap">${homeLink ? '<a href="/">← 返回六年级培优题库</a> · ' : ''}<a href="/g6b/basic/">六下数学基础课</a> · 人教版 2027 春新教材 · 前三单元</div></footer>
</body>
</html>`;

// 先读取教案，落地 HTML + 收集页码
const planPages = new Map();
for (const unit of units) {
  for (const l of unit.lessons) {
    const mdPath = path.join(SRC, '10_lesson-plans', `unit-${unit.id}`, l.plan);
    if (!fs.existsSync(mdPath)) throw new Error('缺少教案：' + mdPath);
    const md = fs.readFileSync(mdPath, 'utf8');
    const meta = planMeta(md, l.title);
    planPages.set(l.code, meta.pages);
    const body = mdToHtml(md);
    const outDir = path.join(OUT, 'lesson-plans', `unit-${unit.id}`);
    fs.mkdirSync(outDir, { recursive: true });
    const outFile = path.join(outDir, `${l.code}_${l.title}.html`);
    const html = planHtmlShell(meta.title, `第 ${Number(unit.id)} 单元 ${unit.title}`, body);
    fs.writeFileSync(outFile, html, 'utf8');
  }
}

// 复制动画
for (const unit of units) {
  for (const l of unit.lessons) {
    const src = path.join(SRC, '20_animations', `unit-${unit.id}`, l.anim);
    if (!fs.existsSync(src)) throw new Error('缺少动画：' + src);
    const outDir = path.join(OUT, 'animations', `unit-${unit.id}`);
    fs.mkdirSync(outDir, { recursive: true });
    fs.copyFileSync(src, path.join(outDir, `${l.code}_${l.title}.html`));
  }
}

const rowHtml = (unit, l) => {
  const pages = planPages.get(l.code) || '';
  const animHref = `/g6b/basic/animations/unit-${unit.id}/${encodeURIComponent(l.code + '_' + l.title)}.html`;
  const planHref = `/g6b/basic/lesson-plans/unit-${unit.id}/${encodeURIComponent(l.code + '_' + l.title)}.html`;
  const learnHref = `/g6b/basic/learn/unit-${unit.id}/${encodeURIComponent(l.code + '_' + l.title)}.html`;
  // 已合并成「学习」页的课只显示一个「学习」按钮；其余课在批量迁移前保持原样
  const btns = l.learn
    ? `<a class="btn btn-primary" href="${learnHref}">学习</a>`
    : `<a class="btn btn-primary" href="${animHref}">看动画</a>
        <a class="btn btn-ghost" href="${planHref}">看教案</a>`;
  return `<div class="lesson">
      <div class="code">第 ${l.seq} 课</div>
      <div class="info">
        <h3>${esc(l.title)}</h3>
        <p>${esc(l.brief)}</p>
        ${pages ? `<span class="pages">${esc(pages)}</span>` : ''}
      </div>
      <div class="btns">
        ${btns}
      </div>
    </div>`;
};

let seqNo = 0;
for (const unit of units) { for (const l of unit.lessons) { l.seq = ++seqNo; } }
const totalLessons = seqNo;

// 单元页
for (const unit of units) {
  const dir = path.join(OUT, `unit-${unit.id}`);
  fs.mkdirSync(dir, { recursive: true });
  const body = `<header class="hero"><div class="wrap">
  <span class="kicker">六年级下册 · 数学基础课</span>
  <h1>第 ${Number(unit.id)} 单元　${esc(unit.title)}</h1>
  <p>${esc(unit.desc)}</p>
  <div class="hero-meta"><span class="pill">${unit.lessons.length} 课</span><span class="pill">每课含教案 + 交互动画</span></div>
</div></header>
<main class="wrap">
  <div class="crumb"><a href="/g6b/basic/">← 六下数学基础课</a>　/　第 ${Number(unit.id)} 单元</div>
  <div class="unit-nav">
    ${units.map((u) => `<a class="${u.id === unit.id ? 'active' : ''}" href="/g6b/basic/unit-${u.id}/">第 ${Number(u.id)} 单元 ${esc(u.title)}</a>`).join('')}
  </div>
  ${unit.id === '03' ? BANK_ENTRY + '\n  ' : ''}<section class="unit-block" style="margin-top:22px">
    <div class="lesson-list">${unit.lessons.map((l) => rowHtml(unit, l)).join('\n')}</div>
  </section>
</main>`;
  fs.writeFileSync(path.join(dir, 'index.html'), pageShell({
    title: `第 ${Number(unit.id)} 单元 ${unit.title}｜六年级下册数学基础课`,
    desc: `六年级下册数学基础课第 ${Number(unit.id)} 单元 ${unit.title}，共 ${unit.lessons.length} 课，每课含教案与交互动画。`,
    body,
  }), 'utf8');
}

// 总目录页
const indexBody = `<header class="hero"><div class="wrap">
  <span class="kicker">六年级下册 · 数学</span>
  <h1>六下数学基础课</h1>
  <p>寒假入门课：按 2027 春人教版新教材前三单元逐课推进，每课一份教案配一个可交互演示动画。先把概念、公式和最基础的题型讲清楚，再进入题库精讲。</p>
  <div class="hero-meta"><span class="pill">3 个单元</span><span class="pill">${totalLessons} 课</span><span class="pill">教案 + 动画</span><span class="pill">新教材 2027 春</span></div>
</div></header>
<main class="wrap">
  <div class="crumb"><a href="/">← 返回六年级培优题库</a>　/　数学六年级下册</div>
  <div class="cards">
    ${units.map((u) => `<a class="card" href="/g6b/basic/unit-${u.id}/">
      <span class="u">第 ${Number(u.id)} 单元</span>
      <h2>${esc(u.title)}</h2>
      <p>${esc(u.desc)}</p>
      <span class="more">${u.lessons.length} 课 · 进入单元 →</span>
    </a>`).join('\n')}
  </div>
  ${units.map((u) => `<section class="unit-block" id="unit-${u.id}">
    <div class="unit-head">
      <span class="no">第 ${Number(u.id)} 单元</span><h2>${esc(u.title)}</h2>
      <p>${esc(u.desc)}</p>
    </div>
    ${u.id === '03' ? BANK_ENTRY : ''}
    <div class="lesson-list">${u.lessons.map((l) => rowHtml(u, l)).join('\n')}</div>
  </section>`).join('\n')}
  <div class="note">
    <strong>使用说明：</strong>点“看动画”进入课堂演示（第三单元支持鼠标拖动旋转、滚轮缩放、上一步/下一步与重播）；点“看教案”查看该课教案，可直接用浏览器打印。<br>
    六下的题库与网页精讲会按六年级上册的模式继续搭建，完成后在首页「数学 · 六年级下册」同步更新。
  </div>
</main>`;
fs.writeFileSync(path.join(OUT, 'index.html'), pageShell({
  title: '六下数学基础课｜六年级下册 · 寒假入门课',
  desc: '2027 春人教版六年级下册数学基础课，前三单元共 14 课，每课含教案与交互动画。',
  body: indexBody,
}), 'utf8');

// 输出统计
let animCount = 0, planCount = 0;
for (const u of units) { animCount += u.lessons.length; planCount += u.lessons.length; }
console.log(`已生成：${units.length} 个单元页、${animCount} 个动画、${planCount} 份教案页 → ${OUT}`);