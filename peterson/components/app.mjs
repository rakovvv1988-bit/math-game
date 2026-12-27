import {mountWrittenProducts} from './written-products.mjs?v=20261228-cells6';
import {workbookProductSet,workbookMixedColumns,renderMixedColumns,virtualWritingModel,renderVirtualWriting} from './virtual-workbook-writing.mjs?v=20261228-notebook8';
import {schoolWorkbookModel,schoolOriginalSetup,renderSchoolWorkbook,keepSchoolNotebookLine} from './school-division-workbook.mjs?v=20261221-p1';
import {createDeviceReader} from './device-reader.mjs?v=20261221-p1';
import {verifiedVirtualCard,virtualWorkbookRows,virtualWorkbookUrl,referenceVirtualUrl,inWorkbookRollout,unpagedVirtualUrl} from './virtual-workbook-data.mjs?v=20261221-p1';
import {BOOKS,DEMO,normalizeSelection,isApproved,startAttempt,updateAttempt,familyKey,readAttempts,saveAttempt,novDate} from './core.mjs?v=20261221-p1';
import {renderReferenceGeometry} from './reference-geometry-choices.mjs?v=20261221-p1';
import {renderClockDials} from './reference-clock-dials.mjs?v=20261221-p1';
import {answerShape,fieldsOf,gradeFields,criteriaOf,lessonDiagram,isDivisionDiagram,divisionExplainRows} from './archetypes.mjs?v=20261221-p1';
import {columnPracticeFor,acceptsColumnCompletion} from './column-practice-adapter.mjs?v=20261221-p1';
import {createPagePhotoPanel,scopedPhotoKey,photoScope,watchPhotoProfile} from './page-photo.mjs?v=20261221-p1';
import {WORKBOOK_PAGES,createWorkbookGrid,workbookPageWorklist,createWorkbookPageWorklist,knownWorkbookHolds,canVerifyExactPageClosure,verifyExactPageClosure,exactClosureBadge} from './workbook-coverage.mjs?v=20261221-p1';
import {REFERENCE_MODE,REFERENCE_LABEL,REFERENCE_NOTICE,isReferenceId,referenceCards,validReferenceCard,referenceCardUrl,referenceJournalKey,sourceUrl,LESSON_ONLY_LOCATOR,LESSON_ONLY_VIEW,LESSON_ONLY_LABEL,LESSON_ONLY_NOTICE,isLessonReferenceId,lessonReferenceCards,validLessonReferenceCard,lessonReferenceCardUrl,lessonReferenceCatalogUrl,lessonReferenceJournalKey,legacyReferenceLessonTarget,legacyReferenceLessonEntry} from './reference-mode.mjs?v=20261221-p1';
const main=document.getElementById('app'), params=new URLSearchParams(location.search);
const E=(tag,attrs={},...children)=>{const a=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(v==null)continue;if(k.startsWith('on'))a.addEventListener(k.slice(2),v);else if(k==='class')a.className=v;else a.setAttribute(k,String(v));}for(const c of children.flat(Infinity))if(c!=null)a.append(c instanceof Node?c:String(c));return a};
const mount=(node,...children)=>node.replaceChildren(...children.flat(Infinity).filter(x=>x!=null));
const A=(href,t,c='')=>E('a',{href,class:c},t);
const B=(t,fn,a={})=>E('button',{type:'button',onclick:fn,...a},t);
const section=(...c)=>E('section',{class:'panel'},c);
const h=(s)=>E('h2',{},s);
const P=(s,c)=>E('p',{class:c},s);
const RELEASE='20261221-p1';
const json=async path=>{const url=new URL(path,location.href);url.searchParams.set('v',RELEASE);const r=await fetch(url.href,{credentials:'same-origin',cache:'no-cache'});if(!r.ok)throw Error('fetch');return r.json()};
const index=()=>json('registry/engine-index.json').catch(()=>({books:{}}));
const referenceIndex=()=>json('registry/REFERENCE_INDEX_2025.json').catch(()=>null);
const lessonReferenceIndex=()=>json('registry/REFERENCE_LESSON_INDEX_2025.json').catch(()=>null);
const lessonProgressUrl=()=>route('progress',{mode:REFERENCE_MODE,locator:LESSON_ONLY_LOCATOR});
const workbookHolds=()=>json('registry/WORKBOOK_EXPLICIT_HOLDS.json').catch(()=>null);
const pagePreviews=()=>json('registry/PAGE_PREVIEWS.json').catch(()=>({pages:{}}));
const cardURL=id=>'lesson.html?'+new URLSearchParams({id});
const route=(view,s)=>view+'.html?'+new URLSearchParams(s);
const catalogSelection=s=>({...normalizeSelection(s),year:String(s?.year)==='2025'?'2025':'2026'});
const VIRTUAL_P27='page27.html';
const VIRTUAL_P27_FROM='virtual-p27';
const VIRTUAL_P27_CARDS=new Set(['1-1a','1-1b','1-2','1-3a','1-3b','1-4-star'].map(exercise=>'peterson-ref2025-workbook-2-027-'+exercise));
function fromVirtualP27(p,card){
 return p.getAll('mode').length===1&&p.get('mode')===REFERENCE_MODE&&
  p.getAll('id').length===1&&p.get('id')===card.id&&
  p.getAll('from').length===1&&p.get('from')===VIRTUAL_P27_FROM&&
  !['locator','book','part','page','lesson'].some(key=>p.has(key))&&
  card.mode===REFERENCE_MODE&&card.book==='workbook'&&card.part===2&&card.page===27&&VIRTUAL_P27_CARDS.has(card.id);
}
const validPath=p=>typeof p==='string'&&/^data\/(?:textbook|workbook)\/part-[123]\/[a-z0-9._-]+\.json$/.test(p)&&!p.includes('..');
function select(label,values,selected){
 const s=E('select',{name:label},values.map(([v,t])=>E('option',{value:v},t)));s.value=String(selected);return [E('label',{},label,s),s];
}
function header(k,title,sub){
 main.replaceChildren(P(k,'eyebrow'),E('h1',{},title),P(sub,'muted'));
}
function catalogByLesson(cards){
 header('Петерсон · Рабочая тетрадь 3 класса',LESSON_ONLY_LABEL,LESSON_ONLY_NOTICE);
 const parts=[...new Set(cards.map(x=>x.part))];
 const [partLabel,partSelect]=select('Часть',parts.map(p=>[p,'Часть '+p]),parts.includes(Number(params.get('part')))?Number(params.get('part')):parts[0]);
 const [lessonLabel,lessonSelect]=select('Урок',[],null);
 const list=E('div',{'aria-live':'polite'});
 function render(wanted){
  const part=Number(partSelect.value),scoped=cards.filter(x=>x.part===part);
  const lessons=[...new Set(scoped.map(x=>x.lesson))];
  const lesson=lessons.includes(wanted)?wanted:lessons[0];
  if(lesson==null)return;
  mount(lessonSelect,...lessons.map(n=>E('option',{value:n},'Урок '+n)));lessonSelect.value=String(lesson);
  history.replaceState(null,'',lessonReferenceCatalogUrl(part,lesson));
  mount(list,h('Урок '+lesson+' · печатная страница не подтверждена'),E('ul',{class:'list'},scoped.filter(x=>x.lesson===lesson).map(x=>E('li',{},A(lessonReferenceCardUrl(x.id),'Задание '+x.exercise+(x.topic?' · '+x.topic:''))))));
 }
 partSelect.addEventListener('change',()=>render(null));
 lessonSelect.addEventListener('change',()=>render(Number(lessonSelect.value)));
 const pagePicker=A('index.html?book=workbook&year=2025','‹ К выбору по страницам','button');
 partSelect.addEventListener('change',()=>pagePicker.setAttribute('href',route('index',{book:'workbook',part:partSelect.value,year:'2025'})));
 main.append(section(E('div',{class:'selectors'},partLabel,lessonLabel),list,pagePicker));
 pagePicker.setAttribute('href',route('index',{book:'workbook',part:partSelect.value,year:'2025'}));
 render(Number(params.get('lesson')));
}
async function catalog(){
 const lessonIndex=lessonReferenceIndex();
 if(params.get('view')===LESSON_ONLY_VIEW){
  const scheduled=lessonReferenceCards(await lessonIndex);
  if(scheduled.length){catalogByLesson(scheduled);return}
 }
 header('Петерсон · 3 класс','Выбери задание','Выбери год, часть и страницу. Справочный режим и издание 2026 разделены.');
 const [data,tx,wb,previews,referenceData,holds,lessonData]=await Promise.all([index(),json('registry/TEXTBOOK_LOCATOR_INDEX.json').catch(()=>null),json('registry/WORKBOOK_LOCATOR_INDEX.json').catch(()=>null),pagePreviews(),referenceIndex(),workbookHolds(),lessonIndex]), s=catalogSelection(Object.fromEntries(params));
 // Keep these internal selectors for the normalised route and legacy catalog fixtures;
 // the visible book navigation is the shared header, and the part buttons are the visible control.
 const [l,b]=select('Пособие',Object.entries(BOOKS),s.book);
 const [l2,p]=select('Часть',[[1,'Часть 1'],[2,'Часть 2'],[3,'Часть 3']],s.part);
 const n=E('input',{id:'peterson-page-number',type:'number',inputmode:'numeric',enterkeyhint:'go',min:1,step:1,required:'',value:s.page,name:'page','aria-describedby':'peterson-page-limit peterson-page-error'});
 const pageRangeHint=E('p',{id:'peterson-page-limit',class:'page-limit-hint muted'});
 const pageError=E('p',{id:'peterson-page-error',class:'page-input-error',role:'alert'});
 const shot=E('div'),worklistSlot=E('div'),lessonSlot=E('div');let currentPhoto,photoKey,closureManifest,viewVersion=0,chosen=s;
 const checkedLeaves=new Map();
 const outTitle=E('h2',{id:'peterson-selected-heading',tabindex:'-1'}),outBody=E('div');
 const out=E('section',{id:'peterson-selected-exercises',class:'panel page-results',role:'region','aria-labelledby':'peterson-selected-heading'},outTitle,outBody);
 const yearButtons=['2026','2025'].map(year=>B(year==='2026'?'Сверенные':'Для сверки',()=>chooseYear(year),{'aria-pressed':String(year===s.year)}));
 const yearDescription=E('p',{class:'catalog-year-note','aria-live':'polite'});
 const partButtons=[1,2,3].map(part=>B('Часть '+part,()=>switchSelection({...chosen,part}),{'aria-pressed':String(part===s.part)}));
 const previous=B('← Назад',()=>move(-1),{'aria-label':'Назад: предыдущая страница'}),next=B('Вперёд →',()=>move(1),{'aria-label':'Вперёд: следующая страница'});
 const position=E('p',{class:'page-position','aria-live':'polite'});
 const exactRow=(x,ref=false)=>E('li',{},E('a',{class:'exercise-row',href:ref?referenceCardUrl(x.id):cardURL(x.id)},
  E('span',{class:'exercise-number'},'№ '+x.exercise),E('span',{class:'exercise-title'},x.topic||'Разобрать задание'),
  E('span',{class:'exercise-status '+(ref?'exercise-status-reference':'exercise-status-exact')},ref?'Сверь условие':'Сверено')));
 const pageGrid=createWorkbookGrid({E,manifest:data,referenceManifest:referenceData,compact:true,onPage:page=>update({...chosen,page},{showResult:true,closeBrowser:true})});
 // Bounds of the bundled textbook locator, also used when the locator JSON is offline.
 const txFallback={1:112,2:96,3:80};
 const txLimits=Object.fromEntries([1,2,3].map(part=>{
  const labels=tx?.parts?.find(z=>+z.part===part)?.page_labels??{};
  const indexPages=(data.books?.textbook?.[part]??[]).map(x=>Number(x?.page)).filter(Number.isInteger);
  return [part,Math.max(0,...Object.keys(labels).map(Number).filter(Number.isInteger),...indexPages)||txFallback[part]];
 }));
 const textbookGrid=createWorkbookGrid({E,manifest:data,compact:true,book:'textbook',pageLimits:txLimits,onPage:page=>update({...chosen,page},{showResult:true,closeBrowser:true})});
 const box=E('form',{class:'page-picker',novalidate:''},
  E('div',{hidden:''},l,l2),
  E('div',{class:'catalog-year-control'},E('div',{class:'catalog-year-choice',role:'group','aria-label':'Вариант пособия'},yearButtons),yearDescription),
  E('div',{class:'page-part-group',role:'group','aria-label':'Часть пособия'},partButtons),
  E('div',{class:'page-controls'},
   E('div',{class:'page-stepper',role:'group','aria-label':'Листать страницы'},previous,position,next),
   E('div',{class:'page-jump'},E('label',{for:'peterson-page-number'},'Номер страницы',n),E('button',{class:'primary',type:'submit'},'Открыть'),pageRangeHint,pageError)),
  pageGrid.panel,textbookGrid.panel);
 const pageLimit=q=>q.book==='workbook'?WORKBOOK_PAGES:txLimits[q.part];
 const previousPage=q=>Math.min(pageLimit(q),q.page-1);
 function setPageError(message=''){
  n.setCustomValidity?.(message);
  if(message)n.setAttribute('aria-invalid','true');else n.removeAttribute('aria-invalid');
  pageError.textContent=message;
 }
 function switchSelection(selection){
  const q=catalogSelection(selection);
  update({...q,page:Math.min(q.page,pageLimit(q))},{closeBrowser:true});
 }
 function chooseYear(year){
  if(year!==chosen.year)update({...chosen,year});
 }
 function syncBookLinks(q){
  for(const link of document.querySelectorAll?.('a[data-section="textbook"],a[data-section="workbook"]')??[]){
   const book=link.dataset.section, target={...q,book};
   link.setAttribute('href',route('index',{...target,page:Math.min(q.page,pageLimit(target))}));
  }
  document.querySelector?.('a[data-study-local][href*="index.html"]')?.setAttribute('href',route('index',q));
 }
 function move(delta){
  const page=delta<0?previousPage(chosen):chosen.page+1;
  if(page>=1&&page<=pageLimit(chosen))update({...chosen,page},{closeBrowser:true});
 }
 function update(selection=chosen,{showResult=false,closeBrowser=false,preserveAddress=false}={}){
 const q=catalogSelection(selection);chosen=q;
 const refYear=q.year==='2025';
 const thisView=++viewVersion;
 if(!preserveAddress)history.replaceState(null,'',route('index',q));
 const limit=pageLimit(q);
 pageRangeHint.textContent='Доступные номера: 1–'+limit;
 n.setAttribute('max',String(limit));n.value=String(q.page);b.value=q.book;p.value=String(q.part);setPageError();syncBookLinks(q);
 yearButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String((i===0?'2026':'2025')===q.year)));
 yearDescription.textContent=refYear?'Подборка 2025/26 · Сверь условие со своим экземпляром.':'Подборка 2025/26 · Задания, сверенные с тетрадью.';
 partButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i+1===q.part)));
 position.textContent='Стр. '+q.page;
 const atEnd=q.page>=limit;
 previous.setAttribute('aria-disabled',String(q.page===1));next.setAttribute('aria-disabled',String(atEnd));
 previous.setAttribute('aria-label',q.page===1?'Назад: предыдущей страницы нет':'Назад: страница '+previousPage(q));
 next.setAttribute('aria-label',atEnd?'Вперёд: следующей страницы в указателе нет':'Вперёд: страница '+(q.page+1));
 pageGrid.update(q.book,q.part,q.page);textbookGrid.update(q.book,q.part,q.page);
 if(closeBrowser){pageGrid.close();textbookGrid.close();}
 const list=data.books?.[q.book]?.[q.part]??[];
 const filtered=Array.isArray(list)?list.filter(x=>x.page===q.page&&validPath(x.path)&&/^peterson-[a-z0-9-]+$/.test(x.id??'')&&!isReferenceId(x.id)):[];
 if(refYear||q.page>limit){
  currentPhoto?.dispose();currentPhoto=null;photoKey=null;shot.replaceChildren();
 }else{
  const scope=photoScope(localStorage),nextKey=scopedPhotoKey(q,scope);
  if(nextKey!==photoKey){currentPhoto?.dispose();currentPhoto=createPagePhotoPanel(q,{previews,scope,publishedPage:filtered.length>0});shot.replaceChildren(currentPhoto.panel);photoKey=nextKey}
 }
 const locator=(q.book==='textbook'?tx:wb)?.parts?.find(z=>+z.part===q.part)?.page_labels?.[q.page];
 const labels=Array.isArray(locator)?locator.map(k=>k[0]).filter(v=>typeof v==='string'||typeof v==='number').join(' · '):'';
 const virtual2026=q.book==='workbook'&&!refYear&&q.page<=limit;
 const virtualExact=virtual2026&&virtualWorkbookRows(data,q.part,q.page).length>0;
 const virtualExactActions=virtual2026?E('div',{class:'catalog-year-empty'},
  A(virtualWorkbookUrl(q.part,q.page),'Открыть виртуальную страницу · 2025/26',virtualExact?'button primary':'button'),
  A('virtual-workbook.html?shelf='+q.part,'Все виртуальные страницы','button')):null;
 const extra=referenceCards(referenceData,q),byLesson=q.book==='workbook'&&lessonReferenceCards(lessonData,{part:q.part}).length>0;
 const rows=refYear?extra:filtered,otherYear=refYear?'2026':'2025';
 const refVirtualAction=refYear&&q.book==='workbook'&&inWorkbookRollout(q.part,q.page)?
 E('div',{class:'catalog-year-empty'},A(referenceVirtualUrl(q.part,q.page),'Открыть виртуальный лист · 2025/26',extra.length?'button primary':'button')):null;
 outTitle.textContent=BOOKS[q.book]+', часть '+q.part+' · страница '+q.page;
 const yearJump=B(refYear?'Открыть сверенные задания':'Посмотреть задания для сверки',()=>chooseYear(otherYear),{class:'button catalog-year-jump'});
 const empty=refYear?(q.book==='textbook'?'Для учебника нет проверенных справочных карточек 2025.':'На этой странице пока нет заданий для сверки.'):'На этой странице пока нет сверенных заданий.';
 const virtualReady=q.book==='workbook'&&q.part===2&&q.page===27&&
  [...VIRTUAL_P27_CARDS].every(id=>extra.some(row=>row.id===id));
 const virtualLink=virtualReady&&(refYear||!filtered.length)?E('div',{class:'catalog-year-empty'},
  P('Авторская схема страницы 27. Номер и условие сверь со своим экземпляром.','muted'),
  A(VIRTUAL_P27,refYear?'Дополнительный лист занятия':'Дополнительный лист занятия',refYear?'button primary':'button')):null;
 mount(outBody,
  refYear?P(REFERENCE_NOTICE,'muted'):null,
  virtualLink,
  virtualExactActions,
  refVirtualAction,
  q.page>limit?P('Этот номер пришёл из старой ссылки. В указателе этой части есть страницы 1–'+limit+'.','muted'):
  rows.length?E('ul',{class:'exercise-list','aria-label':refYear?'Справочные задания':'Проверенные задания издания 2026'},rows.map(x=>exactRow(x,refYear))):
  E('div',{class:'catalog-year-empty'},P(empty,'muted'),yearJump),
  q.book==='textbook'&&labels?P('Справочные номера, без сверки с изданием: '+labels,'muted'):null);
 mount(lessonSlot,refYear&&byLesson?E('section',{class:'panel reference-panel'},h(LESSON_ONLY_LABEL),P('Материалы без подтверждённых страниц. Они не добавляются в сетку страниц.','muted'),A(lessonReferenceCatalogUrl(q.part),'Открыть список по урокам','button')):null);
 // The old worklist is a cross-mode inventory, not a second exercise list.
 const overview=workbookPageWorklist(wb,q,filtered,extra);
 const canCheck=!refYear&&canVerifyExactPageClosure(q)&&overview?.totals.exact>0;
 const closureStatus=canCheck?E('div',{'aria-live':'polite'}, E('p',{class:'worklist-status'},'Разборы есть. Полнота страницы не сверена.')):null;
 const worklist=createWorkbookPageWorklist(E,overview,knownWorkbookHolds(holds,q,filtered,extra),closureStatus);
 mount(worklistSlot,worklist?E('details',{class:'catalog-year-inventory',open:canCheck?'':null},E('summary',{},'Наличие карточек в обоих режимах'),worklist):null);
 if(closureStatus){
  closureManifest??=json('registry/EXACT_PAGE_CLOSURE_PUBLIC.json').catch(()=>null);
  if(!checkedLeaves.has(q.page))checkedLeaves.set(q.page,closureManifest.then(proof=>verifyExactPageClosure(proof,q,filtered,json)).catch(()=>false));
  checkedLeaves.get(q.page).then(passed=>{if(passed&&viewVersion===thisView)closureStatus.replaceChildren(...exactClosureBadge(E,q.page))});
 }
 if(showResult){outTitle.focus({preventScroll:true});outTitle.scrollIntoView?.({block:'start',behavior:'auto'});}
 }
 const readPage=()=>{
  const number=String(n.value).trim(),page=Number(number);
  return /^\d{1,3}$/.test(number)&&page>=1&&page<=pageLimit(chosen)?page:null;
 };
 box.addEventListener('submit',e=>{
  e.preventDefault();const page=readPage();
  setPageError();
  if(page===null||!n.checkValidity()){
   setPageError('Введи целый номер страницы от 1 до '+pageLimit(chosen)+'.');
   return;
  }
  update({...chosen,page},{showResult:true,closeBrowser:true});
 });
 n.addEventListener('input',()=>setPageError());
 b.addEventListener('change',()=>switchSelection({...chosen,book:b.value}));
 p.addEventListener('change',()=>switchSelection({...chosen,part:p.value}));
 main.append(E('section',{class:'panel page-picker-panel','aria-label':'Выбор части и страницы'},box),out,lessonSlot,worklistSlot,shot);
 watchPhotoProfile({storage:localStorage,onChange:()=>{currentPhoto?.dispose();currentPhoto=null;photoKey=null;shot.replaceChildren();update(chosen,{preserveAddress:true})}});
 // A missing lesson-only manifest still falls back to the ordinary canonical catalog.
 update(s,{preserveAddress:params.get('view')!==LESSON_ONLY_VIEW});
}
const VIRTUAL_WORKBOOK_MODE='2026';
const VIRTUAL_WORKBOOK_FROM='virtual-workbook';
async function readVirtualWorkbookCard(query){
 if([...query.keys()].length!==3||
  !['mode','id','from'].every(name=>query.getAll(name).length===1)||
  query.get('mode')!==VIRTUAL_WORKBOOK_MODE||query.get('from')!==VIRTUAL_WORKBOOK_FROM)return null;
 const id=query.get('id'),match=/^peterson-workbook-([123])-(\d{3})-[a-z0-9]+(?:-[a-z0-9]+)*$/.exec(id);
 if(!match)return null;
 const part=Number(match[1]),page=Number(match[2]);
 if(page<1||page>WORKBOOK_PAGES)return null;
 const manifest=await index(),entries=manifest?.books?.workbook?.[part];
 const matches=Array.isArray(entries)?entries.filter(row=>row?.id===id):[];
 if(matches.length!==1)return null;
 const row=virtualWorkbookRows(manifest,part,page).find(item=>item.id===id);
 if(!row)return null;
 try{
  const card=await json(row.path);
  return verifiedVirtualCard(card,row,part,page)?{card,href:virtualWorkbookUrl(part,page)}:null;
 }catch{return null;}
}
async function readLessonReferenceCard(entry){
 if(!entry)return null;
 try{const card=await json(entry.path);return validLessonReferenceCard(card,entry)?card:null}catch{return null}
}
async function loadCard(id,mode,locator){
 if(mode===REFERENCE_MODE&&locator===LESSON_ONLY_LOCATOR){
  if(!isLessonReferenceId(id)||params.has('page')||params.has('part')||params.has('lesson'))return null;
  return readLessonReferenceCard(lessonReferenceCards(await lessonReferenceIndex()).find(x=>x.id===id));
 }
 if(locator!==null)return null;
 if(mode===REFERENCE_MODE){
  if(!isReferenceId(id)||isLessonReferenceId(id))return null;
  if(legacyReferenceLessonTarget(id)){
   if(params.getAll('id').length!==1||params.getAll('mode').length!==1||['book','page','part','lesson'].some(k=>params.has(k)))return null;
   return readLessonReferenceCard(legacyReferenceLessonEntry(await lessonReferenceIndex(),id));
  }
  const manifest=await referenceIndex(),entry=referenceCards(manifest).find(x=>x.id===id);
  if(!entry)return null;try{const card=await json(entry.path);return validReferenceCard(card,entry)?card:null}catch{return null}
 }
 if(mode!==null||isReferenceId(id))return null;
 if(id===DEMO.id)return DEMO;
 const d=await index();for(const parts of Object.values(d.books??{}))for(const entries of Object.values(parts??{}))for(const x of(Array.isArray(entries)?entries:[]))if(x.id===id&&validPath(x.path)){
 try{const c=await json(x.path);return c.id===id&&c.mode!==REFERENCE_MODE&&isApproved(c)?c:null}catch{return null}
 }
 return null;
}
const operation=s=>typeof s==='string'?s:s?.operation??s?.math??s?.action??'';
const explanation=s=>typeof s==='string'?s:s?.explanation??s?.text??s?.narration??'';
function diagram(d,remaining=false){
 if(!d)return null;return E('div',{class:'box',role:'img','aria-label':remaining?'Четыре группы по восемь: двенадцать карандашей убрали':'Четыре группы по восемь карандашей'},Array.from({length:4},(_,i)=>E('b',{},Array.from({length:8},(_,j)=>E('i',{class:'dot'+(remaining&&i*8+j>=20?' gone':'')})))));
}
const mentorNames={max:'Макс',alisa:'Алиса'};
let voice,prefKey;
try{prefKey=familyKey(localStorage,null)+':mentor';voice=localStorage.getItem(prefKey)==='alisa'?'alisa':'max'}catch{voice='max'}
async function lesson(){
 const mode=params.get('mode'),reference=mode===REFERENCE_MODE;
 const exactSheet=mode===VIRTUAL_WORKBOOK_MODE?await readVirtualWorkbookCard(params):null;
 const c=exactSheet?.card??await loadCard(params.get('id'),mode,params.get('locator'));
 if(!c){header('Петерсон · 3 класс','Карточка недоступна',reference?'Справочный разбор не прошёл проверку или недоступен.':isReferenceId(params.get('id'))?'Для этого разбора нужна отдельная ссылка из режима решебника.':'Для этого номера пока нет подтверждённого материала.');main.append(A('index.html','Вернуться к выбору','button'));return}
 const demo=c.id===DEMO.id,lessonOnly=reference&&c.locator_mode===LESSON_ONLY_LOCATOR,s=demo?{}:{book:c.book,part:c.part,page:c.page,...(reference?{year:'2025'}:{})};
 const byline=demo?'Авторский пример':BOOKS[c.book]+' · Часть '+c.part+(lessonOnly?' · Урок '+c.lesson+' · печатная страница не подтверждена':(reference?' · Ориентир: стр. ':' · Страница ')+c.page)+' · № '+c.exercise;
 header(byline,c.topic??'Задание',demo?'Образец интерфейса. Не задание Петерсон.':reference?REFERENCE_LABEL:'Петерсон · 3 класс · 2025/26');
 if(reference)main.append(E('section',{class:'panel reference-panel'},P(lessonOnly?'Печатная страница не подтверждена. Сверь номер урока и условие со своим экземпляром.':'Совпадение с твоим экземпляром не подтверждено. Сверь условие.')));
 const key=lessonOnly?lessonReferenceJournalKey(localStorage):reference?referenceJournalKey(localStorage):familyKey(localStorage,c.id);let a=lessonOnly?{...startAttempt(c),lesson:c.lesson,locatorMode:LESSON_ONLY_LOCATOR}:startAttempt(c), last=performance.now(), step=0, practiceIndex=0, showPanel='solve', muted=false, rate=1, activeAudio=null;const recorded=()=>{
  const now=performance.now();a=updateAttempt(a,{type:'time',ms:document.hidden?0:Math.min(now-last,30000)});last=now;
  let ok=saveAttempt(localStorage,key,a);saved.textContent=ok?'Записано на этом устройстве':'Запись на этом устройстве не удалась';
 };
 const refSheetBack=reference&&!lessonOnly&&c.book==='workbook'&&inWorkbookRollout(c.part,c.page)&&
   [...params.keys()].length===3&&['mode','id','from'].every(name=>params.getAll(name).length===1)&&
   params.get('id')===c.id&&params.get('from')==='virtual-workbook-ref'&&c.mode===REFERENCE_MODE?
   referenceVirtualUrl(c.part,c.page):null;
 const unpagedSheetBack=lessonOnly&&c.part===3&&c.page===null&&Number.isInteger(c.lesson)&&
   inWorkbookRollout(3,1)&&[...params.keys()].length===4&&['mode','id','from','locator'].every(name=>params.getAll(name).length===1)&&
   params.get('id')===c.id&&params.get('from')==='virtual-workbook-lesson'&&params.get('locator')===LESSON_ONLY_LOCATOR?
   unpagedVirtualUrl(c.lesson):null;
 const sheetBack=exactSheet?.href??refSheetBack??unpagedSheetBack??(fromVirtualP27(params,c)?VIRTUAL_P27:null);
 const school=schoolWorkbookModel(c);
 const saved=P('Сохраняется на этом устройстве','muted'), top=E('div',{class:'row topbar'},A(sheetBack??(lessonOnly?lessonReferenceCatalogUrl(c.part,c.lesson):route('index',s)),sheetBack?'← К виртуальной странице':'← К выбору','button'),saved);
 const status=E('p',{'aria-live':'polite',class:'muted'},a.status),mentor=E('strong',{},mentorNames[voice]),stage=E('section',{class:'panel','aria-label':'Текущий шаг'}),actions=E('div',{class:'actions','aria-label':'Режим работы'});
 const reader=createDeviceReader(globalThis.speechSynthesis,globalThis.SpeechSynthesisUtterance);
 const sayText=E('p',{class:'muted','aria-live':'polite'});
 const speechMsg={
  starting:'Запускаем чтение голосом устройства…',playing:'Читает системный голос устройства.',done:'Чтение завершено.',
  unavailable:'Этот браузер не предоставляет системное чтение. Текст шага доступен.',
  no_voice:'Этот браузер не показал локальный русский голос. Можно открыть страницу в Safari и попробовать снова.',
  empty:'Для этого шага нет текста для чтения.',
  error:'Не удалось запустить системный голос. Попробуй ещё раз или прочитай текст шага.'
 };
 const narrationSource=()=>{
  const item=c.audio?.[voice]?.[step],path=typeof item==='string'?null:item?.path;
  return item?.approved&&typeof path==='string'&&/^audio\/[a-zA-Z0-9._\/-]+\.mp3$/.test(path)&&!path.includes('..')?path:null;
 };
 const describeAudio=()=>{sayText.textContent=muted?'Звук выключен.':narrationSource()?'Доступна запись наставника.':
  reader.available?'Записи наставника пока нет. Можно прочитать шаг системным голосом устройства.':speechMsg.unavailable};
 const narrating=active=>globalThis.KuboAmbientUI?.setNarrating('lesson',active);
 const stop=()=>{if(activeAudio){const old=activeAudio;activeAudio=null;old.pause()}reader.stop();narrating(false)};
 const play=async () => {
  stop();if(muted){describeAudio();return}
  const path=narrationSource();
  if(!path){reader.speak(c.steps?.[step],rate,k=>{narrating(k==='starting'||k==='playing');sayText.textContent=speechMsg[k]});return}
  const fail='Запись не загрузилась. Текст шага доступен.';
  try{
   const audio=new Audio(path);audio.playbackRate=rate;audio.preservesPitch=true;activeAudio=audio;
   const release=failed=>{if(activeAudio!==audio)return;activeAudio=null;narrating(false);if(failed)sayText.textContent=fail};
   audio.addEventListener('ended',()=>release(false),{once:true});
   audio.addEventListener('error',()=>release(true),{once:true});
   audio.addEventListener('abort',()=>release(true),{once:true});
   narrating(true);
   try{await audio.play();if(activeAudio===audio)sayText.textContent='Воспроизводится запись: '+mentorNames[voice]}
   catch{release(true)}
  }catch{activeAudio=null;narrating(false);sayText.textContent=fail}
 };
 const move=(v)=>{stop();showPanel=v;if(v==='explain'||v==='notebook'){a=updateAttempt(a,{type:'view'});recorded()}render()};
 const modes=[['solve','Решить самостоятельно'],['hint','Дай подсказку'],['explain','Объясни решение'],['notebook','Показать в тетради'],['practice','Закрепить тему']];
 const modeButtons=modes.map(([k,t])=>B(t,()=>move(k)));
 actions.append(...modeButtons);
 const mentorSelect=select('Наставник',Object.entries(mentorNames),voice);
 mentorSelect[1].addEventListener('change',()=>{stop();voice=mentorSelect[1].value;mentor.textContent=mentorNames[voice];try{localStorage.setItem(prefKey,voice)}catch{}if(showPanel==='explain')render()});
 const speedSelect=select('Скорость',[['0.8','0,8×'],['1','1×'],['1.2','1,2×']],rate);
 speedSelect[1].addEventListener('change',()=>{rate=+speedSelect[1].value;if(activeAudio)activeAudio.playbackRate=rate});
 const silence=B('Звук разрешён',()=>{muted=!muted;if(muted)stop();silence.textContent=muted?'Звук выключен':'Звук разрешён';silence.setAttribute('aria-pressed',String(muted));if(showPanel==='explain')render()},{'aria-pressed':'false'});
 const settings=E('div',{class:'row'},mentorSelect[0],speedSelect[0],silence);
 const showFeedback=(node,kind,txt)=>{node.dataset.kind=kind;node.textContent=txt};
 function gradedForm(answer,input,onCheck,feedback){
  const shape=answerShape(answer,input),fields=fieldsOf(shape);
  const controls=fields.map(f=>E(f.manual?'textarea':'input',{...(f.manual?{rows:3}:{type:'text',inputmode:f.label.includes('Остаток')?'numeric':'text'}),name:'reply-'+f.index,required:'',autocomplete:'off',maxlength:200}));
  const labels=controls.map((control,i)=>E('label',{},fields[i].label,control));
  return E('form',{onsubmit:e=>{e.preventDefault();const values=controls.map(c=>c.value.trim());if(values.some(x=>x===''))return;onCheck(gradeFields(shape,values),values.join(' · '));}},E('div',{class:'answer-fields'},labels),E('button',{class:'primary'},fields.some(f=>f.manual)?'Записать мой ответ':'Проверить'),feedback);
 }
 function clockPanel(raw,answers){return reference&&c.visualization?.kind==='clock_dials'?renderClockDials(raw,document,answers):null;}
 function referenceGeometryPanel(raw){
  if(!reference||!raw||raw!==c.visualization||raw.show_in_solve!==true)return null;
  if(raw.kind==='unit_table'&&c.id==='peterson-ref2025-workbook-2-004-9')return lessonDiagram(raw,0,E);
  if(raw.kind==='reference_axis_choices'&&c.id==='peterson-ref2025-workbook-2-031-1'||raw.kind==='reference_path_choices'&&c.id==='peterson-ref2025-workbook-2-045-4-star')return renderReferenceGeometry(raw,document);
  return null;
 }
 let columnPractice=null,renderVersion=0;
 function render(){
  const frame=++renderVersion;
  columnPractice?.destroy();columnPractice=null;
  modeButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(modes[i][0]===showPanel)));
  status.textContent=a.status+(a.viewed?' · смотрел разбор':'')+(a.hints?' · подсказки: '+a.hints:'');
  if(showPanel==='solve'){
   const products=workbookProductSet(c);
   if(products){const target=E('div'),solved=new Set();mount(stage,h('Реши в тетради'),P(c.prompt_summary),target);
    mountWrittenProducts(target,{...products,initialMode:'practice',onView:()=>{a=updateAttempt(a,{type:'view'});recorded();status.textContent=a.status+' · смотрел разбор';},onSolved:(i)=>{solved.add(i);if(solved.size===products.labels.length){a=updateAttempt(a,{type:'answer',correct:true,reply:products.answers.join(' · ')});recorded();status.textContent=a.status+(a.viewed?' · смотрел разбор':'')}}});return;}
   const f=E('p',{role:'status',class:'feedback'});
   const form=gradedForm(c.answer,c.input,(valid,reply)=>{a=updateAttempt(a,{type:'answer',correct:valid,reply});recorded();status.textContent=a.status+(a.viewed?' · смотрел разбор':'');showFeedback(f,valid?'good':valid===false?'bad':'',valid?'Верно!':valid===false?'Пока не совпало. Проверь вычисления или попроси подсказку.':'Ответ записан без автоматической оценки. Сверь его по критериям.');},f);
   const sc=c.self_check==null?[]:Array.isArray(c.self_check)?c.self_check:[c.self_check];
   const criteria=[...criteriaOf(c.answer),...sc.map(x=>typeof x==='string'?x:x?.text).filter(x=>typeof x==='string'&&x.trim()).slice(0,12)];
   mount(stage,h('Реши задачу'),P(c.prompt_summary??'Прочитай условие в печатной книге.'),demo?diagram(true):reference&&c.visualization?.kind==='clock_dials'&&c.visualization.show_in_solve===true?clockPanel(c.visualization,false):referenceGeometryPanel(c.visualization)??(['marked_segment','triangle_fan'].includes(c.visualization?.kind)?lessonDiagram(c.visualization,0,E):null),form,criteria.length?E('details',{},E('summary',{},'Критерии самопроверки'),E('ul',{},criteria.map(x=>E('li',{},x)))):null);
  }else if(showPanel==='hint'){
   const btn=B(a.hints?'Следующая подсказка':'Показать первую подсказку',()=>{a=updateAttempt(a,{type:'hint'});recorded();render()},{disabled:a.hints>=3?'':null});
   mount(stage,h('Дай подсказку'),P(a.hints+' из 3','muted'),a.hints?P(c.hints[a.hints-1]):P('Подсказки идут по порядку. Итоговый ответ здесь не показываем.'),btn);
  }else if(showPanel==='explain'){
   const steps=c.steps??[],s=steps[step]??'';
   describeAudio();
   const visual=s.visual_state&&typeof s.visual_state==='object'&&s.visual_state.kind?s.visual_state:c.visualization;
   const firstOriginal=step===0&&c.id==='peterson-workbook-2-026-2a'?schoolOriginalSetup(school):null;
   mount(stage,h('Объясни решение'),P('Шаг '+(step+1)+' из '+steps.length+' · '+mentor.textContent,'muted'),
    firstOriginal?P('Сначала поставь в уголок исходные числа, как требует условие. Краткий способ можно сравнить с обычной записью.','muted'):null,
    firstOriginal?lessonDiagram(firstOriginal,0,E):demo?diagram(true,step===1):clockPanel(visual,true)??referenceGeometryPanel(visual)??lessonDiagram(visual,isDivisionDiagram(visual)?divisionExplainRows(steps,step,c.visualization):step+1,E),E('strong',{class:'operation'},operation(s)),P(explanation(s),'step'),
    school?B('Школьная запись в клетках',()=>move('notebook'),{class:'button'}):null,
    E('div',{class:'row'},B('Назад',()=>{stop();step--;render()},{disabled:step===0?'':null}),B('Вперёд',()=>{stop();step++;render()},{disabled:step>=steps.length-1?'':null}),B(narrationSource()?'Слушать запись / повторить':'Прочитать системным голосом',play,{disabled:muted||!narrationSource()&&!reader.available?'':null}),B('Остановить',()=>{stop();describeAudio()},{disabled:muted||!narrationSource()&&!reader.available?'':null})),sayText);
  }else if(showPanel==='notebook'){
   const mixed=workbookMixedColumns(c);
   if(mixed){mount(stage,h('Запись в тетради'),renderMixedColumns(mixed,E));return;}
   const written=virtualWritingModel(c);
   if(written?.products||written?.stacks?.length||written?.stepProducts){mount(stage,h('Запись в тетради'),renderVirtualWriting(c,{E,revealed:true}));return;}
   const nr=c.notebook??{},not=typeof nr==='string'?nr:[nr.summary,...(nr.lines??[]).map(x=>typeof x==='string'?x:x?.text??'').filter(x=>!school||keepSchoolNotebookLine(c,x)),...(c.steps??[]).map((s,i)=>(i+1)+') '+operation(s)+'\n'+explanation(s)),nr.answer].filter(Boolean).join('\n\n');
   const figure=demo||school?null:clockPanel(c.visualization,true)??referenceGeometryPanel(c.visualization)??lessonDiagram(c.visualization,Number.MAX_SAFE_INTEGER,E);
   const divFirst=!demo&&isDivisionDiagram(c.visualization);
   mount(stage,h('Запись в тетради'),school?renderSchoolWorkbook(school,E):divFirst?figure:null,E('pre',{class:'grid'},not),divFirst?null:figure);
  }else{
   const pp=c.practice??[],index=practiceIndex,q=pp[index],f=E('p',{role:'status',class:'feedback'});
   const active=()=>showPanel==='practice'&&renderVersion===frame&&practiceIndex===index;
   const check=valid=>{
    if(!active())return;
    a=updateAttempt(a,{type:'practice',index,correct:valid});recorded();status.textContent=a.status;
    showFeedback(f,valid?'good':valid===false?'bad':'',valid?'Верно!':valid===false?'Попробуй ещё раз.':'Проверь свой ответ по критериям; автоматической оценки нет.');
   };
   const eligible=columnPracticeFor(q);
   const practiceSlot=E('div');
   if(q&&!eligible)mount(practiceSlot,gradedForm(q.answer,q.input,check,f));
   mount(stage,h('Закрепить тему'),P('Авторская тренировка, не задание из пособия.','muted'),q?E('div',{},P((index+1)+' из '+pp.length),P(q.prompt_summary??q.prompt??'Прочитай условие.'),practiceSlot,E('div',{class:'row'},B('Предыдущая',()=>{if(!active()||index===0)return;practiceIndex=index-1;render()},{disabled:index===0?'':null}),B('Следующая',()=>{if(!active()||index>=pp.length-1)return;practiceIndex=index+1;render()},{disabled:index>=pp.length-1?'':null}))):P('Тренировка ещё не готова.'));
   if(eligible){
    const target=E('div',{'aria-busy':'true'});let completed=false;
    mount(practiceSlot,E('h3',{},'Считать в столбик'),target,f);
    import('./column-practice-widget.mjs?v=20261221-p3').then(({mountColumnPractice})=>{
     if(!active())return;
     columnPractice=mountColumnPractice(target,{a:eligible.a,b:eligible.b,op:eligible.op,onComplete:result=>{
      if(!active()||completed||!acceptsColumnCompletion(eligible,result))return;
      completed=true;check(true);
     }});
     target.removeAttribute('aria-busy');
    }).catch(()=>{if(active())mount(practiceSlot,gradedForm(q.answer,q.input,check,f));});
   }

  }
 }
 const finish=B('Завершить и сохранить',()=>{stop();recorded();location.href=lessonOnly?lessonProgressUrl():'progress.html'+(demo?'?demo=1':reference?'?mode='+REFERENCE_MODE:'')},{class:'button'});
 const photoSlot=demo||reference?null:E('div');let photo;
 main.append(top,section(E('p',{class:'eyebrow'},'Наставник: ',mentor),settings,status,actions),stage);
 if(photoSlot){
  main.append(photoSlot);const previews=await pagePreviews();
  const mountPhoto=scope=>{photo?.dispose();photo=createPagePhotoPanel(s,{previews,scope,publishedPage:true});photoSlot.replaceChildren(photo.panel)};
  watchPhotoProfile({storage:localStorage,onChange:mountPhoto});mountPhoto(photoScope(localStorage));
 }
 main.append(section(finish,P('Для этой версии семейная синхронизация не подключена.','muted')));
 window.addEventListener('pagehide',()=>{stop();if(a.answers.length||a.hints||a.viewed||a.practiceCorrect.length)recorded()});
 document.addEventListener('visibilitychange',()=>{stop();last=performance.now()});render();
}
function progress(){
 header('Кубосчёт · Журнал','Мой прогресс','Время Новосибирска · данные этого устройства. Семейный журнал старого тренажёра не меняется.');
 const demo=params.get('demo')==='1',reference=!demo&&params.get('mode')===REFERENCE_MODE;
 const lessonRows=readAttempts(localStorage,lessonReferenceJournalKey(localStorage)).filter(r=>r?.locatorMode===LESSON_ONLY_LOCATOR&&r.page===null&&Number.isSafeInteger(r.lesson)&&r.lesson>=1&&r.lesson<=64&&isLessonReferenceId(r.cardId));
 const lessonOnly=reference&&params.get('locator')===LESSON_ONLY_LOCATOR&&lessonRows.length>0;
 const key=reference?referenceJournalKey(localStorage):familyKey(localStorage,demo?DEMO.id:null);
 const rows=lessonOnly?lessonRows:readAttempts(localStorage,key),hasRef=reference||readAttempts(localStorage,referenceJournalKey(localStorage)).length>0;
 const counts={};for(const r of rows)counts[r.status] = (counts[r.status]??0)+1;
 const list=rows.map(r=>E('li',{},E('strong',{},r.topic??'Задание'),E('br'),(r.book?BOOKS[r.book]+' · часть '+r.part+(lessonOnly?' · урок '+r.lesson+' · печатная страница не подтверждена':reference&&legacyReferenceLessonTarget(r.cardId)?' · прежняя привязка страницы не подтверждена':' · стр. '+r.page)+' · № '+r.exercise+' · ':''),r.status+' · '+novDate(r.t),E('br'),'Попыток: '+r.answers.length+' · первая проверка: '+(r.answers[0]?.result===true?'верно':r.answers[0]?.result===false?'неверно':'нет оценки')+' · подсказки: '+r.hints+' · разбор: '+(r.viewed?'да':'нет')+' · закрепление: '+r.practiceCorrect.length+' · активное время: '+Math.round(r.activeMs/1000)+' с'));
 main.append(section(h(demo?'Демонстрационные занятия':lessonOnly?'Справочные попытки по номеру урока':reference?'Попытки для сверки':'Занятия Петерсон'),reference?P('Этот журнал хранится только в этом браузере и не входит в прогресс по изданию 2026 года.','muted'):null,E('div',{class:'row'},A('progress.html','Задания Петерсон','button'),A('progress.html?demo=1','Авторский пример','button'),hasRef?A('progress.html?mode='+REFERENCE_MODE,'Для сверки','button'):null,lessonRows.length?A(lessonProgressUrl(),'По номеру урока','button'):null),rows.length?E('div',{},E('div',{class:'stats'},Object.entries(counts).map(([k,v])=>E('div',{class:'stat'},k+': '+v))),E('ul',{class:'list'},list)):P('Завершённых попыток пока нет.','muted'),A(lessonOnly?'index.html?view='+LESSON_ONLY_VIEW:'index.html','К заданиям','button primary')));
}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js?v=20261221-p1',{scope:'./',updateViaCache:'none'}).catch(()=>{});
const app={index:catalog,lesson,progress};Promise.resolve(app[document.body.dataset.view]()).catch(()=>{header('Кубосчёт','Не удалось открыть раздел','Попробуй ещё раз или вернись к выбору задания.');main.append(A('index.html','К выбору заданий','button'));});
