import {notebook,makeNotebook} from './textbook-peterson-82.mjs?v=20261221-p82a';
import {pageIsReady} from './textbook-peterson-readiness.mjs?v=20261221-ready1';
import {notes2022,models2022} from './textbook-peterson-22.mjs?v=20261221-22j';
import {notes2022 as notes2022Extra,models2022 as models2022Extra} from './textbook-peterson-22-extra.mjs?v=20261221-22k';
import {lessonNumbers} from './textbook-peterson-lessons.mjs?v=20261221-lesson1';
// Bibliographic page bounds, not a claim that the corresponding content is available.
export const editions = Object.freeze({2022:Object.freeze([112,96,80]),2024:Object.freeze([112,96,80])});
const pick=(p,key,re,fallback)=>{const a=p.getAll(key);return a.length===1&&re.test(a[0])?Number(a[0]):fallback;};
export function editionSelection(search){
 const p=new URLSearchParams(search),year=pick(p,'year',/^202[24]$/,2022),part=pick(p,'part',/^[123]$/,1);
 const max=editions[year][part-1],wanted=pick(p,'page',/^[1-9][0-9]{0,2}$/,0);
 return {year,part,max,page:wanted<=max?wanted:0};
}
const notes={
 ...notes2022,
 ...notes2022Extra,
 '2022/1/82':{title:'Свойства действий с многозначными числами',sourceRule:true,provenance:'Условия без ответов. Чтобы поработать с заданием, открой отдельную тетрадь.',rule:'Для многозначных чисел действуют все уже изученные свойства арифметических действий и правила, в том числе порядок вычислений.',groups:notebook.map(t=>[t.prompt,t.items])},
 '2024/1/82':{title:'Многозначные числа',rule:'Значение цифры зависит от её места. Удобно читать длинное число группами по три цифры, начиная с правого края.',practice:['Разложи 204 081 по разрядам. Какие разряды нулевые?','Поменяй местами цифры десятков и тысяч в числе 36 720. Запиши новое число.']},
 '2024/1/95':{title:'Единицы длины',rule:'Когда одну и ту же длину выражаем в более мелких единицах, число становится больше: например, в одном метре сто сантиметров.',practice:['Вырази 3 м 18 см в сантиметрах.','Вырази 4 км 70 м в метрах.']}
};
// These models use our own examples, not images or exercise text from a book.
const models={
 ...models2022,
 ...models2022Extra,
 '2022/1/82':{label:'Отдельный пример: удобная группировка',cells:['15 200 + 180 + 820','15 200 + (180 + 820)','15 200 + 1 000 = 16 200']},
 '2024/1/82':{label:'Пример: группы разрядов',cells:['Число: 173 046','Класс тысяч: 173','Класс единиц: 046']},
 '2024/1/95':{label:'Пример: переход к сантиметрам',cells:['1 м 75 см','100 см + 75 см','175 см']}
};
const doc=globalThis.document,host=doc?.getElementById('edition-root');
if(host){
 const {year,part,page,max}=editionSelection(globalThis.location.search);
 const href=(y,p,n=0)=>'?'+new URLSearchParams({year:y,part:p,...(n?{page:n}:{})});
 const e=(name,attrs={},...children)=>{const x=doc.createElement(name);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);x.append(...children);return x;};
 const link=(text,url,active=false)=>e('a',{href:url,class:'portal-button '+(active?'portal-button-primary':'portal-button-secondary'),...(active?{'aria-current':'page'}:{})},text);
 const years=e('nav',{class:'portal-actions','aria-label':'Год издания'},...([2022,2024].map(y=>link(String(y),href(y,part),y===year))));
 const parts=e('nav',{class:'portal-actions','aria-label':'Часть учебника'},...([1,2,3].map(p=>link('Часть '+p,href(year,p),p===part))));
 const form=e('form',{method:'get',class:'portal-actions'},e('input',{type:'hidden',name:'year',value:year}),e('input',{type:'hidden',name:'part',value:part}),e('label',{},'Страница ',e('input',{type:'number',name:'page',inputmode:'numeric',min:1,max,required:'',value:page||''})),e('button',{class:'portal-button portal-button-primary',type:'submit'},'Открыть'));
 const available=Object.keys(notes).map(x=>x.split('/').map(Number)).filter(([y,p])=>y===year&&p===part).sort((a,b)=>a[2]-b[2]);
 const ready=(y,p,n)=>{const key=[y,p,n].join('/');return pageIsReady(key,lessonNumbers[key],notes[key]);};
 const pageLink=(label,y,p,n)=>{
  const a=link(label,href(y,p,n),page===n);
  const hasRule=notes[[y,p,n].join('/')]?.sourceRule===true;
  if(hasRule)a.append(e('span',{class:'p82-rule-tag'},'Есть правило'));
  if(ready(y,p,n)){
   a.setAttribute('aria-label','Страница '+n+', сверена полностью'+(hasRule?', есть правило':''));
   a.append(e('span',{class:'study-ready-badge','aria-hidden':'true'},'✓'));
  }
  return a;
 };
 const fullyChecked=available.filter(k=>ready(...k)).length;
 const readiness=e('p',{class:'portal-meta study-readiness-guide'},'✓ — номер урока и все задания сверены: совпадают смысл, примеры и задачи.'+
   (fullyChecked?' Полностью сверено: '+fullyChecked+'.':' В этой части пока нет полностью сверенных страниц.'));
 const list=e('details',{},e('summary',{},'Все номера: 1–'+max),e('div',{class:'portal-actions'},...Array.from({length:max},(_,i)=>pageLink(String(i+1),year,part,i+1))));
 host.replaceChildren(years,parts,e('h2',{},year+' · Часть '+part),form);
 if(page){
  const key=[year,part,page].join('/'),n=notes[key],model=models[key],lesson=lessonNumbers[key];
  const within=e('nav',{class:'portal-actions','aria-label':'Соседние страницы'});
  if(page>1)within.append(link('← Предыдущая',href(year,part,page-1)));
  if(page<max)within.append(link('Следующая →',href(year,part,page+1)));
  const surface=model?e('figure',{class:'study-surface'},
   e('figcaption',{},model.label),
   e('ol',{class:'study-diagram'},...model.cells.map(cell=>e('li',{class:'study-diagram-cell'},cell)))):null;
  const heading=e('header',{class:'study-sheet-heading'},e('p',{class:'portal-eyebrow'},'Страница '+page),
   e('h3',{},n?.title??'Материал ещё не подготовлен'),
   ...(key==='2022/1/82'?[]:[e('p',{class:'portal-meta study-sheet-status'},n?(n.provenance??'Авторский пример по теме. Это не копия страницы учебника.'):'Номер есть в указателе, но учебного материала по нему пока нет.')]));
  const startNotebook=ix=>{
   const b=e('button',{class:'portal-button portal-button-secondary',type:'button','aria-label':'Открыть тетрадь: задание '+(ix+1)},'Задание '+(ix+1));
   b.addEventListener('click',()=>{const d=makeNotebook(e,ix,b);host.append(d);if(d.showModal)d.showModal();else d.setAttribute('open','');});return b;
  };
  const sourceLeaf=key==='2022/1/82', solutions=sourceLeaf&&new URLSearchParams(location.search).get('view')==='solutions';
  const labels=[null,['а','б','в','г'],['а','б'],null,['а','б'],['1','2','3','4'],['а','б']];
  const art=e('div',{class:'p82-schools','aria-hidden':'true'},...['a','b','c'].map(k=>e('span',{class:'p82-school p82-school-'+k})));
  const makeExercise=([prompt,lines],ix)=>e('li',{class:'study-sheet-exercise'},e('p',{},prompt),
   ...(lines.length?[e('ul',{class:'study-diagram'},...lines.map((x,k)=>e('li',{class:'study-diagram-cell'},...(sourceLeaf&&labels[ix]?[e('span',{class:'p82-item-letter'},labels[ix][k]+') ')]:[]),x)))]:[]),
   ...(sourceLeaf&&ix===7?[art]:[]));
  const lessonHeading=lesson?e('h4',{class:'portal-eyebrow study-lesson-number'},'Урок '+lesson):null;
  if(solutions){
   host.append(e('section',{class:'portal-section p82-solutions','aria-labelledby':'p82-choose-task'},
    e('p',{class:'portal-eyebrow'},'Петерсон · 2022 · часть 1 · страница 82'),
    e('h3',{id:'p82-choose-task'},'Решения заданий'),
    e('div',{class:'portal-actions'},...notebook.map((_,i)=>startNotebook(i))),
    link('← К странице учебника',href(year,part,page))));
  } else if(sourceLeaf){
   host.append(e('article',{class:'portal-section study-sheet p82-reader', 'aria-label':'Виртуальная страница 82'},
    heading,lessonHeading,
    e('ol',{class:'study-worklist'},makeExercise(n.groups[0],0)),
    e('section',{class:'p82-rule'},e('h4',{},'Правило'),e('p',{},n.rule)),
    e('ol',{class:'study-worklist',start:'2'},...n.groups.slice(1).map((group,i)=>makeExercise(group,i+1)))));
   host.append(e('nav',{class:'portal-actions p82-after-sheet','aria-label':'После страницы учебника'},link('К решениям заданий',href(year,part,page)+'&view=solutions'),within));
  } else {
   const exercises=n?[
    ...(lessonHeading?[lessonHeading]:[]),e('p',{},n.rule),...(surface?[surface]:[]),
    e('ol',{class:'study-worklist'},...(n.groups?n.groups.map(makeExercise):n.practice.map(x=>e('li',{class:'study-sheet-exercise'},x))))
   ]:[e('p',{},'Здесь не подставляется одноимённая страница из другого выпуска.')];
   host.append(e('article',{class:'portal-section study-sheet'+(n?'':' study-sheet--empty')},heading,...exercises,...(n?.held?.length?[e('p',{class:'portal-meta'},...n.held)]:[]),within));
  }
 }
 if(available.length)host.append(e('section',{class:'portal-section','aria-label':'Подготовленные страницы'},e('h3',{},'Есть материалы'),e('div',{class:'portal-actions'},...available.map(k=>pageLink('Стр. '+k[2],...k)))));
 host.append(readiness,list);
}
