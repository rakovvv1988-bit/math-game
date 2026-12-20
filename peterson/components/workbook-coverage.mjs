import {answerShape,criteriaOf,divisionArchetype,fieldsOf} from './archetypes.mjs?v=20261220-r40';
import {isApproved} from './core.mjs?v=20261220-r40';
import {referenceCards,isLessonReferenceId} from './reference-mode.mjs?v=20261220-r40';
export const WORKBOOK_PAGES=64;
export const WORKBOOK_PARTS=[1,2,3];
const validIndexEntry=(entry,part)=>entry&&Number.isInteger(entry.page)&&entry.page>=1&&entry.page<=WORKBOOK_PAGES&&typeof entry.id==='string'&&new RegExp('^peterson-workbook-'+part+'-[a-z0-9-]+$').test(entry.id)&&typeof entry.path==='string'&&new RegExp('^data/workbook/part-'+part+'/[a-z0-9._-]+\\.json$').test(entry.path)&&!entry.path.includes('..');
export function workbookCoverage(manifest){
 const out={};
 for(const part of WORKBOOK_PARTS){
  const entries=manifest?.books?.workbook?.[part],counts=new Array(WORKBOOK_PAGES+1).fill(0),unique=new Set();
  for(const entry of(Array.isArray(entries)?entries:[])){
   if(!validIndexEntry(entry,part)||unique.has(entry.id))continue;
   unique.add(entry.id);counts[entry.page]++;
  }
  out[part]={cards:unique.size,coveredPages:counts.filter(n=>n>0).length,counts};
 }
 return out;
}
export function referenceWorkbookCoverage(manifest){
 const out=Object.fromEntries(WORKBOOK_PARTS.map(part=>[part,{cards:0,coveredPages:0,counts:new Array(WORKBOOK_PAGES+1).fill(0)}]));
 for(const entry of referenceCards(manifest)){
  const v=out[entry.part];
  if(v.counts[entry.page]++===0)v.coveredPages++;
  v.cards++;
 }
 return out;
}
export function pageMove(page,key){
 const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1,PageUp:-8,PageDown:8};
 if(key==='Home')return 1;if(key==='End')return WORKBOOK_PAGES;
 return Object.hasOwn(delta,key)?Math.max(1,Math.min(WORKBOOK_PAGES,page+delta[key])):null;
}
export function createWorkbookGrid({E,manifest,referenceManifest,onPage,compact=false,book='workbook',pageLimits=null}){
 const coverage=workbookCoverage(manifest),references=referenceWorkbookCoverage(referenceManifest);
 const isWorkbook=book==='workbook';
 const label=E('strong',{},compact?'Все страницы · 1–'+WORKBOOK_PAGES:'Страницы рабочей тетради');
 const counts=E('div',{class:'coverage-counts','aria-label':'Карточки издания 2026 по частям'});
 for(const part of WORKBOOK_PARTS){
  const v=coverage[part];
  counts.append(E('span',{class:'coverage-count'},'2026 · Часть '+part+': '+v.cards+' карт. · '+v.coveredPages+'/'+WORKBOOK_PAGES+' стр.'));
 }
 const hasReferences=WORKBOOK_PARTS.some(part=>references[part].cards>0);
 const refCounts=hasReferences?E('div',{class:'coverage-counts','aria-label':'Справочные карточки 2025 по частям'},
  WORKBOOK_PARTS.map(part=>{
   const v=references[part];
   return E('span',{class:'coverage-count coverage-count-reference'},'2025 · Часть '+part+': '+v.cards+' карт. · '+v.coveredPages+'/'+WORKBOOK_PAGES+' стр.');
  })):null;
 const marks=E('p',{class:'muted coverage-legend'},'✓ Есть проверенные карточки 2026. Р — справочные разборы по решебнику 2025; сверь их с тетрадью. — Нет карточек в обоих режимах. Метки не означают, что готовы все задания на странице.');
 const active=E('p',{class:'coverage-current','aria-live':compact?'off':'polite'}),selectedLink=E('a',{href:'#peterson-selected-exercises'},'Смотреть задания выбранной страницы');
 const grid=E('div',{class:'coverage-grid',role:'group','aria-label':'Выбор страницы, от 1 до 64'});
 const ranges=compact?E('div',{class:'page-ranges',role:'group','aria-label':'Диапазон страниц'}):null;
 const rangeStatus=compact?E('p',{class:'page-range-status',role:'status'}):null;
 const previous=compact?E('button',{type:'button',onclick:()=>stepRange(-1)}):null;
 const next=compact?E('button',{type:'button',onclick:()=>stepRange(1)}):null;
 const footer=compact?E('div',{class:'page-range-footer',role:'group','aria-label':'Листать диапазоны страниц'},next,previous):null;
 const stats=compact&&isWorkbook?E('details',{class:'page-picker-statistics'},E('summary',{},'Статистика по частям'),counts,refCounts,PagingNotice()):null;
 function PagingNotice(){return E('p',{class:'muted'},'Подсчёт карточек не означает, что готовы все задания страницы. Справочные карточки не подтверждают издание 2026 года.');}
 const panel=E('details',{class:'panel coverage-panel',open:compact?null:''},
  E('summary',{},label),
  ...(compact?[ranges,rangeStatus,grid,footer,stats]:[counts,refCounts,marks,active,grid,selectedLink]));
 if(compact)panel.setAttribute('data-range-picker',book);
 let buttons=[],rangeButtons=[],renderedPart,selectedPage,shownRange=0,cursor=1,limit=WORKBOOK_PAGES;
 const span=16,rangeAt=n=>Math.floor((n-1)/span),rangeText=i=>(i*span+1)+'–'+Math.min(limit,(i+1)*span);
 const shortCount=n=>n%10===1&&n%100!==11?n+' проверенная карточка':n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?n+' проверенные карточки':n+' проверенных карточек';
 const refCount=n=>n%10===1&&n%100!==11?n+' справочная карточка 2025':n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?n+' справочные карточки 2025':n+' справочных карточек 2025';
 const info=(c,r)=>[c?shortCount(c)+' издания 2026':'пока нет проверенных карточек 2026',r?refCount(r):'нет справочных карточек 2025'].join('; ');
 function showRange(group,wanted){
  const start=group*span+1,end=Math.min(limit,start+span-1);
  shownRange=group;cursor=wanted>=start&&wanted<=end?wanted:start;
  for(let i=0;i<buttons.length;i++){
   const n=buttons[i],page=i+1;n.hidden=page<start||page>end;
   n.setAttribute('tabindex',page===cursor?'0':'-1');
  }
  for(const [i,n] of rangeButtons.entries())n.setAttribute('aria-pressed',String(i===group));
  const currentLabel='Показаны страницы '+rangeText(group)+' из '+limit;
  if(rangeStatus.textContent!==currentLabel)rangeStatus.textContent=currentLabel;
  previous.hidden=group===0;
  next.hidden=end===limit;
  if(!previous.hidden)previous.textContent='← Предыдущие страницы: '+rangeText(group-1);
  if(!next.hidden)next.textContent='Следующие страницы: '+rangeText(group+1)+' →';
  footer.hidden=previous.hidden&&next.hidden;
  grid.setAttribute('aria-label','Страницы '+rangeText(group));
 }
 function stepRange(delta){
  const group=shownRange+delta;
  if(group>=0&&group*span<limit)focus(group*span+1);
 }
 function focus(page){
  if(compact)showRange(rangeAt(page),page);
  else for(let i=0;i<buttons.length;i++)buttons[i].setAttribute('tabindex',i+1===page?'0':'-1');
  buttons[page-1]?.focus();
 }
 function draw(part){
  renderedPart=part;
  limit=isWorkbook?WORKBOOK_PAGES:Math.max(1,Math.min(999,Number(pageLimits?.[part])||1));
  buttons=Array.from({length:limit},(_,i)=>{
   const page=i+1,c=isWorkbook?coverage[part].counts[page]:0,r=isWorkbook?references[part].counts[page]:0;
   const node=E('button',{type:'button',class:'coverage-page'+(c?' coverage-ready':r?' coverage-reference':''),'aria-label':'Страница '+page+(isWorkbook?'; '+(compact?'выбрать':info(c,r)):''),tabindex:'-1'},
    E('span',{},page),isWorkbook?E('span',{class:'coverage-mark','aria-hidden':'true'},c?'✓':null,c&&r?' ':null,r?E('span',{class:'coverage-ref-mark'},'Р'):null,!c&&!r?'—':null):null);
   node.addEventListener('keydown',e=>{
    if(!compact){const target=pageMove(page,e.key);if(target!==null){e.preventDefault();focus(target)}return}
    const columns=globalThis.matchMedia?.('(max-width:560px)')?.matches?4:8;
    const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns,PageUp:-span,PageDown:span};
    const target=e.key==='Home'?shownRange*span+1:e.key==='End'?Math.min(limit,(shownRange+1)*span):Object.hasOwn(delta,e.key)?Math.min(limit,Math.max(1,page+delta[e.key])):null;
    if(target!==null){e.preventDefault();focus(target)}
   });
   node.addEventListener('click',()=>onPage(page));return node;
  });
  grid.replaceChildren(...buttons);
  if(compact){
   label.textContent='Все страницы · 1–'+limit;
   rangeButtons=Array.from({length:Math.ceil(limit/span)},(_,i)=>E('button',{type:'button','aria-label':'Страницы '+rangeText(i),onclick:()=>showRange(i,selectedPage)},rangeText(i)));
   ranges.replaceChildren(...rangeButtons);
  }
 }
 return {panel,close(){if(compact){panel.removeAttribute('open');}},update(mode,part,page){
  panel.hidden=mode!==book||!isWorkbook&&!pageLimits?.[part];if(panel.hidden)return;
  selectedPage=page;if(renderedPart!==part)draw(part);
  for(let i=0;i<buttons.length;i++){
   const sel=i+1===selectedPage,n=buttons[i];
   if(sel)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current');
   if(!compact)n.setAttribute('tabindex',sel||selectedPage>limit&&i===0?'0':'-1');
  }
  if(compact){const visible=page>limit?1:page;showRange(rangeAt(visible),visible);}
  else{
   const c=coverage[part].counts[page]??0,r=references[part].counts[page]??0;
   active.textContent='Часть '+part+' · стр. '+page+' · '+(page>limit?'выбрана через поле страницы':info(c,r)+'.');
  }
 }};
}

function topLevelExercise(value){
 const raw=typeof value==='number'&&Number.isSafeInteger(value)?String(value):typeof value==='string'?value.trim():'';
 const m=/^(?:№\s*)?([1-9]\d?)(?:\.[1-9]\d?){0,3}(?:\s*[а-яёa-z])?\s*\*?$/iu.exec(raw);
 return m?Number(m[1]):null;
}
function locatorGroups(locator,part,page){
 if(locator?.book!=='workbook'||!Array.isArray(locator.parts))return [];
 const found=locator.parts.find(p=>p?.part===part)?.page_labels?.[page];
 if(!Array.isArray(found))return [];
 const groups=new Set();
 for(const entry of found){
  if(!Array.isArray(entry)||typeof entry[1]!=='string'||!entry[1])continue;
  const label=typeof entry[0]==='string'?entry[0].trim():Number.isSafeInteger(entry[0])?String(entry[0]):'';
  if(/^[1-9]\d?$/.test(label))groups.add(Number(label));
 }
 return [...groups].sort((a,b)=>a-b);
}
export function workbookPageWorklist(locator,selection,exactEntries=[],referenceEntries=[]){
 const {book,part,page}=selection??{};
 if(book!=='workbook'||!WORKBOOK_PARTS.includes(part)||!Number.isInteger(page)||page<1||page>WORKBOOK_PAGES)return null;
 const numbers=locatorGroups(locator,part,page);
 const groups=new Map(numbers.map(n=>[n,{number:n,exact:0,reference:0}]));
 const refPath='data/reference-2025/workbook/part-'+part+'/';
 const totals={exact:0,reference:0},unmatched={exact:0,reference:0};
 for(const [kind,entries] of [['exact',exactEntries],['reference',referenceEntries]]){
  const seen=new Set();
  for(const entry of (Array.isArray(entries)?entries:[])){
   if(entry?.page!==page||seen.has(entry.id))continue;
   if(kind==='exact'&&!validIndexEntry(entry,part))continue;
   if(kind==='reference'&&(entry.reference_status!=='independently_verified'||typeof entry.id!=='string'||isLessonReferenceId(entry.id)
    ||!new RegExp('^peterson-ref2025-workbook-'+part+'-[a-z0-9-]+$').test(entry.id)||entry.path!==refPath+entry.id+'.json'))continue;
   seen.add(entry.id);totals[kind]++;
   const group=groups.get(topLevelExercise(entry.exercise));
   if(group)group[kind]++;else unmatched[kind]++;
  }
 }
 return {totals,unmatched,groups:[...groups.values()]};
}

const holdLabels=Object.freeze({
 insufficient_condition:'По доступному условию нельзя выбрать единственный ответ',
 visual_unverified:'Рисунок и его пункты ещё не сверены',
 variant_conflict:'В источниках разные варианты задания',
 options_unverified:'Варианты ответа ещё не сверены',
 plan_missing:'Часть с планом решения пока без разбора',
 response_options_partial:'Разбор не включает все варианты ответа',
 review_pending:'Разбор ещё не готов',
});
const publishedLabel=e=>{
 if(typeof e?.exercise!=='string'&&!Number.isSafeInteger(e?.exercise))return '';
 return String(e.exercise).trim().toLowerCase().replace(/^№\s*/u,'').replace(/\s+/gu,'');
};
export function knownWorkbookHolds(manifest,selection,exactEntries=[],referenceEntries=[]){
 const {book,part,page}=selection??{};
 if(book!=='workbook'||!WORKBOOK_PARTS.includes(part)||!Number.isInteger(page)||page<1||page>WORKBOOK_PAGES||manifest?.version!==1)return [];
 const rows=manifest.parts?.[part]?.[page];
 if(!Array.isArray(rows))return [];
 const exact=Array.isArray(exactEntries)?exactEntries.filter(x=>x?.page===page&&validIndexEntry(x,part)):[];
 const reference=referenceCards({version:1,books:{workbook:{[part]:referenceEntries}}},selection);
 const available={'exact-2026':new Set(exact.map(publishedLabel)),'reference-2025':new Set(reference.map(publishedLabel))};
 const trackLabels={'exact-2026':'издание 2026','reference-2025':'справочно 2025',unknown:'издание не уточнено'};
 const out=new Map(),seen=new Set();
 for(const [i,x] of rows.slice(0,20).entries()){
  if(!Array.isArray(x)||x.length!==2)continue;
  const [label,code]=x;
  if(typeof label!=='string'||!/^[1-9]\d?(?:\.[1-9]\d?){0,3}[а-яёa-z]?\*?$/iu.test(label)||typeof code!=='string'||!Object.hasOwn(holdLabels,code))continue;
  const track=manifest.tracks?.[[part,page,i].join('/')];
  const scope=typeof track==='string'&&Object.hasOwn(available,track)?track:'unknown';
  const normalized=label.toLowerCase(),seenId=normalized+'/'+scope;
  if(seen.has(seenId)||code==='review_pending'&&available[scope]?.has(normalized))continue;
  seen.add(seenId);
  const group=normalized+'/'+code;
  if(!out.has(group))out.set(group,{label,description:holdLabels[code],scopes:[]});
  out.get(group).scopes.push(scope);
 }
 return [...out.values()].map(({scopes,...entry})=>({...entry,editionLabel:scopes.map(scope=>trackLabels[scope]).join(' · ')}));
}



const CLOSURE_ISBN='978-5-09-128688-5';
const closurePart=2;
const closurePlans={
 14:{annotation:'continuesOnNextPage',rows:[
  ['1.1','1-1',4,2,['angle-first','angle-second']],
  ['1.2','1-2',12,4,['p14-qr-first','p14-qr-second','p14-qr-third','p14-qr-fourth']],
  ['1.3а','1-3a',3,1,['p14-length-work']],
  ['1.3б','1-3b',3,1,['p14-mass-work']],
  ['1.4*','1-4-star',3,3,['p14-zero-dividend','p14-zero-divisor','p14-zero-addend']],
  ['2.1','2-1',4,2,['angle-first','angle-second']],
 ]},
 9:{rows:[
  ['4','4',2,0],
  ['5','5',6,4,['comparison-a-left','comparison-a-right','comparison-b-left','comparison-b-right']],
  ['6*','6-star',3,3,['venn-a','venn-b','venn-c']],
 ]},
 18:{rows:[
  ['1а','1a',8,7,['group-by-drawing','divide-the-sum','divide-in-tens','angle-460','own-difficulty','own-goal','own-plan']],
  ['1б','1b',6,5,['divide-hundreds','divide-tens-place','divide-ones','own-place-conclusion','textbook-check-21']],
  ['2','2',6,4,['angle-first','inverse-first','angle-second','inverse-second']],
 ]},
 22:{rows:[
  ['1','1',5,0],
  ['2а','2a',6,5,['angle-371000','simplification-hypothesis','own-difficulty','own-goal','own-plan']],
  ['2б','2b',5,4,['both-terms-in-hundreds','angle-3710','own-scale-conclusion','textbook-check-25']],
  ['3а','3a',4,3,['shortened-equality','scaled-angle','checked-inverse-product']],
  ['3б','3b',4,3,['shortened-equality','scaled-angle','checked-inverse-product']],
 ]},
 19:{rows:[
  ['3','3',6,4,['angle-first','inverse-first','angle-second','inverse-second']],
  ['4а','4a',1,0],['4б','4b',1,0],['4в','4c',1,0],['4г','4d',1,0],['5*','5-star',1,0],
 ]},
 17:{rows:[
  ['4а','4a',1,0],['4б','4b',1,0],['4в','4c',1,0],['4г','4d',1,0],['5','5',1,0],['6*','6-star',4,0],
 ]},
 23:{rows:[
  ['4а','4a',3,2,['division-angle','original-multiplication']],
  ['4б','4b',3,2,['division-angle','original-multiplication']],
  ['5а','5a',2,1,['construct-add-sub-equation']],
  ['5б','5b',2,1,['construct-add-sub-equation']],
  ['6*','6-star',2,2,['lightest-animal','heaviest-animal']],
 ]},
 24:{annotation:'continuesOnNextPage',rows:[
  ['1.1','1-1',4,0],['1.2','1-2',2,1],['1.3','1-3',2,0],
  ['1.4*','1-4-star',1,0],['2.1','2-1',4,0],['2.2','2-2',2,1],
 ]},
 25:{annotation:'continuedFromPreviousPage',rows:[
  ['2.3','2-3',2,0],['2.4*','2-4-star',1,0],['3','3',6,0],['4','4',12,0],
  ['5а','5a',8,0],['5б','5b',10,0],['6*','6-star',3,0],
 ]},
};
export const canVerifyExactPageClosure=q=>q?.book==='workbook'&&q.part===closurePart&&Number.isInteger(q.page)&&Object.hasOwn(closurePlans,q.page);
const normalizeEducation=value=>{
 if(Array.isArray(value))return value.map(normalizeEducation);
 if(value!==null&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().filter(k=>k!=='audio'&&k!=='timecodes').map(k=>[k,normalizeEducation(value[k])]));
 return value;
};
export async function digestExactPageCard(card,subtle=globalThis.crypto?.subtle){
 const content=new TextEncoder().encode(JSON.stringify(normalizeEducation(card)));
 const bytes=await subtle.digest('SHA-256',content);
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}
function closurePageProof(manifest,page){
 if(manifest?.version!==1)return null;
 if(manifest.page===page)return manifest;
 if(manifest.page!==24||!Array.isArray(manifest.additionalAudits))return null;
 const matches=manifest.additionalAudits.filter(a=>a?.page===page);
 return matches.length===1?matches[0]:null;
}
export function exactClosureInputs(manifest,selection,entries){
 if(!canVerifyExactPageClosure(selection))return null;
 const page=selection.page,plan=closurePlans[page],proof=closurePageProof(manifest,page);
 if(proof?.version!==1||proof.book!=='workbook'||proof.part!==closurePart||proof.page!==page
  ||proof.year!==2026||proof.isbn!==CLOSURE_ISBN||proof.fullLeafVerified!==true||proof.independentReview!=='passed'
  ||proof.contentStatus!=='complete_printed_exercise_coverage'
  ||!['continuesOnNextPage','continuedFromPreviousPage'].every(key=>key===plan.annotation?proof[key]==='2':!Object.hasOwn(proof,key))
  ||!Array.isArray(proof.items)||proof.items.length!==plan.rows.length||!Array.isArray(entries)||entries.length!==plan.rows.length)return null;
 const inputs=[];
 for(const [display,suffix,positions,manual,manualChecks] of plan.rows){
  const id='peterson-workbook-2-'+String(page).padStart(3,'0')+'-'+suffix,path='data/workbook/part-2/'+id+'.json';
  const lines=proof.items.filter(item=>item?.cardId===id);
  const known=entries.filter(item=>item?.id===id);
  const [stamp]=lines,[indexed]=known;
  if(lines.length!==1||known.length!==1||stamp.display!==display||stamp.positions!==positions||stamp.manual!==manual
   ||typeof stamp.digest!=='string'||!/^[a-f0-9]{64}$/.test(stamp.digest)||indexed.page!==page
   ||indexed.exercise!==display||indexed.path!==path)return null;
  inputs.push({id,path,display,positions,manual,digest:stamp.digest,...(manualChecks===undefined?{}:{manualChecks})});
 }
 return inputs;
}
const workedText=value=>typeof value==='string'?value.toLowerCase().replace(/ё/g,'е').replace(/\s+/gu,''):'';
const paperLines=card=>Array.isArray(card.notebook?.lines)?card.notebook.lines.map(v=>workedText(typeof v==='string'?v:v?.text)):[];
const showStep=x=>workedText(typeof x==='string'?x:x?.operation??x?.math??x?.action);
const workedSteps=card=>Array.isArray(card.steps)?card.steps.map(showStep):[];
function workedAngle(card){
 const v=card.visualization,n=card.notebook;
 if(v?.kind!=='division'||n?.layout!=='division'||v.dividend!==n.dividend||v.divisor!==n.divisor)return false;
 const d=divisionArchetype(v.dividend,v.divisor);
 const complete=rows=>Array.isArray(rows)&&rows.length===d.rows.length&&d.rows.every((r,i)=>{
  const x=rows[i];
  return x?.current===r.partial&&x.digit===r.digit&&x.subtract===r.product&&x.remainder===r.remainder;
 });
 return d.quotient===card.answer&&v.quotient===d.quotient&&n.quotient===d.quotient&&d.remainder===0
  &&complete(v.digits)&&complete(n.digits);
}
function workedOriginalProduct(card){
 const {kind,dividend,divisor,scale}=card.visualization??{};
 if(kind!=='division'||![dividend,divisor,scale,card.answer].every(x=>Number.isSafeInteger(x)&&x>0))return false;
 const lhs=dividend*scale,rhs=divisor*scale;
 if(!Number.isSafeInteger(lhs)||!Number.isSafeInteger(rhs)||card.answer*rhs!==lhs)return false;
 const product=card.answer+'×'+rhs+'='+lhs;
 return paperLines(card).includes('проверка:'+product)&&workedSteps(card).includes(product);
}
function workedConstructedEquation(card){
 const v=card.visualization,problem=workedText(v?.problems?.[0]);
 const equation=problem.match(/^x([+−])(\d+)=(\d+)$/u);
 if(v?.kind!=='equations'||!equation||!Number.isSafeInteger(card.answer))return false;
 const [_,op,a,b]=equation;
 return Number.isSafeInteger(+a)&&Number.isSafeInteger(+b)&&card.answer+(op==='+'?+a:-a)===+b
  &&paperLines(card).includes(problem)&&workedSteps(card).includes(problem);
}
function workedEndpoint(card,heaviest){
 const raw=card.visualization?.terms;
 if(card.visualization?.kind!=='sequence'||!Array.isArray(raw)||raw.length!==4)return false;
 const terms=Array.from(raw,workedText);
 if(terms.some(x=>!/^[а-я]+$/u.test(x))||new Set(terms).size!==terms.length)return false;
 const name=terms[heaviest?terms.length-1:0],role=heaviest?'самыйтяжелый':'самыйлегкий',place=heaviest?'последним':'первым';
 const hasCriterion=criteriaOf(card.answer).map(workedText).some(x=>x.includes(role+'назван'+place)||x.includes(role+place));
 const notebook=paperLines(card);
 return hasCriterion&&notebook.includes(terms.join('<'))&&workedSteps(card).includes(terms.join('<'))
  &&notebook.some(line=>line.startsWith('ответ:')&&line.slice('ответ:'.length).split(/[,.!?;]/u).includes(name+role));
}
const expressionPairs=[
 [['42356−186×2',41984],['(42356−186)×2',84340]],
 [['320×20+180×9',8020],['320×(180+20)×9',576000]],
];
function workedComparisonSide(card,pair,side){
 const [left,right]=expressionPairs[pair],[expression,value]=[left,right][side];
 const v=card.visualization,problem=workedText(v?.problems?.[pair]);
 return v?.kind==='equations'&&problem===left[0]+'?'+right[0]&&card.answer?.[pair]==='<'
  &&paperLines(card).includes(left[1]+'<'+right[1])&&workedSteps(card).includes(expression+'='+value);
}
const vennOutcomes=[
 ['а','b∩c','вbивc','пересечениеbиc'],
 ['б','a∩b∩c','вa,вbивc','пересечениетрехкругов'],
 ['в','b∪(a∩c)','вbилиодновременновaиc','кругbцеликомобъединенсобщейчастьюaиc'],
];
function workedVennOutcome(card,index){
 const [label,formula,tableText,criterion]=vennOutcomes[index],v=card.visualization;
 const visualRow=v?.rows?.[index];
 return v?.kind==='table'&&Array.isArray(visualRow)&&visualRow[0]===label&&workedText(visualRow[1])===tableText
  &&criteriaOf(card.answer).map(workedText).some(x=>x.startsWith('впункте'+label)&&x.includes(criterion))
  &&paperLines(card).includes(label+')'+formula)&&workedSteps(card).includes(label+')'+formula);
}
// Bind each worked angle and check to its own operand pair and visible step sequence.
const checkedDivisions={
 'peterson-workbook-2-014-1-1':[[518,7],[31584,6]],
 'peterson-workbook-2-014-2-1':[[756,9],[19824,8]],
 'peterson-workbook-2-018-2':[[480,3],[24500,7]],
 'peterson-workbook-2-019-3':[[711180,9],[1952000,5]],
};
const exactDivisionPairs=(v,pairs)=>v?.kind==='division_sequence'&&Array.isArray(v.problems)&&v.problems.length===pairs.length
 &&pairs.every(([a,b],i)=>Array.isArray(v.problems[i])&&v.problems[i].length===2&&v.problems[i][0]===a&&v.problems[i][1]===b);
const shownSelfChecks=card=>{
 const list=Array.isArray(card.self_check)?card.self_check:[card.self_check];
 return list.map(x=>workedText(typeof x==='string'?x:x?.text)).filter(Boolean).slice(0,12);
};
const hasChecks=(card,...terms)=>terms.every(term=>shownSelfChecks(card).some(line=>line.includes(term)));
const hasPaper=(card,...terms)=>terms.every(term=>paperLines(card).some(line=>line.includes(term)));
const hasSteps=(card,...terms)=>terms.every(term=>workedSteps(card).some(line=>line.includes(term)));
const hasPrompt=(card,...terms)=>terms.every(term=>workedText(card.prompt_summary).includes(term));
function workedSequenceDivision(card,index,product){
 if(!Object.hasOwn(checkedDivisions,card.id))return false;
 const pairs=checkedDivisions[card.id];
 if(!exactDivisionPairs(card.visualization,pairs)||!Array.isArray(card.steps))return false;
 if(card.page===14&&!hasPrompt(card,'уголком',...pairs.map(([a,b])=>a+':'+b)))return false;
 if(card.id==='peterson-workbook-2-018-2'&&!(product?hasChecks(card,'двеотдельныепроверкиумножением'):hasChecks(card,'обаделенияуголком')))return false;
 const [a,b]=pairs[index],division=divisionArchetype(a,b),q=division.quotient;
 if(division.remainder!==0||card.answer?.[index]!==q)return false;
 const actions=card.steps.filter(s=>exactDivisionPairs(s?.visual_state,pairs)&&s.visual_state.problem_index===index).map(showStep);
 if(product){
  const check=q+'×'+b+'='+a;
  return actions.includes(check)&&paperLines(card).includes(a+':'+b+'='+q+';проверка:'+check);
 }
 const rows=division.rows.map(r=>r.partial+'−'+r.product+'='+r.remainder);
 return rows.every((r,i)=>actions[i]===r);
}
const placeDivisions=['4сот.:2=2сот.','6дес.:2=3дес.','0ед.:2=0ед.'];
function paperPlaceDivision(card,i){
 return hasChecks(card,'делениесотен,десятковиединиц')&&hasPaper(card,placeDivisions[i])&&hasSteps(card,placeDivisions[i]);
}
function paperOwnPlan(card,kind){
 const text=kind==='goal'?'цель':'план';
 if(kind!=='difficulty')return hasPrompt(card,text)&&hasChecks(card,text);
 return (hasPrompt(card,'поканепонятно')&&hasChecks(card,'поканеясен'))
  ||(hasPrompt(card,'свойвопрос')&&hasChecks(card,'вопрос')&&hasPaper(card,'поканепонятно'));
}
function paperTextbookCheck(card,page){
 // Only the workbook's direction for a learner-side check; no external book data enters the proof.
 const is21=page===21,ref=is21?'№1нас.21':'с.25';
 return hasPrompt(card,ref,'учебника','исправ')
  &&hasChecks(card,ref,'учебника','свер','исправ','карточканевоспроизводитстраницуучебника','онлайнпроверяетсятолькочастное')
  &&hasPaper(card,ref,'учебника','исправ',is21?'непроверяетсовпадение':'карточканепоказываетегостраницу');
}
function paperOriginalAngle(card,dividend,divisor){
 const v=card.visualization;
 if(v?.kind!=='division'||v.dividend!==dividend||v.divisor!==divisor||!hasPrompt(card,'уголком')
  ||(v.scale??1)!==1||divisionArchetype(dividend,divisor).quotient!==card.answer)return false;
 return dividend===460?hasPaper(card,'460:2=230'):workedAngle(card)&&hasChecks(card,'уголокначатсисходных');
}
function paperShortenedEquality(card){
 const {kind,dividend,divisor,scale}=card.visualization??{};
 if(kind!=='division'||scale!==100||![dividend,divisor,card.answer].every(x=>Number.isSafeInteger(x)&&x>0))return false;
 const a=dividend*scale,b=divisor*scale,initial=a+':'+b,reduced=dividend+':'+divisor;
 return a===b*card.answer&&hasChecks(card,'запишиупрощенноеделение','обачислауменьшеныв100раз')
  &&hasPrompt(card,initial+'=□:□=□')&&hasSteps(card,initial+'→'+reduced)&&hasPaper(card,initial+'='+reduced+'='+card.answer);
}

const p14Qr=[
 [29,9,3,2,true],[37,4,8,5,false],
 [6,7,0,6,true],[58,14,4,3,false],
];
function p14RemainderVerdict(card,i){
 const [a,b,oldQ,oldR,wasRight]=p14Qr[i],q=Math.floor(a/b),r=a%b;
 const body=String(a)+':'+b;
 const oldPair=oldQ+'(ост.'+oldR+')',provedPair=q+'(ост.'+r+')';
 const v=card.visualization,answer=card.answer?.[i],step=card.steps?.[i];
 if(v?.kind!=='equations'||v.problems?.length!==4||workedText(v.problems[i])!==body+'→'+oldPair
  ||card.input?.kind!=='quotient_remainder_list'||workedText(card.input.labels?.[i])!==body
  ||answer?.quotient!==q||answer?.remainder!==r
  ||!hasPrompt(card,body+'='+oldPair,'перепишиневерныеправильно','введиправильноечастноеиостаток')
  ||!hasChecks(card,'пометькаждуюисходнуюстроку','остатокменьшеделителя','цифровыеполяпроверяюттольковосстановленныечисла')
  ||showStep(step)!==a+'='+b+'×'+q+'+'+r||!paperLines(card).includes(body+'='+provedPair))return false;
 const prefix='вердиктыпоисходнымзаписям:';
 const verdictLines=paperLines(card).filter(s=>s.startsWith(prefix));
 if(verdictLines.length!==1)return false;
 const verdicts=verdictLines[0].slice(prefix.length).replace(/\.$/u,'').split('/');
 if(verdicts.length!==4||verdicts[i]!== (wasRight?'верно':'надоисправить'))return false;
 const why=workedText(step?.explanation),printed=a===b*oldQ+oldR&&oldR<b;
 if(printed!==wasRight)return false;
 if(wasRight)return why.includes('получилось'+a+'иостаток'+oldR)&&why.includes('записьверна');
 if(oldR>=b)return why.includes('делимоевернулось')&&why.includes('остатокслишкомбольшой');
 return why.includes('получилось'+(b*oldQ+oldR)+'иостаток'+oldR)&&why.includes('проверканевернуладелимое');
}
const p14UnitWork=[
 {problem:'24дм6см+3м8см−300мм',when:'длину',unit:'сантиметрах',prompt:'итогвведивметрахиоставшихсясантиметрах',
  lines:['24дм6см=246см;3м8см=308см;300мм=30см','246+308−30=524см','524см=5м24см'],answer:[5,24]},
 {problem:'31т20кг−7т204кг+864000г',when:'массу',unit:'килограммах',prompt:'итогвведивтоннахиоставшихсякилограммах',
  lines:['31т20кг=31020кг;7т204кг=7204кг;864000г=864кг','31020−7204+864=24680кг','24680кг=24т680кг'],answer:[24,680]},
];
function p14CommonUnits(card,i){
 const {problem,when,unit,prompt,lines,answer}=p14UnitWork[i],v=card.visualization;
 return v?.kind==='equations'&&v.problems?.length===1&&workedText(v.problems[0])===problem
  &&hasPrompt(card,problem,'выразикаждую'+when+'в'+unit,prompt)
  &&card.input?.kind==='list'&&Array.isArray(card.answer)&&card.answer.length===answer.length&&answer.every((n,j)=>card.answer[j]===n)
  &&lines.every(line=>paperLines(card).includes(line)&&workedSteps(card).includes(line));
}
const p14ZeroEquations=[
 ['x:12=0','x:12=0→x=0',['нулевоечастное','нулевоеделимое']],
 ['0:x=5','0:x=5→решенийнет',['приненулевомиксеполучилсябыноль,анепять','принулевомикседелениеневозможно']],
 ['x+0=x','x+0=x→любоеx',['добавитьноль','неменятьчисло']],
];
function p14ZeroEquation(card,i){
 const [given,outcome,explain]=p14ZeroEquations[i],v=card.visualization,step=card.steps?.[i];
 const checks=criteriaOf(card.answer).map(workedText);
 return v?.kind==='equations'&&v.problems?.length===3&&workedText(v.problems[i])===given
  &&hasPrompt(card,given,'длякаждогоотдельно','гдеипочемуxнеможетбытьнулем')
  &&checks.some(x=>x.includes('длякаждогоизтрехравенств')&&x.includes('допустимыезначения'))
  &&checks.some(x=>x.includes('запретделениянаноль'))
  &&showStep(step)===outcome&&paperLines(card)[i]===outcome
  &&explain.every(bit=>workedText(step?.explanation).includes(bit));
}

const manualCoverageChecks=Object.freeze({
 'p14-qr-first':card=>p14RemainderVerdict(card,0),
 'p14-qr-second':card=>p14RemainderVerdict(card,1),
 'p14-qr-third':card=>p14RemainderVerdict(card,2),
 'p14-qr-fourth':card=>p14RemainderVerdict(card,3),
 'p14-length-work':card=>p14CommonUnits(card,0),
 'p14-mass-work':card=>p14CommonUnits(card,1),
 'p14-zero-dividend':card=>p14ZeroEquation(card,0),
 'p14-zero-divisor':card=>p14ZeroEquation(card,1),
 'p14-zero-addend':card=>p14ZeroEquation(card,2),
 'division-angle':workedAngle,
 'original-multiplication':workedOriginalProduct,
 'construct-add-sub-equation':workedConstructedEquation,
 'lightest-animal':card=>workedEndpoint(card,false),
 'heaviest-animal':card=>workedEndpoint(card,true),
 'comparison-a-left':card=>workedComparisonSide(card,0,0),
 'comparison-a-right':card=>workedComparisonSide(card,0,1),
 'comparison-b-left':card=>workedComparisonSide(card,1,0),
 'comparison-b-right':card=>workedComparisonSide(card,1,1),
 'venn-a':card=>workedVennOutcome(card,0),
 'venn-b':card=>workedVennOutcome(card,1),
 'venn-c':card=>workedVennOutcome(card,2),
 'angle-first':card=>workedSequenceDivision(card,0,false),
 'inverse-first':card=>workedSequenceDivision(card,0,true),
 'angle-second':card=>workedSequenceDivision(card,1,false),
 'inverse-second':card=>workedSequenceDivision(card,1,true),
 'group-by-drawing':card=>hasPrompt(card,'порисункуизразрядныхгрупп')&&hasPaper(card,'4сотнии6десятковвдвуходинаковыхгруппах','2сотнии3десятка,единицнет'),
 'divide-the-sum':card=>hasPrompt(card,'делениемсуммы')&&hasPaper(card,'460=400+60','400:2+60:2=200+30')&&hasSteps(card,'400:2+60:2=200+30'),
 'divide-in-tens':card=>hasPrompt(card,'переводомвдесятки')&&hasPaper(card,'46дес.:2=23дес.')&&hasSteps(card,'46дес.:2=23дес.'),
 'angle-460':card=>paperOriginalAngle(card,460,2),
 'own-difficulty':card=>paperOwnPlan(card,'difficulty'),
 'own-goal':card=>paperOwnPlan(card,'goal'),
 'own-plan':card=>paperOwnPlan(card,'plan'),
 'divide-hundreds':card=>paperPlaceDivision(card,0),
 'divide-tens-place':card=>paperPlaceDivision(card,1),
 'divide-ones':card=>paperPlaceDivision(card,2),
 'own-place-conclusion':card=>hasChecks(card,'сформулируйвыводдосверки','нельзяпропуститьпоследнююцифручастного')&&hasPaper(card,'запишисвойвыводдосверки','нольсохраняетпозициидругихцифр'),
 'textbook-check-21':card=>paperTextbookCheck(card,21),
 'angle-371000':card=>paperOriginalAngle(card,371000,700),
 'simplification-hypothesis':card=>hasPrompt(card,'предварительныйответ','еслида,предложиспособ','поканет')&&hasChecks(card,'предварительныйответ','да»спредполагаемымспособом','поканет»спояснением')&&hasPaper(card,'допункта2б','еслинет,запиши,чтомешает'),
 'both-terms-in-hundreds':card=>hasChecks(card,'обачиславсотнях')&&hasPaper(card,'371000ед.=3710сот.;700ед.=7сот.')&&hasSteps(card,'371000ед.=3710сот.;700ед.=7сот.'),
 'angle-3710':card=>card.visualization?.scale===100&&card.visualization.dividend===3710&&card.visualization.divisor===7&&hasPrompt(card,'делениеуголком')&&workedAngle(card),
 'own-scale-conclusion':card=>hasPrompt(card,'чтоизменилосьичтоосталосьпрежним')&&hasChecks(card,'сформулируйсвойвывод','почемучастноенеменяется')&&hasPaper(card,'переходксотнямнеменяетчислогрупп'),
 'textbook-check-25':card=>paperTextbookCheck(card,25),
 'shortened-equality':paperShortenedEquality,
 'scaled-angle':card=>card.visualization?.scale===100&&hasChecks(card,'сокращеннаяпарарешенауголком')&&workedAngle(card),
 'checked-inverse-product':card=>hasChecks(card,'приобратнойпроверкеиспользованисходныйделитель')&&workedOriginalProduct(card),
});
const openOutcomeGroups=[['lightest-animal','heaviest-animal'],['venn-a','venn-b','venn-c'],['p14-zero-dividend','p14-zero-divisor','p14-zero-addend']];
// A paper position is not a digital field. The new named checks are opt-in per
// reviewed row; the two original p24 examples keep their established proof.
export function matchesExactClosureAnswerShape(card,row,{legacyWorked=false}={}){
 const {positions,manual,manualChecks}=row??{};
 if(!Number.isSafeInteger(positions)||positions<1||!Number.isSafeInteger(manual)||manual<0||manual>positions)return false;
 try{
  const fields=fieldsOf(answerShape(card.answer,card.input)),open=fields.filter(f=>f.manual).length;
  if(fields.length-open!==positions-manual)return false;
  if(manualChecks===undefined)return open===0&&(manual===0||legacyWorked===true);
  if(!Array.isArray(manualChecks)||manualChecks.length!==manual)return false;
  const checks=Array.from(manualChecks);
  if(new Set(checks).size!==manual||checks.some(key=>typeof key!=='string'||!Object.hasOwn(manualCoverageChecks,key)))return false;
  const group=openOutcomeGroups.find(set=>set.some(key=>checks.includes(key)));
  if(group){
   if(positions!==group.length||manual!==group.length||!group.every(key=>checks.includes(key))
    ||open!==1||card.answer?.type!=='open'||card.input?.kind!=='open')return false;
  }else if(open!==0)return false;
  return checks.every(key=>manualCoverageChecks[key](card));
 }catch{return false;}
}
function closureCardShape(card,row,page){
 const legacyWorked=page===24&&(row.display==='1.2'||row.display==='2.2');
 if(!matchesExactClosureAnswerShape(card,row,{legacyWorked}))return false;
 if(page===24&&row.display==='1.4*')return card.visualization?.kind==='marked_segment'&&Array.isArray(card.visualization.labels)
  &&card.visualization.labels.join(',')==='А,Б,В,Г,Д,Е'&&card.answer===15;
 if(page===25&&row.display==='2.4*')return card.visualization?.kind==='triangle_fan'
  &&card.visualization.rays===4&&card.visualization.bases===2&&card.answer===12;
 return true;
}
export async function verifyExactPageClosure(proof,selection,entries,load,{subtle=globalThis.crypto?.subtle}={}){
 const expected=exactClosureInputs(proof,selection,entries);
 if(!expected||typeof load!=='function'||!subtle)return false;
 try{
  return (await Promise.all(expected.map(async row=>{
   const card=await load(row.path);
   return isApproved(card)&&card.mode==null&&card.id===row.id&&card.book==='workbook'&&card.part===closurePart&&card.page===selection.page
    &&card.exercise===row.display&&card.edition?.year===2026&&card.edition?.isbn===CLOSURE_ISBN
    &&card.verification_status==='independently_verified'&&card.math_review_status==='independently_matched'
    &&closureCardShape(card,row,selection.page)&&await digestExactPageCard(card,subtle)===row.digest;
  }))).every(Boolean);
 }catch{return false;}
}
export function exactClosureBadge(E,page=24){
 if(!Number.isInteger(page)||!Object.hasOwn(closurePlans,page))return [];
 const notes={
  14:'Рабочая тетрадь 2026 года, часть 2, стр. 14. № 2 продолжается на стр. 15. Уголки, письменные проверки и № 1.4* сверяются самостоятельно; озвучка в эту отметку не входит.',
  9:'Рабочая тетрадь 2026 года, часть 2, стр. 9. Вычисления и ответы о закрашенных множествах сверяются по образцу. Исходные рисунки № 6* смотри в своей тетради. Озвучка в эту отметку не входит.',
  19:'Рабочая тетрадь 2026 года, часть 2, стр. 19. В разборе показаны оба деления уголком и обе проверки умножением. Записи в тетради не оцениваются автоматически. Озвучка в эту отметку не входит.',
  17:'Рабочая тетрадь 2026 года, часть 2, стр. 17. Озвучка в эту отметку не входит.',
  18:'Рабочая тетрадь 2026 года, часть 2, стр. 18. Рисунок смотри в своей тетради. Письменные действия и сверка вывода с учебником выполняются самостоятельно; страницу учебника и озвучку эта отметка не подтверждает.',
  22:'Рабочая тетрадь 2026 года, часть 2, стр. 22. Уголки, записи и сверка вывода с учебником не оцениваются автоматически. Страницу учебника и озвучку эта отметка не подтверждает.',
  23:'Рабочая тетрадь 2026 года, часть 2, стр. 23. Письменные решения и ответ на № 6* сверяются по образцу, без автоматической оценки. Озвучка в эту отметку не входит.',
  24:'Рабочая тетрадь 2026 года, часть 2, стр. 24. № 2 продолжается на стр. 25. Письменные проверки сверяются по образцу; озвучка в эту отметку не входит.',
  25:'Рабочая тетрадь 2026 года, часть 2, стр. 25. Здесь заканчивается № 2, начатый на стр. 24. Озвучка в эту отметку не входит.',
 };
 const note=notes[page];
 return [E('p',{class:'closure-badge'},'Все задания на этой странице сверены'),E('p',{class:'muted closure-note'},note)];
}

export function createWorkbookPageWorklist(E,model,holds=[],statusSlot=null){
 if(!model)return null;
 const {totals,unmatched,groups}=model;
 const missing=groups.filter(g=>g.exact===0&&g.reference===0);
 const available=groups.filter(g=>g.exact>0||g.reference>0);
 const numbers=(title,key,list)=>list.length?E('div',{class:'worklist-block'},E('h3',{},title),E('ul',{'aria-label':title,class:'worklist-numbers'},list.map(g=>E('li',{class:'worklist-'+key},'№ '+g.number,key==='available'?E('small',{},[g.exact?'2026: '+g.exact:null,g.reference?'2025: '+g.reference:null].filter(Boolean).join(' · ')):null)))):null;
 return E('section',{class:'panel worklist-panel'},E('h2',{},'Разборы по номерам'),
  statusSlot??E('p',{class:'worklist-status'},totals.exact||totals.reference?'Разборы есть. Полнота страницы не сверена.':'Разборов пока нет. Полнота страницы не сверена.'),
  E('p',{class:'worklist-totals'},E('span',{},'Карточки 2026: '+totals.exact),E('span',{},'Справочные карточки 2025: '+totals.reference)),
  holds.length?E('div',{class:'worklist-holds'},E('h3',{},'Известные пробелы в заданиях'),
   E('p',{class:'muted'},'Это не полный список. У номера может быть карточка, даже если отдельный подпункт ещё не разобран.'),
   E('ul',{'aria-label':'Известные пробелы в заданиях'},holds.map(h=>E('li',{},E('strong',{},'№ '+h.label),E('span',{},h.description,h.editionLabel?E('small',{class:'muted'},' ('+h.editionLabel+')'):null))))):null,
  groups.length?E('details',{open:groups.length<=12?'':null},E('summary',{},'Предварительный список номеров'),
   E('p',{class:'muted'},'Номера взяты из прежнего указателя и могут отличаться в твоей тетради. Карточка с совпавшим номером не означает, что разобраны все подпункты.'),
   numbers('Разборов с этим номером пока нет','missing',missing),
   numbers('Есть карточки с этим номером','available',available),
   unmatched.exact||unmatched.reference?E('p',{class:'muted'},'Не сопоставились с номерами прежнего указателя: 2026 — '+unmatched.exact+', 2025 — '+unmatched.reference+'. Доступные карточки остаются в списке заданий.'):null)
  :E('p',{class:'muted'},'В прежнем указателе нет списка номеров этой страницы. Это не значит, что заданий нет.'));
}
