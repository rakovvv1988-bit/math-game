import {evaluateReply} from './core.mjs';
const m=(n,p)=>Number.isInteger(n)&&n>=0&&n<=p;
const bounded=(x,n=120)=>String(x??'').slice(0,n);
const qr=x=>x&&typeof x==='object'&&Object.hasOwn(x,'quotient')&&Object.hasOwn(x,'remainder');
export function answerShape(answer,meta={}){
 let cursor=0;
 const make=(a,label)=>{
  if(Array.isArray(a))return {kind:'list',children:a.slice(0,40).map((x,i)=>make(x,typeof meta?.labels?.[i]==='string'?bounded(meta.labels[i]):'Ответ '+(i+1)))};
  if(a?.type==='steps'||a?.type==='table')return {kind:'list',children:(a.values??[]).slice(0,40).map((x,i)=>make(x,'Значение '+(i+1)))};
  if(qr(a))return {kind:'remainder',label,children:[make(a.quotient,label+' · Частное'),make(a.remainder,label+' · Остаток')]};
  return {kind:'field',label,index:cursor++,answer:a,manual:a?.type==='open'};
 };
 return make(answer,'Ответ');
}
export function fieldsOf(node){return node.kind==='field'?[node]:node.children.flatMap(fieldsOf)}
export function gradeFields(shape,values){
 const answers=fieldsOf(shape);
 if(!answers.length||answers.some(a=>a.manual))return null;
 return answers.every(a=>evaluateReply(values[a.index],a.answer)===true);
}
export function criteriaOf(answer){
 if(answer?.type==='open')return (Array.isArray(answer.criteria)?answer.criteria:[answer.criteria]).filter(x=>typeof x==='string'&&x.trim()).slice(0,12).map(x=>bounded(x,500));
 return [];
}
export function divisionArchetype(dividend,divisor){
 if(!m(dividend,99999999)||!m(divisor,99999)||divisor===0)throw new RangeError('division-input');
 const digits=String(dividend).split('').map(Number);let remainder=0,q='',rows=[];
 for(let i=0;i<digits.length;i++){
  const partial=remainder*10+digits[i],digit=Math.floor(partial/divisor),product=digit*divisor;
  remainder=partial-product;
  if(q||digit>0||i===digits.length-1){
   q+=digit;rows.push({digitIndex:i,partial,digit,product,remainder,nextDigit:digits[i+1]??null});
  }
 }
 return {dividend,divisor,quotient:+q,remainder,rows};
}
function numericDivision(o){
 const a=o?.dividend??o?.numerator??o?.a,b=o?.divisor??o?.denominator??o?.b;
 try{return divisionArchetype(a,b)}catch{return null}
}
function diagramData(raw){
 if(!raw||typeof raw!=='object')return null;
 if(['division','division_column','long_division'].includes(raw.kind)){
  let one=numericDivision(raw);if(one)return {kind:'division',items:[one]};
  let sub=(Array.isArray(raw.problems)?raw.problems:raw.examples??[]);if(!Array.isArray(sub))return null;
  let items=sub.slice(0,12).map(o=>Array.isArray(o)?numericDivision({a:o[0],b:o[1]}):numericDivision(o)).filter(Boolean);
  return items.length?{kind:'division',items}:null;
 }
 if(raw.kind==='equations'){
  let problems=(Array.isArray(raw.problems)?raw.problems:[]).slice(0,12).map(x=>typeof x==='string'?x:x?.equation??x?.expression??x?.action).filter(x=>typeof x==='string').map(x=>bounded(x));
  return problems.length?{kind:'equations',problems}:null;
 }
 if(['bar_model','bars'].includes(raw.kind)){
  let source=raw.segments??raw.parts??raw.bars;
  if(!Array.isArray(source))return null;
  let segments=source.slice(0,12).map(x=>typeof x==='number'?{value:x,label:String(x)}:{value:x?.value??x?.amount,label:bounded(x?.label??x?.name??x?.value??'?')}).filter(s=>Number.isFinite(s.value)&&s.value>0&&s.value<=1e9);
  return segments.length?{kind:'bars',segments,total:segments.reduce((v,s)=>v+s.value,0)}:null;
 }
 if(['unit_table','table'].includes(raw.kind)){
  const cols=raw.columns??raw.headers,rs=raw.rows??raw.entries;
  if(!Array.isArray(cols)||!Array.isArray(rs))return null;
  const headers=cols.slice(0,12).map(x=>bounded(typeof x==='object'?x?.label??x?.title:x));
  const rows=rs.slice(0,24).filter(Array.isArray).map(row=>headers.map((_,i)=>bounded(typeof row[i]==='object'?row[i]?.label??row[i]?.value:row[i])));
  return headers.length&&rows.length?{kind:'table',headers,rows}:null;
 }
 return null;
}
export {diagramData};
export function lessonDiagram(raw,shown,make){
 const d=diagramData(raw);if(!d)return null;
 if(d.kind==='equations')return make('ul',{class:'list'},d.problems.slice(0,Math.max(1,shown)).map(a=>make('li',{},a)));
 if(d.kind==='bars')return make('figure',{class:'parts-diagram'},make('figcaption',{},'Схема частей'),make('div',{class:'parts-bar'},d.segments.map(part=>make('span',{style:'--part:'+part.value/d.total},part.label))));
 if(d.kind==='table')return make('table',{class:'math-table'},make('caption',{},'Таблица величин'),make('thead',{},make('tr',{},d.headers.map(s=>make('th',{scope:'col'},s)))),make('tbody',{},d.rows.map(row=>make('tr',{},row.map(s=>make('td',{},s))))));
 const n=Math.max(1,shown),problemIndex=Number.isInteger(raw?.problem_index)?Math.max(0,Math.min(d.items.length-1,raw.problem_index)):0,item=d.items[problemIndex],visible=item.rows.slice(0,n),visibleQuotient=visible.map(r=>r.digit).join('');
 return make('figure',{class:'column-diagram'},make('figcaption',{},'Деление уголком'),make('div',{class:'division-head'},make('span',{},item.dividend),make('strong',{},item.divisor),make('b',{},visibleQuotient)),
 make('ol',{},visible.map(st=>make('li',{},st.partial+' − '+st.product+' = '+st.remainder+(st.nextDigit!==null?' · Следующая цифра: '+st.nextDigit:'')))),n>=item.rows.length?make('p',{},'Частное: '+item.quotient+' · Остаток: '+item.remainder):null);
}
