// 生成「学习」合并页：交互动效 + 核心要点 + 例题与练一练 + 题库入口。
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

// ===== 课程内容 =====
// 约定：
//   must 只收「定义 / 公式 / 法则」这类不记就做不了题的硬知识，有几条写几条（0–3 条），不凑数；
//   例题、数据、解题过程放 examples；动画里的小练习统一放 quiz。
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
      '<b>各部分与比值</b>：比号前面的数叫前项，后面的数叫后项；前项除以后项所得的商叫比值。2:1 的比值是 2÷1=2。',
      '<b>字母式</b>：a:b = a÷b = a/b（b≠0）。',
    ],
    examples: [
      {
        no: '例 1',
        src: '教材 p3 例 1',
        q: '王叔叔身高 1.75 m，体重 83 kg。BMI = 体重 ÷ 身高²，中国成年人正常范围是 18.5～23.9（低于 18.5 偏瘦，高于 23.9 偏胖）。请列出求 BMI 的算式，用计算器算出结果（得数保留一位小数），再判断他的体重情况。',
        tip: '这题不要求手算：1.75² 和后面的除法用计算器，重点是把数量关系列成“体重 ÷ 身高²”，再对照标准判断。',
        sol: 'BMI = 83 ÷ 1.75²。<br>先算 1.75² = 3.0625，再用计算器算 83 ÷ 3.0625 ≈ 27.1（kg/m²）。<br>27.1 &gt; 23.9，王叔叔偏胖，应加强锻炼。',
      },
      {
        no: '例 2',
        src: '教材 p1、p3',
        q: '求下面各比的比值，并说一说比值的实际含义。<br>（1）面粉和水的质量比 2:1；<br>（2）国旗的长和高的比是 3:2；<br>（3）爸爸用 50 元买了 5 kg 苹果，总价与数量的比 50:5。',
        sol: '（1）2÷1=2，比值是 2，表示面粉的质量是水的质量的 2 倍。<br>（2）3÷2=3/2（=1.5），比值是 3/2，表示国旗长是高的 3/2。<br>（3）50÷5=10，比值是 10，表示苹果的单价是 10 元/kg。',
      },
    ],
    quiz: [
      { q: '按面粉和水的质量比 2:1 配制一杯配比液，面粉 300 g，水应该是多少克？', a: '150 g（300÷2=150）' },
      { q: '面粉 600 g，水 300 g，面粉和水的比是（　　），比值是（　　）。', a: '2 : 1，比值是 2' },
    ],
    practice: {
      href: '/g6b/u1/',
      label: '去第一单元题库做本课练习 →',
    },
  },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const EXTRA_CSS = `
  /* ===== 学习页外壳：统一、简洁（由 build_g6b_basic_learn.mjs 注入） ===== */
  body { padding: 28px 20px 56px; background: #f7f8fb; }
  .wrap { max-width: 860px; }
  .crumb { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: 14px; color: var(--muted); margin-bottom: 18px; }
  .crumb a { color: var(--muted); text-decoration: none; }
  .crumb a:hover { color: var(--water); }
  .crumb .sep { color: #c3c9d4; }
  .page-head { text-align: left; margin-bottom: 22px; }
  .page-head h1 { font-size: 26px; letter-spacing: 0; }
  .page-head p { font-size: 14px; margin-top: 6px; }
  .card { padding: 22px 24px; margin-bottom: 16px; border-radius: 12px; }
  .card h2 { font-size: 18px; margin-bottom: 14px; }

  .core-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 11px; }
  .core-list li { position: relative; padding-left: 16px; font-size: 15.5px; line-height: 1.85; }
  .core-list li::before { content: ""; position: absolute; left: 0; top: .72em; width: 5px; height: 5px; border-radius: 50%; background: var(--water); }
  .core-list b { color: var(--ink); }

  .example { border: 1px solid var(--line); border-radius: 10px; padding: 14px 16px; background: #fff; margin-bottom: 12px; }
  .example .ex-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 6px; }
  .example .ex-no { font-weight: 700; font-size: 15px; color: #1d4ed8; }
  .example .ex-src { font-size: 12px; color: var(--muted); }
  .example .ex-q { margin: 0; font-size: 15px; line-height: 1.8; color: var(--ink); }
  .example .ex-tip { margin: 8px 0 0; padding: 8px 10px; background: #fff7ed; border-radius: 6px; font-size: 13.5px; line-height: 1.7; color: #9a3412; }
  .example details { margin-top: 8px; }
  .example summary { cursor: pointer; color: var(--water); font-weight: 600; font-size: 14px; user-select: none; width: fit-content; }
  .example .ex-sol { margin-top: 10px; padding: 10px 12px 10px 14px; background: #f7f9fc; border-left: 3px solid #93c5fd; border-radius: 6px; font-size: 15px; line-height: 1.85; color: #334155; }

  .sub-h { font-size: 15px; font-weight: 700; margin: 18px 0 10px; color: var(--ink); }
  .quiz-item { margin-bottom: 10px; font-size: 15px; line-height: 1.85; }
  .quiz-item:last-child { margin-bottom: 0; }

  .go-bank { text-align: center; margin: 26px 0 20px; }
  .go-btn { display: inline-block; background: var(--water); color: #fff; text-decoration: none; font-weight: 700; font-size: 16px; padding: 12px 28px; border-radius: 10px; box-shadow: 0 2px 8px rgba(79,143,217,.28); transition: background .15s, transform .15s; }
  .go-btn:hover { background: #3d7cc4; transform: translateY(-1px); }
  footer a { color: var(--water); text-decoration: none; }
`;

function buildLesson(l) {
  const animPath = path.join(SRC, '20_animations', l.anim);
  if (!fs.existsSync(animPath)) throw new Error('缺少动画：' + animPath);
  const raw = fs.readFileSync(animPath, 'utf8');

  const style = (raw.match(/<style>([\s\S]*?)<\/style>/) || [, ''])[1];
  const body = (raw.match(/<body[^>]*>([\s\S]*?)<\/body>/) || [, ''])[1];
  const script = (raw.match(/<script>([\s\S]*?)<\/script>/) || [, ''])[1];
  if (!style || !body) throw new Error('动画结构不符合预期：' + animPath);

  // 只取动画的第一张卡片（主交互）作为「动手理解」，其余卡片内容统一并入下方结构
  const demoMatch = body.match(/<section class="card"[\s\S]*?<\/section>/);
  if (!demoMatch) throw new Error('动画中未找到主交互卡片：' + animPath);
  const demoSection = demoMatch[0].replace('<section class="card"', '<section class="card" id="demo"');

  const unitNo = Number(l.unitId);
  const unitHref = `/g6b/basic/unit-${l.unitId}/`;

  const coreHtml = l.must.length
    ? `<section class="card" id="core">
    <h2>核心要点</h2>
    <ul class="core-list">
      ${l.must.map((t) => `<li>${t}</li>`).join('\n      ')}
    </ul>
  </section>`
    : '';

  const examplesHtml = l.examples.map((e) => `<div class="example">
        <div class="ex-head"><span class="ex-no">${esc(e.no)}</span>${e.src ? `<span class="ex-src">${esc(e.src)}</span>` : ''}</div>
        <p class="ex-q">${e.q}</p>
        ${e.tip ? `<p class="ex-tip">${e.tip}</p>` : ''}
        <details>
          <summary>看解答</summary>
          <div class="ex-sol">${e.sol}</div>
        </details>
      </div>`).join('\n      ');

  const quizHtml = (l.quiz || []).length
    ? `<h3 class="sub-h">练一练</h3>
      ${l.quiz.map((z) => `<div class="quiz-item">${z.q} <button class="ans-btn" onclick="showAns(this,'${z.a.replace(/'/g, "\\'")}')">显示答案</button><span class="answer"></span></div>`).join('\n      ')}`
    : '';

  const exampleSection = `<section class="card" id="example">
    <h2>例题与练一练</h2>
      ${examplesHtml}
      ${quizHtml}
  </section>`;

  const goBank = l.practice
    ? `<div class="go-bank"><a class="go-btn" href="${esc(l.practice.href)}">${esc(l.practice.label)}</a></div>`
    : '';

  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(l.title)} · 学习｜六年级下册数学基础课</title>
<meta name="description" content="六年级下册数学第 ${unitNo} 单元第 ${l.seq} 课 ${esc(l.title)}（${esc(l.pages)}）：动手理解、核心要点、例题与练一练。">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>${style}
${EXTRA_CSS}</style>
</head>
<body>
<div class="wrap">
  <nav class="crumb">
    <a href="/g6b/basic/">← 六下基础课</a><span class="sep">/</span><a href="${unitHref}">第 ${unitNo} 单元 ${esc(l.unitTitle)}</a>
  </nav>
  <header class="page-head">
    <h1>${esc(l.title)}</h1>
    <p>第 ${l.seq} 课 · 教材 ${esc(l.pages)} · 约 ${l.minutes} 分钟</p>
  </header>

  ${demoSection}

  ${coreHtml}

  ${exampleSection}

  ${goBank}

  <footer>六年级下册数学 · 第 ${unitNo} 单元 ${esc(l.unitTitle)} · 第 ${l.seq} 课 ${esc(l.title)} · <a href="${unitHref}">返回单元目录</a></footer>
</div>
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