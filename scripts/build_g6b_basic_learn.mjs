// 生成「学习」合并页：把动画主体 + 概念必记 + 典型例题 + 易错点 + 学完就练 合成一个页面。
// 用法：node scripts/build_g6b_basic_learn.mjs
// 输入：g6b-math/20_animations/unit-xx/<动画>.html（原动画，不动）
// 输出：public/g6b/basic/learn/unit-xx/<CODE>_<标题>.html
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.resolve(ROOT, '..', 'g6b-math');
const OUT = path.join(ROOT, 'public', 'g6b', 'basic', 'learn');

// ===== 课程内容（样板：U1-01；后续逐课往这里加） =====
const LESSONS = [
  {
    code: 'U1-01',
    unitId: '01',
    unitTitle: '比和比例关系',
    seq: 1,
    title: '比的意义与比值',
    pages: 'p1–3',
    minutes: 10,
    anim: 'unit-01/比的意义.html',
    must: [
      '<b>比的意义</b>：两个数相除又叫做两个数的比。2:1 读作“2 比 1”，也可以写成分数形式 2/1，仍读作“2 比 1”。',
      '<b>比的各部分</b>：比号“:”前面的数叫前项，后面的数叫后项。面粉、水和酵母的质量比可以写成连比 100:50:1。',
      '<b>比值</b>：前项除以后项所得的商，叫做比值。2:1 的比值是 2÷1=2，表示面粉的质量是水的质量的 2 倍；国旗长和高的比是 3:2，比值是 3/2，表示国旗长是高的 3/2。',
      '<b>字母表示</b>：a:b = a÷b = a/b（b≠0）。后项不能为 0。',
      '<b>两类比</b>：同类量的比表示两个数量之间的关系；不同类量的比会产生新的量，如 路程:时间=速度，总价:数量=单价。',
    ],
    examples: [
      {
        no: '例 1',
        src: '教材 p3 例 1',
        q: '王叔叔身高 1.75 m，体重 83 kg。BMI = 体重 ÷ 身高²，成年人正常范围是 18.5～23.9（低于 18.5 偏瘦，高于 23.9 偏胖）。他的体重指数（BMI）是多少（得数保留一位小数）？对照标准判断他的体重情况。',
        sol: 'BMI = 体重 ÷ 身高² = 83 ÷ 1.75² = 83 ÷ 3.0625 ≈ 27.1（kg/m²）。<br>27.1 &gt; 23.9，王叔叔体重偏胖，应加强锻炼。',
      },
      {
        no: '例 2',
        src: '教材 p1、p3',
        q: '求下面各比的比值，并说一说比值的实际含义。<br>（1）面粉和水的质量比 2:1；<br>（2）国旗的长和高的比是 3:2；<br>（3）爸爸用 50 元买了 5 kg 苹果，总价与数量的比 50:5。',
        sol: '（1）2÷1=2，比值是 2，表示面粉的质量是水的质量的 2 倍。<br>（2）3÷2=3/2（=1.5），比值是 3/2，表示国旗长是高的 3/2。<br>（3）50÷5=10，比值是 10，表示苹果的单价是 10 元/kg。',
      },
    ],
    traps: [
      { bad: '把比和比值混为一谈。', good: '3:2 是比，比值是 3÷2=3/2；2/1 是比的分数形式，仍读作“2 比 1”。' },
      { bad: '前项、后项顺序说反：把 2:1 说成“水是面粉的 2 倍”。', good: '2:1 表示面粉的质量是水的质量的 2 倍；不同类量的比要说清产生的新量，如 50:5 的比值 10 元/kg 是单价。' },
      { bad: '以为后项可以是 0，或算 BMI 时除以身高。', good: 'a:b = a÷b = a/b 中 b≠0，2:0 没有意义；BMI = 体重 ÷ 身高²，除的是身高的平方（1.75²）。' },
    ],
    practice: {
      bankName: '第一单元题库',
      kpName: '比的意义与连比',
      count: 3,
      href: '/g6b/u1/',
    },
  },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const EXTRA_CSS = `
  /* ===== 学习页外壳与合并区块（由 build_g6b_basic_learn.mjs 注入） ===== */
  .learn-topbar { position:sticky; top:0; z-index:30; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; padding:10px 20px; background:rgba(255,255,255,.96); border-bottom:1px solid var(--line); backdrop-filter:blur(8px); font-size:14px; }
  .learn-topbar .lt-left { display:flex; align-items:center; gap:8px; flex-wrap:wrap; color:var(--muted); }
  .learn-topbar a { color:var(--water); text-decoration:none; font-weight:600; }
  .learn-topbar a:hover { text-decoration:underline; }
  .learn-topbar .sep { color:#c3c9d4; }
  .learn-topbar .cur { color:var(--ink); font-weight:600; }
  .learn-topbar .lt-badge { font-size:12px; font-weight:700; color:#fff; background:var(--water); border-radius:999px; padding:3px 12px; letter-spacing:.08em; }

  .learn-steps { display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin:0 0 20px; }
  .learn-steps a { display:inline-flex; align-items:center; gap:6px; text-decoration:none; font-size:13.5px; font-weight:600; color:#334155; background:#fff; border:1px solid var(--line); border-radius:999px; padding:6px 13px; transition:.15s; }
  .learn-steps a:hover { border-color:var(--water); color:var(--water); }
  .learn-steps a i { font-style:normal; width:18px; height:18px; border-radius:50%; background:#e8eef7; color:var(--water); font-size:11.5px; font-weight:700; display:inline-flex; align-items:center; justify-content:center; }

  .card { scroll-margin-top:64px; }
  .must-list { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:9px; }
  .must-list li { display:flex; gap:10px; align-items:flex-start; padding:10px 12px; background:#f8fafc; border:1px solid #eef2f7; border-radius:10px; font-size:15px; line-height:1.75; }
  .must-list .idx { flex:0 0 24px; width:24px; height:24px; border-radius:50%; background:var(--water); color:#fff; font-size:13px; font-weight:700; display:inline-flex; align-items:center; justify-content:center; margin-top:3px; }

  .example { border:1px solid var(--line); border-radius:10px; padding:14px 16px; background:#fff; margin-bottom:12px; }
  .example:last-child { margin-bottom:0; }
  .example .ex-head { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:6px; }
  .example .ex-no { font-weight:700; color:#1d4ed8; font-size:14.5px; }
  .example .ex-src { font-size:12px; color:var(--muted); background:#f3f4f6; border-radius:5px; padding:1px 8px; }
  .example .ex-q { margin:0; font-size:15px; line-height:1.8; color:var(--ink); }
  .example details { margin-top:10px; }
  .example summary { cursor:pointer; color:var(--water); font-weight:600; font-size:14px; user-select:none; width:fit-content; }
  .example .ex-sol { margin-top:10px; padding:10px 12px 10px 14px; background:#f8fafc; border-left:3px solid #93c5fd; border-radius:6px; font-size:15px; line-height:1.85; color:#334155; }

  .trap-list { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:9px; }
  .trap-list li { padding:10px 12px; background:#f8fafc; border:1px solid #eef2f7; border-radius:10px; font-size:14.5px; line-height:1.75; }
  .trap-list .row { display:flex; gap:8px; align-items:flex-start; }
  .trap-list .row + .row { margin-top:5px; }
  .trap-list .mark { flex:0 0 20px; width:20px; height:20px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; margin-top:3px; }
  .trap-list .bad .mark { background:#fee2e2; color:#b91c1c; }
  .trap-list .good .mark { background:#dcfce7; color:#166534; }
  .trap-list .bad .txt { color:#7f1d1d; }
  .trap-list .good .txt { color:#14532d; }

  .practice-card { background:linear-gradient(135deg,#eff6ff,#ffffff 70%); border-color:#bfdbfe; }
  .practice-desc { margin:0 0 14px; font-size:15px; color:#334155; line-height:1.8; }
  .practice-desc b { color:#1e3a8a; }
  .cta-row { display:flex; flex-wrap:wrap; align-items:center; gap:10px 14px; }
  .cta-btn { display:inline-flex; align-items:center; gap:6px; background:var(--water); color:#fff; text-decoration:none; font-weight:700; font-size:16px; padding:11px 22px; border-radius:10px; box-shadow:0 2px 8px rgba(79,143,217,.30); transition:transform .15s, background .15s; }
  .cta-btn:hover { background:#3d7cc4; transform:translateY(-1px); }
  .cta-note { font-size:13px; color:var(--muted); }

  .learn-footer { text-align:center; color:#9aa2ae; font-size:12.5px; margin:8px 0 0; }
  .learn-footer a { color:var(--water); text-decoration:none; }

  @media (max-width: 640px) {
    .learn-topbar { padding:8px 12px; font-size:13px; gap:6px; }
    .learn-topbar .lt-badge { display:none; }
    .learn-steps { gap:6px; margin-bottom:16px; }
    .learn-steps a { font-size:12.5px; padding:5px 10px; }
    .must-list li, .example .ex-q, .example .ex-sol { font-size:14.5px; }
  }
`;

function buildLesson(l) {
  const animPath = path.join(SRC, '20_animations', l.anim);
  if (!fs.existsSync(animPath)) throw new Error('缺少动画：' + animPath);
  const raw = fs.readFileSync(animPath, 'utf8');

  const style = (raw.match(/<style>([\s\S]*?)<\/style>/) || [, ''])[1];
  const body = (raw.match(/<body[^>]*>([\s\S]*?)<\/body>/) || [, ''])[1];
  const script = (raw.match(/<script>([\s\S]*?)<\/script>/) || [, ''])[1];
  if (!style || !body) throw new Error('动画结构不符合预期：' + animPath);

  // 截掉原动画的 footer（如“样板动画”等上游文案），并保留 .wrap 内之前的主体
  const cutAt = body.indexOf('<footer');
  if (cutAt < 0) throw new Error('动画中未找到 <footer>：' + animPath);
  let animMain = body.slice(0, cutAt);

  // 给第一个交互卡片加锚点 id="demo"
  animMain = animMain.replace('<section class="card">', '<section class="card" id="demo">');

  // 在动画 header 后插入学习步骤导航
  const stepsHtml = `
  <nav class="learn-steps" aria-label="学习步骤">
    <a href="#demo"><i>1</i>动手玩</a>
    <a href="#must"><i>2</i>记核心</a>
    <a href="#ex"><i>3</i>看例题</a>
    <a href="#trap"><i>4</i>避易错</a>
    <a href="#practice"><i>5</i>去练题</a>
  </nav>`;
  const headerClose = animMain.indexOf('</header>');
  if (headerClose < 0) throw new Error('动画中未找到 </header>：' + animPath);
  animMain = animMain.slice(0, headerClose + '</header>'.length) + stepsHtml + animMain.slice(headerClose + '</header>'.length);

  const unitNo = Number(l.unitId);
  const unitHref = `/g6b/basic/unit-${l.unitId}/`;

  const mustHtml = l.must.map((t, i) => `<li><span class="idx">${i + 1}</span><span>${t}</span></li>`).join('\n        ');

  const examplesHtml = l.examples.map((e) => `<div class="example">
          <div class="ex-head"><span class="ex-no">${esc(e.no)}</span><span class="ex-src">${esc(e.src)}</span></div>
          <p class="ex-q">${e.q}</p>
          <details>
            <summary>看解答</summary>
            <div class="ex-sol">${e.sol}</div>
          </details>
        </div>`).join('\n        ');

  const trapsHtml = l.traps.map((t) => `<li>
          <div class="row bad"><span class="mark">✗</span><span class="txt">${t.bad}</span></div>
          <div class="row good"><span class="mark">✓</span><span class="txt">${t.good}</span></div>
        </li>`).join('\n        ');

  const p = l.practice;
  const practiceHtml = `<section class="card practice-card" id="practice">
    <h2>学完就练 <span class="tag">趁热做题</span></h2>
    <p class="practice-desc">这一课对应的题在 <b>${esc(p.bankName)}</b> 的「${esc(p.kpName)}」知识点里，共 <b>${p.count} 道</b>。进入题库后点一下「${esc(p.kpName)}」筛选，做完这组再学下一课。</p>
    <div class="cta-row">
      <a class="cta-btn" href="${esc(p.href)}">去${esc(p.bankName)}练这 ${p.count} 题 →</a>
      <span class="cta-note">做完题，这一课才算学完</span>
    </div>
  </section>`;

  const extraSections = `
  <!-- ===== 合并补充区块：必记 / 例题 / 易错 / 练题 ===== -->
  <section class="card" id="must">
    <h2>本课必记 <span class="tag">5 条，先记牢</span></h2>
    <ol class="must-list">
        ${mustHtml}
    </ol>
  </section>

  <section class="card" id="ex">
    <h2>典型例题 <span class="tag">先想，再点看解答</span></h2>
        ${examplesHtml}
  </section>

  <section class="card" id="trap">
    <h2>易错点 <span class="tag">做题前扫一眼</span></h2>
    <ul class="trap-list">
        ${trapsHtml}
    </ul>
  </section>

  ${practiceHtml}

  <footer class="learn-footer">六年级下册数学 · 第 ${unitNo} 单元 ${esc(l.unitTitle)} · 第 ${l.seq} 课 ${esc(l.title)} · <a href="${unitHref}">返回单元目录</a></footer>
</div>`;

  // animMain 以 <div class="wrap"> ... 结尾（尚未闭合 .wrap），这里续接补充区块并闭合
  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(l.title)} · 学习｜六年级下册数学基础课</title>
<meta name="description" content="六年级下册数学第 ${unitNo} 单元第 ${l.seq} 课 ${esc(l.title)}（${esc(l.pages)}）：动手演示、核心必记、典型例题、易错点，学完直接做对应题。">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>${style}
${EXTRA_CSS}</style>
</head>
<body>
<div class="learn-topbar">
  <div class="lt-left">
    <a href="/g6b/basic/">← 六下基础课</a><span class="sep">/</span><a href="${unitHref}">第 ${unitNo} 单元 ${esc(l.unitTitle)}</a><span class="sep">/</span><span class="cur">第 ${l.seq} 课 ${esc(l.title)}（${esc(l.pages)} · 约 ${l.minutes} 分钟）</span>
  </div>
  <span class="lt-badge">学 习</span>
</div>
${animMain}${extraSections}
<script>${script}</script>
</body>
</html>`;

  const outDir = path.join(OUT, `unit-${l.unitId}`);
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, `${l.code}_${l.title}.html`);
  fs.writeFileSync(outFile, html, 'utf8');
  console.log(`学习页已生成：${path.relative(ROOT, outFile)}（${html.length} 字节）`);
}

for (const l of LESSONS) buildLesson(l);
console.log(`完成：共生成 ${LESSONS.length} 个学习页 → ${path.relative(ROOT, OUT)}`);