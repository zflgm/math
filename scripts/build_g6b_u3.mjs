// 把第三单元《圆柱和圆锥》60 道定稿（精讲 35 + 作业/变式 25）生成为站内静态题库 /g6b/u3/。
// 用法：node scripts/build_g6b_u3.mjs
// 说明：
//   - 唯一内容源：team-bus/handoff/u3_bakeoff/judge/U3_60道_最终定稿.md（只读，不修改）。
//   - 数学公式在构建时用本地 katex 渲染成 HTML，并复制 katex.min.css + fonts 到 public/g6b/u3/assets/katex/，
//     页面离线可用（不依赖外网 CDN）。
//   - 可重复运行，输出完全一致；解析/校验/渲染任一步失败都抛错退出，不静默丢题。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SOURCE = path.resolve(ROOT, '..', 'team-bus', 'handoff', 'u3_bakeoff', 'judge', 'U3_60道_最终定稿.md');
const OUT = path.join(ROOT, 'public', 'g6b', 'u3');
const QOUT = path.join(OUT, 'q');
const AOUT = path.join(OUT, 'assets');
const KATEX_OUT = path.join(AOUT, 'katex');
const BASIC = path.join(ROOT, 'public', 'g6b', 'basic');

// ---------- 12 个知识点分组（用于入口页筛选；按选题清单的 12 考点归类，不改题干/考点原文） ----------
const KNOWLEDGE = [
  { id: 'kp01', name: '圆柱的认识与展开', ids: ['T-02', 'T-05', 'P-066', 'P-054', 'P-075'] },
  { id: 'kp02', name: '圆柱侧面积', ids: ['T-08', 'T-07', 'P-029', 'P-019', 'P-119', 'P-010'] },
  { id: 'kp03', name: '圆柱表面积', ids: ['T-04', 'T-06', 'P-073', 'P-013'] },
  { id: 'kp04', name: '圆柱体积', ids: ['T-13', 'T-16', 'P-046', 'P-020'] },
  { id: 'kp05', name: '容积与瓶子倒置', ids: ['T-12', 'T-10', 'T-30', 'P-052', 'P-063'] },
  { id: 'kp06', name: '切割、拼接与切拼', ids: ['T-09', 'P-016', 'P-002', 'P-058', 'P-091'] },
  { id: 'kp07', name: '等底等高关系', ids: ['T-29', 'P-004', 'P-015', 'P-003', 'P-090'] },
  { id: 'kp08', name: '圆锥体积', ids: ['T-23', 'T-24', 'T-32', 'P-047', 'T-25', 'P-001', 'P-053'] },
  { id: 'kp09', name: '旋转成体', ids: ['T-01', 'T-21', 'T-27', 'P-005'] },
  { id: 'kp10', name: '排水法与等积变形', ids: ['T-17', 'T-35', 'P-011', 'P-069', 'T-31', 'P-048'] },
  { id: 'kp11', name: '组合体、空心圆柱与最大圆柱', ids: ['T-19', 'T-34', 'P-009', 'P-112', 'P-014', 'P-076', 'P-079'] },
  { id: 'kp12', name: '比与圆柱圆锥综合', ids: ['P-023', 'P-055'] },
];
const ID_TO_KP = new Map();
for (const kp of KNOWLEDGE) for (const id of kp.ids) {
  if (ID_TO_KP.has(id)) throw new Error(`知识点分组重复：${id}`);
  ID_TO_KP.set(id, kp);
}
if (ID_TO_KP.size !== 60) throw new Error(`知识点分组题数应为 60，实际 ${ID_TO_KP.size}`);

// ---------- 基础工具 ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escAttr = (s) => esc(s).replace(/'/g, '&#39;');

let inlineMathCount = 0;
let displayMathCount = 0;

function renderMath(expr, display, ctx) {
  try {
    const html = katex.renderToString(expr.trim(), { displayMode: display, throwOnError: true, strict: 'ignore', trust: false });
    if (display) displayMathCount++; else inlineMathCount++;
    return html;
  } catch (e) {
    throw new Error(`KaTeX 渲染失败（${ctx}）：${e.message}\n公式：${expr.trim().slice(0, 200)}`);
  }
}

function renderInline(text, ctx) {
  if (/\\\(/.test(text) && !/\\\)/.test(text)) throw new Error(`行内公式未闭合（${ctx}）：${text.slice(0, 120)}`);
  const tokens = [];
  let s = text.replace(/\\\(([\s\S]+?)\\\)/g, (_m, expr) => {
    tokens.push(renderMath(expr, false, ctx));
    return `\u0000${tokens.length - 1}\u0000`;
  });
  if (/\\\(|\\\)/.test(s)) throw new Error(`存在未配对的公式定界符（${ctx}）：${text.slice(0, 120)}`);
  s = esc(s);
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_m, n) => tokens[Number(n)]);
  return s;
}

function renderTable(rows) {
  const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
  const head = cells(rows[0]);
  const body = rows.slice(2).map(cells);
  return '<div class="table-wrap"><table><thead><tr>' + head.map((c) => `<th>${renderInline(c, '表格')}</th>`).join('') +
    '</tr></thead><tbody>' + body.map((r) => '<tr>' + r.map((c) => `<td>${renderInline(c, '表格')}</td>`).join('') + '</tr>').join('') +
    '</tbody></table></div>';
}

// 字段正文（md 片段）→ HTML：支持有序/无序列表（含子项）、表格、独立公式块、段落；行内公式与加粗。
function renderBody(raw, ctx) {
  const lines = raw.replace(/\r/g, '').split('\n').map((s) => s.replace(/\s+$/, ''));
  const out = [];
  const indentOf = (s) => (s.match(/^\s*/) || [''])[0].length;
  const isBlank = (s) => /^\s*$/.test(s);
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (isBlank(line)) { i++; continue; }
    const t = line.trim();
    // 表格
    if (/^\|/.test(t) && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|/.test(lines[i + 1])) {
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
      out.push(renderTable(rows));
      continue;
    }
    // 独立公式块
    if (/^\\\[/.test(t)) {
      let buf = t.slice(2);
      if (/\\\]\s*$/.test(buf)) { buf = buf.replace(/\\\]\s*$/, ''); i++; }
      else {
        i++;
        while (i < lines.length && !/\\\]\s*$/.test(lines[i])) { buf += '\n' + lines[i]; i++; }
        if (i >= lines.length) throw new Error(`独立公式未闭合（${ctx}）`);
        buf += '\n' + lines[i].replace(/\\\]\s*$/, ''); i++;
      }
      out.push(`<div class="math-display">${renderMath(buf, true, ctx)}</div>`);
      continue;
    }
    // 有序列表
    if (/^\d+\.\s+/.test(t)) {
      const baseIndent = indentOf(line);
      const items = [];
      while (i < lines.length) {
        if (isBlank(lines[i])) { i++; continue; }
        const lt = lines[i].trim();
        if (/^\d+\.\s+/.test(lt) && indentOf(lines[i]) === baseIndent) {
          items.push({ main: lt.replace(/^\d+\.\s+/, ''), sub: [] });
          i++; continue;
        }
        if (items.length && indentOf(lines[i]) > baseIndent) {
          if (/^[-*]\s+/.test(lt)) { items[items.length - 1].sub.push({ type: 'li', text: lt.replace(/^[-*]\s+/, '') }); i++; continue; }
          if (/^\\\[/.test(lt)) {
            let buf = lt.slice(2);
            if (/\\\]\s*$/.test(buf)) { buf = buf.replace(/\\\]\s*$/, ''); i++; }
            else {
              i++;
              while (i < lines.length && !/\\\]\s*$/.test(lines[i])) { buf += '\n' + lines[i]; i++; }
              if (i >= lines.length) throw new Error(`列表内独立公式未闭合（${ctx}）`);
              buf += '\n' + lines[i].replace(/\\\]\s*$/, ''); i++;
            }
            items[items.length - 1].sub.push({ type: 'math', text: buf });
            continue;
          }
          items[items.length - 1].sub.push({ type: 'p', text: lt });
          i++; continue;
        }
        break;
      }
      const liHtml = items.map((it) => {
        const subHtml = it.sub.map((s) => {
          if (s.type === 'li') return `<li>${renderInline(s.text, ctx)}</li>`;
          if (s.type === 'math') return `<div class="math-display">${renderMath(s.text, true, ctx)}</div>`;
          return `<span class="sub-line">${renderInline(s.text, ctx)}</span>`;
        });
        // 连续子项合并进一个 <ul>
        let merged = '';
        let buf = [];
        const flush = () => { if (buf.length) { merged += `<ul class="b-list">${buf.join('')}</ul>`; buf = []; } };
        for (const h of subHtml) {
          if (h.startsWith('<li>')) buf.push(h);
          else { flush(); merged += h; }
        }
        flush();
        return `<li>${renderInline(it.main, ctx)}${merged}</li>`;
      }).join('');
      out.push(`<ol class="s-list">${liHtml}</ol>`);
      continue;
    }
    // 无序列表（顶层）
    if (/^[-*]\s+/.test(t)) {
      const baseIndent = indentOf(line);
      const items = [];
      while (i < lines.length && !isBlank(lines[i])) {
        const lt = lines[i].trim();
        if (/^[-*]\s+/.test(lt) && indentOf(lines[i]) === baseIndent) { items.push(renderInline(lt.replace(/^[-*]\s+/, ''), ctx)); i++; continue; }
        if (items.length && indentOf(lines[i]) > baseIndent) {
          // 子行接到上一项（已渲染）
          items[items.length - 1] += '<br>' + renderInline(lt, ctx);
          i++; continue;
        }
        break;
      }
      out.push(`<ul class="b-list">${items.map((x) => `<li>${x}</li>`).join('')}</ul>`);
      continue;
    }
    // 段落（连续普通行）
    const buf = [];
    while (i < lines.length && !isBlank(lines[i])) {
      const lt = lines[i].trim();
      if (/^(\d+\.\s+|[-*]\s+|\\\[|\|)/.test(lt)) break;
      buf.push(lt); i++;
    }
    if (buf.length) out.push(`<p>${buf.map((x) => renderInline(x, ctx)).join('<br>')}</p>`);
    else { out.push(`<p>${renderInline(t, ctx)}</p>`); i++; }
  }
  return out.join('\n');
}

function htmlToText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<annotation[\s\S]*?<\/annotation>/g, ' ')
    .replace(/<math[\s\S]*?<\/math>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ').trim();
}

// ---------- 解析定稿 ----------
const LECTURE_FIELDS = ['编号', '来源', '考点', '题干', '答案', '一句话破题', '分步精讲', '易错点', '方法总结', '配套变式'];
const HOMEWORK_FIELDS = ['编号', '来源', '考点', '题干', '答案', '思路关键', '简答步骤', '易错点'];

function parseDraft(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const entries = [];
  const parts = [];
  let part = null;
  let cur = null;
  let field = null;

  const finish = () => {
    if (!cur) return;
    if (!part) throw new Error(`题目 ${cur.id} 不在任何部分下`);
    part.entries.push(cur);
    entries.push(cur);
    cur = null; field = null;
  };

  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx];
    const ln = idx + 1;
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      finish();
      const t = h2[1].trim();
      if (t.includes('全册自检')) { part = null; continue; }
      const m = t.match(/^第[一二三四五六七八九十]+部分[\s\u3000]*(.+?)（(\d+)\s*道）$/);
      if (!m) throw new Error(`第 ${ln} 行的部分标题无法解析：${t}`);
      const kind = m[1].includes('作业') ? 'homework' : 'lecture';
      if (kind === 'lecture' && !m[1].includes('精讲')) throw new Error(`第 ${ln} 行部分类型不明：${t}`);
      part = { title: t, short: m[1], kind, expected: Number(m[2]), entries: [] };
      parts.push(part);
      continue;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      finish();
      if (!part) throw new Error(`第 ${ln} 行的题目不在任何部分下：${h3[1]}`);
      const t = h3[1].trim();
      const m = t.match(/^(.+?)\s*｜\s*(T-\d{2}|P-\d{3})\s+(.+)$/);
      if (!m) throw new Error(`第 ${ln} 行的题目标题无法解析：${t}`);
      cur = { label: m[1].trim(), id: m[2], title: m[3].trim(), kind: part.kind, partShort: part.short, fields: {}, line: ln };
      continue;
    }
    if (/^---+\s*$/.test(line)) continue;
    if (!part && !cur) continue; // 文首导语（第一部分之前）与文末“全册自检”之后的说明不参与解析
    const fm = line.match(/^- \*\*(.+?)\*\*[：:]\s*(.*)$/);
    if (fm) {
      if (!cur) throw new Error(`第 ${ln} 行出现字段但不在题目内：${line.slice(0, 40)}`);
      field = fm[1].trim();
      if (Object.prototype.hasOwnProperty.call(cur.fields, field)) throw new Error(`第 ${ln} 行：${cur.id} 字段重复「${field}」`);
      cur.fields[field] = [fm[2]];
      continue;
    }
    if (/^\s*$/.test(line)) continue;
    if (field) { cur.fields[field].push(line); continue; }
    throw new Error(`第 ${ln} 行无法归属（${cur ? cur.id : '无题目'}）：${line.slice(0, 60)}`);
  }
  finish();
  return { entries, parts };
}

// ---------- 校验 ----------
function validate(entries, parts) {
  const expectParts = 6;
  if (parts.length !== expectParts) throw new Error(`应为 ${expectParts} 个部分，实际 ${parts.length}`);
  for (const p of parts) {
    if (p.entries.length !== p.expected) throw new Error(`部分「${p.title}」应有 ${p.expected} 道，实际 ${p.entries.length} 道`);
  }
  const lecture = entries.filter((e) => e.kind === 'lecture');
  const homework = entries.filter((e) => e.kind === 'homework');
  if (entries.length !== 60) throw new Error(`总题数应为 60，实际 ${entries.length}`);
  if (lecture.length !== 35) throw new Error(`精讲应为 35 道，实际 ${lecture.length}`);
  if (homework.length !== 25) throw new Error(`作业应为 25 道，实际 ${homework.length}`);
  const seen = new Set();
  for (const e of entries) {
    if (seen.has(e.id)) throw new Error(`编号重复：${e.id}`);
    seen.add(e.id);
    if (!ID_TO_KP.has(e.id)) throw new Error(`知识点分组缺少编号：${e.id}`);
    const need = e.kind === 'lecture' ? LECTURE_FIELDS : HOMEWORK_FIELDS;
    for (const f of need) if (!e.fields[f] || !e.fields[f].join('\n').trim()) throw new Error(`${e.id} 缺字段「${f}」`);
    for (const f of Object.keys(e.fields)) if (!need.includes(f)) throw new Error(`${e.id} 出现未知字段「${f}」`);
    if (e.fields['编号'].join('\n').trim() !== e.id) throw new Error(`${e.id} 的「编号」字段与标题不一致：${e.fields['编号'].join(' ')}`);
  }
  for (const id of ID_TO_KP.keys()) if (!seen.has(id)) throw new Error(`定稿缺少知识点分组里的编号：${id}`);
  return { lecture, homework };
}

// ---------- 用户可见来源：去掉内部编号前缀（S01–S12、书页/位置等内部定位），只保留公开卷名＋题号 ----------
// 例：S06 六5（书页24）（学霸期末基础卷（六）·解决问题第 5 题）→ 学霸期末基础卷（六）·解决问题第5题
// 教材条目（“教材 p58·练习九第 3 题”）不含内部编号，原样保留。
const PUBLIC_SRC_SPECIAL = new Map([
  ['S10 泗水卷·第 13 题', '2024—2025 学年济宁泗水期末·第 13 题'],
  ['S12 期末综合卷·二7', '2025 学年人教版六年级下册期末综合测试卷·选择第 7 题'],
]);
function normalizeSourceText(s) {
  return s
    .replace(/例\s+(\d+)/g, '例$1')
    .replace(/第\s+(\d+)\s+(题|小项|小题)/g, '第$1$2')
    .replace(/，\s*(\d+)\s*分(?=）|$)/g, '，$1分')
    .replace(/；图：[^）]*/g, '')
    .replace(/[`]/g, '')
    .trim();
}
function publicSource(raw) {
  const src = raw.trim();
  if (PUBLIC_SRC_SPECIAL.has(src)) return normalizeSourceText(PUBLIC_SRC_SPECIAL.get(src));
  if (!/^S\d{2}[\s\u3000]/.test(src)) return normalizeSourceText(src);
  let s = src.replace(/^S\d{2}[\s\u3000]+/, '');
  s = s.replace(/；图：`[^`]*`/g, '').replace(/`[^`]*`/g, '');
  let pub;
  if (s.startsWith('（') && s.endsWith('）')) pub = s.slice(1, -1);
  else {
    const m = s.match(/^[^（]*（[^（）]*）[（]([\s\S]+)[）]$/); // 位置（书页…）（公开卷名…）
    const m2 = m ? null : s.match(/^[^（]*（([\s\S]+)）$/); // 题号（公开卷名…）
    pub = m ? m[1] : (m2 ? m2[1] : s);
  }
  pub = normalizeSourceText(pub);
  if (!pub) throw new Error(`来源清洗后为空：${raw}`);
  return pub;
}

// ---------- 渲染每题字段 ----------
function renderEntry(e) {
  const ctxBase = `${e.id} ${e.title}`;
  e.html = {};
  e.plain = {};
  for (const [f, arr] of Object.entries(e.fields)) {
    const ctx = `${ctxBase} · ${f}`;
    const raw = arr.join('\n');
    const html = renderBody(raw, ctx);
    e.html[f] = html;
    e.plain[f] = htmlToText(html);
    // 禁止 HTML 里出现未渲染的 LaTeX / Markdown 痕迹（剔除 MathML annotation 后再查）
    const vis = htmlToText(html);
    const bad = vis.match(/\\\(|\\\)|\\\[|\\\]|\\[a-zA-Z]{2,}|\*\*|\$[^$\n]{1,60}\$/);
    if (bad) throw new Error(`${ctx} 疑似未渲染源码外露：「${bad[0]}」`);
    if (html.includes('\\(') || html.includes('\\[')) throw new Error(`${ctx} HTML 中仍含公式定界符`);
  }
  // 来源字段仅保留公开卷名＋题号（学生端不出现 Sxx 内部编号、书页定位、图片文件名）
  const rawSrc = e.fields['来源'].join(' ').trim();
  const pubSrc = publicSource(rawSrc);
  if (/S\d{2}/.test(pubSrc) || /书页|[（(]\s*p\d+\s*[）)]|\.png|`/.test(pubSrc)) throw new Error(`${e.id} 来源清洗不彻底：${pubSrc}`);
  e.srcRaw = rawSrc;
  e.srcPublic = pubSrc;
  e.html['来源'] = renderInline(pubSrc, `${ctxBase} · 来源`);
  e.plain['来源'] = htmlToText(e.html['来源']);
}

// ---------- 页面模板 ----------
const CSS = `:root{--ink:#1f2937;--muted:#64748b;--line:#e2e8f0;--blue:#2563eb;--blue-dark:#1d4ed8;--bg:#f5f7fb;--soft:#eff6ff;}
*{box-sizing:border-box;}
html{-webkit-text-size-adjust:100%;}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.75 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;}
a{color:var(--blue);}
[hidden]{display:none!important;}
.wrap{max-width:1160px;margin:0 auto;padding:0 20px;}
.topbar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 22px;background:rgba(255,255,255,.96);border-bottom:1px solid var(--line);backdrop-filter:blur(8px);}
.topbar .left,.topbar .right{display:flex;align-items:center;gap:14px;min-width:0;}
.topbar a{font-weight:600;font-size:14px;text-decoration:none;white-space:nowrap;}
.topbar a:hover{text-decoration:underline;}
.topbar .crumb{color:var(--muted);font-size:13px;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;}
.topbar button{border:1px solid #cbd5e1;background:#fff;color:var(--ink);border-radius:8px;padding:6px 12px;font-size:13px;cursor:pointer;white-space:nowrap;}
.topbar button:hover{border-color:var(--blue);color:var(--blue);}
header.hero{background:linear-gradient(135deg,#1e3a8a,#2563eb 55%,#3b82f6);color:#fff;padding:40px 0 34px;}
header.hero .wrap{display:flex;flex-direction:column;gap:8px;}
.kicker{font-size:13px;letter-spacing:.12em;opacity:.85;}
header.hero h1{margin:0;font-size:30px;line-height:1.3;}
header.hero p{margin:0;max-width:800px;opacity:.94;font-size:15px;}
.hero-meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;}
.pill{display:inline-flex;align-items:center;padding:4px 12px;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.28);font-size:13px;}
.crumb{margin:20px 0 0;font-size:14px;color:var(--muted);}
.crumb a{text-decoration:none;}
.crumb a:hover{text-decoration:underline;}
.toolbar{margin-top:16px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;box-shadow:0 2px 8px rgba(15,23,42,.03);}
.seg{display:inline-flex;background:#f1f5f9;border-radius:10px;padding:3px;gap:2px;}
.seg button{border:0;background:transparent;padding:7px 13px;border-radius:8px;font-size:14px;color:#475569;cursor:pointer;font-weight:600;white-space:nowrap;}
.seg button:hover{color:var(--blue);}
.seg button.on{background:var(--blue);color:#fff;}
#kw{flex:1 1 200px;min-width:150px;border:1px solid #cbd5e1;border-radius:9px;padding:8px 12px;font-size:14px;outline:none;background:#fff;color:var(--ink);}
#kw:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(37,99,235,.12);}
.count{font-size:13px;color:var(--muted);white-space:nowrap;}
.btn-mini{border:1px solid #cbd5e1;background:#fff;border-radius:9px;padding:7px 12px;font-size:13px;cursor:pointer;color:var(--ink);white-space:nowrap;}
.btn-mini:hover{border-color:var(--blue);color:var(--blue);}
.kp{display:flex;flex-wrap:wrap;gap:8px;margin:12px 2px 0;}
.kp-chip{border:1px solid var(--line);background:#fff;border-radius:999px;padding:5px 12px;font-size:13px;cursor:pointer;color:#334155;line-height:1.5;}
.kp-chip:hover{border-color:#93c5fd;color:var(--blue);}
.kp-chip.on{background:var(--blue);border-color:var(--blue);color:#fff;}
.kp-chip small{opacity:.75;margin-left:4px;font-size:11.5px;}
.group{margin-top:26px;}
.group>h2{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 10px;margin:0 0 12px;font-size:21px;padding-left:10px;border-left:4px solid var(--blue);}
.group>h2 small{color:var(--muted);font-size:13px;font-weight:400;}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start;}
@media(max-width:920px){.grid{grid-template-columns:1fr;}}
.qcard{background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px 18px 14px;box-shadow:0 2px 8px rgba(15,23,42,.03);min-width:0;}
.qhead{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:4px;}
.qid{font-size:12.5px;font-weight:700;color:var(--blue);background:var(--soft);border:1px solid #bfdbfe;border-radius:6px;padding:1px 7px;letter-spacing:.02em;white-space:nowrap;}
.tag{font-size:12px;padding:1px 8px;border-radius:999px;white-space:nowrap;font-weight:600;}
.tag-lecture{background:#dbeafe;color:#1e40af;}
.tag-homework{background:#dcfce7;color:#166534;}
.kpname{font-size:12.5px;color:var(--muted);}
.qtitle{margin:2px 0 6px;font-size:17px;line-height:1.5;}
.qtitle a{color:var(--ink);text-decoration:none;}
.qtitle a:hover{color:var(--blue);}
.qstem{font-size:15px;color:#334155;overflow-wrap:anywhere;}
.qstem p{margin:6px 0;}
.qstem ol,.qstem ul{margin:6px 0;padding-left:1.5em;}
details.ans{margin-top:10px;border-top:1px dashed var(--line);padding-top:8px;}
details.ans>summary{cursor:pointer;font-size:14px;font-weight:600;color:var(--blue);list-style:none;display:inline-flex;align-items:center;gap:6px;user-select:none;}
details.ans>summary::-webkit-details-marker{display:none;}
details.ans>summary::before{content:"▸";font-size:12px;display:inline-block;transition:transform .15s;}
details.ans[open]>summary::before{transform:rotate(90deg);}
.ans-body{margin-top:10px;background:#f8fafc;border:1px solid var(--line);border-radius:10px;padding:12px 14px;}
.ans-item{margin:0 0 10px;}
.ans-item:last-child{margin-bottom:0;}
.ans-item .lab{display:inline-block;font-size:12.5px;font-weight:700;color:#1e40af;background:#dbeafe;border-radius:6px;padding:1px 8px;margin-bottom:4px;}
.ans-item.ans-answer .lab{background:#fef3c7;color:#92400e;}
.ans-item.ans-answer .val{font-weight:600;}
.qmore{margin-top:8px;font-size:14px;font-weight:600;}
.qmore a{text-decoration:none;}
.qmore a:hover{text-decoration:underline;}
.ans-item .val{overflow-wrap:anywhere;}
.ans-item .val p{margin:5px 0;}
.prose ol,.prose ul{margin:6px 0;padding-left:1.5em;}
.prose li{margin:5px 0;}
.prose .sub-line{display:inline-block;}
.prose table{border-collapse:collapse;width:100%;font-size:14.5px;}
.prose th,.prose td{border:1px solid var(--line);padding:6px 9px;text-align:left;vertical-align:top;}
.prose th{background:#eff6ff;color:#1e3a8a;}
.table-wrap{overflow-x:auto;margin:10px 0;max-width:100%;}
.katex{font-size:1.06em;}
.katex-display{margin:8px 0;padding:2px 0;overflow-x:auto;overflow-y:hidden;max-width:100%;}
.math-display{margin:8px 0;padding:6px 10px;background:#f4f7ff;border:1px solid #d7e3ff;border-radius:8px;overflow-x:auto;max-width:100%;}
.math-display .katex-display{margin:0;padding:0;}
.empty{margin:26px 0;background:#fff;border:1px dashed #cbd5e1;border-radius:12px;padding:26px 18px;text-align:center;color:var(--muted);}
.linkline{margin-top:18px;font-size:14px;color:#475569;background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 16px;}
.linkline b{color:var(--ink);}
.linkline a{margin-left:2px;}
article.sheet{background:#fff;border:1px solid var(--line);border-radius:14px;padding:26px 30px 30px;box-shadow:0 4px 18px rgba(15,23,42,.04);margin-top:20px;}
.dhead{display:flex;flex-wrap:wrap;align-items:center;gap:8px;}
article.sheet h1{margin:8px 0 14px;font-size:26px;line-height:1.35;}
.meta{display:grid;grid-template-columns:76px minmax(0,1fr);gap:5px 12px;margin:0;font-size:14px;background:#f8fafc;border:1px solid var(--line);border-radius:10px;padding:10px 14px;}
.meta dt{color:var(--muted);}
.meta dd{margin:0;overflow-wrap:anywhere;}
section.block{margin-top:20px;}
section.block>h2{font-size:18px;margin:0 0 8px;padding-left:10px;border-left:4px solid var(--blue);}
.pager{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:10px;align-items:stretch;margin-top:20px;}
.pager a,.pager .disabled{display:flex;flex-direction:column;justify-content:center;gap:2px;text-decoration:none;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 14px;font-size:14px;color:var(--ink);min-width:0;}
.pager a:hover{border-color:#93c5fd;box-shadow:0 6px 16px rgba(37,99,235,.08);}
.pager .dir{font-size:12px;color:var(--muted);}
.pager .nm{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.pager .next{text-align:right;align-items:flex-end;}
.pager .mid{align-items:center;justify-content:center;color:var(--blue);font-weight:600;white-space:nowrap;}
.pager .disabled{color:#94a3b8;background:#f8fafc;}
footer{border-top:1px solid var(--line);padding:20px 0 30px;color:var(--muted);font-size:13px;margin-top:34px;}
footer a{color:var(--blue);text-decoration:none;}
@media (max-width:760px){
  header.hero h1{font-size:24px;}
  .topbar{padding:9px 14px;}
  .topbar .crumb{display:none;}
  article.sheet{padding:18px 16px 22px;}
  article.sheet h1{font-size:21px;}
  .meta{grid-template-columns:1fr;}
  .pager{grid-template-columns:1fr;}
  .pager .next{text-align:left;align-items:flex-start;}
}
@media print{
  body{background:#fff;font-size:12.5pt;}
  .topbar,.toolbar,.kp,header.hero,footer,.pager,.linkline,.no-print,details.ans>summary{display:none!important;}
  .wrap{max-width:none;padding:0;}
  article.sheet,.qcard{border:0;box-shadow:none;padding:0;}
  .qcard{break-inside:avoid;margin-bottom:14px;}
  .grid{display:block;}
  details.ans{border-top:1px solid #cbd5e1;}
  .ans-body{background:#fff;border:0;padding:0;}
  .math-display{background:#fff;}
  a{color:inherit;text-decoration:none;}
}`;

const JS = `(function(){
  var auto=[];
  window.addEventListener('beforeprint',function(){
    auto=[];
    document.querySelectorAll('details.ans').forEach(function(d){ if(!d.open){ d.open=true; auto.push(d); } });
  });
  window.addEventListener('afterprint',function(){ auto.forEach(function(d){ d.open=false; }); auto=[]; });
  var bank=document.getElementById('qbank'); if(!bank) return;
  var cards=[].slice.call(bank.querySelectorAll('.qcard'));
  var groups=[].slice.call(bank.querySelectorAll('.group'));
  var btns=[].slice.call(document.querySelectorAll('.seg button'));
  var chips=[].slice.call(document.querySelectorAll('.kp-chip'));
  var kw=document.getElementById('kw');
  var countEl=document.getElementById('count');
  var toggleBtn=document.getElementById('toggleAll');
  var empty=document.getElementById('empty');
  var state={part:'all',kp:'all',kw:''};
  function apply(){
    var shown=0;
    cards.forEach(function(c){
      var okPart=(state.part==='all'||c.getAttribute('data-part')===state.part);
      var okKp=(state.kp==='all'||c.getAttribute('data-kp')===state.kp);
      var okKw=(!state.kw||c.getAttribute('data-search').indexOf(state.kw)>=0);
      var show=okPart&&okKp&&okKw;
      if(show){ c.removeAttribute('hidden'); shown++; } else { c.setAttribute('hidden',''); }
    });
    groups.forEach(function(g){
      var any=g.querySelectorAll('.qcard:not([hidden])').length>0;
      var okPart=(state.part==='all'||g.getAttribute('data-part')===state.part);
      if(any&&okPart){ g.removeAttribute('hidden'); } else { g.setAttribute('hidden',''); }
    });
    if(countEl) countEl.textContent='显示 '+shown+' / '+cards.length+' 题';
    if(empty) empty.hidden=shown>0;
  }
  btns.forEach(function(b){
    b.addEventListener('click',function(){
      btns.forEach(function(x){ x.classList.remove('on'); x.setAttribute('aria-selected','false'); });
      b.classList.add('on'); b.setAttribute('aria-selected','true');
      state.part=b.getAttribute('data-part'); apply();
    });
  });
  chips.forEach(function(ch){
    ch.addEventListener('click',function(){
      chips.forEach(function(x){ x.classList.remove('on'); x.setAttribute('aria-pressed','false'); });
      ch.classList.add('on'); ch.setAttribute('aria-pressed','true');
      state.kp=ch.getAttribute('data-kp'); apply();
    });
  });
  if(kw){ kw.addEventListener('input',function(){ state.kw=kw.value.trim().toLowerCase(); apply(); }); }
  if(toggleBtn){
    toggleBtn.addEventListener('click',function(){
      var ds=[].slice.call(document.querySelectorAll('.qcard details.ans'));
      var anyClosed=ds.some(function(d){ return !d.open; });
      ds.forEach(function(d){ d.open=anyClosed; });
      toggleBtn.textContent=anyClosed?'收起全部答案':'展开全部答案';
    });
  }
  apply();
})();`;

const FOOTER = `<footer><div class="wrap"><a href="/">← 返回六年级培优题库</a> · <a href="/g6b/basic/">六下数学基础课</a> · <a href="/g6b/basic/unit-03/">第 3 单元 圆柱与圆锥</a> · 第三单元题库（60 题）</div></footer>`;

const PART_TAG = { lecture: { cls: 'tag-lecture', text: '精讲' }, homework: { cls: 'tag-homework', text: '作业·变式' } };

function answerItemsHtml(e) {
  const order = e.kind === 'lecture'
    ? ['答案', '一句话破题', '分步精讲', '易错点', '方法总结', '配套变式']
    : ['答案', '思路关键', '简答步骤', '易错点'];
  return order.map((f) => {
    const cls = f === '答案' ? 'ans-item ans-answer' : 'ans-item';
    return `<div class="${cls}"><div class="lab">${esc(f)}</div><div class="val prose">${e.html[f]}</div></div>`;
  }).join('\n');
}

function cardHtml(e) {
  const tag = PART_TAG[e.kind];
  const kp = ID_TO_KP.get(e.id);
  const href = `/g6b/u3/q/${e.id}.html`;
  const search = `${e.id} ${e.title} ${e.fields['考点'].join(' ')} ${kp.name} ${e.plain['题干']}`.toLowerCase();
  return `<article class="qcard" data-id="${e.id}" data-part="${e.kind}" data-kp="${kp.id}" data-search="${escAttr(search)}">
  <div class="qhead"><span class="qid">${e.id}</span><span class="tag ${tag.cls}">${tag.text}</span><span class="kpname">${esc(kp.name)}</span></div>
  <h3 class="qtitle"><a href="${href}">${esc(e.title)}</a></h3>
  <div class="qstem prose">${e.html['题干']}</div>
  <details class="ans">
    <summary>查看答案与解析</summary>
    <div class="ans-body">
${answerItemsHtml(e)}
<div class="qmore"><a href="${href}">打开完整题目页 →</a></div>
    </div>
  </details>
</article>`;
}

function indexPage(lecture, homework) {
  const all = [...lecture, ...homework];
  const kpCount = (kp) => all.filter((e) => ID_TO_KP.get(e.id).id === kp.id).length;
  const cardOf = new Map(all.map((e) => [e.id, e]));
  const ordered = [...lecture, ...homework].map((e) => cardOf.get(e.id));
  // 分区内按原顺序（定稿顺序）：精讲在前，作业在后
  const lecCards = lecture.map(cardHtml).join('\n');
  const hwCards = homework.map(cardHtml).join('\n');
  const body = `<div class="topbar">
  <div class="left"><a href="/g6b/basic/">← 六下基础课</a><span class="crumb">/ 第三单元题库</span></div>
  <div class="right"><a href="/">六年级培优题库</a><button type="button" onclick="window.print()">打印本页</button></div>
</div>
<header class="hero"><div class="wrap">
  <span class="kicker">六年级下册 · 数学题库 · 第三单元</span>
  <h1>第三单元　圆柱与圆锥</h1>
  <p>60 道题按「精讲 35」「作业·变式 25」两个分区整理：每道题先读题干，答案与解析默认折叠，点「查看答案与解析」再对照；可按知识点筛选，也可进入独立题目页看完整字段与上一题/下一题。</p>
  <div class="hero-meta"><span class="pill">精讲 ${lecture.length} 题</span><span class="pill">作业·变式 ${homework.length} 题</span><span class="pill">共 ${all.length} 题</span><span class="pill">答案默认折叠</span></div>
</div></header>
<main class="wrap" id="qbank">
  <div class="crumb"><a href="/g6b/basic/">← 返回六下数学基础课</a>　/　<a href="/g6b/basic/unit-03/">第 3 单元 圆柱与圆锥（基础课）</a></div>
  <div class="toolbar no-print">
    <div class="seg" role="tablist" aria-label="分区筛选">
      <button type="button" data-part="all" class="on" role="tab" aria-selected="true">全部 ${all.length}</button>
      <button type="button" data-part="lecture" role="tab" aria-selected="false">精讲 ${lecture.length}</button>
      <button type="button" data-part="homework" role="tab" aria-selected="false">作业·变式 ${homework.length}</button>
    </div>
    <input id="kw" type="search" placeholder="搜索题干 / 编号 / 考点" autocomplete="off" aria-label="搜索题目">
    <span class="count" id="count">显示 ${all.length} / ${all.length} 题</span>
    <button type="button" class="btn-mini" id="toggleAll">展开全部答案</button>
  </div>
  <div class="kp no-print" role="group" aria-label="按知识点筛选">
    <button type="button" class="kp-chip on" data-kp="all" aria-pressed="true">全部知识点</button>
${KNOWLEDGE.map((kp) => `    <button type="button" class="kp-chip" data-kp="${kp.id}" aria-pressed="false">${esc(kp.name)}<small>${kpCount(kp)}</small></button>`).join('\n')}
  </div>
  <section class="group" data-part="lecture">
    <h2>精讲 ${lecture.length} <small>题号 T-05 起，含样题 6 道 + 正式批 29 道 · 每题含一句话破题、分步精讲、易错点、方法总结、配套变式</small></h2>
    <div class="grid">
${lecCards}
    </div>
  </section>
  <section class="group" data-part="homework">
    <h2>作业·变式 ${homework.length} <small>题号 P-054 起 · 每题含思路关键、简答步骤、易错点，可直接当作业对答案</small></h2>
    <div class="grid">
${hwCards}
    </div>
  </section>
  <div class="empty" id="empty" hidden>没有符合条件的题目，换一个知识点或清空搜索词试试。</div>
  <div class="linkline">配套基础课：<b>第 3 单元 圆柱与圆锥</b>（U3-01～U3-04 教案＋3D 动画）→ <a href="/g6b/basic/unit-03/">进入 /g6b/basic/unit-03/</a></div>
</main>
${FOOTER}`;
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>第三单元 圆柱与圆锥 · 题库（60 题）｜六年级下册数学</title>
<meta name="description" content="六年级下册数学第三单元《圆柱和圆锥》60 道题库：精讲 35 题＋作业·变式 25 题，支持按知识点筛选、答案与解析折叠、上一题/下一题。">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/g6b/u3/assets/katex/katex.min.css">
<link rel="stylesheet" href="/g6b/u3/assets/u3.css">
</head>
<body>
${body}
<script src="/g6b/u3/assets/u3.js"></script>
</body>
</html>
`;
}

function detailPage(e, prev, next, pos, total) {
  const tag = PART_TAG[e.kind];
  const kp = ID_TO_KP.get(e.id);
  const tagText = e.kind === 'lecture' ? '精讲' : '作业·变式';
  const prevHtml = prev
    ? `<a class="prev" href="/g6b/u3/q/${prev.id}.html"><span class="dir">← 上一题</span><span class="nm">${prev.id} ${esc(prev.title)}</span></a>`
    : `<span class="prev disabled"><span class="dir">← 上一题</span><span class="nm">已是第一题</span></span>`;
  const nextHtml = next
    ? `<a class="next" href="/g6b/u3/q/${next.id}.html"><span class="dir">下一题 →</span><span class="nm">${next.id} ${esc(next.title)}</span></a>`
    : `<span class="next disabled"><span class="dir">下一题 →</span><span class="nm">已是最后一题</span></span>`;
  const body = `<div class="topbar">
  <div class="left"><a href="/g6b/u3/">← 第三单元题库</a><span class="crumb">/ ${e.id} ${esc(e.title)}</span></div>
  <div class="right"><a href="/g6b/basic/unit-03/">第 3 单元基础课</a><button type="button" onclick="window.print()">打印本题</button></div>
</div>
<main class="wrap">
  <div class="crumb"><a href="/g6b/u3/">← 返回第三单元题库</a>　/　<a href="/g6b/basic/">六下数学基础课</a>　/　<span>${tagText} 第 ${pos} / ${total} 题</span></div>
  <article class="sheet">
    <div class="dhead"><span class="qid">${e.id}</span><span class="tag ${tag.cls}">${tag.text}</span><span class="kpname">知识点：${esc(kp.name)}</span></div>
    <h1>${esc(e.title)}</h1>
    <dl class="meta">
      <dt>编号</dt><dd>${e.id}</dd>
      <dt>来源</dt><dd>${e.html['来源']}</dd>
      <dt>考点</dt><dd>${e.html['考点']}</dd>
      <dt>所属分区</dt><dd>${tagText}（第 ${pos} / ${total} 题）</dd>
    </dl>
    <section class="block" id="stem">
      <h2>题目</h2>
      <div class="prose">${e.html['题干']}</div>
    </section>
    <section class="block" id="answer">
      <h2>答案与解析</h2>
      <details class="ans">
        <summary>查看答案与解析</summary>
        <div class="ans-body">
${answerItemsHtml(e)}
        </div>
      </details>
    </section>
  </article>
  <nav class="pager" aria-label="上一题与下一题">
    ${prevHtml}
    <a class="mid" href="/g6b/u3/">返回题库</a>
    ${nextHtml}
  </nav>
</main>
${FOOTER}
<script src="/g6b/u3/assets/u3.js"></script>`;
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${e.id} ${esc(e.title)}｜第三单元 圆柱和圆锥题库</title>
<meta name="description" content="${escAttr(`${e.id} ${e.title}：${e.plain['考点']}（第三单元 圆柱和圆锥 · ${tagText}）`)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/g6b/u3/assets/katex/katex.min.css">
<link rel="stylesheet" href="/g6b/u3/assets/u3.css">
</head>
<body>
${body}
</body>
</html>
`;
}

// ---------- 基础课页入口（/g6b/basic/ 第三单元区域加「第三单元题库」） ----------
const BANK_CSS = `  .bank-entry { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px 16px; margin:16px 0 0; background:#eff6ff; border:1px solid #bfdbfe; border-radius:12px; padding:12px 16px; text-align:left; }
  .bank-entry span { color:#1e3a8a; font-size:14px; }
  .bank-entry b { font-weight:700; }
`;
const BANK_HTML = `<div class="bank-entry"><span><b>第三单元题库</b>　60 道：精讲 35 题 ＋ 作业·变式 25 题，支持按知识点筛选、答案折叠。</span><a class="btn btn-primary" href="/g6b/u3/">进入第三单元题库 →</a></div>`;

function patchBasicPages() {
  const results = [];
  const patch = (file, inject) => {
    if (!fs.existsSync(file)) { results.push(`${path.relative(ROOT, file)} 不存在，跳过`); return; }
    let html = fs.readFileSync(file, 'utf8');
    if (html.includes('href="/g6b/u3/"')) { results.push(`${path.relative(ROOT, file)} 已有入口`); return; }
    if (!html.includes('.bank-entry {')) html = html.replace('</style>', `${BANK_CSS}</style>`);
    const before = html;
    html = inject(html);
    if (html === before || !html.includes('href="/g6b/u3/"')) throw new Error(`基础课入口注入失败：${file}`);
    fs.writeFileSync(file, html, 'utf8');
    results.push(`${path.relative(ROOT, file)} 已加入口`);
  };
  patch(path.join(BASIC, 'unit-03', 'index.html'), (html) => {
    const anchor = '  <section class="unit-block" style="margin-top:22px">';
    if (!html.includes(anchor)) throw new Error('unit-03 页未找到 unit-block 锚点');
    return html.replace(anchor, `${BANK_HTML}\n${anchor}`);
  });
  patch(path.join(BASIC, 'index.html'), (html) => {
    const re = /(<section class="unit-block" id="unit-03">\s*<div class="unit-head">[\s\S]*?<\/div>\s*)/;
    if (!re.test(html)) throw new Error('基础课总目录页未找到 unit-03 锚点');
    return html.replace(re, `$1    ${BANK_HTML}\n    `);
  });
  return results;
}

// ---------- 主流程 ----------
function main() {
  if (!fs.existsSync(SOURCE)) throw new Error(`找不到定稿文件：${SOURCE}`);
  const md = fs.readFileSync(SOURCE, 'utf8');
  const { entries, parts } = parseDraft(md);
  const { lecture, homework } = validate(entries, parts);
  for (const e of entries) renderEntry(e);

  // 输出目录
  fs.mkdirSync(QOUT, { recursive: true });
  fs.mkdirSync(KATEX_OUT, { recursive: true });
  // KaTeX 样式与字体（离线可用）
  const kdist = path.join(ROOT, 'node_modules', 'katex', 'dist');
  if (!fs.existsSync(path.join(kdist, 'katex.min.css'))) throw new Error('未找到 node_modules/katex/dist/katex.min.css');
  fs.copyFileSync(path.join(kdist, 'katex.min.css'), path.join(KATEX_OUT, 'katex.min.css'));
  fs.cpSync(path.join(kdist, 'fonts'), path.join(KATEX_OUT, 'fonts'), { recursive: true });
  fs.writeFileSync(path.join(AOUT, 'u3.css'), CSS, 'utf8');
  fs.writeFileSync(path.join(AOUT, 'u3.js'), JS, 'utf8');

  // 上一题/下一题按展示顺序贯通全部 60 道（精讲 35 在前、作业·变式 25 在后）；
  // 题内“第 X / N 题”按所属分区计数；“返回题库”回入口页。
  const all = [...lecture, ...homework];
  for (let k = 0; k < all.length; k++) {
    const e = all[k];
    const list = e.kind === 'lecture' ? lecture : homework;
    const pos = list.indexOf(e) + 1;
    const html = detailPage(e, all[k - 1] || null, all[k + 1] || null, pos, list.length);
    fs.writeFileSync(path.join(QOUT, `${e.id}.html`), html, 'utf8');
  }

  fs.writeFileSync(path.join(OUT, 'index.html'), indexPage(lecture, homework), 'utf8');

  // 清理过期题目页（只删 q/ 下不在本次清单里的 .html，防止陈旧文件残留）
  const valid = new Set(entries.map((e) => `${e.id}.html`));
  let removed = 0;
  for (const f of fs.readdirSync(QOUT)) {
    if (f.endsWith('.html') && !valid.has(f)) { fs.unlinkSync(path.join(QOUT, f)); removed++; }
  }

  const basicLog = patchBasicPages();

  // 输出统计
  const qCount = fs.readdirSync(QOUT).filter((f) => f.endsWith('.html')).length;
  const kpLine = KNOWLEDGE.map((kp) => `${kp.name} ${kp.ids.length}`).join(' / ');
  console.log(`已生成：${qCount} 个题目页 + 1 个入口页 → ${path.relative(ROOT, OUT)}`);
  console.log(`  精讲 ${lecture.length} 题（${lecture.map((e) => e.id).join(', ')}）`);
  console.log(`  作业·变式 ${homework.length} 题（${homework.map((e) => e.id).join(', ')}）`);
  console.log(`  KaTeX 渲染 ${inlineMathCount + displayMathCount} 处（行内 ${inlineMathCount} / 独立 ${displayMathCount}），0 错误；公式源码外露检查 0 处`);
  console.log(`  知识点 12 组：${kpLine}`);
  const srcInternal = entries.filter((e) => /^S\d{2}/.test(e.srcRaw)).length;
  console.log(`  来源清洗：${srcInternal} 条套卷来源已去内部编号（Sxx、书页定位、图片文件名），只留公开卷名＋题号；教材来源 ${entries.length - srcInternal} 条保留，仅规范数字间空格`);
  console.log(`  基础课入口：${basicLog.join('；')}`);
  if (removed) console.log(`  清理过期题目页 ${removed} 个`);
}

main();
