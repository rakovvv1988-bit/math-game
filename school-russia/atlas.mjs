import {RUSSIAN_NIGHT} from './school-russia-russian-night.mjs?v=20261221-night1';
import {RUSSIAN_EXTRA} from './school-russia-russian-night-extra.mjs?v=20261221-night3';
import {WORLD_NIGHT} from './school-russia-world-night.mjs?v=20261221-night2';
import {RUSSIAN_MORE} from './school-russia-russian-more.mjs?v=20261221-school6';
import {WORLD_MORE} from './school-russia-world-more.mjs?v=20261221-school6';
const VERSION='20261221-school6';
export const SUBJECTS=Object.freeze({
 ru:{name:'Русский язык',icon:'Аа',caption:'Орфография, предложения и работа с текстом.'},
 world:{name:'Окружающий мир',icon:'✦',caption:'Природа, человек и жизнь общества.'}
});
const TYPES={textbook:'Учебник',workbook:'Рабочая тетрадь'};
const YEARS=[2026,2025];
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
  if(x.evidence!==evidence||x.year===2026&&(!volume.edition2026||x.isbn!==volume.edition2026.isbn))continue;
  const source=sourceURL(x.source,evidence);
  if(!source)continue;
  const number=String(x.number).trim(), key=[x.volume,x.year,x.page??'',number].join('|');
  if(seen.has(key))continue;
  seen.add(key);cards.push({volume:x.volume,year:x.year,number,page:x.page??null,title:x.title,prompt:x.prompt,hint:x.hint,steps:x.steps,answer:x.answer,source,evidence});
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
 if([...params.keys()].some(k=>!['subject','volume','year','book','v'].includes(k))||
  ['subject','volume','year','book','v'].some(k=>params.getAll(k).length>1))return null;
 const vol=params.get('volume'), claimedSubject=params.get('subject'), y=params.get('year'), book=params.get('book');
 if(book!==null&&!Object.hasOwn(TYPES,book)||claimedSubject&&!Object.hasOwn(SUBJECTS,claimedSubject)||y!==null&&!['2025','2026'].includes(y)||!vol&&y!==null)return null;
 const volume=vol?catalog.volumes.find(x=>x.id===vol):null;
 if(vol&&(!volume||claimedSubject&&volume.subject!==claimedSubject||book&&volume.type!==book))return null;
 if(!volume)return {subject:claimedSubject,volume:null,year:null,book};
 const selected=availableFor(catalog,volume.id);
 return {subject:volume.subject,volume,year:y?Number(y):selected,book};
}
export function availableFor(catalog,id){
 return YEARS.find(year=>catalog.cards.some(card=>card.volume===id&&card.year===year))??2026;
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
const publisher=v=>v.edition2026?A(v.edition2026.url,'Карточка издателя · 2026','sr-source'):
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
function activity(card){
 return el('section',{class:'sr-exercise study-sheet-exercise'},
  el('header',{class:'sr-leaf-head'},el('h3',{},card.title),
   el('span',{class:'sr-year'},card.page?(card.year===2025?'Ориентир: стр. ':'Стр. ')+card.page+' · № '+card.number:'№ '+card.number)),
  P(card.prompt),sampleSurface(card),
  disclosure('Подсказка',()=>[P(card.hint)],'sr-steps'),
  disclosure('Показать разбор',()=>[el('ol',{},card.steps.map(x=>el('li',{},x))),P(card.answer)],'sr-steps'),
  card.year===2026?el('div',{},A(card.source,'Фрагмент издателя','sr-source')):
    P('Справочный разбор · 2025. Сверь номер и условие со своим экземпляром.','sr-meta'));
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
function pageBrowser(items){
 const pages=numberedPages(items), body=el('div',{class:'study-worklist'});
 const note=P(pages.length?'Показаны только номера страниц, по которым есть разборы. Полный указатель издания ещё не сверён.':
  'Для этих разборов номер страницы пока не подтверждён. Ниже задания по номерам.','sr-meta');
 if(!pages.length){body.append(...items.map(activity));return [note,body];}
 const grid=el('div',{class:'sr-page-grid',role:'group','aria-label':'Номера страниц'});
 const status=P('','sr-meta');status.setAttribute('aria-live','polite');
 const filter=page=>{
  for(const [key,control] of controls)control.setAttribute('aria-pressed',String(key===page));
  const shown=page===null?items:items.filter(card=>card.page===page);
  body.replaceChildren(...shown.map(activity));
  status.textContent=page===null?'Все доступные разборы':'Страница '+page+' · заданий: '+shown.length;
 };
 const controls=[[null,el('button',{type:'button',class:'sr-page-number sr-page-all'},'Все разборы')],
  ...pages.map(page=>[page,el('button',{type:'button',class:'sr-page-number','aria-label':'Страница '+page},page)])];
 for(const [page,control] of controls){control.addEventListener('click',()=>filter(page));grid.append(control);}
 filter(null);
 return [note,grid,status,body];
}
function display(main,route,c,explicitYear=false){
 if(!route){main.replaceChildren(home(),cover({title:'Выбор не распознан',detail:'Выбери предмет и часть в каталоге.'}));return;}
 const {subject,volume,year,book}=route;
 if(!subject){
  main.replaceChildren(cover(),el('div',{class:'sr-grid'},Object.entries(SUBJECTS).map(([id,s])=>{
   const counts=c.cards.filter(x=>x.volume.startsWith(id+'-')).length;
   const practice=c.practice.filter(x=>x.volume.startsWith(id+'-')).length;
   return el('article',{class:'panel sr-tile'},el('span',{class:'sr-art','aria-hidden':'true'},s.icon),el('h2',{},s.name),
    P(s.caption,'muted'),P('Учебник и рабочая тетрадь · по 2 части','sr-meta'),
    P('Авторских заданий: '+practice+' · Разборов по изданию: '+counts,'sr-meta'),
    A(url({subject:id,...(book?{book}:{})}),'Открыть предмет','button primary'));
  })),
  P('Авторская практика и разборы по изданиям показаны отдельно.','sr-note'));
  return;
 }
 const s=SUBJECTS[subject];
 if(!volume){
  main.replaceChildren(home(),cover({title:s.name,detail:s.caption}),el('div',{class:'sr-grid'},c.volumes.filter(v=>v.subject===subject&&(!book||v.type===book)).map(v=>{
   const N=c.cards.filter(x=>x.volume===v.id).length, practice=c.practice.filter(x=>x.volume===v.id).length;
   return el('article',{class:'panel sr-tile'},el('span',{class:'sr-art','aria-hidden':'true'},v.part),el('h2',{},titleOf(v)),P(v.author,'muted'),
    P(v.edition2026?'У издателя есть выпуск 2026 года · ISBN '+v.edition2026.isbn:'Издание 2026 года ещё проверяется','sr-meta'),
    P('Авторских заданий: '+practice+' · Разборов по изданию: '+N,'sr-meta'),
    el('div',{class:'sr-mode'},A(url({subject,volume:v.id,...(book?{book}:{})}),'Открыть часть','button primary'),publisher(v)));
  })));
  return;
 }
 const items=c.cards.filter(x=>x.volume===volume.id&&(!explicitYear||x.year===year)).sort((a,b)=>b.year-a.year||(a.page??999)-(b.page??999)||ordered(a.number,b.number));
 main.replaceChildren(A(url({subject,...(book?{book}:{})}),'← '+s.name+' · '+(book?TYPES[book]:'все части'),'sr-source'),
  cover({title:s.name+' · '+titleOf(volume),detail:volume.author}),
  authorPractice(c.practice.filter(x=>x.volume===volume.id)),
  el('article',{class:'panel sr-panel sr-paper study-sheet'+(items.length?'':' study-sheet--empty')},
   el('header',{class:'study-sheet-heading'},
    P(explicitYear?(year===2026?'Издание 2026':'Справочная версия 2025'):'Подборка 2025/26','sr-kicker'),
    el('h2',{},items.length?'Упражнения и разборы':'Разборы ещё не добавлены'),
    P(explicitYear&&year===2026?'В этом режиме показываются только задания, сверенные с содержанием выпуска 2026.':
     'Разборы по номерам и авторская практика дополняют пособие. Сверь условие со своим экземпляром.','sr-meta study-sheet-status')),
   items.length?pageBrowser(items):
    el('section',{class:'sr-note'},
     P(explicitYear?'Для этого года разборы пока не добавлены. Другой год не подставляется автоматически.':'Пока можно открыть авторскую практику. Номера упражнений добавятся после сверки с пособием.'),
     el('div',{class:'sr-mode'},publisher(volume)))));

}
if(typeof document!=='undefined'){
 const main=document.getElementById('sr-main');
 if(main)fetch(new URL('catalog.json?v='+VERSION,import.meta.url),{credentials:'same-origin'}).then(r=>{
  if(!r.ok)throw Error('catalog');return r.json();
 }).then(data=>{
  const c=normalizeCatalog(data);if(!c)throw Error('catalog format');
  c.practice=normalizePractice([...RUSSIAN_NIGHT,...RUSSIAN_EXTRA,...RUSSIAN_MORE,...WORLD_NIGHT,...WORLD_MORE],c.volumes);
  const params=new URLSearchParams(location.search);
  display(main,pickRoute(params,c),c,params.has('year'));
 }).catch(()=>main.replaceChildren(home(),cover({title:'Материалы не загрузились',detail:'Обнови страницу или вернись в школьное демо.'}),A('school.html','Вернуться в школьное демо','button')));
}
