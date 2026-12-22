// 为旧版六下静态题库地址（/g6b/u1/、/g6b/u3/ 及旧单题页）生成跳转桩，
// 指向统一后的 /g6b/unit-01/、/g6b/unit-03/ 与 /g6b/q/<id>/。
// 用法：node scripts/build_g6b_redirects.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const questions = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'g6b-questions.json'), 'utf8'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function stub(target, label) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>页面已迁移｜六年级下册数学</title>
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${esc(target)}">
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
</head>
<body>
<p>${esc(label)}已迁移到 <a href="${esc(target)}">${esc(target)}</a>，正在跳转…</p>
</body>
</html>
`;
}

const legacy = [
  { unit: '01', dir: 'u1' },
  { unit: '03', dir: 'u3' },
];

for (const { unit, dir } of legacy) {
  const outBase = path.join(ROOT, 'public', 'g6b', dir);
  const qDir = path.join(outBase, 'q');
  fs.mkdirSync(qDir, { recursive: true });
  // 旧样式与 KaTeX 资源不再需要
  fs.rmSync(path.join(outBase, 'assets'), { recursive: true, force: true });
  // 清掉旧题目页，再写入跳转桩
  for (const f of fs.readdirSync(qDir)) {
    if (f.endsWith('.html')) fs.rmSync(path.join(qDir, f), { force: true });
  }
  const target = `/g6b/unit-${unit}/`;
  fs.writeFileSync(path.join(outBase, 'index.html'), stub(target, `第 ${Number(unit)} 单元题库`), 'utf8');
  const list = questions.filter((q) => q.unit === unit);
  for (const q of list) {
    const to = `/g6b/q/${q.id.toLowerCase()}/`;
    fs.writeFileSync(path.join(qDir, `${q.id}.html`), stub(to, `${q.id} ${q.title}`), 'utf8');
  }
  console.log(`/g6b/${dir}/ → ${target}（单题跳转 ${list.length} 个）`);
}