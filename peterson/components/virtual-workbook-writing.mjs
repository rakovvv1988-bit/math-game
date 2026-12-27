import {mountWrittenProducts,writtenProductsModel} from './written-products.mjs?v=20261228-cells6';
import {schoolDivision} from './school-division.mjs?v=20261221-p1';
import {isApproved} from './core.mjs?v=20261221-p1';
import {divisionArchetype,lessonDiagram} from './archetypes.mjs?v=20261221-p1';
import {schoolWorkbookModel,renderSchoolWorkbook,keepSchoolNotebookLine} from './school-division-workbook.mjs?v=20261221-p1';
import {validLessonReferenceCard} from './reference-mode.mjs?v=20261221-p1';
import {buildColumnPlan} from '../column-engine.mjs?v=20261221-p3';

const MAX_LINES=18, MAX_LINE=320, MAX_EXAMPLES=12;
const DIVISION_KINDS=new Set(['division','division_column','long_division','division_sequence']);

// This renderer accepts only upstream-verified workbook cards. The route
// and reference manifests still decide what a page can publish; this adds no routes.
function cardScope(c){
 if(c?.book!=='workbook'||![1,2,3].includes(c.part)||!Number.isInteger(c.page)||c.page<1||c.page>64||typeof c.id!=='string')return false;
 const ref=c.mode==='reference-2025';
 const prefix=(ref?'peterson-ref2025':'peterson')+'-workbook-'+c.part+'-'+String(c.page).padStart(3,'0')+'-';
 if(!c.id.startsWith(prefix)||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(c.id.slice(prefix.length)))return false;
 return ref?c.reference_year===2025&&c.edition_verified===false&&c.source_verified===true&&
  c.reference_status==='independently_verified'&&c.locator_mode!=='lesson-only':
  c.mode==null&&c.edition?.year===2026&&!!isApproved(c);
}
const unsafe=/(?:<\/?[a-z][a-z0-9:-]*(?:\s[^>\n]*|\s*\/)?>|<\s*[!?]|(?:https?|javascript|data|mailto|ftp):|www\.|[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF])/iu;
function textLines(raw){
 if(typeof raw!=='string'||raw.length>MAX_LINE*MAX_LINES||unsafe.test(raw))return [];
 const lines=raw.split(/\r\n?|\n/u).map(s=>s.trim()).filter(Boolean);
 return lines.length<=MAX_LINES&&lines.every(s=>s.length<=MAX_LINE)?lines:[];
}
function notebookSources(card){
 const nb=card.notebook;
 return typeof nb==='string'?[nb]:
  nb&&typeof nb==='object'?[nb.summary,...(Array.isArray(nb.lines)?nb.lines.slice(0,MAX_LINES).map(x=>typeof x==='string'?x:x?.text):[]),nb.answer]:[];
}
// Older authored cards may store a complete aligned paper multiplication as one multiline block.
// Preserve its whitespace only when integer operands, result and all shown shifted products check.
function arithmeticBlock(raw){
 if(typeof raw!=='string'||raw.length>430||unsafe.test(raw)||!raw.includes('\n'))return null;
 const lines=raw.split(/\r?\n/u);
 if(lines.length<3||lines.length>12||!/^ *\d{1,8} *$/u.test(lines[0])||!/^ *× *\d{1,8} *$/u.test(lines[1])||
   !/^ *= *\d{1,16} *$/u.test(lines.at(-1))||!lines.slice(2,-1).every(l=>/^ *\d{1,16} *$/u.test(l)))return null;
 const a=BigInt(lines[0].trim()), b=BigInt(lines[1].replace('×','').trim()), product=BigInt(lines.at(-1).replace('=','').trim());
 if(a*b!==product)return null;
 const shown=lines.slice(2,-1).map(l=>BigInt(l.trim()));
 if(shown.length){
  const values=String(b).split('').reverse().map((d,i)=>a*BigInt(d)*10n**BigInt(i));
  if(shown.length===values.length){if(!shown.every((x,i)=>x===values[i]))return null;}
  else if(shown.filter(x=>x!==0n).join()!==values.filter(x=>x!==0n).join())return null;
 }
 const min=Math.min(...lines.map(l=>/^ */u.exec(l)[0].length));
 return lines.map(l=>l.slice(min).trimEnd()).join('\n');
}
const looksLikeRawStack=raw=>typeof raw==='string'&&raw.includes('\n')&&/^[ \d\r\n]+[×+−]/u.test(raw);
function writingLines(card){
 const sources=notebookSources(card);
 const lines=[...new Set(sources.filter(x=>!looksLikeRawStack(x)).flatMap(textLines))].slice(0,MAX_LINES);
 if(lines.length)return lines;
 // Missing notebook prose: only short mathematical actions already recorded on
 // the card. Do not copy prompts, source text, hints, explanations or raw answer.
 return [...new Set((Array.isArray(card.steps)?card.steps:[]).slice(0,MAX_LINES)
  .flatMap(step=>textLines(typeof step==='string'?step:step?.operation??step?.math))
  .map(line=>line.replace(/^(?:→\s*)/u,''))
  .filter(line=>/^[xXхХ\d.,:;=≈≠<>≤≥+\-−×·÷/() \u00a0\u202f]+$/u.test(line)&&/\d/.test(line)&&/[=≈≠<>≤≥]/u.test(line)))];
}
function operands(raw){
 const a=Array.isArray(raw)&&raw.length===2?raw[0]:raw?.dividend??raw?.numerator??raw?.a;
 const b=Array.isArray(raw)&&raw.length===2?raw[1]:raw?.divisor??raw?.denominator??raw?.b;
 try{divisionArchetype(a,b);return {a,b};}catch{return null;}
}
function writingAngles(card){
 const v=card.visualization,nb=card.notebook;
 for(const raw of [v,nb]){
  const kind=raw?.kind??raw?.layout;
  if(!DIVISION_KINDS.has(kind))continue;
  const one=operands(raw);
  if(one){
   const scale=raw.scale;
   if(Number.isSafeInteger(scale)&&scale>1){
    const originalA=one.a*scale,originalB=one.b*scale;
    const consistent=(raw.originalDividend==null||raw.originalDividend===originalA)&&
     (raw.originalDivisor==null||raw.originalDivisor===originalB);
    if(!consistent)continue;
    const restored=operands([originalA,originalB]);
    if(restored)return {kind:'division',...restored};
    return {kind:'division',...one,scale};
   }
   return {kind:'division',...one};
  }
  const supplied=raw.problems??raw.examples;
  if(!Array.isArray(supplied)||supplied.length<1||supplied.length>MAX_EXAMPLES)continue;
  const examples=supplied.map(operands);
  if(examples.every(Boolean))return {kind:'division_sequence',examples};
 }
 return null;
}

const writtenOperator={'+':'+','−':'-','-':'-','×':'*','·':'*','*':'*'};
const operandPattern='(?:0|[1-9]\\d{0,7}|[1-9]\\d{0,2}(?:[ \\u00a0\\u202f]\\d{3}){1,2})';
const pairPattern=new RegExp('^('+operandPattern+')\\s*([+−×·*\\-])\\s*('+operandPattern+')$','u');
const normalizePair=raw=>raw.replace(/(?<=\d)[ \u00a0\u202f](?=\d)/gu,'')
 .replace(/\s*([+−×·*\-])\s*/gu,(_,op)=>writtenOperator[op]);
function writingStacks(card){
 const prompt=card.prompt_summary;
 if(typeof prompt!=='string'||prompt.length>1200||unsafe.test(prompt)||
  /(?:^|[^\p{L}])устно(?:$|[^\p{L}])/iu.test(prompt)||
  /(?:не|без)\s+(?:\p{L}+\s+){0,3}столбиком/iu.test(prompt))return [];
 const labels=card.input?.labels;
 if(!['list','number'].includes(card.input?.kind)||!Array.isArray(labels)||!labels.length||labels.length>MAX_EXAMPLES)return [];
 const answers=Array.isArray(card.answer)?card.answer:[card.answer];
 if(answers.length!==labels.length)return [];
 const promptPairs=normalizePair(prompt).match(/(?<![\d+*\-.,])\d+[+*\-]\d+(?![\d+*\-])(?![.,]\d)/gu)??[];
 const plans=[];
 for(const [i,label] of labels.entries()){
  const m=typeof label==='string'&&label.length<=60?pairPattern.exec(label.trim()):null;
  if(!m||!promptPairs.includes(normalizePair(label.trim()))||!Number.isSafeInteger(answers[i]))return [];
  const [a,b]=[m[1],m[3]].map(x=>Number(x.replace(/[ \u00a0\u202f]/gu,''))),op=writtenOperator[m[2]];
  try{
   const plan=buildColumnPlan(op,a,b);
   if(plan?.result?.value!==answers[i])return [];
   plans.push(plan);
  }catch{return [];}
 }
 return plans;
}
const stackSymbol={'+':'+','-':'−','*':'×'};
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
  return E('tr',{class:'vw-writing-stack-row'+(row.ruleBefore?' vw-writing-stack-rule':'')+(['carry','borrow'].includes(row.role)?' vw-writing-stack-note':''),
   'data-row-kind':row.role,style:row.ruleBefore?'border-block-start:1px solid currentColor':null,
   'aria-label':row.label+': '+cells.map((v,i)=>v===''?'':String(v).replace('-', '−')+' над разрядом '+(plan.columns-i)).filter(Boolean).join(', ')},
   E('td',{class:'vw-writing-stack-sign','aria-hidden':'true'},row.sign??''),
   cells.map(value=>E('td',{class:'vw-writing-stack-digit',style:'min-width:1em;text-align:center'},typeof value==='number'&&value<0?String(value).replace('-', '−'):value)));
 });
 return E('div',{class:'vw-writing-stack-scroll division-scroll'},E('table',{class:'vw-writing-stack',style:'border-collapse:collapse;font-variant-numeric:tabular-nums;margin-inline:auto'},
  E('caption',{},['Сложение','Вычитание','Умножение'][['+','-','*'].indexOf(plan.operator)]+' столбиком: '+a+' '+operator+' '+b),
  E('tbody',{},rows)));
}


const mixedColumns=new Map([
 ['peterson-ref2025-workbook-2-029-4',[
  {label:'Т',op:':',a:7880000,b:500},{label:'Р',op:'+',a:402837,b:75268},
  {label:'М',op:'*',a:7280,b:600,shortBy:100},{label:'И',op:'-',a:500600,b:21504}
 ]]
]);
const mixedNum=new Intl.NumberFormat('ru-RU');
const n=v=>mixedNum.format(v);
export function workbookMixedColumns(card){
 if(!cardScope(card)||card.type!=='arithmetic_code')return null;
 const records=mixedColumns.get(card.id), labels=card.input?.labels;
 if(!records||labels?.length!==records.length+1||!Array.isArray(card.answer)||card.answer.length!==labels.length)return null;
 try{
  const columns=records.map((r,i)=>{
   const symbol={':':':','+':'+','*':'×','-':'−'}[r.op];
   if(String(labels[i]).replace(/\s/gu,'')!==r.label+':'+r.a+symbol+r.b)return null;
   if(r.op===':'){
    const reduced=schoolDivision(r.a,r.b);
    if(!reduced||reduced.remainder!==0||reduced.quotient!==card.answer[i])return null;
    return {...r,division:{examples:[{a:r.a,b:r.b,reduced}]},value:reduced.quotient};
   }
   const divisor=r.shortBy??1, shortOperand=r.b/divisor,plan=buildColumnPlan(r.op,r.a,shortOperand);
   if(plan?.result?.value*divisor!==card.answer[i])return null;
   return {...r,plan,value:card.answer[i]};
  });
  if(columns.some(r=>!r)||new Set(columns.map(r=>r.value)).size!==columns.length)return null;
  const ordered=[...columns].sort((a,b)=>b.value-a.value),word=ordered.map(r=>r.label).join('');
  return word===card.answer.at(-1)?{columns,ordered,word}:null;
 }catch{return null;}
}
export function renderMixedColumns(model,E){
 return E('div',{class:'vw-writing-mixed','aria-label':'Четыре действия столбиком'},
  model.columns.map(r=>E('section',{class:'school-division-case'},
   E('h3',{},r.label+' · '+n(r.a)+' '+({':':':','+':'+','*':'×','-':'−'}[r.op])+' '+n(r.b)),
   r.division?renderSchoolWorkbook(r.division,E):renderStack(r.plan,E),
   r.shortBy?E('p',{},'Умножаем столбиком на 6. В 600 два нуля, поэтому приписываем их: '+n(r.plan.result.value)+' × 100 = '+n(r.value)+'.'):null)),
  E('p',{},model.ordered.map(r=>n(r.value)).join(' > ')),
  E('p',{},'Слово: ',E('strong',{},model.word)));
}

export function workbookProductSet(card,lessonOnlyEntry=null){
 if(!cardScope(card)&&!validLessonReferenceCard(card,lessonOnlyEntry))return null;
 const prompt=card?.prompt_summary,labels=card?.input?.labels,answers=card?.answer;
 if(card?.input?.kind!=='list'||typeof prompt!=='string'||unsafe.test(prompt)||/(?:устно|не столбиком|без столбика)/iu.test(prompt)||!writtenProductsModel(labels,answers))return null;
 const norm=s=>s.replace(/\s/gu,'').replace(/[×·]/gu,'*'),text=norm(prompt);
 if(!labels.every(l=>text.includes(norm(l))))return null;
 return {labels,answers};
}


/* Supplemental worked examples are only derived from explicit, independently
   checked arithmetic fields. Generic prose, masked digits, remainders and
   illustrations stay in their dedicated renderers. */
function supplementalProducts(card){
 const type=card.type??'',v=card.visualization??{},caption=[card.prompt_summary,card.topic].filter(x=>typeof x==='string').join(' ');
 if(unsafe.test(caption)||/(?:устн\p{L}*|(?:не|без)\s+(?:\p{L}+\s+){0,3}столбиком)/iu.test(caption)||
  ['geometry','drawing','open_response','conversion','comparison','column_digits','arithmetic_code','division_remainder','division_remainder_list'].includes(type)||
  ['column_digits','remainders','triangle_fan','line_reflection','marked_segment'].includes(v.kind))return null;
 const token='(?:0|[1-9]\\d{0,7}|[1-9]\\d{0,2}(?:[ \\u00a0\\u202f]\\d{3}){1,2})';
 const binary=new RegExp('^\\s*('+token+')\\s*([+−\\-×·*:÷/])\\s*('+token+')(?:\\s*=\\s*('+token+'))?\\s*$','u');
 const canonical=x=>x.replace(/\s/gu,'').replace(/[×·]/gu,'*').replace(/−/gu,'-').replace(/÷/gu,':');
 const parse=(line,explicit)=>{
  if(typeof line!=='string'||line.length>90||unsafe.test(line))return null;
  const m=binary.exec(line);if(!m||(explicit&&m[4]===undefined))return null;
  const label=m[1]+' '+m[2]+' '+m[3],number=x=>Number(x.replace(/\s/gu,''));
  const a=number(m[1]),b=number(m[3]),op=m[2],
   value=op==='+'?a+b:/[−-]/u.test(op)?a-b:/[×·*]/u.test(op)?a*b:b!==0?a/b:NaN;
  if(!Number.isSafeInteger(value)||value<0||(m[4]!==undefined&&number(m[4])!==value))return null;
  return {label,value,key:canonical(label)};
 };
 // A known native data shape explicitly lists the same complete products in
 // both the structured visual and response labels, even if its prompt is short.
 if(card.mode==null&&type==='column_multiplication'&&card.input?.kind==='list'&&v.kind==='equations'&&
  Array.isArray(v.problems)&&Array.isArray(card.input.labels)&&Array.isArray(card.answer)&&
  v.problems.length===card.input.labels.length&&card.answer.length===v.problems.length&&
  v.problems.length>0&&v.problems.length<=MAX_EXAMPLES){
  const parsed=v.problems.map(parseLine=>parse(parseLine,false)),labels=card.input.labels;
  if(parsed.every((x,i)=>x&&/[×·*]/u.test(x.label)&&typeof labels[i]==='string'&&
   canonical(labels[i])===x.key&&x.value===card.answer[i])&&writtenProductsModel(parsed.map(x=>x.label),card.answer))
   return {labels:parsed.map(x=>x.label),answers:card.answer};
 }
 if(!['number','list'].includes(card.input?.kind)||!Array.isArray(card.steps))return null;
 const candidates=[];
 for(const step of card.steps){
  // A separate verification is not another solution example. Do not split
  // chained operations, prose or semicolon-separated checks into fragments.
  if(typeof step?.explanation==='string'&&/^\s*(?:проверяем|проверка|проверь|для проверки)/iu.test(step.explanation))continue;
  const x=parse(step?.action,true);
  if(x&&!candidates.some(y=>y.key===x.key&&y.value===x.value))candidates.push(x);
 }
 if(!candidates.length||candidates.length>MAX_EXAMPLES)return null;
 const labels=candidates.map(x=>x.label),answers=candidates.map(x=>x.value);
 return writtenProductsModel(labels,answers)?{labels,answers}:null;
}

function maskedNotebook(card){
 const v=card.visualization,a=card.answer;
 if(card.type!=='column_digits'||v?.kind!=='column_digits'||!['+','−','-'].includes(v.operator)||!Array.isArray(v.masks)||v.masks.length!==3||!Array.isArray(v.values)||v.values.length!==3||!Array.isArray(a))return null;
 const missing=[],rows=[];
 for(let i=0;i<3;i++){
  const m=v.masks[i],n=v.values[i],s=String(n);
  if(!Number.isSafeInteger(n)||n<0||typeof m!=='string'||!/^([0-9□]{1,12})$/u.test(m)||m.length!==s.length)return null;
  for(let j=0;j<m.length;j++)if(m[j]==='□')missing.push(Number(s[j]));else if(m[j]!==s[j])return null;
  rows.push({mask:m,digits:s});
 }
 if(!missing.length||missing.length!==a.length||!missing.every((n,i)=>n===a[i])||(v.operator==='+'?v.values[0]+v.values[1]:v.values[0]-v.values[1])!==v.values[2])return null;
 return {rows,operator:v.operator,width:Math.max(...rows.map(r=>r.mask.length))};
}
function renderMaskedNotebook(m,E){
 const board=E('div',{style:'display:inline-grid;grid-template-columns:1em repeat('+m.width+',minmax(1.05em,1.35em));line-height:1.55;text-align:center;font-variant-numeric:tabular-nums','aria-label':'Заполненный столбик'});
 m.rows.forEach(({mask,digits},i)=>{
  const rule=i===2?'border-top:2px solid currentColor;':'';
  board.append(E('span',{style:rule},i===1?m.operator:''));
  for(let j=0;j<m.width;j++){const k=j-m.width+mask.length;
   board.append(E('span',{style:rule+(k<0?'':'box-shadow:inset 0 0 0 0.5px currentColor;')+(mask[k]==='□'?'font-weight:750;':'')},k>=0?digits[k]:''));
  }
 });
 return board;
}

export function virtualWritingModel(card,lessonOnlyEntry=null){
 if(!cardScope(card)&&!validLessonReferenceCard(card,lessonOnlyEntry))return null;
 const masked=maskedNotebook(card);
 if(masked)return {masked,lines:[],stacks:[],blocks:[]};
 const products=workbookProductSet(card,lessonOnlyEntry);
 if(products)return {products,lines:[],stacks:[],blocks:[]};
 const mixed=workbookMixedColumns(card);
 if(mixed)return {mixed,lines:[],stacks:[],blocks:[]};
 const school=schoolWorkbookModel(card);
 const lines=writingLines(card).filter(line=>!school||keepSchoolNotebookLine(card,line)), angle=school?null:writingAngles(card),
  stacks=angle||school?[]:writingStacks(card);
 const blocks=angle||school||stacks.length?[]:notebookSources(card).map(arithmeticBlock).filter(Boolean);
 const stepProducts=!school&&!angle&&!stacks.length&&!blocks.length?supplementalProducts(card):null;
 return lines.length||school||angle||stacks.length||blocks.length||stepProducts?{lines,school,angle,stacks,blocks,stepProducts}:null;
}

export function renderVirtualWriting(card,{revealed=false,E,lessonOnlyEntry=null}={}){
 if(typeof E!=='function')return null;
 const model=virtualWritingModel(card,lessonOnlyEntry);
 if(!model)return null;
 const wrapper={'data-revealed':revealed===true?'true':'false',class:'vw-writing','aria-label':'Запись в тетради'};
 if(revealed!==true){
  return E('div',wrapper,E('div',{class:'vw-writing-empty','aria-hidden':'true'},
   E('span',{},''),E('span',{},''),E('span',{},'')));
 }
 if(model.masked)return E('div',wrapper,renderMaskedNotebook(model.masked,E));
 if(model.products){const host=E('div',wrapper);if(mountWrittenProducts(host,model.products))return host;}
 if(model.mixed)return E('div',wrapper,renderMixedColumns(model.mixed,E));
 const angle=model.angle?lessonDiagram(model.angle,Number.MAX_SAFE_INTEGER,E):null;
 const supplemental=model.stepProducts?E('div',{class:'vw-writing-stacks'}):null;
 const mounted=supplemental&&mountWrittenProducts(supplemental,{...model.stepProducts,workedOnly:true});
 if(!model.school&&!angle&&!model.lines.length&&!model.stacks.length&&!model.blocks.length&&!mounted)return null;
 return E('div',wrapper,
  model.school?renderSchoolWorkbook(model.school,E):null,
  angle?E('div',{class:'vw-writing-angles'},angle):null,
  mounted?supplemental:null,
  model.stacks.length?E('div',{class:'vw-writing-stacks'},model.stacks.map(plan=>renderStack(plan,E))):null,
  model.blocks.length?E('div',{class:'vw-writing-stacks'},model.blocks.map(block=>E('pre',{class:'vw-writing-paper-block'},block))):null,
  model.lines.length?E('ol',{class:'vw-writing-lines'},model.lines.map(line=>E('li',{class:'vw-writing-line'},line))):null);
}
