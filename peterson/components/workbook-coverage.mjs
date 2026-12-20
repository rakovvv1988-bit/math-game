import {answerShape,fieldsOf} from './archetypes.mjs?v=20261220-r19';
import {isApproved} from './core.mjs?v=20261220-r19';
import {referenceCards,isLessonReferenceId} from './reference-mode.mjs?v=20261220-r19';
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
export function createWorkbookGrid({E,manifest,referenceManifest,onPage}){
 const coverage=workbookCoverage(manifest),references=referenceWorkbookCoverage(referenceManifest);
 const label=E('strong',{},'Страницы рабочей тетради');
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
 const active=E('p',{class:'coverage-current','aria-live':'polite'}),selectedLink=E('a',{href:'#peterson-selected-exercises'},'Смотреть задания выбранной страницы');
 const grid=E('div',{class:'coverage-grid',role:'group','aria-label':'Выбор страницы, от 1 до 64'});
 const panel=E('details',{class:'panel coverage-panel',open:''},E('summary',{},label),counts,refCounts,marks,active,grid,selectedLink);
 let buttons=[],renderedPart,selectedPage;
 const shortCount=n=>n%10===1&&n%100!==11?n+' проверенная карточка':n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?n+' проверенные карточки':n+' проверенных карточек';
 const refCount=n=>n%10===1&&n%100!==11?n+' справочная карточка 2025':n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?n+' справочные карточки 2025':n+' справочных карточек 2025';
 const info=(c,r)=>[c?shortCount(c)+' издания 2026':'пока нет проверенных карточек 2026',r?refCount(r):'нет справочных карточек 2025'].join('; ');
 function focus(page){for(let i=0;i<buttons.length;i++)buttons[i].setAttribute('tabindex',i+1===page?'0':'-1');buttons[page-1]?.focus()}
 function draw(part){
  renderedPart=part;buttons=Array.from({length:WORKBOOK_PAGES},(_,i)=>{
   const page=i+1,c=coverage[part].counts[page],r=references[part].counts[page];
   const node=E('button',{type:'button',class:'coverage-page'+(c?' coverage-ready':r?' coverage-reference':''),'aria-label':'Страница '+page+'; '+info(c,r),tabindex:'-1'},
    E('span',{},page),E('span',{class:'coverage-mark','aria-hidden':'true'},c?'✓':null,c&&r?' ':null,r?E('span',{class:'coverage-ref-mark'},'Р'):null,!c&&!r?'—':null));
   node.addEventListener('keydown',e=>{const target=pageMove(page,e.key);if(target!==null){e.preventDefault();focus(target)}});
   node.addEventListener('click',()=>onPage(page));return node;
  });
  grid.replaceChildren(...buttons);
 }
 return {panel,update(mode,part,page){
  panel.hidden=mode!=='workbook';if(panel.hidden)return;
  selectedPage=page;if(renderedPart!==part)draw(part);
  for(let i=0;i<buttons.length;i++){
   const sel=i+1===selectedPage,n=buttons[i];
   if(sel)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current');
   n.setAttribute('tabindex',sel||selectedPage>WORKBOOK_PAGES&&i===0?'0':'-1');
  }
  const c=coverage[part].counts[page]??0,r=references[part].counts[page]??0;
  active.textContent='Часть '+part+' · стр. '+page+' · '+(page>WORKBOOK_PAGES?'выбрана через поле страницы':info(c,r)+'.');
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
  ||proof.contentStatus!=='complete_printed_exercise_coverage'||proof[plan.annotation]!=='2'
  ||(page===24?proof.continuedFromPreviousPage!=null:proof.continuesOnNextPage!=null)
  ||!Array.isArray(proof.items)||proof.items.length!==plan.rows.length||!Array.isArray(entries)||entries.length!==plan.rows.length)return null;
 const inputs=[];
 for(const [display,suffix,positions,manual] of plan.rows){
  const id='peterson-workbook-2-'+('0'+page)+'-'+suffix,path='data/workbook/part-2/'+id+'.json';
  const lines=proof.items.filter(item=>item?.cardId===id);
  const known=entries.filter(item=>item?.id===id);
  const [stamp]=lines,[indexed]=known;
  if(lines.length!==1||known.length!==1||stamp.display!==display||stamp.positions!==positions||stamp.manual!==manual
   ||typeof stamp.digest!=='string'||!/^[a-f0-9]{64}$/.test(stamp.digest)||indexed.page!==page
   ||indexed.exercise!==display||indexed.path!==path)return null;
  inputs.push({id,path,display,positions,manual,digest:stamp.digest});
 }
 return inputs;
}
function closureCardShape(card,row,page){
 const fields=fieldsOf(answerShape(card.answer,card.input));
 if(fields.length!==row.positions-row.manual||fields.some(f=>f.manual))return false;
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
 const note=page===25?
  'Рабочая тетрадь 2026 года, часть 2, стр. 25. Здесь заканчивается № 2, начатый на стр. 24. Озвучка в эту отметку не входит.':
  'Рабочая тетрадь 2026 года, часть 2, стр. 24. № 2 продолжается на стр. 25. Письменные проверки сверяются по образцу; озвучка в эту отметку не входит.';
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
