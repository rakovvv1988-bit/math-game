import {canVerifyExactPageClosure,verifyExactPageClosure} from './workbook-coverage.mjs?v=20261220-r40';
import {virtualWorkbookLeaves,virtualWorkbookRows,verifiedVirtualCard,parseVirtualWorkbook,virtualWorkbookUrl} from './virtual-workbook-data.mjs?v=20261220-r40';
import {pageTitles,exerciseArt,tasksOnPaper} from './virtual-workbook-art.mjs?v=20261220-r40';

import {paper27Ready,renderPaper27} from './virtual-p27-paper.mjs?v=20261220-r40';

const release='20261220-r40';
const main=document.getElementById('virtual-page-main');
const E=(tag,attrs={},...children)=>{
 const el=document.createElement(tag);for(const [k,v] of Object.entries(attrs))if(v!=null)el.setAttribute(k,String(v));
 for(const c of children.flat(Infinity))if(c!=null)el.append(c);return el;
};
const P=(text,cls)=>E('p',{class:cls},text), A=(href,text,cls)=>E('a',{href,class:cls},text);
const S=(cls,...content)=>E('span',{class:cls},content);
const pageIndex='virtual-workbook.html';
const catalog=(part,page)=>'index.html?'+new URLSearchParams({book:'workbook',...(part&&{part,page}),year:'2026'});
const memo=new Map();
const json=path=>{
 if(!memo.has(path))memo.set(path,fetch(path+'?v='+release,{credentials:'same-origin',cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('fetch');return r.json()}));
 return memo.get(path);
};
const title=(caption,heading,sub,pin)=>E('header',{class:'vp-sheet-head'},
 E('div',{},P(caption,'vp-kicker'),E('h1',{id:'vp-title'},heading),P(sub,'vp-subtitle')),S('vp-stamp',pin));
const sheet=(...children)=>E('article',{class:'vp-sheet','aria-labelledby':'vp-title'},children);
const nav=(label,...links)=>E('nav',{class:'vw-navigation','aria-label':label},links);
const indexLink=(text='Все виртуальные страницы')=>A(pageIndex,text);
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
  const printed=v.originalDividend!=null?[v.originalDividend,v.originalDivisor]:null;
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
function item(card,part,page){
 const id=card.id, art=exerciseArt(id), fallback=tasksOnPaper(card);
 const visual=paperVisual(card,art);
 const aside=art?.aside??fallback;
 const topic=art?.topic??card.topic;
 const summary=art?.prompt??card.prompt_summary;
 const a=A('lesson.html?'+new URLSearchParams({mode:'2026',id,from:'virtual-workbook'}),[
  S('vp-task-top',S('vw-task-label',S('vp-letter',card.exercise),E('strong',{class:'vw-task-topic'},topic)),S('vp-open','Решить ',E('span',{'aria-hidden':'true'},'→'))),
  S('vw-task-prompt',summary), visual, aside?S('vw-note vw-paper-note',aside):null,
  !visual||card.type==='word_problem'?scratch():null
 ],'vp-task vw-item'+(!visual&&card.type==='word_problem'?' vw-wide':''));
 a.setAttribute('aria-label','Задание '+card.exercise+'. '+topic);
 return a;
}
const groupNumber=display=>display.replace(/[а-я*]+$/u,'');
const fullHint={14:'Задание 2 продолжается на стр. 15.',24:'Задание 2 продолжается на стр. 25.',25:'Здесь заканчивается задание 2, начатое на стр. 24.'};
async function overview(index){
 const leaves=virtualWorkbookLeaves(index);
 if(!leaves.length)return failure('Не удалось загрузить список листов. Можно открыть обычный каталог.');
 const groups=[1,2,3].map(part=>({part,pages:leaves.filter(x=>x.part===part)})).filter(x=>x.pages.length>0);
 main.replaceChildren(A(catalog(),'← Обычный каталог 2026','vp-back'),sheet(
  title(heading,'Виртуальная тетрадь','Рисованные листы с интерактивными заданиями','Издание 2026'),
  E('div',{class:'vp-intro'},P('Выбери страницу, затем нажми на задание.'),P('Показываем только листы, где есть задания, сверенные с рабочей тетрадью 2026 года. На частичных листах пропуски не заполняем материалом другого года.','vp-disclosure')),
  groups.map(({part,pages})=>E('section',{class:'vp-exercise'},E('h2',{},'Часть '+part),
   E('ul',{class:'vw-tiles'},pages.map(({page,rows})=>E('li',{},A(virtualWorkbookUrl(part,page),[E('strong',{},'Страница '+page),E('span',{'data-state':''},'заданий: '+rows.length)],'vw-tile'))))))));
}
async function render(){
 const state=parseVirtualWorkbook(new URLSearchParams(location.search));
 if(!state)return failure('Выбери номер страницы и часть в указателе виртуальной тетради.');
 const index=await json('registry/engine-index.json');
 if(state.overview)return overview(index);
 const {part,page}=state;
 const rows=virtualWorkbookRows(index,part,page);
 if(!rows.length)return failure('Для этого листа пока нет подтверждённых заданий 2026 года.');
 const byPath=new Map(await Promise.all(rows.map(async row=>[row.path,await json(row.path).catch(()=>null)])));
 const accepted=rows.filter(row=>verifiedVirtualCard(byPath.get(row.path),row,part,page));
 if(!accepted.length)return failure('Не удалось подтвердить задания этой страницы. Повтори попытку или открой обычный каталог.');
 const selection={book:'workbook',part,page};
 const full=accepted.length===rows.length&&canVerifyExactPageClosure(selection)&&await json('registry/EXACT_PAGE_CLOSURE_PUBLIC.json')
  .then(proof=>verifyExactPageClosure(proof,selection,rows,p=>byPath.get(p))).catch(()=>false);
 const caption=(pageTitles[part+'/'+page]??'Работаем в тетради');
 const leaves=virtualWorkbookLeaves(index), pos=leaves.findIndex(x=>x.part===part&&x.page===page);
 const prev=leaves[pos-1],next=leaves[pos+1];
 const handoff=(x,dir)=>x?A(virtualWorkbookUrl(x.part,x.page),dir==='prev'?'← '+iso(x.part,x.page):iso(x.part,x.page)+' →'):null;
 const groups=new Map();
 for(const row of accepted){const n=groupNumber(row.exercise);if(!groups.has(n))groups.set(n,[]);groups.get(n).push(byPath.get(row.path));}
 document.getElementById('vw-header-workbook').setAttribute('href',catalog(part,page));
 document.title=iso(part,page)+' · Виртуальная тетрадь · 2026';
 const allCards=accepted.map(r=>byPath.get(r.path));
 if(part===2&&page===27&&accepted.length===rows.length&&paper27Ready(allCards)){
  main.replaceChildren(nav('Выбор режима',A(catalog(part,page),'← К обычному списку этой страницы'),indexLink()),sheet(
   title('Петерсон · 3 класс · Тетрадь, часть 2','Страница 27','Урок 14 · Решение задач','2026 · Сверено по фото'),
   renderPaper27(E,allCards),E('footer',{class:'vp-sheet-foot'},
   E('span',{class:'vw-note'},'Авторская рисованная версия. Фотография не опубликована.'),
   E('span',{class:'vp-folio','aria-label':'Страница 27'},'27'))),
   nav('Соседние виртуальные страницы',handoff(prev,'prev'),indexLink(),handoff(next,'next')));
  return;
 }
 main.replaceChildren(nav('Выбор режима',A(catalog(part,page),'← К обычному списку этой страницы'),indexLink()),sheet(
  title('Петерсон · 3 класс · Тетрадь, часть '+part,'Страница '+page,caption,'2026 · '+(full?'все задания сверены':'частичный лист')),
  E('div',{class:'vp-intro'},P('Нажми прямо на задание, чтобы решить его.'),
   P(full?'Авторская рисованная версия, не скан. Все задания этого печатного листа сверены.':
   'Авторская рисованная версия, не скан. Здесь только сверенные задания: полнота печатной страницы пока не подтверждена.','vp-disclosure'),
   part===1?P('Условия сверены с изданием 2026; независимая перепроверка решений ещё не завершена.','vp-disclosure'):null,
   part===2&&fullHint[page]?P(fullHint[page],'vp-disclosure'):null),
  [...groups.entries()].map(([g,cards])=>{
   const label='vw-heading-'+g.replace('.','-');
   return E('section',{class:'vp-exercise','aria-labelledby':label},
    E('h2',{id:label,class:cards.length===1?'vw-sr-only':null},'Задание ',S('vp-number',g+(cards[0].exercise.endsWith('*')?'*':''))),
    E('div',{class:'vp-columns'+(cards.length===1?' vw-single':'')},cards.map(c=>item(c,part,page))));
  }),
  !full?E('div',{class:'vw-unavailable'},P('Остальные задания на этот лист не добавлены.','vw-note')):null,
  E('footer',{class:'vp-sheet-foot'},E('span',{class:'vw-note'},'Рабочая тетрадь · Издание 2026'),E('span',{class:'vp-folio','aria-label':'Страница '+page},page))),
  nav('Соседние виртуальные страницы',handoff(prev,'prev'),indexLink(),handoff(next,'next')));
}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js?v='+release,{scope:'./',updateViaCache:'none'}).catch(()=>{});
render().catch(()=>failure('Не удалось загрузить задания. Обнови страницу или открой обычный каталог.'));
