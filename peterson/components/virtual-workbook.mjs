import {canVerifyExactPageClosure,verifyExactPageClosure} from './workbook-coverage.mjs?v=20261220-r44';
import {virtualWorkbookLeaves,virtualWorkbookRows,verifiedVirtualCard,parseVirtualWorkbook,virtualWorkbookUrl,referenceVirtualUrl,VIRTUAL_ROLLOUT_LIMIT,inWorkbookRollout,unpagedVirtualUrl} from './virtual-workbook-data.mjs?v=20261220-r44';
import {pageTitles,exerciseArt,tasksOnPaper,workbookMarginArt} from './virtual-workbook-art.mjs?v=20261220-r44';

import {paper27Ready,renderPaper27} from './virtual-p27-paper.mjs?v=20261220-r44';

import {REFERENCE_MODE,REFERENCE_NOTICE,referenceCards,validReferenceCard,sourceUrl} from './reference-mode.mjs?v=20261220-r44';
import {renderLessonSheets} from './virtual-workbook-lesson.mjs?v=20261220-r44';
import {renderVirtualWriting} from './virtual-workbook-writing.mjs?v=20261220-r44';
import {schoolWorkbookModel} from './school-division-workbook.mjs?v=20261220-r44';

const release='20261220-r44';
const main=document.getElementById('virtual-page-main');
const E=(tag,attrs={},...children)=>{
 const el=document.createElement(tag);for(const [k,v] of Object.entries(attrs))if(v!=null)el.setAttribute(k,String(v));
 for(const c of children.flat(Infinity))if(c!=null)el.append(c);return el;
};
const P=(text,cls)=>E('p',{class:cls},text), A=(href,text,cls)=>E('a',{href,class:cls},text);
const S=(cls,...content)=>E('span',{class:cls},content);
const pageIndex='virtual-workbook.html';
const catalog=(part,page,year='2026')=>'index.html?'+new URLSearchParams({book:'workbook',...(part&&{part,page}),year});
const memo=new Map();
const json=path=>{
 if(!memo.has(path))memo.set(path,fetch(path+'?v='+release,{credentials:'same-origin',cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('fetch');return r.json()}));
 return memo.get(path);
};
const title=(caption,heading,sub,pin)=>E('header',{class:'vp-sheet-head'},
 E('div',{},P(caption,'vp-kicker'),E('h1',{id:'vp-title'},heading),P(sub,'vp-subtitle')),S('vp-stamp',pin));
const sheet=(...children)=>E('article',{class:'vp-sheet','aria-labelledby':'vp-title'},children);
const nav=(label,...links)=>E('nav',{class:'vw-navigation','aria-label':label},links);
const overviewHref=(part=2,range=1)=>pageIndex+'?'+new URLSearchParams({shelf:part,range});
const indexLink=(text='Все виртуальные страницы',part=2,page=1)=>A(overviewHref(part,Math.floor((page-1)/16)+1),text);
const heading='Петерсон · 3 класс · Рабочая тетрадь';
const failure=(text)=>main.replaceChildren(A(catalog(),'← Обычный каталог 2026','vp-back'),sheet(
 title(heading,'Лист не открылся','Виртуальная тетрадь','2026'),
 P(text,'vp-intro'),nav('К другим страницам',indexLink())));
const legible=t=>String(t??'').trim();
const num=n=>typeof n==='number'?new Intl.NumberFormat('ru-RU').format(n):String(n);
const scratch=()=>E('span',{class:'vw-scratch','aria-hidden':'true'});
const iso=(part,page)=>'Часть '+part+' · стр. '+page;
function makeAngle([left,right]){
 return S('vp-angle',S('vp-dividend',num(left)),S('vp-divisor',num(right)),S('vp-scratch'),S('vp-quotient'));
}
const rowsOf=values=>S('vw-expression vw-expression-list',values.map(v=>S(null,v)));
const isMathLabels=labels=>Array.isArray(labels)&&labels.length>0&&labels.every(x=>typeof x==='string'&&/\d/.test(x)&&/[×+:=−?!→]|(?:мм|см|км|дм| кг| т| м$)/.test(x));
function paperVisual(card,art){
 const v=card.visualization??{}, kind=v.kind,labels=card.input?.labels??[];
 if(art?.figure)return art.figure;
 if(art?.formula)return rowsOf(art.formula);
 if(kind==='marked_segment'||kind==='triangle_fan')return null; // Only hand-approved diagrams, not generic worked ones.
 if(kind==='column_digits'&&Array.isArray(v.masks)&&v.masks.every(x=>typeof x==='string'&&/^[\d□]+$/.test(x))){
  return S('vw-columns-written',v.masks.map((x,i)=>S(i===1?'vw-carry-rule':null,i===1?(v.operator==='−'||v.operator==='-'?'−':v.operator==='×'?'×':'+')+' ':null,x)));
 }
 if(kind==='division'&&Number.isInteger(v.dividend)&&Number.isInteger(v.divisor)){
  const model=schoolWorkbookModel(card), base=model?.examples?.[0];
  const printed=base?[base.a,base.b]:v.originalDividend!=null?[v.originalDividend,v.originalDivisor]:null;
  return makeAngle(art?.angle??printed??[v.dividend,v.divisor]);
 }
 if((['division_sequence','remainders'].includes(kind)||['peterson-workbook-2-024-1-1','peterson-workbook-2-024-2-1'].includes(card.id))&&Array.isArray(v.problems)&&v.problems.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isInteger))){
  const pairs=v.problems;
  if(card.type==='long_division')return S('vw-angle-group',pairs.map(makeAngle));
  return rowsOf(pairs.map(([a,b])=>num(a)+' : '+num(b)+' = □'));
 }
 if(kind==='equations'&&Array.isArray(v.problems)&&v.problems.every(x=>typeof x==='string')&&
    !['expressions'].includes(card.type)&&!card.id.match(/2-023-5[ab]$/)&&!card.id.endsWith('2-015-2-3a')&&!card.id.endsWith('2-011-2-4-star')){
  return rowsOf(v.problems);
 }
 if(isMathLabels(labels)&&['conversion','place_value','calculation'].includes(card.type))return rowsOf(labels.map(x=>x.endsWith('=')?x+' □':x));
 return null;
}
function item(card,part,page,reference=false,writingSlots=null){
 const id=card.id, art=reference?null:exerciseArt(id), fallback=reference?null:tasksOnPaper(card);
 const visual=reference?null:paperVisual(card,art);
 const aside=art?.aside??fallback;
 const topic=art?.topic??card.topic??'Разобрать задание';
 const summary=art?.prompt??card.prompt_summary??'Открой задание, чтобы прочитать условие и выполнить его.';
 const a=A('lesson.html?'+new URLSearchParams({mode:reference?REFERENCE_MODE:'2026',id,from:reference?'virtual-workbook-ref':'virtual-workbook'}),[
  S('vp-task-top',S('vw-task-label',S('vp-letter',card.exercise),E('strong',{class:'vw-task-topic'},topic)),S('vp-open','Решить ',E('span',{'aria-hidden':'true'},'→'))),
  S('vw-task-prompt',summary), visual, aside?S('vw-note vw-paper-note',aside):null,
  !writingSlots&&(!visual||card.type==='word_problem')?scratch():null
 ],'vp-task vw-item');
 a.setAttribute('aria-label','Задание '+card.exercise+'. '+topic);
 if(!writingSlots)return a;
 const blank=renderVirtualWriting(card,{E});
 if(!blank)return E('div',{class:'vw-worked-item'},a,P('Образец пока только в полном разборе задания.','vw-note'));
 const slot=E('div',{class:'vw-solution'},blank);
 writingSlots.push({card,slot});
 return E('div',{class:'vw-worked-item'},a,slot);
}
const groupNumber=display=>display.replace(/[а-я*]+$/u,'');
const fullHint={14:'Задание 2 продолжается на стр. 15.',24:'Задание 2 продолжается на стр. 25.',25:'Здесь заканчивается задание 2, начатое на стр. 24.'};
const refSelection=(manifest,part,page)=>referenceCards(manifest,{book:'workbook',part,page});
function chooseLeaf(index,refs,part,page){
 const exact=virtualWorkbookRows(index,part,page);
 if(exact.length)return {part,page,rows:exact,href:virtualWorkbookUrl(part,page),state:'exact-partial'};
 if(inWorkbookRollout(part,page)){
  const rows=refSelection(refs,part,page);
  if(rows.length)return {part,page,rows,href:referenceVirtualUrl(part,page),state:'reference'};
 }
 return {part,page,rows:[],href:null,state:'unavailable'};
}
function overview(index,refs,state){
 const shelf=state.shelf, range=state.range, limit=VIRTUAL_ROLLOUT_LIMIT[shelf]??0;
 const shelves=[2,1,...(VIRTUAL_ROLLOUT_LIMIT[3]? [3]:[])];
 const listed=shelves.includes(shelf)?shelf:2;
 if(listed!==shelf)return overview(index,refs,{shelf:listed,range:1});
 const prior=virtualWorkbookLeaves(index).filter(x=>x.part===shelf);
 const cataloged=limit?Array.from({length:limit},(_,i)=>chooseLeaf(index,refs,shelf,i+1)):prior.map(x=>chooseLeaf(index,refs,x.part,x.page));
 const total=cataloged.filter(x=>x.href).length, lastRange=limit?Math.ceil(limit/16):1, current=Math.min(range,lastRange);
 const shown=limit?cataloged.slice((current-1)*16,current*16):cataloged;
 const keys={reference:'Справочно · 2025','exact-partial':'Сверенные задания · 2026',unavailable:'Нет подтверждённых заданий'};
 main.replaceChildren(A(catalog(),'← Обычный каталог 2026','vp-back'),sheet(
  title(heading,'Виртуальная тетрадь','Листы с заданиями и записью решения в клетках','Часть '+shelf),
  E('div',{class:'vw-overview'},
   P('Выбери страницу. Для листов 2025 года сверь номер и условие со своей тетрадью.','vw-overview-note'),
   nav('Часть тетради',...shelves.map(p=>E('a',{href:overviewHref(p),'aria-current':p===shelf?'page':null},'Часть '+p))),
   E('p',{class:'vw-overview-count'},limit?'Листы с материалами: '+total+' из '+limit+'.':'Листы со сверенными заданиями: '+total+'.'),
   lastRange>1?E('nav',{class:'vw-overview-ranges','aria-label':'Диапазон страниц'},Array.from({length:lastRange},(_,i)=>E('a',{
    href:overviewHref(shelf,i+1),'aria-current':i+1===current?'page':null},(i*16+1)+'–'+Math.min((i+1)*16,limit)))):null,
   E('ul',{class:'vw-overview-list'},shown.map(x=>{
    const row=[E('strong',{},'Страница '+x.page), E('span',{class:'vw-status','data-state':x.state},keys[x.state]),x.rows.length?S('vw-overview-count','Заданий: '+x.rows.length):null];
    return E('li',{class:'vw-overview-entry'},x.href?A(x.href,row,'vw-overview-link'):E('span',{class:'vw-overview-link'},row));
   })),
   lastRange>1?nav('Другие диапазоны',current>1?A(overviewHref(shelf,current-1),'← Предыдущие страницы'):null,
    current<lastRange?A(overviewHref(shelf,current+1),'Следующие страницы →'):null):null,
   shelf===3?A(unpagedVirtualUrl(),'Виртуальные листы по урокам без номера страницы','vp-back'):null)));
}
async function render(){
 const state=parseVirtualWorkbook(new URLSearchParams(location.search));
 if(!state)return failure('Выбери номер страницы и часть в указателе виртуальной тетради.');
 if(state.lessonView){
  document.title=state.lesson==null?'Листы по урокам · Часть 3 · Справочно 2025':'Урок '+state.lesson+' · Часть 3 · Справочно 2025';
  document.getElementById('vw-header-workbook').setAttribute('href',catalog(3,1,'2025'));
  const manifest=await json('registry/REFERENCE_LESSON_INDEX_2025.json').catch(()=>null);
  const elements=await renderLessonSheets({E,manifest,part:3,lesson:state.lesson,load:json,renderWriting:renderVirtualWriting});
  if(!Array.isArray(elements)||!elements.length)return failure('Справочные карточки этого урока пока не открылись.');
  main.replaceChildren(A(overviewHref(3,1),'← К листам третьей части по страницам','vp-back'),...elements);
  return;
 }
 const [index,refs]=await Promise.all([json('registry/engine-index.json'),json('registry/REFERENCE_INDEX_2025.json').catch(()=>null)]);
 if(state.overview)return overview(index,refs,state);
 const {part,page,reference=false}=state;
 const rolled=inWorkbookRollout(part,page);
 if(reference&&!rolled)return failure('Этот справочный лист ещё не открыт в формате виртуальной тетради.');
 const exact=virtualWorkbookRows(index,part,page);
 const refRows=rolled?refSelection(refs,part,page):[];
 const rows=reference?refRows:exact;
 if(!rows.length){
  if(!reference&&refRows.length){
   main.replaceChildren(A(overviewHref(part,Math.floor((page-1)/16)+1),'← К выбору листа','vp-back'),
    sheet(title(heading,'Страница '+page,'Издание 2026','Пока не сверено'),
      P('Для этой страницы нет заданий, подтверждённых по тетради 2026. Можно открыть отдельно подписанный справочный лист.','vp-intro'),
      nav('Версия страницы',A(referenceVirtualUrl(part,page),'Открыть справочный лист 2025'),A(catalog(part,page),'Обычный каталог 2026'))));
   return;
  }
  return failure(reference?'Для этого номера пока нет справочного листа.':'Для этого листа пока нет подтверждённых заданий 2026 года.');
 }
 const byPath=new Map(await Promise.all(rows.map(async row=>[row.path,await json(row.path).catch(()=>null)])));
 const accepted=rows.filter(row=>reference?validReferenceCard(byPath.get(row.path),row):verifiedVirtualCard(byPath.get(row.path),row,part,page));
 if(!accepted.length)return failure('Не удалось подтвердить задания этой страницы. Повтори попытку или открой обычный каталог.');
 const selection={book:'workbook',part,page};
 const full=!reference&&accepted.length===rows.length&&canVerifyExactPageClosure(selection)&&await json('registry/EXACT_PAGE_CLOSURE_PUBLIC.json')
  .then(proof=>verifyExactPageClosure(proof,selection,rows,p=>byPath.get(p))).catch(()=>false);
 const caption=reference?'Справочный лист · Номер для ориентира':pageTitles[part+'/'+page]??'Работаем в тетради';
 const leaves=rolled?Array.from({length:VIRTUAL_ROLLOUT_LIMIT[part]},(_,i)=>chooseLeaf(index,refs,part,i+1)).filter(x=>x.href):
  virtualWorkbookLeaves(index).map(x=>({...x,href:virtualWorkbookUrl(x.part,x.page)}));
 const pos=leaves.findIndex(x=>x.part===part&&x.page===page);
 const prev=leaves[pos-1],next=leaves[pos+1];
 const handoff=(x,dir)=>{
  if(!x)return null;
  const targetRef=x.state==='reference', switchYear=reference!==targetRef;
  const text=iso(x.part,x.page)+(switchYear?(targetRef?' · справочно 2025':' · издание 2026'):'');
  return A(x.href,dir==='prev'?'← '+text:text+' →');
 };
 const sheetIndex=()=>indexLink('Все виртуальные страницы',part,page);
 const allCards=accepted.map(r=>byPath.get(r.path)), year=reference?'2025':'2026';
 document.getElementById('vw-header-workbook').setAttribute('href',catalog(part,page,year));
 document.title=iso(part,page)+' · Виртуальная тетрадь · '+year;
 const sourceLink=reference?sourceUrl(allCards[0].source_url):null;
 if(!reference&&part===2&&page===27&&accepted.length===rows.length&&paper27Ready(allCards)){
  main.replaceChildren(nav('Выбор режима',A(catalog(part,page),'← К обычному списку этой страницы'),sheetIndex()),sheet(
   title('Петерсон · 3 класс · Тетрадь, часть 2','Страница 27','Урок 14 · Решение задач','2026 · Сверено по фото'),
   renderPaper27(E,allCards),E('footer',{class:'vp-sheet-foot'},
   E('span',{class:'vw-note'},'Авторская рисованная версия. Фотография не опубликована.'),
   E('span',{class:'vp-folio','aria-label':'Страница 27'},'27'))),
   nav('Соседние виртуальные страницы',handoff(prev,'prev'),sheetIndex(),handoff(next,'next')));
  return;
 }
 const groups=new Map();
 for(const row of accepted){const n=groupNumber(String(row.exercise));if(!groups.has(n))groups.set(n,[]);groups.get(n).push(byPath.get(row.path));}
 const writingSlots=rolled?[]:null, id='vw-sheet-task-body';
 const contents=E('div',{id},
  [...groups.entries()].map(([g,cards],i)=>{
   const label='vw-heading-'+(i+1);
   return E('section',{class:'vp-exercise','aria-labelledby':label},
    E('h2',{id:label,class:cards.length===1?'vw-sr-only':null},'Задание ',S('vp-number',g+(String(cards[0].exercise).endsWith('*')?'*':''))),
    E('div',{class:'vp-columns'+(cards.length===1?' vw-single':'')},cards.map(c=>item(c,part,page,reference,writingSlots))));
  }));
 const toggle=writingSlots?.length?E('button',{type:'button',class:'vw-show-solutions primary','aria-pressed':'false','aria-controls':id},'Показать запись в клетках'):null;
 toggle?.addEventListener('click',()=>{
  const show=toggle.getAttribute('aria-pressed')!=='true';
  for(const {card,slot} of writingSlots)slot.replaceChildren(renderVirtualWriting(card,{E,revealed:show}));
  toggle.textContent=show?'Скрыть запись в клетках':'Показать запись в клетках';
  toggle.setAttribute('aria-pressed',String(show));
 });
 main.replaceChildren(nav('Выбор режима',A(catalog(part,page,year),'← К обычному списку этой страницы'),sheetIndex(),
   reference&&exact.length?A(virtualWorkbookUrl(part,page),'Открыть отдельно: издание 2026'):null,
   !reference&&refRows.length?A(referenceVirtualUrl(part,page),'Открыть отдельно: справочно 2025'):null),
  sheet(E('div',{class:'vw-illustrated-head'},title('Петерсон · 3 класс · Тетрадь, часть '+part,'Страница '+page,caption,reference?'Справочно · 2025':'2026 · '+(full?'все задания сверены':'частичный лист')),rolled?workbookMarginArt(allCards):null),
  E('div',{class:'vp-intro'},P('Нажми прямо на задание, чтобы решить его.'),
   P(reference?REFERENCE_NOTICE:full?'Авторская рисованная версия, не скан. Все задания этого печатного листа сверены.':
   'Авторская рисованная версия, не скан. Здесь только сверенные задания: полнота печатной страницы пока не подтверждена.','vp-disclosure'),
   part===1?P('Условия сверены с изданием 2026; независимая перепроверка решений ещё не завершена.','vp-disclosure'):null,
   !reference&&part===2&&fullHint[page]?P(fullHint[page],'vp-disclosure'):null,toggle),
  contents,
  !full&&!reference?E('div',{class:'vw-unavailable'},P('Остальные задания на этот лист не добавлены.','vw-note')):null,
  E('footer',{class:'vp-sheet-foot'},sourceLink?A(sourceLink,'Справочный источник · ГДЗ 2025'):E('span',{class:'vw-note'},'Рабочая тетрадь · Издание 2026'),
  E('span',{class:'vp-folio','aria-label':'Страница '+page},page))),
  nav('Соседние виртуальные страницы',handoff(prev,'prev'),sheetIndex(),handoff(next,'next')));
}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js?v='+release,{scope:'./',updateViaCache:'none'}).catch(()=>{});
render().catch(()=>failure('Не удалось загрузить задания. Обнови страницу или открой обычный каталог.'));
