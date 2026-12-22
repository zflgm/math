// 把六下第一单元（40 题）与第三单元（60 题）定稿 Markdown 转成站内统一题库数据。
// 用法：node scripts/build_g6b_questions.mjs
// 输出：src/data/g6b-questions.json
// 说明：
//   - 唯一内容源：team-bus/handoff/u1_bakeoff/judge/U1_40道_最终定稿.md
//                team-bus/handoff/u3_bakeoff/judge/U3_60道_最终定稿.md（只读，不修改）。
//   - 公式在转换时用本地 katex 渲染成 HTML，写入 JSON；Astro 页面直接输出，样式与六上题库统一。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const U1_SOURCE = path.resolve(ROOT, '..', 'team-bus', 'handoff', 'u1_bakeoff', 'judge', 'U1_40道_最终定稿.md');
const U3_SOURCE = path.resolve(ROOT, '..', 'team-bus', 'handoff', 'u3_bakeoff', 'judge', 'U3_60道_最终定稿.md');
const OUT = path.join(ROOT, 'src', 'data', 'g6b-questions.json');

// ---------- 知识点分组（沿用六下题库原有分组，不改题干/考点原文） ----------
const U1_KNOWLEDGE = [
  { id: 'kp01', name: '比的意义与连比', ids: ['U1-01', 'U1-02', 'U1-03'] },
  { id: 'kp02', name: '比的基本性质与化简比', ids: ['U1-04', 'U1-05', 'U1-06'] },
  { id: 'kp03', name: '比例的意义与基本性质', ids: ['U1-07', 'U1-10', 'U1-11', 'U1-12', 'U1-13'] },
  { id: 'kp04', name: '解比例与按比分配', ids: ['U1-08', 'U1-09', 'U1-19', 'U1-30'] },
  { id: 'kp05', name: '正比关系', ids: ['U1-14', 'U1-15', 'U1-16', 'U1-18'] },
  { id: 'kp06', name: '正比关系的应用', ids: ['U1-17', 'U1-31', 'U1-35', 'U1-38', 'U1-40'] },
  { id: 'kp07', name: '比例尺', ids: ['U1-20', 'U1-21', 'U1-22', 'U1-23', 'U1-24', 'U1-37'] },
  { id: 'kp08', name: '图形的放大与缩小', ids: ['U1-25', 'U1-26', 'U1-27', 'U1-36'] },
  { id: 'kp09', name: '综合应用与不变量', ids: ['U1-28', 'U1-29', 'U1-32', 'U1-33', 'U1-34', 'U1-39'] },
];
const U3_KNOWLEDGE = [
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

// ---------- 基础工具 ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function renderMath(expr, display, ctx) {
  try {
    return katex.renderToString(expr.trim(), { displayMode: display, throwOnError: true, strict: 'ignore', trust: false });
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
        if (/^[-*]\s+/.test(lt) && indentOf(lines[i]) === baseIndent) {
          items.push([renderInline(lt.replace(/^[-*]\s+/, ''), ctx)]);
          i++; continue;
        }
        if (items.length && indentOf(lines[i]) > baseIndent) {
          if (/^\\\[/.test(lt)) {
            let buf = lt.slice(2);
            if (/\\\]\s*$/.test(buf)) { buf = buf.replace(/\\\]\s*$/, ''); i++; }
            else {
              i++;
              while (i < lines.length && !/\\\]\s*$/.test(lines[i])) { buf += '\n' + lines[i]; i++; }
              if (i >= lines.length) throw new Error(`列表内独立公式未闭合（${ctx}）`);
              buf += '\n' + lines[i].replace(/\\\]\s*$/, ''); i++;
            }
            items[items.length - 1].push(`<div class="math-display">${renderMath(buf, true, ctx)}</div>`);
            continue;
          }
          items[items.length - 1].push(renderInline(lt, ctx));
          i++; continue;
        }
        break;
      }
      out.push(`<ul class="b-list">${items.map((parts) => {
        const [first, ...rest] = parts;
        const tail = rest.map((x) => (x.startsWith('<div class="math-display">') ? x : `<br>${x}`)).join('');
        return `<li>${first}${tail}</li>`;
      }).join('')}</ul>`);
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
const ALL_FIELDS = new Set([...LECTURE_FIELDS, ...HOMEWORK_FIELDS]);

function parseDraft(md, unitId, headingRe) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const entries = [];
  let cur = null;
  let field = null;

  const finish = () => {
    if (!cur) return;
    entries.push(cur);
    cur = null; field = null;
  };

  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx];
    const ln = idx + 1;
    if (/^##\s+/.test(line)) { finish(); continue; }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      finish();
      const t = h3[1].trim();
      const m = t.match(headingRe);
      if (!m) throw new Error(`${unitId} 第 ${ln} 行的题目标题无法解析：${t}`);
      const label = m[1].trim();
      const id = m[2].trim();
      const title = m[3].trim();
      const kind = label === '作业' ? 'homework' : 'lecture';
      cur = { label, id, title, kind, fields: {}, line: ln };
      continue;
    }
    if (/^---+\s*$/.test(line)) continue;
    if (!cur) continue;
    const fm = line.match(/^- \*\*(.+?)\*\*[：:]\s*(.*)$/);
    if (fm) {
      field = fm[1].trim();
      if (!ALL_FIELDS.has(field)) throw new Error(`${unitId} 第 ${ln} 行：${cur.id} 未知字段「${field}」`);
      if (Object.prototype.hasOwnProperty.call(cur.fields, field)) throw new Error(`${unitId} 第 ${ln} 行：${cur.id} 字段重复「${field}」`);
      cur.fields[field] = [fm[2]];
      continue;
    }
    if (/^\s*$/.test(line)) continue;
    if (field) { cur.fields[field].push(line); continue; }
    // 标题与首个字段之间的说明行（如“示例”）忽略
    if (/^##|^#|^\*\*/.test(line.trim())) continue;
    throw new Error(`${unitId} 第 ${ln} 行无法归属（${cur ? cur.id : '无题目'}）：${line.slice(0, 60)}`);
  }
  finish();
  return entries;
}

// ---------- 来源清洗（沿用六下原规则） ----------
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
    const m = s.match(/^[^（]*（[^（）]*）[（]([\s\S]+)[）]$/);
    const m2 = m ? null : s.match(/^[^（]*（([\s\S]+)）$/);
    pub = m ? m[1] : (m2 ? m2[1] : s);
  }
  pub = normalizeSourceText(pub);
  if (!pub) throw new Error(`来源清洗后为空：${raw}`);
  return pub;
}

// ---------- 步骤拆分：把 分步精讲 / 简答步骤 拆成逐步卡片 ----------
function splitSteps(raw) {
  const lines = raw.replace(/\r/g, '').split('\n');
  const segments = [];
  let cur = null;
  for (const line of lines) {
    const m = line.match(/^\s*\d+\.\s+(.*)$/);
    if (m) {
      if (cur) segments.push(cur);
      cur = [m[1]];
    } else if (cur) {
      cur.push(line);
    } else if (line.trim()) {
      // 若某题步骤不是编号列表，整体作为一步
      cur = [line.trim()];
    }
  }
  if (cur) segments.push(cur);
  return segments.map((seg, idx) => {
    let first = seg[0];
    let title = '';
    const bm = first.match(/^\*\*(.+?)\*\*\s*[：:]?\s*([\s\S]*)$/);
    if (bm) {
      title = bm[1].trim();
      first = bm[2].trim();
    }
    const body = [first, ...seg.slice(1)].join('\n').trim();
    return { title: title || `第 ${idx + 1} 步`, body };
  });
}

// ---------- 加工单题 ----------
function checkRendered(html, ctx) {
  const vis = htmlToText(html);
  const bad = vis.match(/\\\(|\\\)|\\\[|\\\]|\\[a-zA-Z]{2,}|\*\*|\$[^$\n]{1,60}\$/);
  if (bad) throw new Error(`${ctx} 疑似未渲染源码外露：「${bad[0]}」`);
  if (html.includes('\\(') || html.includes('\\[')) throw new Error(`${ctx} HTML 中仍含公式定界符`);
}

function buildEntry(e, unitId, kpByName, order) {
  const ctxBase = `${e.id} ${e.title}`;
  const need = e.kind === 'lecture' ? LECTURE_FIELDS : HOMEWORK_FIELDS;
  for (const f of need) {
    if (!e.fields[f] || !e.fields[f].join('\n').trim()) throw new Error(`${unitId} ${e.id} 缺字段「${f}」`);
  }
  for (const f of Object.keys(e.fields)) {
    if (!need.includes(f) && !(e.kind === 'homework' && (f === '方法总结' || f === '配套变式'))) {
      throw new Error(`${unitId} ${e.id} 出现未预期字段「${f}」`);
    }
  }
  if (e.fields['编号'].join('\n').trim() !== e.id) throw new Error(`${unitId} ${e.id} 的「编号」字段与标题不一致`);

  const renderField = (name, raw) => {
    const html = renderBody(raw, `${ctxBase} · ${name}`);
    checkRendered(html, `${ctxBase} · ${name}`);
    return html;
  };

  const stemHtml = renderField('题干', e.fields['题干'].join('\n'));
  const answerHtml = renderField('答案', e.fields['答案'].join('\n'));

  const clueField = e.kind === 'lecture' ? '一句话破题' : '思路关键';
  const clueHtml = renderField(clueField, e.fields[clueField].join('\n'));

  const stepsField = e.kind === 'lecture' ? '分步精讲' : '简答步骤';
  const stepsRaw = e.fields[stepsField].join('\n');
  const steps = splitSteps(stepsRaw).map((s, i) => {
    const titleHtml = renderInline(s.title, `${ctxBase} · ${stepsField} 标题${i + 1}`);
    const bodyHtml = renderBody(s.body, `${ctxBase} · ${stepsField} 第${i + 1}步`);
    checkRendered(bodyHtml, `${ctxBase} · ${stepsField} 第${i + 1}步`);
    return { titleHtml, bodyHtml };
  });
  if (!steps.length) throw new Error(`${ctxBase} 步骤为空`);

  const summaryHtml = e.fields['方法总结'] ? renderField('方法总结', e.fields['方法总结'].join('\n')) : '';
  const pitfallHtml = renderField('易错点', e.fields['易错点'].join('\n'));

  let variantHtml = '';
  let variantAnswerHtml = '';
  if (e.fields['配套变式']) {
    const raw = e.fields['配套变式'].join('\n');
    const lines = raw.split('\n');
    const ansIdx = lines.findIndex((l) => /^\s*简答[：:]/.test(l));
    if (ansIdx >= 0) {
      const q = lines.slice(0, ansIdx).join('\n').trim();
      const a = lines.slice(ansIdx).join('\n').trim();
      variantHtml = renderField('配套变式', q);
      variantAnswerHtml = renderField('配套变式·简答', a);
    } else {
      variantHtml = renderField('配套变式', raw);
    }
  }

  const rawSrc = e.fields['来源'].join(' ').trim();
  const pubSrc = publicSource(rawSrc);
  if (/S\d{2}/.test(pubSrc) || /书页|[（(]\s*p\d+\s*[）)]|\.png|`/.test(pubSrc)) {
    throw new Error(`${unitId} ${e.id} 来源清洗不彻底：${pubSrc}`);
  }
  const kp = kpByName.get(e.id);
  if (!kp) throw new Error(`${unitId} 缺少知识点分组：${e.id}`);

  return {
    id: e.id,
    unit: unitId,
    order,
    kind: e.kind,
    title: e.title,
    source: pubSrc,
    kp: { id: kp.id, name: kp.name },
    testPoint: e.fields['考点'].join(' ').trim(),
    stemHtml,
    answerHtml,
    clueHtml,
    steps,
    summaryHtml,
    pitfallHtml,
    variantHtml,
    variantAnswerHtml,
  };
}

// ---------- 主流程 ----------
function buildKpMap(knowledge, unitId) {
  const map = new Map();
  for (const kp of knowledge) for (const id of kp.ids) {
    if (map.has(id)) throw new Error(`${unitId} 知识点分组重复：${id}`);
    map.set(id, { id: kp.id, name: kp.name });
  }
  return map;
}

function processUnit(mdPath, unitId, headingRe, knowledge, expected) {
  const md = fs.readFileSync(mdPath, 'utf8');
  const raw = parseDraft(md, unitId, headingRe);
  if (raw.length !== expected.total) throw new Error(`${unitId} 总题数应为 ${expected.total}，实际 ${raw.length}`);
  const lecture = raw.filter((e) => e.kind === 'lecture');
  const homework = raw.filter((e) => e.kind === 'homework');
  if (lecture.length !== expected.lecture) throw new Error(`${unitId} 精讲应为 ${expected.lecture} 道，实际 ${lecture.length}`);
  if (homework.length !== expected.homework) throw new Error(`${unitId} 作业应为 ${expected.homework} 道，实际 ${homework.length}`);

  const kpByName = buildKpMap(knowledge, unitId);
  const seen = new Set();
  for (const e of raw) {
    if (seen.has(e.id)) throw new Error(`${unitId} 编号重复：${e.id}`);
    seen.add(e.id);
  }
  if (seen.size !== kpByName.size) throw new Error(`${unitId} 定稿题数(${seen.size})与知识点分组题数(${kpByName.size})不一致`);
  for (const id of kpByName.keys()) if (!seen.has(id)) throw new Error(`${unitId} 定稿缺少知识点分组里的编号：${id}`);

  // 展示顺序：精讲在前、作业在后，各自保持定稿顺序（与旧版题库一致）
  const ordered = [...lecture, ...homework];
  return ordered.map((e, i) => buildEntry(e, unitId, kpByName, i + 1));
}

const u1 = processUnit(U1_SOURCE, '01', /^(精讲|作业)｜\s*(U1-\d{2})\s+(.+)$/, U1_KNOWLEDGE, { total: 40, lecture: 24, homework: 16 });
const u3 = processUnit(U3_SOURCE, '03', /^(精讲|样题|作业)\s*\d+｜\s*([A-Z]+-\d+)\s+(.+)$/, U3_KNOWLEDGE, { total: 60, lecture: 35, homework: 25 });

const all = [...u1, ...u3];
if (all.length !== 100) throw new Error(`总题数应为 100，实际 ${all.length}`);
fs.writeFileSync(OUT, JSON.stringify(all, null, 1) + '\n', 'utf8');
const sizeMB = (fs.statSync(OUT).size / 1024 / 1024).toFixed(2);
console.log(`已生成 ${all.length} 题 → ${path.relative(ROOT, OUT)}（${sizeMB} MB）`);
console.log(`  U1：${u1.length} 题（精讲 ${u1.filter((q) => q.kind === 'lecture').length} / 作业 ${u1.filter((q) => q.kind === 'homework').length}）`);
console.log(`  U3：${u3.length} 题（精讲 ${u3.filter((q) => q.kind === 'lecture').length} / 作业 ${u3.filter((q) => q.kind === 'homework').length}）`);