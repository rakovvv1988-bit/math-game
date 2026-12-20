import {evaluateReply} from './core.mjs?v=20261220-r10';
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
 if(['division','division_column','long_division','division_sequence'].includes(raw.kind)){
  let one=numericDivision(raw);if(one)return {kind:'division',items:[one]};
  let sub=(Array.isArray(raw.problems)?raw.problems:raw.examples??[]);if(!Array.isArray(sub))return null;
  let items=sub.slice(0,12).map(o=>Array.isArray(o)?numericDivision({a:o[0],b:o[1]}):numericDivision(o)).filter(Boolean);
  return items.length?{kind:'division',items}:null;
 }
 if(['equations','remainders'].includes(raw.kind)){
  let problems=(Array.isArray(raw.problems)?raw.problems:[]).slice(0,12).map(x=>Array.isArray(x)&&x.length>=2&&m(x[0],99999999)&&m(x[1],99999)&&x[1]>0?x[0]+' : '+x[1]:typeof x==='string'?x:x?.equation??x?.expression??x?.action).filter(x=>typeof x==='string').map(x=>bounded(x));
  return problems.length?{kind:'equations',problems}:null;
 }
 if(raw.kind==='sequence'||raw.kind==='number_line'){
  const source=raw.points??raw.terms??raw.values;
  const items=Array.isArray(source)?source.slice(0,30).filter(x=>typeof x==='string'||Number.isFinite(x)).map(x=>bounded(x,40)):[];
  let numeric=raw.kind==='number_line'&&items.length>1&&items.every(x=>/^-?\d+(?:[.,]\d+)?$/.test(x))?items.map(x=>+x.replace(',','.')):null;
  if(numeric&&numeric.every(x=>Number.isFinite(x))&&new Set(numeric).size>1){
   const lo=Math.min(...numeric),hi=Math.max(...numeric);
   return {kind:'number_line',points:items.map((label,i)=>({label,pos:(numeric[i]-lo)/(hi-lo)}))};
  }
  return items.length?{kind:'sequence',items}:null;
 }
 if(raw.kind==='column_digits'){
  const masks=Array.isArray(raw.masks)?raw.masks.slice(0,24).filter(x=>typeof x==='string'&&x.trim()).map(x=>bounded(x,40)):[];
  const operator=['+','-','−','×','*',':','÷'].includes(raw.operator)?raw.operator:'';
  return masks.length>1?{kind:'column_digits',masks,operator}:null;
 }
 if(['bar_model','bars'].includes(raw.kind)){
  let source=raw.segments??raw.parts??raw.bars??raw.values;
  if(!Array.isArray(source)){
   const labels=Array.isArray(raw.labels)?raw.labels.filter(x=>typeof x==='string').slice(0,12).map(x=>bounded(x,70)):[];
   if(!labels.length)return null;
   // If the card gives a comparison but not individual lengths, do not draw fictitious proportions.
   const offsets=(Array.isArray(raw.offsets)?raw.offsets:[]).slice(0,labels.length).map(x=>Number.isFinite(x)?x:null);
   return {kind:'bar_summary',labels,offsets,total:Number.isFinite(raw.total)?raw.total:null,difference:Number.isFinite(raw.difference)?raw.difference:null};
  }
  let segments=source.slice(0,12).map((x,i)=>typeof x==='number'?{value:x,label:bounded(raw.labels?.[i]??x)}:{value:x?.value??x?.amount,label:bounded(x?.label??x?.name??x?.value??'?')}).filter(s=>Number.isFinite(s.value)&&s.value>0&&s.value<=1e9);
  return segments.length?{kind:'bars',segments,total:segments.reduce((v,s)=>v+s.value,0)}:null;
 }
 if(['unit_table','table'].includes(raw.kind)){
  const rs=raw.rows??raw.entries??raw.conversions;
  const supplied=raw.columns??raw.headers;
  const cols=raw.conversions&&(!Array.isArray(supplied)||supplied.length!==2)?['Величина','Результат']:supplied;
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
 if(d.kind==='sequence')return make('ol',{class:'number-sequence','aria-label':'Последовательность'},d.items.map(v=>make('li',{},v)));
 if(d.kind==='number_line')return make('figure',{class:'math-line'},make('figcaption',{},'Числовой луч'),make('ol',{},d.points.map(x=>make('li',{style:'--point:'+(100*x.pos)+'%'},make('span',{},x.label)))));
 if(d.kind==='column_digits')return make('figure',{class:'column-diagram'},make('figcaption',{},'Запись столбиком'),make('div',{class:'place-number'},d.masks.map((x,i)=>make('code',{},(i===1&&d.operator?d.operator+' ':'')+x))));
 if(d.kind==='bar_summary')return make('figure',{class:'parts-diagram'},make('figcaption',{},'Схема сравнения'),make('ul',{},d.labels.map((x,i)=>make('li',{},x,d.offsets[i]!=null?' · смещение '+d.offsets[i]:''))),d.total!==null?make('p',{},'Всего: '+d.total):null,d.difference!==null?make('p',{},'Разница: '+d.difference):null);
 if(d.kind==='bars')return make('figure',{class:'parts-diagram'},make('figcaption',{},'Схема частей'),make('div',{class:'parts-bar'},d.segments.map(part=>make('span',{style:'--part:'+part.value/d.total},part.label))));
 if(d.kind==='table')return make('table',{class:'math-table'},make('caption',{},'Таблица величин'),make('thead',{},make('tr',{},d.headers.map(s=>make('th',{scope:'col'},s)))),make('tbody',{},d.rows.map(row=>make('tr',{},row.map(s=>make('td',{},s))))));
 const n=Math.max(1,shown),problemIndex=Number.isInteger(raw?.problem_index)?Math.max(0,Math.min(d.items.length-1,raw.problem_index)):0,item=d.items[problemIndex],visible=item.rows.slice(0,n),visibleQuotient=visible.map(r=>r.digit).join('');
 return make('figure',{class:'column-diagram'},make('figcaption',{},'Деление уголком'),make('div',{class:'division-head'},make('span',{},item.dividend),make('strong',{},item.divisor),make('b',{},visibleQuotient)),
 make('ol',{},visible.map(st=>make('li',{},st.partial+' − '+st.product+' = '+st.remainder+(st.nextDigit!==null?' · Следующая цифра: '+st.nextDigit:'')))),n>=item.rows.length?make('p',{},'Частное: '+item.quotient+' · Остаток: '+item.remainder):null);
}
