import {divisionArchetype} from './peterson/components/archetypes.mjs?v=20261221-p1';
import {schoolDivision} from './peterson/components/school-division.mjs?v=20261221-p1';
import {buildColumnPlan} from './peterson/column-engine.mjs?v=20261221-p3';
const stackSymbol={'+':'+','-':'−','*':'×'};
export function verifiedTextbookStack(line){
 const m=/^(?:[а-яa-z]\)\s*|[xх]\s*=\s*)?([\d\s\u202f]+?)\s*([+−×·:÷-])\s*([\d\s\u202f]+?)\s*=\s*([\d\s\u202f]+?)(?:\s*\([\p{L}/. ]+\))?\.?$/iu.exec(line);
 if(!m)return null;
 const n=v=>Number(v.replace(/\s/gu,'')),op=({'−':'-','×':'*','·':'*'})[m[2]]??m[2];
 const a=n(m[1]),b=n(m[3]),result=n(m[4]);
 if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||!Number.isSafeInteger(result)||Math.max(a,b)<10)return null;
 try{if(op===':'||op==='÷'){const reduction=schoolDivision(a,b), d=divisionArchetype(reduction?.reducedDividend??a,reduction?.reducedDivisor??b);return d.quotient===result&&d.remainder===0?{division:d,reduction}:null;}
 const plan=buildColumnPlan(op,a,b);return plan?.result?.value===result?plan:null;}catch{return null;}
}
function renderStack(plan,E){
 const digits=new Map();
 for(const cell of [...plan.givens,...plan.steps.flatMap(step=>step.cells)])digits.set(cell.row+':'+cell.col,cell.digit);
 const [a,b]=plan.operands, operator=stackSymbol[plan.operator];
 // The interactive engine keeps sequential borrow rows for prompts. On paper use
 // two lanes; if a digit changes again, show its final value used in subtraction.
 const annotations=new Map(), paperRows=[];
 for(const row of plan.rows){
  if(row.role!=='borrow'){paperRows.push(row);continue;}
  const donor=row.id.startsWith('borrow-from-'), id=donor?'paper-borrow-from':'paper-borrow-value';
  if(!annotations.has(id)){
   const lane={id,role:'borrow',label:donor?'Из этих разрядов заняли':'Цифры после займа'};
   annotations.set(id,lane);paperRows.push(lane);
  }
  for(let col=0;col<plan.columns;col++){
   const value=digits.get(row.id+':'+col);
   if(value!=null)digits.set(id+':'+col,value);
  }
 }
 const rows=paperRows.map(row=>{
  const cells=Array.from({length:plan.columns},(_,col)=>digits.get(row.id+':'+col)??'');
  return E('tr',{class:'tb-writing-stack-row'+(row.ruleBefore?' tb-writing-stack-rule':'')+(['carry','borrow'].includes(row.role)?' tb-writing-stack-note':''),
   'data-row-kind':row.role,
   'aria-label':row.label+': '+cells.map((v,i)=>v===''?'':String(v).replace('-', '−')+' над разрядом '+(plan.columns-i)).filter(Boolean).join(', ')},
   E('td',{class:'tb-writing-stack-sign','aria-hidden':'true'},row.sign??''),
   ...cells.map(value=>E('td',{class:'tb-writing-stack-digit',style:'min-width:1em;text-align:center'},typeof value==='number'&&value<0?String(value).replace('-', '−'):value)));
 });
 return E('div',{class:'tb-writing-stack-scroll'},E('table',{class:'tb-writing-stack',},
  E('caption',{},['Сложение','Вычитание','Умножение'][['+','-','*'].indexOf(plan.operator)]+' столбиком: '+a+' '+operator+' '+b),
  E('tbody',{},...rows)));
}
function renderAngle({division:d,reduction:r},E){
 const a=String(d.dividend),b=String(d.divisor),q=String(d.quotient),align=(x,ix)=>(' '+x).padStart(ix+2,' ');
 const rows=[' '+a+' │ '+b];
 for(const [i,s] of d.rows.entries()){
  if(i) rows.push(align(s.partial,s.digitIndex));
  const digits=String(s.product), gap=' '.repeat(s.digitIndex+1-digits.length);
  rows.push((gap+'−'+digits).padEnd(i===0?a.length+1:0,' ')+(i===0?' │ '+q:''));
  rows.push(gap+' '+'─'.repeat(digits.length));
 }
 rows.push(align(d.remainder,a.length-1));
 return E('figure',{class:'tb-angle'},E('figcaption',{},'Деление уголком'),...(r?[E('p',{},'Убираем одинаковое число нулей в конце обоих чисел: '+r.count+'. Получаем '+d.dividend+' : '+d.divisor+'.')]:[]),E('pre',{class:'textbook-written-stack'},rows.join('\n')));
}
export function renderTextbookStack(line,E){const plan=verifiedTextbookStack(line);return plan?.division?renderAngle(plan,E):plan?renderStack(plan,E):null;}
