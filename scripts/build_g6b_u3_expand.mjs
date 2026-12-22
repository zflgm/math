import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.resolve(ROOT, '..', 'team-bus', 'handoff', 'g6b_u3_rebuild', 'B10_expand20.json');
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
const spec=JSON.parse(fs.readFileSync(SRC,'utf8'));
const data=JSON.parse(fs.readFileSync(OUT,'utf8'));
const others=data.filter(q=>q.unit!=='03');
let u3=data.filter(q=>q.unit==='03');
const maxOld=Math.max(...u3.map(q=>q.order));
let seq=0;
for(const q of spec.questions){
  const ctx=`${spec.batch} ${q.id}`;
  const item={
    id:q.id, unit:'03', order:maxOld+1+(seq++), kind:'lecture', tier:q.tier,
    title:q.title, source:q.source, kp:q.kp, testPoint:q.testPoint,
    stemHtml:body(q.stem,ctx), answerHtml:body(q.answer,ctx), clueHtml:body(q.clue,ctx),
    steps:q.steps.map((s,i)=>({titleHtml:inline(s.title||`第 ${i+1} 步`,ctx),bodyHtml:body(s.body,ctx)})),
    summaryHtml:body(q.summary,ctx), pitfallHtml:body(q.pitfall,ctx),
    variantHtml:q.variant?body(q.variant,ctx):'', variantAnswerHtml:q.variantAnswer?body(q.variantAnswer,ctx):''
  };
  u3=u3.filter(x=>x.id!==q.id);
  u3.push(item);
}
u3.sort((a,b)=>{
  const ka=Number(String(a.kp?.id||'kp99').replace(/\D/g,'')), kb=Number(String(b.kp?.id||'kp99').replace(/\D/g,''));
  if(ka!==kb) return ka-kb;
  return a.order-b.order;
});
u3.forEach((q,i)=>q.order=i+1);
if(u3.length!==60) throw new Error(`U3 expected 60, got ${u3.length}`);
const merged=[...others.filter(q=>q.unit!=='03'),...u3].sort((a,b)=>a.unit.localeCompare(b.unit)||a.order-b.order);
fs.writeFileSync(OUT, JSON.stringify(merged,null,1));
const hard=u3.filter(q=>q.tier==='难题').length;
console.log('U3',u3.length,'classic',u3.length-hard,'hard',hard,'total',merged.length);