import {canVerifyExactPageClosure,verifyExactPageClosure} from './workbook-coverage.mjs?v=20261221-p1';
import {virtualWorkbookRows,verifiedVirtualCard,parseVirtualWorkbook,numberedWorkbookUrl,VIRTUAL_ROLLOUT_LIMIT,unpagedVirtualUrl} from './virtual-workbook-data.mjs?v=20261221-p1';
import {pageTitles,exerciseArt,tasksOnPaper,workbookMarginArt} from './virtual-workbook-art.mjs?v=20261221-p1';

import {paper27Ready,renderPaper27} from './virtual-p27-paper.mjs?v=20261228-p27pilot1';

import {REFERENCE_MODE,referenceCards,validReferenceCard} from './reference-mode.mjs?v=20261221-p1';
import {renderLessonSheets} from './virtual-workbook-lesson.mjs?v=20261228-lesson-year';
import {renderVirtualWriting,virtualWritingModel} from './virtual-workbook-writing.mjs?v=20261228-notebook8';
import {schoolWorkbookModel} from './school-division-workbook.mjs?v=20261221-p1';
import {providedSheetAnswer} from './provided-sheet-solutions.mjs?v=20261227-p33answer';

const release='20261221-p1';
const query=new URLSearchParams(location.search);
const embedded=query.get('embed')==='1'&&window.parent!==window&&(()=>{try{return window.parent.location.origin===location.origin}catch{return false}})();
const bridgeCards=new Map();let bridgeSelection=null;
const pilotP27=embedded&&query.get('pilot')==='p27';let pilotPaperRoot=null,pilotToken=null,pilotBridgeReady=false;
const pilotEvent=type=>{
 if(pilotP27&&pilotBridgeReady&&pilotToken&&pilotPaperRoot?.isConnected&&pilotPaperRoot.getAttribute('data-p27-pilot-token')===pilotToken&&bridgeSelection?.part===2&&bridgeSelection?.page===27&&['2025','2026'].includes(bridgeSelection.year)){
  if(type==='kuboschet:workbook-reveal')pilotPaperRoot.setAttribute('data-p27-pilot-shown','1');
  toParent({type,...bridgeSelection,token:pilotToken});
 }
};
const toParent=data=>{if(embedded)window.parent.postMessage(data,location.origin)};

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
const overviewHref=(part=2,range=1,year)=>pageIndex+'?'+new URLSearchParams({shelf:part,range,...(year?{year}:{})});
const indexLink=(text='Все виртуальные страницы',part=2,page=1,year)=>A(overviewHref(part,Math.floor((page-1)/16)+1,year),text);
const heading='Петерсон · 3 класс · Рабочая тетрадь';
const failure=(text)=>main.replaceChildren(indexLink('← К страницам тетради'),sheet(
 title(heading,'Лист не открылся','Виртуальная тетрадь','2026'),
 P(text,'vp-intro'),nav('К другим страницам',indexLink())));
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
// Load only the relevant folio. A missing optional plate must not disable the book.
const illustratedUnits=new Map([
 [14,'14-19'],[16,'14-19'],[17,'14-19'],[18,'14-19'],[19,'14-19'],
 [20,'20-24'],[21,'20-24'],[22,'20-24'],[23,'20-24'],[24,'20-24'],[34,'34'],
 [25,'25-26'],[26,'25-26'],[28,'28-30'],[29,'28-30'],[30,'28-30'],
 [31,'31-33'],[32,'31-33'],[33,'31-33']
]);
const oldPlateUnits=new Set(['25-26','28-30','31-33']);
async function loadPlateRenderer(part,page){
 const unit=part===2&&illustratedUnits.get(page);
 if(!unit){
  // Optional independent diagrams are not source reproductions. Never substitute
  // one for the bus sheet or for a missing edition-specific illustration.
  if(![1,2,3].includes(part)||!Number.isInteger(page)||page<1||page>VIRTUAL_ROLLOUT_LIMIT[part]||part===2&&page===27)return null;
  try{
   const {renderWorkbookIllustration:draw}=await import('./independent-plates-p'+part+'.mjs?v='+(part===2?'20261228-draw3':'20261228-draw5'));
   if(typeof draw!=='function')return null;
   const pageKey=part+'-'+String(page).padStart(3,'0')+'-';
   return {supplementaryOnly:true,renderWorkbookIllustration(card,ctx){
    if(typeof card?.id!=='string'||!['peterson-workbook-','peterson-ref2025-workbook-'].some(prefix=>card.id.startsWith(prefix+pageKey)))return null;
    return draw(card,ctx);
   }};
  }catch{return null}
 }
 try{return await import('./illustrated-p'+unit+'.mjs?v='+(oldPlateUnits.has(unit)?'20261227-paper-leaves1':'20261227-paper-leaves2'))}catch{return null}
}
function workbookPlate(renderer,card,revealed){
 if(typeof renderer!=='function')return null;
 try{
  const node=renderer(card,{E,revealed});
  if(!(node instanceof Element)||node.matches('a,button,input,textarea,select,iframe')||
      node.querySelector('a,button,input,textarea,select,iframe'))return null;
  return E('div',{class:'vw-workbook-plate'+(revealed?' vw-plate-worked':''),'data-card-id':card.id},node);
 }catch{return null}
}
function item(card,part,page,reference=false,writingSlots=null,plateRenderer=null){
 const id=card.id, art=reference?null:exerciseArt(id), fallback=reference?null:tasksOnPaper(card);
 const codeProblems=reference&&id==='peterson-ref2025-workbook-2-029-4'&&card.visualization?.kind==='equations'
  ?card.visualization.problems:null;
 const cleanCode=Array.isArray(codeProblems)&&codeProblems.length===4&&
  codeProblems.every((line,i)=>typeof line==='string'&&line.startsWith('ТРМИ'[i]+':')&&/^[ТРМИ]:[\d\s×+:−]+$/.test(line));
 const field=workbookPlate(plateRenderer?.renderWorkbookAnswerField,card,false);
 const fieldHolder=field?E('div',{class:'vw-source-grid',style:'--field-cols:'+(id==='peterson-workbook-2-025-2-3'?19:22)},field):null;
 const ownFormula=id==='peterson-ref2025-workbook-2-033-1-3'&&card.visualization?.kind==='equations'&&Array.isArray(card.visualization.problems)&&card.visualization.problems.length===1&&card.visualization.problems.every(v=>typeof v==='string'&&/^[\d\s×+:()−]+$/u.test(v));
 const visual=reference?(cleanCode?rowsOf(codeProblems):ownFormula?rowsOf(card.visualization.problems):null):paperVisual(card,art);
 const plate=plateRenderer?.supplementaryOnly&&(art||visual||fallback)?null:workbookPlate(plateRenderer?.renderWorkbookIllustration,card,false);
 const plateHolder=plate?E('span',{class:'vw-plate-holder',style:'display:block;min-width:0'},plate):null;
 const diagram=page<=19?[visual,plateHolder]:page<=26?(plateHolder??visual):page>=31?(id==='peterson-ref2025-workbook-2-033-1-3'?[visual,plateHolder]:(plateHolder??visual)):[visual,plateHolder];
 const workArea=fieldHolder?E('div',{class:id==='peterson-workbook-2-025-2-3'?'vw-field-pair vw-field-beside':'vw-field-pair'},diagram,fieldHolder):diagram;
 const aside=art?.aside??fallback;
 const topic=art?.topic??card.topic??'Разобрать задание';
 const originalSummary=art?.prompt??card.prompt_summary??'Открой задание, чтобы прочитать условие и выполнить его.';
 const summary=plate&&part===2&&[31,32,33].includes(page)&&card.visualization?.kind==='line_reflection'?originalSummary.replace(/На самостоятельной схеме x=0 — ось l, y направлена вверх; проверка отражения открывается в разборе\. Исходные точки по порядку: [^.!?]+\./u,'').replace(/Если рисуешь на чистой сетке, у схемы тренажёра ось [xy] = \d+, вершины по порядку: [^.!?]+\./u,'').replace(/\s+/gu,' ').trim():originalSummary;
 const a=A('lesson.html?'+new URLSearchParams({mode:reference?REFERENCE_MODE:'2026',id,from:reference?'virtual-workbook-ref':'virtual-workbook'}),[
  S('vp-task-top',S('vw-task-label',S('vp-letter',card.exercise),E('strong',{class:'vw-task-topic'},topic)),S('vp-open','Решить самому ',E('span',{'aria-hidden':'true'},'→'))),
  S('vw-task-prompt',summary), workArea, aside?S('vw-note vw-paper-note',aside):null,
  !writingSlots&&(!visual||card.type==='word_problem')?scratch():null
 ],plate||field?'vp-task vw-item vw-illustrated-item':'vp-task vw-item');
 a.setAttribute('aria-label','Задание '+card.exercise+'. '+topic);
 if(!writingSlots)return a;
 // The sheet artwork above owns the original response fields. Never add a
 // generic ruled area to every exercise merely because a solution exists.
 const steps=Array.isArray(card.steps)?card.steps.flatMap(step=>{
  const text=[step?.action,step?.explanation].filter(v=>typeof v==='string'&&v.trim());
  return text.length?[text.join(' ')]:[];
 }):[];
 if(!field&&!plateHolder&&!steps.length&&!virtualWritingModel(card))return E('div',{class:'vw-worked-item'},a);
 const slot=E('div',{class:'vw-solution',hidden:'',style:'display:none'});
 writingSlots.push({card,slot,steps,fieldHolder,field,plateHolder,plate});
 return E('div',{class:'vw-worked-item'},a,slot);
}
const groupNumber=display=>display.replace(/[а-я*]+$/u,'');
const fullHint={14:'Задание 2 продолжается на стр. 15.',24:'Задание 2 продолжается на стр. 25.',25:'Здесь заканчивается задание 2, начатое на стр. 24.'};
const refSelection=(manifest,part,page)=>referenceCards(manifest,{book:'workbook',part,page});
const combinedLabel='Подборка 2025/26';
const yearRows=(index,refs,part,page,year)=>year==='2025'?refSelection(refs,part,page):virtualWorkbookRows(index,part,page);
const yearManifest=(index,refs,year)=>year==='2025'?refs:index;
function bestYear(index,refs,part,page){
 if(virtualWorkbookRows(index,part,page).length)return '2026';
 return refSelection(refs,part,page).length?'2025':'2026';
}
const combinedUrl=(part,page)=>numberedWorkbookUrl(part,page,'2026');
function overview(index,refs,state){
 const {shelf}=state, limit=VIRTUAL_ROLLOUT_LIMIT[shelf];
 const allNumbers=Array.from({length:limit},(_,i)=>i+1);
 const selected=new URLSearchParams(location.search).get('year');
 const edition=['2025','2026'].includes(selected)?selected:null;
 main.replaceChildren(A('../materials.html?book=workbook','← Ко всем рабочим тетрадям','vp-back'),sheet(
  title(heading,'Виртуальная тетрадь','Выбери страницу','Часть '+shelf),
  E('div',{class:'vw-overview'},
   E('nav',{class:'vw-overview-filter','aria-label':'Часть тетради'},...[1,2,3].map(p=>E('a',{href:overviewHref(p,1,edition),'aria-current':p===shelf?'page':null},'Часть '+p))),
   E('nav',{class:'peterson-page-picker','aria-label':'Страницы'},allNumbers.map(page=>E('a',{
    href:edition?numberedWorkbookUrl(shelf,page,edition)+(edition==='2026'?'&year=2026':''):combinedUrl(shelf,page),
    'aria-label':'Страница '+page},page))),
   shelf===3&&edition!=='2026'?A(unpagedVirtualUrl(),edition?'Выбрать урок':'Выбрать урок за 2025 год','vp-back'):null)));
}
function blankSheet(part,page,year,reason){
 return sheet(title('Петерсон · 3 класс · Тетрадь, часть '+part,'Страница '+page,'Виртуальный лист',year),
  E('section',{class:'vw-blank-paper'},P(reason==='empty'?'Этот лист пока недоступен.':'Лист не загрузился. Попробуй обновить страницу.','vp-disclosure')),
  E('footer',{class:'vp-sheet-foot'},E('span',{class:'vp-folio','aria-label':'Страница '+page},page)));
}
async function render(){
 const state=parseVirtualWorkbook(new URLSearchParams(location.search));
 if(!state)return failure('Выбери номер страницы и часть в указателе виртуальной тетради.');
 if(state.lessonView){
  document.title=state.lesson==null?'Листы по урокам · Часть 3 · 2025':'Урок '+state.lesson+' · Часть 3 · 2025';
  const manifest=await json('registry/REFERENCE_LESSON_INDEX_2025.json').catch(()=>null);
  const elements=await renderLessonSheets({E,manifest,part:3,lesson:state.lesson,load:json,renderWriting:renderVirtualWriting});
  if(!Array.isArray(elements)||!elements.length)return failure('Не удалось открыть этот урок.');
  main.replaceChildren(A(overviewHref(3,1,'2025'),'← К листам третьей части по страницам','vp-back'),...elements);
  return;
 }
 const [index,refs]=await Promise.all([json('registry/engine-index.json').catch(()=>null),json('registry/REFERENCE_INDEX_2025.json').catch(()=>null)]);
 if(state.overview)return overview(index,refs,state);
 const {part,page}=state;
 const explicitYear=new URLSearchParams(location.search).get('year');
 const year=explicitYear??bestYear(index,refs,part,page), reference=year==='2025';
 const sheetIndex=()=>indexLink('Все страницы',part,page,explicitYear);

 const sheetNav=()=>nav('Выбор раздела',A('../materials.html?book=workbook','← Ко всем рабочим тетрадям'),sheetIndex());
 const adjacent=(target,previous)=>{
  const base=numberedWorkbookUrl(part,target,explicitYear??'2026');
  const href=base&&explicitYear==='2026'?base+'&year=2026':base;
  return href?A(href,previous?'← Страница '+target:'Страница '+target+' →'):null;
 };
 const neighbors=()=>nav('Соседние виртуальные страницы',adjacent(page-1,true),sheetIndex(),adjacent(page+1,false));
 document.title=iso(part,page)+' · Виртуальная тетрадь · 2025/26';
 const rows=yearRows(index,refs,part,page,year);
 const blank=reason=>main.replaceChildren(sheetNav(),blankSheet(part,page,year,reason),neighbors());
 if(!rows.length)return blank(yearManifest(index,refs,year)?'empty':'retry');
 const byPath=new Map(await Promise.all(rows.map(async row=>[row.path,await json(row.path).catch(()=>null)])));
 const accepted=rows.filter(row=>reference?validReferenceCard(byPath.get(row.path),row):verifiedVirtualCard(byPath.get(row.path),row,part,page));
 if(!accepted.length)return blank('retry');
 const selection={book:'workbook',part,page};
 const full=!reference&&accepted.length===rows.length&&canVerifyExactPageClosure(selection)&&await json('registry/EXACT_PAGE_CLOSURE_PUBLIC.json')
  .then(proof=>verifyExactPageClosure(proof,selection,rows,p=>byPath.get(p))).catch(()=>false);
 const caption=reference?'Работаем в тетради':pageTitles[part+'/'+page]??'Работаем в тетради';
 const allCards=accepted.map(r=>byPath.get(r.path));
 if(embedded){bridgeSelection={part,page,year};for(const card of allCards)bridgeCards.set(card.id,String(card.exercise));}

 if(part===2&&page===27&&accepted.length===rows.length&&paper27Ready(allCards,year)){
  main.replaceChildren(sheetNav(),sheet(
   title('Петерсон · 3 класс · Тетрадь, часть 2','Страница 27','Урок 14 · Решение задач',year),
   renderPaper27(E,allCards,year,pilotP27?()=>pilotEvent('kuboschet:workbook-reveal'):undefined),E('footer',{class:'vp-sheet-foot'},
   E('span',{class:'vw-note'},'Рабочая тетрадь · '+year),
   E('span',{class:'vp-folio','aria-label':'Страница 27'},'27'))),
   neighbors());
  if(pilotP27){
   const root=main.querySelector('#p27-written-page.p27-paper');
   let token=null;try{token=globalThis.crypto?.randomUUID?.()}catch{/* A missing capability must not interrupt normal workbook rendering. */}
   if(root&&typeof token==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(token)){
    root.setAttribute('data-p27-pilot-token',token);pilotToken=token;pilotPaperRoot=root;
   }
  }
  return;
 }
 const plateRenderer=await loadPlateRenderer(part,page);
 const groups=new Map();
 for(const row of accepted){const n=groupNumber(String(row.exercise));if(!groups.has(n))groups.set(n,[]);groups.get(n).push(byPath.get(row.path));}
 const writingSlots=[], id='vw-sheet-task-body';
 const contents=E('div',{id},
  [...groups.entries()].map(([g,cards],i)=>{
   const label='vw-heading-'+(i+1);
   const items=cards.map(c=>item(c,part,page,reference,writingSlots,plateRenderer));
   const trio=part===2&&page===32&&items.length===3&&items.every(el=>el.querySelector('.vw-plate-holder'));
   const columnsClass='vp-columns'+(cards.length===1?' vw-single':'')+(trio?' vw-three-plates':'');
   return E('section',{class:'vp-exercise','aria-labelledby':label},
    E('h2',{id:label,class:cards.length===1?'vw-sr-only':null},'Задание ',S('vp-number',g+(String(cards[0].exercise).endsWith('*')?'*':''))),
    E('div',{class:columnsClass},items));
  }));
 if(contents.querySelector('.vw-illustrated-item')){contents.classList.add('vw-illustrated-folio');contents.dataset.leafPart=String(part);contents.dataset.leafPage=String(page)}
 const supplemental=reference&&part===2?providedSheetAnswer(page):null;
 const inlineSupplemental=!!supplemental&&[33,34].includes(page);
 const supplementalId='vw-supplemental-p'+page;
 const supplementalBlock=supplemental?E('details',{class:'vp-exercise',...(inlineSupplemental?{id:supplementalId}:{})},
  E('summary',{class:'vp-subtitle'},(page===33&&inlineSupplemental?'Задание № 1.':inlineSupplemental?'Задание № ':'Дополнительный ответ · № ')+supplemental.number+' · '+supplemental.title),
  P('По предоставленному листу: страница '+supplemental.page+', урок '+supplemental.lesson+'. Год и часть на листе не указаны.','vp-disclosure'),
  ...supplemental.lines.map(line=>P(line,'vp-subtitle'))):null;
 const toggle=(writingSlots?.length||inlineSupplemental)?E('button',{type:'button',class:'vw-show-solutions primary','aria-pressed':'false','aria-controls':id+(inlineSupplemental?' '+supplementalId:'')},'Показать решение'):null;
 toggle?.addEventListener('click',()=>{
  const show=toggle.getAttribute('aria-pressed')!=='true';
  for(const {card,slot,steps,fieldHolder,field,plateHolder,plate} of writingSlots){
   if(plateHolder)plateHolder.replaceChildren(show?(workbookPlate(plateRenderer?.renderWorkbookIllustration,card,true)??plate):plate);
   if(fieldHolder)fieldHolder.replaceChildren(show?(workbookPlate(plateRenderer?.renderWorkbookAnswerField,card,true)??field):field);
   if(show){
    const sample=renderVirtualWriting(card,{E,revealed:true});
    const details=steps.length?E('details',{},E('summary',{},'Разобрать подробнее'),E('ol',{},steps.map(line=>E('li',{},line)))):null;
    slot.replaceChildren(...[sample,details].filter(Boolean));
   }else slot.replaceChildren();
   slot.hidden=!show;slot.style.display=show?'':'none';
  }
  if(inlineSupplemental)supplementalBlock.open=show;
  toggle.textContent=show?'Скрыть решение':'Показать решение';
  toggle.setAttribute('aria-pressed',String(show));
 });
 main.replaceChildren(sheetNav(),
  sheet(E('div',{class:'vw-illustrated-head'},title('Петерсон · 3 класс · Тетрадь, часть '+part,'Страница '+page,caption,year),workbookMarginArt(allCards)),
  E('div',{class:'vp-intro'},P('Нажми прямо на задание, чтобы решить его.'),
   !reference&&part===2&&fullHint[page]?P(fullHint[page],'vp-disclosure'):null,toggle),
  contents,
  supplementalBlock,
  accepted.length<rows.length?P('Часть заданий не удалось открыть.','vw-mode-note'):null,
  E('footer',{class:'vp-sheet-foot'},E('span',{class:'vw-note'},'Рабочая тетрадь · '+year),
  E('span',{class:'vp-folio','aria-label':'Страница '+page},page))),
  neighbors());
}
if(!embedded&&'serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js?v='+release,{scope:'./',updateViaCache:'none'}).catch(()=>{});
if(embedded){
 main.addEventListener('click',event=>{
  const a=event.target.closest('a[href]');if(!a)return;
  event.preventDefault();
  const url=new URL(a.href,location.href),id=url.searchParams.get('id');
  if(url.origin!==location.origin||!url.pathname.endsWith('/lesson.html')||!bridgeSelection||!bridgeCards.has(id))return;
  toParent({type:'kuboschet:workbook-task',id,exercise:bridgeCards.get(id),...bridgeSelection});
 });
}
render().then(()=>{
 if(!embedded)return;
 const leaf=main.querySelector('.vp-sheet');
 if(!bridgeSelection||!leaf){toParent({type:'kuboschet:workbook-error'});return}
 if(pilotToken&&pilotPaperRoot?.isConnected&&leaf.querySelector('#p27-written-page.p27-paper')===pilotPaperRoot&&pilotPaperRoot.getAttribute('data-p27-pilot-token')===pilotToken&&leaf.querySelector('button[aria-controls="p27-written-page"][aria-pressed="false"]')){
  pilotBridgeReady=true;pilotEvent('kuboschet:workbook-pilot-ready');
 }
 let prev=0;const report=()=>{const height=Math.ceil(main.getBoundingClientRect().height)+2;if(height!==prev&&height>0){prev=height;toParent({type:'kuboschet:workbook-height',height})}};
 if(typeof ResizeObserver==='function')new ResizeObserver(report).observe(main);
 requestAnimationFrame(report);
}).catch(()=>{failure('Не удалось загрузить задания. Обнови страницу или открой обычный каталог.');toParent({type:'kuboschet:workbook-error'})});
