import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.resolve(ROOT, '..', 'team-bus', 'handoff', 'g6b_u1_exam_rebuild', 'batches');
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
const u1=[];
for(const f of files){
  const data=JSON.parse(fs.readFileSync(path.join(SRC_DIR,f),'utf8'));
  for(const q of data.questions){
    const ctx=`${f} ${q.id}`;
    u1.push({
      id:q.id, unit:'01', order:q.order, kind:'lecture', tier:q.tier,
      title:q.title, source:q.source, kp:q.kp, testPoint:q.testPoint,
      stemHtml:body(q.stem,ctx), answerHtml:body(q.answer,ctx), clueHtml:body(q.clue,ctx),
      steps:q.steps.map((s,i)=>({titleHtml:inline(s.title||`第 ${i+1} 步`,ctx),bodyHtml:body(s.body,ctx)})),
      summaryHtml:body(q.summary,ctx), pitfallHtml:body(q.pitfall,ctx),
      variantHtml:q.variant?body(q.variant,ctx):'', variantAnswerHtml:q.variantAnswer?body(q.variantAnswer,ctx):''
    });
  }
}
u1.sort((a,b)=>a.order-b.order);
if(u1.length!==45) throw new Error(`U1 expected 45, got ${u1.length}`);
const old=JSON.parse(fs.readFileSync(OUT,'utf8'));
const u3=old.filter(q=>q.unit==='03');
const merged=[...u1.map((q,i)=>({...q,order:i+1})),...u3];
fs.writeFileSync(OUT, JSON.stringify(merged,null,1));
console.log('U1',u1.length,'U3',u3.length,'total',merged.length);
