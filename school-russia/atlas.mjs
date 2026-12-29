import {RUSSIAN_NIGHT} from './school-russia-russian-night.mjs?v=20261221-night1';
import {RUSSIAN_EXTRA} from './school-russia-russian-night-extra.mjs?v=20261221-night3';
import {WORLD_NIGHT} from './school-russia-world-night.mjs?v=20261221-night2';
import {RUSSIAN_MORE} from './school-russia-russian-more.mjs?v=20261221-school6';
import {WORLD_MORE} from './school-russia-world-more.mjs?v=20261221-school6';
import {SCHOOL_SHEET_INDEX,loadSchoolSheet} from './verified-sheet-lookup.mjs?v=20261227-qa';
const VERSION='20261227-qa';
export const SUBJECTS=Object.freeze({
 ru:{name:'Русский язык',icon:'Аа',caption:'Орфография, предложения и работа с текстом.'},
 world:{name:'Окружающий мир',icon:'✦',caption:'Природа, человек и жизнь общества.'}
});
const TYPES={textbook:'Учебник',workbook:'Рабочая тетрадь'};
const YEARS=[2026,2025];
const DIARY_VOLUME='world-workbook-1';
const DIARY_NUMBERS=Object.freeze(Array.from({length:10},(_,i)=>i+2));
// Scope of the catalogued 2025 editions only. Counts do not attest page contents.
export const PAGE_SPANS_2025=Object.freeze({
 'ru-textbook-1':{size:160,unnumberedTail:160},'ru-textbook-2':{size:160,unnumberedTail:160},
 'ru-workbook-1':{size:80},'ru-workbook-2':{size:80},
 'world-textbook-1':{size:159},'world-textbook-2':{size:159},
 'world-workbook-1':{size:84,hasDiaryInsert:true},'world-workbook-2':{size:80}
});
const cleanText=(x,max)=>typeof x==='string'&&x.trim().length>0&&x.length<=max&&!/[\x00-\x09\x0B-\x1F\u202A-\u202E\u202F\u2066-\u2069]/u.test(x.replace(/\u202f/g,''));
const ordered=(a,b)=>a.localeCompare(b,'ru',{numeric:true});
export function sourceURL(raw,kind){
 try{
  const u=new URL(raw);
  if(u.protocol!=='https:'||u.port||u.username||u.password||!u.pathname.startsWith('/'))return null;
  const h=u.hostname;
  if(kind==='gdz-2025')return (['gdz.ru','www.gdz.ru'].includes(h)&&/^\/class-3\//.test(u.pathname))||
    (h==='gdzbakulin.ru'&&/^\/3-klass\/okruzhayushchij-mir\//.test(u.pathname))?u.href:null;
  if(!['prosv.ru','www.prosv.ru','media.prosv.ru','cdn.prod.yc.prosv.ru'].includes(h))return null;
  if(kind==='publisher-content-2026'&&/^\/product\//.test(u.pathname))return null;
  return u.href;
 }catch{return null;}
}
export function normalizeCatalog(raw){
 if(raw?.version!==1||raw.grade!==3||raw.programme!=='Школа России'||!Array.isArray(raw.volumes)||!Array.isArray(raw.cards))return null;
 const volumes=[], seenVolumes=new Set();
 for(const x of raw.volumes){
  if(!x||!Object.hasOwn(SUBJECTS,x.subject)||!Object.hasOwn(TYPES,x.type)||![1,2].includes(x.part)||
     x.id!==x.subject+'-'+x.type+'-'+x.part||seenVolumes.has(x.id)||!cleanText(x.author,100))continue;
  const edition=x.edition2026, isbn=edition?.isbn;
  const catalog=edition&&/^978-(?:\d+-){2,4}\d$/.test(isbn??'')?sourceURL(edition.url,'publisher'):null;
  const fallback=sourceURL(x.publisher?.url,'publisher');
  const reference2025=sourceURL(x.reference2025,'gdz-2025');
  volumes.push({id:x.id,subject:x.subject,type:x.type,part:x.part,author:x.author,
   edition2026:catalog?{isbn,url:catalog}:null,publisher:fallback,reference2025});
  seenVolumes.add(x.id);
 }
 if(volumes.length!==8)return null;
 const cards=[],seen=new Set();
 for(const x of raw.cards){
  if(!x||!seenVolumes.has(x.volume)||!YEARS.includes(x.year)||!cleanText(x.title,110)||!cleanText(x.prompt,450)||
     !cleanText(x.hint,220)||!cleanText(x.answer,520)||!Array.isArray(x.steps)||!x.steps.length||x.steps.length>6||
     x.steps.some(t=>!cleanText(t,275))||!cleanText(String(x.number??''),50)||!/[а-яё0-9]/iu.test(String(x.number)))continue;
  if(x.page!=null&&(!Number.isSafeInteger(x.page)||x.page<1||x.page>255))continue;
  const evidence=x.year===2026?'publisher-content-2026':'gdz-2025';
  const volume=volumes.find(v=>v.id===x.volume);
  if(x.evidence!==evidence||x.year===2026&&(x.page==null||!volume.edition2026||x.isbn!==volume.edition2026.isbn))continue;
  const source=sourceURL(x.source,evidence);
  if(!source)continue;
  const number=String(x.number).trim(), key=[x.volume,x.year,x.page??'',number].join('|');
  if(seen.has(key))continue;
  seen.add(key);cards.push({volume:x.volume,year:x.year,number,page:x.page??null,isbn:x.year===2026?x.isbn:null,title:x.title,prompt:x.prompt,hint:x.hint,steps:x.steps,answer:x.answer,source,evidence});
 }
 return {volumes,cards};
}
// Author practice is edition-independent and never added to the verified page index.
export function normalizePractice(raw,volumes){
 const ids=new Set(volumes.map(v=>v.id)), seen=new Set(), practice=[];
 for(const x of raw){
  if(!x||!ids.has(x.volume)||['year','page','number','source'].some(k=>Object.hasOwn(x,k))||
   !cleanText(x.title,110)||!cleanText(x.prompt,450)||!cleanText(x.hint,220)||!cleanText(x.answer,520)||
   !Array.isArray(x.steps)||!x.steps.length||x.steps.length>6||x.steps.some(t=>!cleanText(t,275)))continue;
  const key=x.volume+'|'+x.title.toLowerCase();if(seen.has(key))continue;seen.add(key);
  const a=x.surface;
  const surface=cleanText(a?.title,110)&&Array.isArray(a.cells)&&a.cells.length&&a.cells.length<=6&&
   a.cells.every(t=>cleanText(t,85))?{title:a.title,cells:a.cells}:null;
  practice.push({volume:x.volume,title:x.title,prompt:x.prompt,hint:x.hint,steps:x.steps,answer:x.answer,surface});
 }
 return practice;
}
export function pickRoute(params,catalog){
 const keys=['subject','volume','year','book','v','page','mode','isbn','insert'];
 if([...params.keys()].some(k=>!keys.includes(k))||keys.some(k=>params.getAll(k).length>1))return null;
 const vol=params.get('volume'), claimedSubject=params.get('subject'), y=params.get('year'), book=params.get('book');
 const p=params.get('page'), mode=params.get('mode'), isbn=params.get('isbn'), insert=params.get('insert');
 if(book!==null&&!Object.hasOwn(TYPES,book)||claimedSubject!==null&&!Object.hasOwn(SUBJECTS,claimedSubject)||
    y!==null&&!['2025','2026'].includes(y)||!vol&&y!==null||mode!==null&&mode!=='practice')return null;
 const volume=vol?catalog.volumes.find(x=>x.id===vol):null;
 if(params.has('volume')&&(!volume||claimedSubject&&volume.subject!==claimedSubject||book&&volume.type!==book))return null;
 if(insert!==null){
  if(insert!=='diary'||claimedSubject!=='world'||book!=='workbook'||volume?.id!==DIARY_VOLUME||y!=='2025'||mode!==null||isbn!==null||
    p!==null&&(!/^(?:[2-9]|10|11)$/.test(p)||!DIARY_NUMBERS.includes(Number(p))))return null;
  return {subject:'world',volume,year:2025,book:'workbook',page:p===null?null:Number(p),mode:null,isbn:null,insert};
 }
 // Page numbers are meaningful only with all four parts of the edition key.
 if(p!==null&&(!claimedSubject||!book||!volume||!y||mode||!/^[1-9]\d{0,2}$/.test(p)||Number(p)>255))return null;
 if(p!==null&&y==='2025'){
  const span=PAGE_SPANS_2025[volume.id];
  if(span&&(Number(p)>span.size))return null;
 }
 // Practice is deliberately independent of edition/year.
 if(mode&&(!volume||y!==null||p!==null||isbn!==null))return null;
 if(isbn!==null&&(!volume||y!=='2026'||!editions2026(catalog,volume).includes(isbn)))return null;
 if(!volume)return {subject:claimedSubject,volume:null,year:null,book,page:null,mode:null};
 const year=mode?null:y===null?availableFor(catalog,volume.id):Number(y);
 return {subject:volume.subject,volume,year,book:volume.type,page:p===null?null:Number(p),mode,isbn:year===2026?isbn??editions2026(catalog,volume)[0]??null:null};
}
export function availableFor(catalog,id){
 return YEARS.find(year=>catalog.cards.some(card=>card.volume===id&&card.year===year)||(catalog.sheets??[]).some(s=>s.volume===id&&s.year===year))??2026;
}
const el=(tag,attrs={},...children)=>{
 const node=document.createElement(tag);
 for(const [k,v] of Object.entries(attrs))if(v!=null)node.setAttribute(k,String(v));
 for(const child of children.flat(Infinity))if(child!=null)node.append(child);
 return node;
};
const P=(text,cls)=>el('p',{class:cls},text), A=(href,text,cls)=>el('a',{href,class:cls},text);
const url=parts=>'shkola-rossii.html'+(Object.keys(parts).length?'?'+new URLSearchParams(parts):'');
const button=(text,extra={})=>el('button',{type:'button',class:'sr-control button',...extra},text);
const home=()=>A(url({}),'← К предметам','sr-source');
const cover=(p={})=>el('section',{class:'panel sr-cover'},
 P('Школа России · 3 класс','sr-kicker'),el('h1',{},p.title??'Выбери предмет'),
 P(p.detail??'Учебники и рабочие тетради. Разборы добавляются после сверки издания.','muted'));
const titleOf=v=>TYPES[v.type]+' · Часть '+v.part;
const publisher=v=>v.edition2026?A(v.edition2026.url,'Карточка издателя','sr-source'):
 v.publisher?A(v.publisher,'Карточка издателя','sr-source'):null;

function disclosure(label,contents,cls){
 const disclosure=button(label,{'aria-expanded':'false'});
 const block=el('div',{class:cls,hidden:''});
 disclosure.addEventListener('click',()=>{
  const visible=disclosure.getAttribute('aria-expanded')!=='true';
  disclosure.setAttribute('aria-expanded',String(visible));block.hidden=!visible;
  if(visible)block.replaceChildren(...contents());else block.replaceChildren();
 });
 return [disclosure,block];
}
// Author-created planning tools for the current sample cards only. No page shape or
// exercise numbering is inferred, and none of these scaffolds reveals the response.
const sampleSurfaces=Object.freeze({
 'world-workbook-1|2025|1':['От наблюдения к ответу',['Явление','Одна деталь','Что запомнилось']],
 'world-workbook-1|2025|3':['Справочник',['Растения','Животные','Грибы']],
 'world-workbook-1|2025|5':['Школьный двор',['Наблюдаю','Ставлю опыт','Измеряю']],

 'ru-workbook-1|2025|1':['План ответа',['Смысл пословицы','Мой пример','Проверка записи']],
 'ru-workbook-1|2025|2':['Разложи слова по трём группам',['Устная речь','Письменная речь','Внутренняя речь']],
 'ru-workbook-1|2025|3':['Сравни три высказывания',['О чём говорится?','Какой совет даёт?','Какой вид речи?']],
 'world-textbook-1|2025|1':['План группировки',['Выбери объекты','Назови общий признак','Распредели по группам']],
 'world-textbook-1|2025|2':['Памятка для классификации',['Назови группы из учебника','Распредели три примера','Проверь, что никого не пропустил']],
 'world-textbook-1|2025|3':['Модель природной связи',['Первый обитатель','Что их связывает?','Второй обитатель']],
 'world-textbook-1|2025|4':['От примера к объяснению',['Что даёт природа?','Как это используют?','Почему это необходимо?']],
 'world-textbook-1|2025|5':['Сравни способы исследования',['Что делает исследователь?','Что получается?','В чём разница?']]
});
function sampleSurface(card){
 const model=sampleSurfaces[[card.volume,card.year,card.number].join('|')];
 return model?el('figure',{class:'study-surface'},el('figcaption',{},model[0]),
  el('ol',{class:'study-diagram'},...model[1].map(cell=>el('li',{class:'study-diagram-cell'},cell)))):null;
}
const exerciseLine=(card,i,link=false)=>el('section',{class:'sr-exercise study-sheet-exercise'},
 el('header',{class:'sr-leaf-head'},el('h3',{},'№ '+card.number+' · '+card.title)),
 P(card.prompt),sampleSurface(card),
 link?A('#sr-solution-'+i,'К разбору № '+card.number,'sr-source'):null);
const solutionLine=(card,i)=>el('section',{class:'sr-exercise sr-notebook-exercise',id:'sr-solution-'+i,tabindex:'-1'},
 el('h3',{},'№ '+card.number+' · '+card.title),
 disclosure('Подсказка к № '+card.number,()=>[P(card.hint)],'sr-steps'),
 el('ol',{class:'sr-solution-steps'},card.steps.map(x=>el('li',{},x))),
 P(card.answer,'sr-answer'),
 card.year===2026?A(card.source,'Фрагмент издателя','sr-source'):null);
const sheetHead=(h,detail,kicker)=>el('header',{class:'study-sheet-heading'},
 kicker?P(kicker,'sr-kicker'):null,el('h2',{},h),detail?P(detail,'sr-meta study-sheet-status'):null);
function virtualPage(page,items,year){
 const title='Страница '+page;
 const hint='Доступны решения отдельных заданий.';
 if(!items.length)return el('article',{class:'panel sr-panel study-sheet study-sheet--empty'},
  sheetHead(title,'Материалы этой страницы пока не опубликованы.','Издание '+year));
 return [
  el('article',{class:'panel sr-panel study-sheet sr-virtual-leaf','data-sr-page':page},
   sheetHead(title,hint,'Издание '+year),items.map((card,i)=>exerciseLine(card,i,true))),
  el('article',{class:'panel sr-panel study-sheet sr-virtual-solutions',id:'sr-solutions'},
   sheetHead('Решения','Разборы к заданиям этой страницы.','Страница '+page),items.map(solutionLine))
 ];
}
function unnumberedReference(items,year){
 if(!items.length)return null;
 return [
  el('article',{class:'panel sr-panel study-sheet sr-virtual-leaf',id:'sr-unnumbered'},
   sheetHead('Задания без номера страницы','Номера заданий известны, но не привязаны к конкретной странице.','Издание '+year),
   items.map((card,i)=>exerciseLine(card,i,true))),
  el('article',{class:'panel sr-panel study-sheet sr-virtual-solutions',id:'sr-solutions'},
   sheetHead('Решения заданий',null,'Издание '+year),items.map(solutionLine))
 ];
}
function authorPractice(items){
 if(!items.length)return null;
 const select=el('select',{id:'sr-practice-pick',class:'sr-practice-pick'},
  items.map((card,i)=>el('option',{value:i},(i+1)+'. '+card.title)));
 const previous=button('← Назад'),next=button('Дальше →');
 const body=el('div',{class:'study-worklist'});
 const position=P('','sr-meta');position.setAttribute('aria-live','polite');
 const render=()=>{
  const i=Number(select.value), card=items[i];if(!card)return;
  previous.disabled=i===0;next.disabled=i===items.length-1;
  position.textContent=(i+1)+' из '+items.length;
  body.replaceChildren(el('section',{class:'sr-exercise study-sheet-exercise'},
   el('h3',{},card.title),P(card.prompt),
   card.surface?el('figure',{class:'study-surface'},el('figcaption',{},card.surface.title),
    el('ol',{class:'study-diagram'},card.surface.cells.map(cell=>el('li',{class:'study-diagram-cell'},cell)))):null,
   disclosure('Подсказка',()=>[P(card.hint)],'sr-steps'),
   disclosure('Показать разбор',()=>[el('ol',{},card.steps.map(x=>el('li',{},x))),P(card.answer)],'sr-steps')));
 };
 const step=n=>{select.value=String(Number(select.value)+n);render()};
 select.addEventListener('change',render);
 previous.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));
 render();
 return el('article',{class:'panel sr-panel sr-paper study-sheet',id:'author-practice'},
  el('header',{class:'study-sheet-heading'},P('Свои примеры и объяснения','sr-kicker'),el('h2',{},'Авторская практика'),
   P('Тренировка по темам этой части. Упражнения не привязаны к страницам или году издания.','sr-meta study-sheet-status')),
  el('div',{class:'sr-practice-nav'},el('label',{for:'sr-practice-pick'},'Выбери тему'),select,
   el('div',{class:'sr-mode'},previous,next,position)),body);
}
export function numberedPages(items){
 return [...new Set(items.map(item=>item.page).filter(p=>Number.isSafeInteger(p)&&p>0))].sort((a,b)=>a-b);
}
const editionBase=(subject,volume,year,isbn)=>({subject,book:volume.type,volume:volume.id,year,...(isbn?{isbn}:{})});
const editionNav=(subject,volume,year,isbn,c)=>el('nav',{class:'sr-edition-nav sr-mode','aria-label':'Год издания'},
 P('Год издания','sr-kicker'),YEARS.flatMap(y=>{
  const variants=y===2026?editions2026(c,volume):[];
  return (variants.length?variants:[null]).map(i=>el('a',{href:url(editionBase(subject,volume,y,i)),class:'button',
   'aria-current':y===year&&i===isbn?'page':null,'data-sr-year':y},
   String(y)));
 }));
function editions2026(catalog,volume){
 return [...new Set([...(catalog.sheets??[]).filter(s=>s.volume===volume.id&&s.year===2026).map(s=>s.isbn),
  ...catalog.cards.filter(card=>card.volume===volume.id&&card.year===2026).map(card=>card.isbn)].filter(Boolean))];
}
function isbnOK(value){
 if(typeof value!=='string'||!/^978-(?:\d+-){2,4}\d$/.test(value))return false;
 const a=value.replace(/-/g,'');
 return a.length===13&&a.split('').reduce((sum,d,i)=>sum+Number(d)*(i%2?3:1),0)%10===0;
}
const numericTask = n => Number.isSafeInteger(n)&&n>=1&&n<=999;
const textList=(a,max,len)=>Array.isArray(a)&&a.length<=max&&a.every(x=>cleanText(x,len));
const optionalFn=x=>x===undefined||typeof x==='function';
const validSectionId=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9-]{0,40}$/.test(x);
function normalizeSheetBody(sheet,ids){
 const readingOnly=sheet.readingOnly===true, intro=sheet.introParagraphs??[];
 const reading=sheet.reading??[];
 if(!textList(intro,16,760)||!optionalFn(sheet.introIllustration)||!Array.isArray(reading)||reading.length>8)return null;
 const readingBlocks=reading.length&&typeof reading[0]==='string'?[{paragraphs:reading}]:reading;
 if(readingBlocks.some(block=>!block||block.kind!==undefined&&!['reading','rule'].includes(block.kind)||(block.title!==undefined&&!cleanText(block.title,110))||
    !textList(block.paragraphs,16,760)||!block.paragraphs.length&&!block.illustration||!optionalFn(block.illustration))||
    (readingOnly?ids.length!==0||!intro.length&&!readingBlocks.length:ids.length<1))return null;
 const ruleIntro=sheet.ruleIntro??null;
 if(ruleIntro&&(!cleanText(ruleIntro.title,110)||!textList(ruleIntro.paragraphs,8,760)||
    !optionalFn(ruleIntro.illustration)||!ruleIntro.paragraphs.length&&!ruleIntro.illustration))return null;
 const supplied=sheet.sections??[];
 if(!Array.isArray(supplied)||supplied.length>12)return null;
 const sections=[];
 const after=sheet.afterTasks??[];
 if(!Array.isArray(after)||after.length>16||after.some(x=>!x||!ids.includes(x.after)||!['summary','reading','note','rule'].includes(x.kind)||
    (x.text!==undefined&&!cleanText(x.text,1000)||x.text===undefined&&!x.paragraphs?.length&&!x.illustration)||x.title!==undefined&&!cleanText(x.title,110)||!optionalFn(x.illustration)||
    x.paragraphs!==undefined&&!textList(x.paragraphs,10,520)))return null;
 if(supplied.length){
  const readIds=supplied.flatMap(x=>x?.technicalNumbers??[]);
  if(readIds.length!==ids.length||readIds.some((n,i)=>n!==ids[i]))return null;
  const seen=new Set();
  for(const section of supplied){
   if(!section||!validSectionId(section.id)||!cleanText(section.title,110)||seen.has(section.id)||
      !Array.isArray(section.technicalNumbers)||!section.technicalNumbers.length)return null;
   const tasks=sheet.tasks.filter(t=>section.technicalNumbers.includes(t.number));
   if(tasks.some(t=>t.sectionId!==undefined&&t.sectionId!==section.id))return null;
   const labels=tasks.filter(t=>t.unnumbered!==true).map(t=>t.displayNumber??String(t.number));
   if(new Set(labels).size!==labels.length)return null;
   seen.add(section.id);
   sections.push({...section,tasks});
  }
 }else if(!readingOnly)sections.push({id:null,title:null,tasks:sheet.tasks});
 return {readingOnly,introParagraphs:intro,readingBlocks,sections,afterTasks:after,ruleIntro,hasRule:Boolean(ruleIntro||after.some(x=>x.kind==='rule')||readingBlocks.some(x=>x.kind==='rule')||sheet.tasks.some(t=>t.illustrationIsRule===true&&typeof t.illustration==='function'))};
}
export function normalizeSheets(records,volumes){
 const accepted=[],seen=new Set();
 for(const entry of records??[]){
  const s=entry?.page,v=entry?.verification,year=s?.editionYear, kind=s?.kind;
  const volume=volumes.find(vol=>vol.subject===s?.subject&&vol.type===kind&&vol.part===s?.part);
  if(!s||!v||!volume||s.year!==year||!YEARS.includes(year)||v.locatorYear!==year||
     !Number.isSafeInteger(s.page)||s.page<1||s.page>255||!cleanText(s.title,140)||
     !Array.isArray(s.tasks)||s.tasks.length>25||!Array.isArray(v.tasksOnPage))continue;
  const isbn=year===2026?s.isbn:null;
  if(year===2026&&(!isbnOK(isbn)||entry.isbnMatchedPage!==true||v.isbn&&v.isbn!==isbn))continue;
  const ids=s.tasks.map(t=>t?.number);
  if(ids.length!==v.tasksOnPage.length||new Set(ids).size!==ids.length||ids.some((n,i)=>!numericTask(n)||n!==v.tasksOnPage[i]))continue;
  const tasks=s.tasks.map(t=>({...t,items:t?.items??[],work:typeof t?.work==='string'?[t.work]:t?.work??[],steps:t?.steps??[]}));
  if(tasks.some(t=>!cleanText(t.prompt,760)||!textList(t.items,24,450)||!textList(t.work,24,520)||!textList(t.steps,18,520)||
     (!t.work.length&&!t.steps.length&&!t.workedIllustration)||!optionalFn(t.illustration)||!optionalFn(t.workedIllustration)||
     (t.unnumbered===true?t.displayNumber!==undefined&&t.displayNumber!=='':t.displayNumber!==undefined&&
      (typeof t.displayNumber!=='string'||!/^\d{1,3}[а-яa-z]?$/iu.test(t.displayNumber)))))continue;
  const body=normalizeSheetBody({...s,tasks},ids);
  if(!body||s.supplementaryOnly===true&&(!body.readingOnly||s.coverage!=='partial-reference'||!cleanText(s.coverageNote,420)))continue;
  const key=[volume.id,year,isbn??'',s.page].join('|');
  if(seen.has(key))continue;
  seen.add(key);accepted.push({...s,tasks,...body,year,volume:volume.id,isbn,replaceLegacyUnnumbered:entry.replaceLegacyUnnumbered===true});
 }
 return accepted;
}
export function normalizeDiary(raw,volumes){
 const technical=n=>n===903?203:n;
 return normalizeSheets(Object.values(raw).flatMap(d=>{
  if(d?.insert!=='diary'||d.referenceYear!==2025||d.year!==2025||d.editionYear!==2025||d.part!==1||
    d.subject!=='world'||d.kind!=='workbook'||d.volume!==1||!DIARY_NUMBERS.includes(d.diaryPage)||d.printedNumber!==d.diaryPage||
    d.personalDataMode!=='none'||!Array.isArray(d.tasks))return [];
  const tasks=d.tasks.map(t=>({...t,number:technical(t.number)}));
  const sections=(d.sections??[]).map(section=>({...section,technicalNumbers:section.technicalNumbers.map(technical)}));
  const page={...d,page:d.diaryPage,first:technical(d.first),tasks,sections};
  return [{page,verification:{locatorYear:2025,tasksOnPage:tasks.map(t=>t.number)}}];
 }),volumes);
}
function contentFor(c,volume,year,isbn){
 const selected=c.cards.filter(x=>x.volume===volume.id&&x.year===year&&(year!==2026||x.isbn===isbn));
 const sheets=(c.sheets??[]).filter(s=>s.volume===volume.id&&s.year===year&&s.isbn===isbn);
 const pageSet=new Set(sheets.map(s=>s.page));
 const replaced=new Set(sheets.filter(s=>s.replaceLegacyUnnumbered).flatMap(s=>s.tasks.map(t=>String(t.number))));
 const cards=selected.filter(x=>x.page===null?!replaced.has(x.number):!pageSet.has(x.page))
  .sort((a,b)=>(a.page??999)-(b.page??999)||ordered(a.number,b.number));
 return {cards,sheets};
}
function volumeCount(c,v){
 const years=YEARS.flatMap(y=>y===2026?editions2026(c,v).map(i=>[y,i]):[[y,null]]);
 return years.reduce((sum,[y,i])=>{const {cards,sheets}=contentFor(c,v,y,i);return sum+cards.length+sheets.reduce((n,s)=>n+s.tasks.length,0);},0);
}
function seriesLabel(y,isbn){return y===2026&&isbn?'ISBN '+isbn:'Издание '+y;}
/* SRW native worksheet controls; template positions come from the supplied question artwork. */
function srwPrepare(root){
 if(!root)return root;
 root.querySelectorAll('span[aria-label],td[aria-label],div[aria-label]').forEach(n=>{
  const label=(n.getAttribute('aria-label')||'').trim();
  if(n.children.length||n.textContent.trim()||!/^Место для (?:ответа|номера|подписи|записи|слова|числа|буквы)(?:[ .:№]|$)/iu.test(label))return;
  const field=document.createElement('input');field.type='text';field.size=1;field.autocomplete='off';field.setAttribute('aria-label',label);
  field.style.cssText='display:block;width:100%;min-width:0;box-sizing:border-box;font:inherit;color:inherit;text-align:center;background:transparent;border:0;padding:0';if(/номера|числа/.test(label))field.inputMode='numeric';
  n.append(field);
 });root.querySelectorAll('[data-srw-items] > li').forEach(li=>{
  if(li.children.length||! /_{2,}/u.test(li.textContent))return;
  const pieces=li.textContent.split(/(_{2,})/u);li.textContent='';
  for(const token of pieces){if(!/^_{2,}$/u.test(token)){li.append(token);continue;}
   const host=document.createElement('span'),field=document.createElement('input');host.style.cssText='display:inline-block;position:relative;vertical-align:baseline;max-width:100%';host.append(token);field.type='text';field.size=1;field.autocomplete='off';field.setAttribute('aria-label','Поле для записи, '+(li.parentElement?Array.from(li.parentElement.children).indexOf(li)+1:'')+' строка');field.style.cssText='position:absolute;inset:0;width:100%;height:100%;box-sizing:border-box;font:inherit;color:inherit;background:var(--paper,#fff);border:0;border-bottom:1px solid currentColor;padding:0';host.append(field);li.append(host);
  }
 });return root;
}
function srwBindPaperAnswers(root,sheet,num,solution){
 if(sheet?.subject!=='world'||sheet.kind!=='workbook'||sheet.year!==2025||sheet.insert)return;
 if(sheet.part===2&&sheet.page===7&&num===5){
  const marks=[...root.querySelectorAll('li > span[aria-label]')], key=[...solution.querySelectorAll('li > span[aria-label]')];
  if(marks.length!==9||key.length!==9||marks.some((m,j)=>m.getAttribute('aria-label')!=='Место для отметки'||m.children.length||m.textContent.trim()||key[j].textContent.trim()!==('011011010'[j]==='1'?'+':'')||m.parentElement.textContent.trim()!==key[j].parentElement.textContent.replace(/^\s*\+?\s*/u,'').trim()))return;
  marks.forEach((m,j)=>{const f=document.createElement('input');f.type='checkbox';f.dataset.srwChoice=String(Math.floor(j/3));f.dataset.srwPaperAnswer='011011010'[j]==='1'?'+':'□';f.setAttribute('aria-label',m.closest('section').querySelector('strong').textContent+': '+m.parentElement.textContent.trim());f.style.cssText='width:1.15em;height:1.15em;margin:0;vertical-align:middle;accent-color:#24599e';m.style.cssText='display:inline-block;width:1.3em;text-align:center;margin-inline-end:.4em';m.removeAttribute('aria-label');m.textContent='';m.append(f)});
  return;
 }
 const count=sheet.part===1?(sheet.page===3&&num===2?4:sheet.page===4&&num===4?6:0):0;if(!count)return srwBindExtraPaperAnswers(root,sheet,num,solution);
 const labels=count===4?'Место для ответа':'Место для номера';
 const fields=[...root.querySelectorAll('input')].filter(f=>f.getAttribute('aria-label')===labels);
 const answers=[...solution.querySelectorAll('span[aria-label]')].filter(n=>{
  const v=n.textContent.trim(),a=n.getAttribute('aria-label');
  return count===4?!!v&&a===v:/^[1-6]$/.test(v)&&a==='Номер '+v;
 }).map(n=>n.textContent.trim());
 if(fields.length!==count||answers.length!==count||new Set(answers).size!==count)return;
 fields.forEach((f,j)=>{f.dataset.srwPaperAnswer=answers[j];f.setAttribute('aria-label',labels+' '+(j+1)+' из '+count)});
}
function srwBindExtraPaperAnswers(root,sheet,num,solution){
 const key=sheet.part+':'+sheet.page+':'+num;
 if(key==='1:5:3'){
  const words=['ДОБРОТА','ЧЕСТНОСТЬ','ОТВЕТСТВЕННОСТЬ','ОТЗЫВЧИВОСТЬ'];
  const rows=[...root.querySelectorAll('div[aria-label^="Строка "]')],samples=[...solution.querySelectorAll('div[aria-label]')];
  if(rows.length!==words.length||samples.length!==words.length)return;
  for(let i=0;i<words.length;i++){
   const word=words[i],cells=[...rows[i].children],letters=[...samples[i].children];
   if(rows[i].getAttribute('aria-label')!=='Строка '+(i+1)+', '+word.length+' клеток'||samples[i].getAttribute('aria-label').toUpperCase()!==word||cells.length!==word.length||letters.length!==word.length)return;
   if(cells.some((c,j)=>c.tagName!=='SPAN'||c.children.length||c.textContent.trim()||c.getAttribute('aria-hidden')!=='true'||letters[j].textContent!==word[j]))return;
  }
  if(!document.documentElement.hasAttribute('data-srw-letter-navigation')){
   document.documentElement.setAttribute('data-srw-letter-navigation','');
   document.addEventListener('input',event=>{
    const f=event.target;
    if(event.isComposing||!f?.hasAttribute?.('data-srw-letter')||f.value.length!==1||event.inputType?.startsWith('delete'))return;
    const row=f.closest('[data-srw-letter-row]');if(!row)return;
    const cells=[...row.querySelectorAll('input[data-srw-letter]')],next=cells[cells.indexOf(f)+1];
    if(next){next.focus();next.select()}
   });
  }
  rows.forEach((row,i)=>[...row.children].forEach((cell,j)=>{
   row.setAttribute('data-srw-letter-row','');const f=document.createElement('input');cell.removeAttribute('aria-hidden');
   f.setAttribute('data-srw-letter','');f.setAttribute('autocapitalize','characters');f.type='text';f.autocomplete='off';f.size=1;f.maxLength=1;
   f.setAttribute('aria-label','Строка '+(i+1)+', буква '+(j+1)+' из '+words[i].length);
   f.style.cssText='display:block;width:100%;height:100%;min-width:0;box-sizing:border-box;font:inherit;color:inherit;text-transform:uppercase;text-align:center;background:transparent;border:0;padding:0';f.dataset.srwPaperAnswer=words[i][j];cell.append(f);
  }));return;
 }
 const specs={
  '1:8:2':{kind:'caption',label:'Место для названия',values:['Санкт-Петербург','Москва','Севастополь']},
  '1:31:1':{kind:'image',placeholder:'□',numeric:true,values:['2','4','5','1','3']},
  '1:31:2':{kind:'table',label:'Посчитай растения на рисунке учебника',rows:['Одуванчик лекарственный','Подорожник большой','Клевер красный','Всего растений','Всего видов'],values:['2','2','3','7','3'],numeric:true},
  '1:32:2':{kind:'table',label:'Приблизительные числа видов',rows:['Водоросли','Мхи','Папоротники','Хвойные','Цветковые'],values:['около 100 000','около 20 000','более 10 000','около 600','более 250 000'],prefilled:1},
  '1:53:4':{kind:'image',placeholder:'________',values:['Белый гриб','Подосиновик','Сыроежка','Подберёзовик']},
  '2:4:4':{kind:'number',label:'Место для номера',numeric:true,values:['3','1','2']},
  '2:8:1':{kind:'group',label:'Место для названия группы',values:['Предупреждающие','Запрещающие']},
  '2:9:1':{kind:'group',label:'Место для названия группы',values:['Предписывающие','Знаки особых предписаний','Знаки сервиса']}
 };
 const spec=specs[key];if(!spec)return;
 const q=(n,s)=>[...n.querySelectorAll(s)], txt=n=>n?.textContent?.trim()||'';
 const label=n=>n?.getAttribute('aria-label')||'';
 let hosts=[],worked=[],names=[],values=[];
 if(spec.kind==='table'){
  const sel='table[aria-label="'+spec.label+'"] tbody tr', cr=q(root,sel), wr=q(solution,sel);
  if(cr.length!==spec.rows.length||wr.length!==spec.rows.length)return;
  for(let i=0;i<cr.length;i++){
   const h=q(cr[i],'th[scope="row"]'),w=q(wr[i],'th[scope="row"]'),cells=q(cr[i],'td'),answers=q(wr[i],'td');
   if(h.length!==1||w.length!==1||cells.length!==1||answers.length!==1||txt(h[0])!==spec.rows[i]||txt(w[0])!==spec.rows[i]||txt(answers[0])!==spec.values[i])return;
   if(i<(spec.prefilled||0)){if(txt(cells[0])!==spec.values[i])return;continue}
   if(txt(cells[0])||cells[0].children.length)return;
   hosts.push(cells[0]);worked.push(answers[0]);names.push(spec.rows[i]);values.push(spec.values[i]);
  }
 }else{
  const csel=spec.kind==='image'?'img + strong':spec.kind==='caption'?'figure > [aria-label="'+spec.label+'"]':spec.kind==='group'?'strong[aria-label="'+spec.label+'"]':'span[aria-label="'+spec.label+'"]';
  const wsel=spec.kind==='image'?'img + strong':spec.kind==='caption'?'figure > [aria-label]':spec.kind==='group'?'strong[aria-label]':'span[aria-label^="Ответ "]';
  hosts=q(root,csel);worked=q(solution,wsel);
  if(hosts.length!==spec.values.length||worked.length!==spec.values.length)return;
  for(let i=0;i<hosts.length;i++){
   let h=hosts[i],w=worked[i],v=txt(w),target=spec.values[i];
   if(spec.kind==='image'){
    if(txt(h)!==spec.placeholder||h.children.length||h.previousElementSibling?.getAttribute('alt')!==w.previousElementSibling?.getAttribute('alt')||!h.previousElementSibling?.getAttribute('alt'))return;
    if(spec.numeric&&!v.startsWith(target+' · '))return;
    if(!spec.numeric&&v!==target)return;
    names.push('Рисунок '+(i+1));
   }else{
    const existing=q(h,'input');
    if(txt(h)||h.children.length!==existing.length||existing.length>1)return;
    if(v!==target||label(w)!==(spec.kind==='number'?'Ответ '+target:target))return;
    names.push((spec.kind==='group'?'Название группы':spec.kind==='number'?'Номер рисунка':'Название города')+' '+(i+1));
   }
   values.push(target)
  }
 }
 if(hosts.length!==values.length||!hosts.length)return;
 hosts.forEach((h,i)=>{
  let f=h.querySelector('input');if(!f){
   h.textContent='';f=document.createElement('input');f.type='text';f.size=1;f.autocomplete='off';
   f.style.cssText='display:block;width:100%;min-width:0;box-sizing:border-box;font:inherit;color:inherit;text-align:center;background:transparent;border:0;border-bottom:1px solid currentColor;padding:0';
   if(spec.kind==='group'){h.style.minWidth='min(100%, 12rem)';h.style.maxWidth='100%'}
   h.append(f)
  }
  if(spec.numeric)f.inputMode='numeric';
  f.setAttribute('aria-label',names[i]);f.dataset.srwPaperAnswer=values[i];
 });
}
function srwShowPaperAnswers(details,show){
 const task=details.closest('.srw-tools')?.parentElement;if(!task)return;
 for(const f of task.querySelectorAll('input[data-srw-paper-answer]')){
  let out=f.nextElementSibling;
  if(show&&!(out&&out.hasAttribute('data-srw-overlay'))){
   out=document.createElement('span');out.setAttribute('data-srw-overlay','');out.setAttribute('aria-label','Образец: '+f.dataset.srwPaperAnswer);
   out.style.cssText='display:block;color:inherit;text-align:center;overflow-wrap:anywhere';out.textContent=f.dataset.srwPaperAnswer;
   f.dataset.srwOldDisplay=f.style.display;f.style.display='none';f.after(out);
  }else if(!show&&out&&out.hasAttribute('data-srw-overlay')){
   out.remove();f.style.display=f.dataset.srwOldDisplay||'';delete f.dataset.srwOldDisplay;
  }
 }
}
function getWorldWorkbookHint(sheet,num,leaf){
 if(sheet?.subject!=='world'||sheet.kind!=='workbook'||sheet.year!==2025||sheet.insert||!leaf?.querySelectorAll||!Array.isArray(sheet.tasks))return '';
 const rules={
 "1:3:2": [
  "Рассмотри четыре условных рисунка. По ним подпиши царства живой природы в схеме.",
  4,
  "На каждой картинке найди живое существо. Подумай, как называется вся его группа, а не только оно само."
 ],
 "1:4:4": [
  "К каждой фразе о природе подбери номер подходящей иллюстрации.",
  6,
  "Прочитай одну фразу и представь её как картинку. Найди рисунок с таким же смыслом и впиши его номер."
 ],
 "1:5:3": [
  "Найди в учебнике примеры лучших человеческих качеств, запиши их по буквам в клетках и объясни каждое качество устно.",
  43,
  "Вспомни поступок, которым можно гордиться. Как назвать качество человека, который так поступил? Проверь, поместится ли слово в строке."
 ],
 "1:8:2": [
  "Подпиши города под изображениями их гербов.",
  3,
  "Выбери один герб и найди на нём заметную деталь. Сравни её с гербами в учебнике: что изображено так же?"
 ],
 "1:31:1": [
  "Пронумеруй пять рисунков папы Серёжи и Нади по списку групп.",
  5,
  "Выбери один рисунок. Найди в списке группу, к которой относится то, что на нём изображено, и перенеси её номер под рисунок."
 ],
 "1:31:2": [
  "Начните командную работу по учебнику и рабочей тетради.",
  5,
  "Считай на рисунке сначала только растения одного вида. Когда дойдёшь до итогов, помни: число растений и число разных видов могут отличаться."
 ],
 "1:32:2": [
  "Продолжите командную работу: подсчёт видов и наблюдения за растениями.",
  4,
  "Найди в учебнике число для одной группы растений. Перенеси его вместе со словом, которое показывает, точное это число или примерное."
 ],
 "1:53:4": [
  "Узнай грибы на четырёх изображениях и подпиши их названия.",
  4,
  "Сравни рисунок с изображением в атласе. Смотри не только на цвет шляпки: похожи ли её форма и ножка?"
 ],
 "2:4:4": [
  "Пронумеруй три рисунка: 1 — пожар, 2 — авария водопровода, 3 — утечка газа.",
  3,
  "Сначала скажи своими словами, что случилось на рисунке. Потом найди эту ситуацию в условии и возьми её номер."
 ],
 "2:7:5": [
  "Выбери правильные действия пассажира в порту и в самолёте. В тетради отметь их знаком «+».",
  9,
  "Представь себя пассажиром. Для каждого варианта спроси: «Это безопасно для меня и для людей рядом?» В группе может быть больше одной отметки."
 ],
 "2:8:1": [
  "Дорожные знаки, начало задания на развороте 8–9. Подбери и вырежи из приложения знаки для рядов а–б, подпиши группы. Приклей знаки после проверки учителем.",
  2,
  "Сравни форму, цвет и смысл знаков в одном ряду. О чём они сообщают водителю?"
 ],
 "2:9:1": [
  "Продолжение задания № 1 с предыдущей страницы. Подбери знаки для рядов в–д и подпиши их группы.",
  3,
  "Разбери один ряд за раз: что объединяет знаки по смыслу? Найди в учебнике название группы, которое подходит ко всему ряду."
 ]
};
 const rule=rules[[sheet.part,sheet.page,num].join(':')],task=sheet.tasks.find(t=>t.number===num);
 return rule&&task?.prompt===rule[0]&&leaf.querySelectorAll('input[data-srw-paper-answer]').length===rule[1]?rule[2]:'';
}

function srwAddHint(tools,hint){
 if(!hint)return;
 const box=document.createElement('details'),label=document.createElement('summary'),body=document.createElement('p');
 box.setAttribute('data-srw-hint','');label.textContent='Подсказать решение';body.textContent=hint;
 box.append(label,body);tools.lastElementChild.before(box);
}
function srwTools(i,solution,hasField,hint){
 const sec=document.createElement('div');sec.className='srw-tools';sec.innerHTML='<details><summary>Решить самому</summary>'+(hasField?'<p>Заполни поля прямо в задании.</p>':'<label>Мой черновик<textarea aria-label="Мой черновик" rows="2" style="display:block;width:100%;box-sizing:border-box;font:inherit"></textarea></label>')+'</details><details data-srw-solution><summary>Подробнее разобрать решение</summary></details>';
 const template=document.createElement('template');template.content.append(solution);sec.lastElementChild.append(template);srwAddHint(sec,hint);return sec;
}
function srwButton(){
 const b=document.createElement('button');b.type='button';b.className='button sr-control';b.textContent='Показать решение';b.setAttribute('aria-expanded','false');b.setAttribute('data-srw-all','');return b;
}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-srw-all]');if(!b)return;const s=b.closest('[data-srw-page]');if(!s)return;const show=b.getAttribute('aria-expanded')!=='true';for(const d of s.querySelectorAll('[data-srw-solution]'))d.open=show;b.setAttribute('aria-expanded',String(show));b.textContent=show?'Скрыть решение':'Показать решение';});
document.addEventListener('toggle',e=>{const d=e.target;if(!d.matches?.('[data-srw-solution]'))return;const s=d.closest('[data-srw-page]'),b=s?.querySelector('[data-srw-all]');if(!b)return;srwShowPaperAnswers(d,d.open);const tpl=d.querySelector('template');if(d.open&&tpl){d.append(tpl.content.cloneNode(true));tpl.remove();}const all=[...s.querySelectorAll('[data-srw-solution]')].every(x=>x.open);b.setAttribute('aria-expanded',String(all));b.textContent=all?'Скрыть решение':'Показать решение';},true);

function checkedSheet(sheet,base,available){
 const {year,isbn,page}=sheet;
 const diary=sheet.insert==='diary';
 const pageTitle=(diary?'Страница дневника ':'Страница ')+page;
 const sub=sheet.coverage==='partial-reference'?(sheet.readingOnly?'Доступна часть учебного материала.':'Доступны решения отдельных заданий.'):null;
 const heading=el('header',{class:'study-sheet-heading'},P(seriesLabel(year,isbn),'sr-kicker'),
  el('h2',{},pageTitle),P(sheet.title,'sr-topic-label'),
  cleanText(sheet.lessonLabel,140)?P(sheet.lessonLabel,'sr-lesson-label'):null,
  sheet.supplementaryOnly===true?P('Служебная страница · без заданий','sr-meta'):null,
  sub?P(sub,'sr-meta study-sheet-status'):null);
 const notesAfter=n=>sheet.afterTasks.filter(note=>note.after===n).map(note=>el('aside',{class:'sr-reading-block sr-reading-'+note.kind},
  P(note.title??({summary:'Главное',reading:'Для чтения',note:'Примечание',rule:'Правило'}[note.kind]),'sr-reading-title'),
  note.illustrationBeforeText===true?note.illustration?.(el):null,
  note.paragraphs?.length?(note.kind==='rule'?el('ol',{class:'sr-rule-points'},note.paragraphs.map(p=>el('li',{},p))):note.paragraphs.map(p=>P(p))):note.text?P(note.text):null,
  note.illustrationBeforeText!==true?note.illustration?.(el):null));
 const taskTitle=t=>t.unnumbered===true?null:'№ '+(t.displayNumber??t.number);
 const srw=sheet.kind==='workbook'&&!diary;
 const taskLine=(t,grouped)=>{const leaf=el('section',{class:'sr-exercise study-sheet-exercise'},
  taskTitle(t)?el(grouped?'h4':'h3',{},taskTitle(t)):null,P(t.prompt),
  t.items.length?el('ul',srw?{'data-srw-items':''}:{},t.items.map(x=>el('li',{},x))):null,
  t.illustrationIsRule===true&&t.illustration?el('aside',{class:'sr-reading-block sr-reading-rule','aria-label':'Правило внутри задания'},t.illustration(el)):t.illustration?.(el));
  if(srw){srwPrepare(leaf);const solution=taskSolution(t,grouped);srwBindPaperAnswers(leaf,sheet,t.number,solution); leaf.append(srwTools(t.number,solution,!!leaf.querySelector("input"),getWorldWorkbookHint(sheet,t.number,leaf)));}return leaf};
 const taskSolution=(t,grouped)=>el('section',{class:'sr-exercise sr-notebook-exercise',id:'sr-solution-'+sheet.tasks.indexOf(t),tabindex:'-1'},
  el(grouped?'h4':'h3',{},taskTitle(t)??'Разбор: '+t.prompt),t.workedIllustration?.(el),
  t.steps.length?el('ol',{class:'sr-solution-steps'},t.steps.map(x=>el('li',{},x))):null,
  t.work.length?el('div',{class:'sr-answer'},t.work.map(x=>P(x))):null);
 const part=(section,solutions)=>section.title?
  el('section',{class:'sr-printed-section','data-sr-section':section.id},
   el('h3',{},section.title),section.choice&&!solutions?P('Выбери одно задание.','sr-meta'):null,
   section.tasks.flatMap(t=>solutions?[taskSolution(t,true)]:[taskLine(t,true),...notesAfter(t.number)])):
  section.tasks.flatMap(t=>solutions?[taskSolution(t,false)]:[taskLine(t,false),...notesAfter(t.number)]);
 const reading=sheet.readingBlocks.map(block=>el('section',{class:block.kind==='rule'?'sr-reading-block sr-reading-rule':'sr-textbook-intro'},
  block.title||block.kind==='rule'?el('h3',{},block.title??'Правило'):null,
  block.illustrationBeforeText===true?block.illustration?.(el):null,block.paragraphs.map(t=>P(t)),
  block.illustrationBeforeText===true?null:block.illustration?.(el)));
 const introArt=sheet.introIllustration?.(el);
 const introRule=sheet.ruleIntro?el('aside',{class:'sr-reading-block sr-reading-rule'},
  P(sheet.ruleIntro.title,'sr-reading-title'),sheet.ruleIntro.paragraphs.map(t=>P(t)),sheet.ruleIntro.illustration?.(el)):null;
 const book=el('article',{class:'panel sr-panel study-sheet sr-virtual-leaf','data-sr-page':page},heading,
  sheet.introIllustrationBeforeText===true?introArt:null,
  sheet.introParagraphs.length?el('div',{class:'sr-textbook-intro'},sheet.introParagraphs.map(t=>P(t))):null,
  introRule,sheet.introIllustrationBeforeText===true?null:introArt,reading,sheet.sections.flatMap(section=>part(section,false)));
 const nextTask=sheet.tasks.find(t=>Number.isSafeInteger(t.continuedOn)&&t.continuedOn!==page&&available.has(t.continuedOn));
 const next=nextTask?{page:nextTask.continuedOn,label:'Продолжение'+(taskTitle(nextTask)?' задания '+taskTitle(nextTask):'')+' на стр. '+nextTask.continuedOn}:null;
 const links=[sheet.continuationOf,sheet.companionOf,sheet.continuedOn,next].filter((link,i,all)=>link&&Number.isSafeInteger(link.page)&&
  link.page!==page&&available.has(link.page)&&all.findIndex(x=>x?.page===link.page)===i);
 const jump=links.length?el('nav',{class:'sr-page-actions','aria-label':'Связанные страницы'},
  links.map(link=>A(url({...base,page:link.page}),cleanText(link.label,110)?link.label:'К странице '+link.page,'button sr-continuation-jump'))):null;
 if(sheet.readingOnly)return [book,jump];
 if(srw){book.setAttribute('data-srw-page','');heading.after(srwButton());return [book,jump];}
 const index=el('nav',{class:'sr-mode','aria-label':'Номера разборов'},
  sheet.sections.flatMap(section=>section.tasks.map(t=>A('#sr-solution-'+sheet.tasks.indexOf(t),
   (section.title?section.title+': ':'')+(taskTitle(t)??'Разбор «'+t.prompt.split(/[.!?]/)[0]+'»'),'sr-source'))));
 return [book,jump,A('#sr-solutions','К решениям на этой странице','button sr-solutions-jump'),
  el('article',{class:'panel sr-panel study-sheet sr-virtual-solutions',id:'sr-solutions'},
   sheetHead(diary?'Примеры заполнения':'Решения',diary?'Это примеры. В свою тетрадь запиши то, что наблюдал.':'Разборы к заданиям этой страницы.',pageTitle),index,
   sheet.sections.flatMap(section=>part(section,true)))];
}
function pageBrowser(items,base,selected){
 const existing=numberedPages(items),available=new Set(existing);
 const span=base.year===2025?PAGE_SPANS_2025[base.volume]:null;
 if(!span&&!existing.length&&selected===null)return null;
 const pages=span?Array.from({length:span.size},(_,i)=>i+1):existing;
 const withRule=new Set(items.filter(item=>item.hasRule===true).map(item=>item.page));
 const supplementary=new Set(items.filter(item=>item.supplementaryOnly===true).map(item=>item.page));
 const partial=new Set(items.filter(item=>item.coverage==='partial-reference'||item.tasks?.some(t=>t.coverage==='partial-reference')).map(item=>item.page));
 const grid=el('nav',{class:'sr-page-grid','aria-label':'Номера страниц'});
 const tile=(page)=>{
  const label='Страница '+page;
  const service=supplementary.has(page);
  return el('a',{href:url({...base,page}),class:'sr-page-number','aria-label':label,
    'data-sr-page-cell':page,'data-sr-coverage':!available.has(page)?(page===span?.unnumberedTail?'unconfirmed':'missing'):service?'supplementary':partial.has(page)?'partial':'material','aria-current':page===selected?'page':null},String(page));
 };
 grid.append(...pages.map(tile));
 const hint=null,legend=null;
 const separateDiary=span?.hasDiaryInsert===true?el('aside',{class:'sr-note','aria-label':'Научный дневник'},
  P('Научный дневник','sr-kicker'),P('Это отдельный вкладыш со своей нумерацией. В списке выше только страницы основной тетради.','sr-meta'),
  A(url({...base,insert:'diary'}),'Открыть Научный дневник','button')):null;
 if(selected===null)return el('section',{class:'sr-page-index'},hint,grid,legend,separateDiary);
 const prev=pages.includes(selected-1)?A(url({...base,page:selected-1}),'← '+(selected-1),'button'):null;
 const next=pages.includes(selected+1)?A(url({...base,page:selected+1}),(selected+1)+' →','button'):null;
 return el('section',{class:'sr-page-index'},
  el('nav',{class:'sr-page-actions','aria-label':'Переход между страницами'},prev,A(url(base),'Все страницы','button'),next),
  el('details',{class:'sr-page-picker'},el('summary',{},'Выбрать страницу'),hint,grid,legend,separateDiary));
}
function renderDiary(main,route,c){
 const mainBase=editionBase('world',route.volume,2025,null);
 const base={...mainBase,insert:'diary'};
 const page=route.page;
 const sheets=c.diarySheets;
 const available=new Set(sheets.map(s=>s.page));
 const tiles=DIARY_NUMBERS.map(n=>el('a',{href:url({...base,page:n}),class:'sr-page-number','aria-label':'Страница дневника '+n,
   'aria-current':n===page?'page':null,'data-sr-diary-cell':n,'data-sr-coverage':available.has(n)?'partial':'missing'},String(n)));
 const current=sheets.find(sheet=>sheet.page===page);
 const detail=current?checkedSheet(current,base,available):page!==null?
  el('section',{class:'panel sr-panel'},el('h2',{},'Страница дневника '+page),
   P('Материалы этой страницы пока не опубликованы.','sr-meta')):null;
 main.replaceChildren(...[
  A(url(mainBase),'← К основной тетради','sr-source'),
  cover({title:'Научный дневник',detail:'Окружающий мир · 3 класс · отдельный вкладыш к рабочей тетради, часть 1 · 2025'}),
  el('section',{class:'sr-page-index'},
   P('У дневника свои номера.','sr-meta'),
   el('nav',{class:'sr-page-grid','aria-label':'Номера страниц дневника'},tiles),
   P('Наблюдай вместе со взрослым и записывай результаты в бумажную тетрадь. Этот сайт не собирает записи и личные данные для дневника.','sr-meta')),
  detail].flat(Infinity).filter(n=>n!=null));
}
function display(main,route,c){
 if(!route){main.replaceChildren(home(),cover({title:'Выбор не распознан',detail:'Выбери предмет, тип пособия, часть и год, чтобы открыть страницу.'}));return;}
 if(route.insert==='diary'){renderDiary(main,route,c);return;}
 const {subject,volume,year,book,page,mode,isbn}=route;
 if(!subject){
  main.replaceChildren(cover(),el('div',{class:'sr-grid'},Object.entries(SUBJECTS).map(([id,s])=>{
   const counts=c.volumes.filter(v=>v.subject===id).reduce((n,v)=>n+volumeCount(c,v),0);
   return el('article',{class:'panel sr-tile'},el('span',{class:'sr-art','aria-hidden':'true'},s.icon),el('h2',{},s.name),
    P(s.caption,'muted'),P('Учебник и рабочая тетрадь · по 2 части','sr-meta'),
    
    A(url({subject:id,...(book?{book}:{})}),'Открыть предмет','button primary'));
  })));
  return;
 }
 const s=SUBJECTS[subject];
 if(!volume&&!book){
  main.replaceChildren(home(),cover({title:s.name,detail:'Выбери учебник или рабочую тетрадь.'}),
   el('div',{class:'sr-grid'},Object.entries(TYPES).map(([id,label])=>
    el('article',{class:'panel sr-tile'},el('h2',{},label),
     P('Части 1 и 2','sr-meta'),A(url({subject,book:id}),'Выбрать часть','button primary')))));
  return;
 }
 if(!volume){
  main.replaceChildren(A(url({subject}),'← '+s.name+' · выбор пособия','sr-source'),
   cover({title:s.name+' · '+TYPES[book],detail:'Выбери часть, затем год издания.'}),
   el('div',{class:'sr-grid'},c.volumes.filter(v=>v.subject===subject&&v.type===book).map(v=>{
    const counts=volumeCount(c,v);
    return el('article',{class:'panel sr-tile'},el('span',{class:'sr-art','aria-hidden':'true'},v.part),el('h2',{},titleOf(v)),
     P(v.author,'muted'),P('Разборов по выпускам: '+counts,'sr-meta'),
     el('div',{class:'sr-mode'},A(url({subject,book,volume:v.id}),'Открыть часть','button primary')));
   })));
  return;
 }
 const back=A(url({subject,book}),'← '+s.name+' · '+TYPES[book]+' · выбор части','sr-source');
 const volumeTitle=cover({title:s.name+' · '+titleOf(volume),detail:volume.author});
 const practice=c.practice.filter(x=>x.volume===volume.id);
 if(mode==='practice'){
  main.replaceChildren(back,volumeTitle,
   A(url({subject,book,volume:volume.id}),'← К годам и страницам','button'),
   authorPractice(practice)??el('section',{class:'sr-note'},P('Для этой части пока нет авторской практики.')));
  return;
 }
 const base=editionBase(subject,volume,year,isbn);
 const {cards:items,sheets}=contentFor(c,volume,year,isbn);
 const numbered=items.filter(card=>card.page!==null);
 const unnumbered=items.filter(card=>card.page===null);
 const selected=page===null?null:numbered.filter(card=>card.page===page);
 const sheet=sheets.find(candidate=>candidate.page===page);
 const available=new Set(numberedPages([...numbered,...sheets]));
 const detail=page!==null?(sheet?checkedSheet(sheet,base,available):virtualPage(page,selected,year)):[
  numbered.length||sheets.length?null:el('article',{class:'panel sr-panel study-sheet study-sheet--empty'},
   sheetHead('Страницы','Материалы для этого года пока не опубликованы.','Издание '+year),
   year===2026&&!isbn?publisher(volume):null),
  unnumberedReference(unnumbered,year)
 ];
 main.replaceChildren(...[back,volumeTitle,
  editionNav(subject,volume,year,isbn,c),
  pageBrowser([...numbered,...sheets],base,page),
  detail,
  practice.length?el('nav',{class:'sr-practice-entry sr-mode','aria-label':'Отдельная тренировка'},
    A(url({subject,book,volume:volume.id,mode:'practice'}),'Авторская практика · отдельно от учебника','button')):null].flat(Infinity).filter(node=>node!=null));
}

if(typeof document!=='undefined'){
 const main=document.getElementById('sr-main');
 if(main)fetch(new URL('catalog.json?v='+VERSION,import.meta.url),{credentials:'same-origin'}).then(r=>{
  if(!r.ok)throw Error('catalog');return r.json();
 }).then(async data=>{
  const c=normalizeCatalog(data);if(!c)throw Error('catalog format');
  c.sheets=SCHOOL_SHEET_INDEX;
  c.practice=normalizePractice([...RUSSIAN_NIGHT,...RUSSIAN_EXTRA,...RUSSIAN_MORE,...WORLD_NIGHT,...WORLD_MORE],c.volumes);
  const route=pickRoute(new URLSearchParams(location.search),c);
  if(route?.insert==='diary'){
   const {worldWorkbook2025DiaryPages}=await import('./verified/school-world-workbook-2025-diary.mjs?v='+VERSION);
   c.diarySheets=normalizeDiary(worldWorkbook2025DiaryPages,c.volumes);
  }else if(route?.page!==null&&route?.volume){
   const indexed=c.sheets.find(p=>p.volume===route.volume.id&&p.year===route.year&&p.isbn===route.isbn&&p.page===route.page);
   if(indexed){
    const [leaf]=normalizeSheets([await loadSchoolSheet(indexed,VERSION)],c.volumes);
    if(!leaf)throw Error('sheet unavailable');
    c.sheets=c.sheets.map(s=>s===indexed?leaf:s);
   }
  }
  display(main,route,c);
 }).catch(()=>main.replaceChildren(home(),cover({title:'Материалы не загрузились',detail:'Обнови страницу или вернись в школьное демо.'}),A('school.html','Вернуться в школьное демо','button')));
}
