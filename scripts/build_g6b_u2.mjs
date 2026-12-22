import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.resolve(ROOT, '..', 'team-bus', 'handoff', 'g6b_u2_rebuild', 'batches');
const OUT = path.join(ROOT, 'src', 'data', 'g6b-questions.json');
const esc = (s) => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function math(expr, display, ctx){
  try { return katex.renderToString(expr.trim(), {displayMode: display, throwOnError: true, strict:'ignore', trust:false}); }
  catch(e){ throw new Error(`KaTeX error ${ctx}: ${e.message} :: ${expr.slice(0,80)}`); }
}
function inline(raw, ctx){
  let s = String(raw);
  const toks=[];
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (m,e)=>{toks.push(math(e,true,ctx)); return `\u0000${toks.length-1}\u0000`;});
  s = s.replace(/\$([^$\n]+?)\$/g, (m,e)=>{toks.push(math(e,false,ctx)); return `\u0000${toks.length-1}\u0000`;});
  s = esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
  return s.replace(/\u0000(\d+)\u0000/g, (m,n)=>toks[Number(n)]);
}
function body(raw, ctx){
  if(!raw) return '';
  return String(raw).split(/\n{2,}/).map(p=>{
    const parts=p.split('\n').map(x=>inline(x,ctx));
    return `<p>${parts.join('<br>')}</p>`;
  }).join('');
}
const files = fs.readdirSync(SRC_DIR).filter(f=>/^B\d+.*\.json$/.test(f)).sort();
const KP_META = {
  kp01: { id: 'kp01', name: '扇形统计图的认识与百分比' },
  kp02: { id: 'kp02', name: '已知总量和百分比求部分量' },
  kp03: { id: 'kp03', name: '已知部分量和百分比求总量' },
  kp04: { id: 'kp04', name: '统计图的选择' },
  kp05: { id: 'kp05', name: '统计图综合、补全与两图互推' },
  kp06: { id: 'kp06', name: '百分数综合应用' },
};
const u2 = [];
for(const f of files){
  const data = JSON.parse(fs.readFileSync(path.join(SRC_DIR, f), 'utf8'));
  for(const q of data.questions){
    const ctx = `${f} ${q.id}`;
    for(const k of ['id','order','kp','tier','title','source','testPoint','stem','answer','clue','summary','pitfall','variant','variantAnswer']){
      if(!q[k]) throw new Error(`missing ${k} in ${ctx}`);
    }
    if(!['经典题','难题'].includes(q.tier)) throw new Error(`bad tier ${ctx}: ${q.tier}`);
    if(!Array.isArray(q.steps) || q.steps.length < 2) throw new Error(`bad steps ${ctx}`);
    if(!KP_META[q.kp]) throw new Error(`bad kp ${ctx}: ${q.kp}`);
    let stemImage = '', stemImageAlt = '';
    if(q.figure){
      const figPath = path.join(ROOT, 'public', 'images', 'questions', q.figure.file);
      if(!fs.existsSync(figPath)) throw new Error(`missing figure ${ctx}: ${q.figure.file}`);
      if(!q.figure.alt || q.figure.alt.length < 12 || !/\d/.test(q.figure.alt)) throw new Error(`bad figure alt ${ctx}`);
      const figTxt = fs.readFileSync(figPath, 'utf8');
      if(!figTxt.includes('<svg') || !figTxt.includes('viewBox')) throw new Error(`bad svg ${ctx}: ${q.figure.file}`);
      stemImage = `/images/questions/${q.figure.file}`;
      stemImageAlt = q.figure.alt;
    }
    u2.push({
      id: q.id, unit:'02', order: q.order, kind:'lecture', tier: q.tier,
      title: q.title, source: q.source, kp: KP_META[q.kp], testPoint: q.testPoint,
      stemHtml: body(q.stem, ctx), stemImage, stemImageAlt, answerHtml: body(q.answer, ctx), clueHtml: body(q.clue, ctx),
      steps: q.steps.map((s,i)=>({titleHtml: inline(s.title || `第 ${i+1} 步`, ctx), bodyHtml: body(s.body, ctx)})),
      summaryHtml: body(q.summary, ctx), pitfallHtml: body(q.pitfall, ctx),
      variantHtml: q.variant ? body(q.variant, ctx) : '', variantAnswerHtml: q.variantAnswer ? body(q.variantAnswer, ctx) : ''
    });
  }
}
u2.sort((a,b)=>a.order-b.order);
if(u2.length !== 23) throw new Error(`U2 expected 23, got ${u2.length}`);
const ids = new Set(u2.map(q=>q.id));
if(ids.size !== u2.length) throw new Error('duplicate U2 ids');
// 题图完整性：除 U2-17（纯概念填空）外每题必须有图；引用集合必须与 public/images/questions/u2-*.svg 完全一致
for(const q of u2){
  if(q.id === 'U2-17'){ if(q.stemImage) throw new Error('U2-17 should not have a figure'); }
  else if(!q.stemImage) throw new Error(`missing figure for ${q.id}`);
}
const figDir = path.join(ROOT, 'public', 'images', 'questions');
const figFiles = fs.readdirSync(figDir).filter(f=>/^u2-\d+\.svg$/.test(f)).map(f=>`/images/questions/${f}`);
const figRefs = new Set(u2.map(q=>q.stemImage).filter(Boolean));
const orphan = figFiles.filter(f=>!figRefs.has(f));
if(orphan.length) throw new Error(`orphan u2 figures: ${orphan.join(', ')}`);
const old = JSON.parse(fs.readFileSync(OUT, 'utf8'));
const u1 = old.filter(q=>q.unit==='01');
const u3 = old.filter(q=>q.unit==='03');
const other = old.filter(q=>!['01','02','03'].includes(q.unit));
if(other.length) throw new Error(`unexpected units in data: ${other.map(q=>q.unit).join(',')}`);
const renum = (arr) => [...arr].sort((a,b)=>a.order-b.order).map((q,i)=>({...q, order:i+1}));
const merged = [...renum(u1), ...renum(u2), ...renum(u3)];
fs.writeFileSync(OUT, JSON.stringify(merged, null, 1));
console.log('U1', u1.length, 'U2', u2.length, 'U3', u3.length, 'total', merged.length, 'kp', Object.keys(KP_META).join(','));