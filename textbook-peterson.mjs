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
 '2022/1/82':{
  title:'Как упростить действия с большими числами',
  provenance:'Правила и схемы написаны заново. Числа и действия сверены с присланной страницей.',
  rule:'Сначала выбери способ счёта. В длинной сумме ищи слагаемые, которые легко объединить в круглое число. Скобки задают порядок вычислений: сначала посчитай то, что внутри. Если в выражении остались только умножение и деление, выполняй их слева направо.',
  groups:[
   ['Сложи в уме. Подчеркни слагаемые, которые удобно объединить.',['23 + 24 + 25 + 26 + 27','(36 + 25) + 75 + (64 + 100)']],
   ['Найди короткий ход. Покажи, что ты сделал первым.',['71 300 + 2 996 + 4 + 700','9 998 + 405 + 2 + 95 + 2 500','(18 607 + 458) − 17 607','32 584 − (32 564 + 19)']],
   ['Запиши в столбик и проверь вычисление.',['55 796 208 + 603 917','41 002 600 − 25 624']],
   ['Заполни пропуски и объясни, когда при сложении и вычитании появляется ноль.',['□ + 16 504 = 16 504','34 290 + □ = 34 290','7 009 072 − □ = 0']],
   ['Обведи часть выражения, которую вычислишь первой. Затем вычисли целиком.',['67 546 − (5 624 + 14 976)','(80 000 − 46 980) + 7 589']],
   ['Поставь над каждым знаком номер действия. Сравни, где первая операция меняется.',['a : (b − c) · d + k · (m : n)','a : b − c · (d + k · m) : n','a : (b − c · d) + k · m : n','(a : b − c) · d + k · (m : n)']],
   ['Составь короткую цепочку вычислений и проверь, где заканчивается каждая скобка.',['100 000 − (5 020 + 72 396) − 2 973','(206 400 − 40 287) − (50 266 + 103 924)']],
   ['Новая задача с теми же числами. В сортировочной 3 600 деталей в трёх ящиках. В синем ящике 1 265 деталей, в жёлтом на 348 больше. Сколько деталей в зелёном? На сколько их меньше, чем в синем?',[]]
  ]
 },
 '2024/1/82':{title:'Многозначные числа',rule:'Значение цифры зависит от её места. Удобно читать длинное число группами по три цифры, начиная с правого края.',practice:['Разложи 204 081 по разрядам. Какие разряды нулевые?','Поменяй местами цифры десятков и тысяч в числе 36 720. Запиши новое число.']},
 '2024/1/95':{title:'Единицы длины',rule:'Когда одну и ту же длину выражаем в более мелких единицах, число становится больше: например, в одном метре сто сантиметров.',practice:['Вырази 3 м 18 см в сантиметрах.','Вырази 4 км 70 м в метрах.']}
};
// These models use our own examples, not images or exercise text from a book.
const models={
 ...models2022,
 ...models2022Extra,
 '2022/1/82':{label:'Пример: удобная группировка',cells:['15 200 + 180 + 820','15 200 + (180 + 820)','15 200 + 1 000 = 16 200']},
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
  if(ready(y,p,n)){
   a.setAttribute('aria-label','Страница '+n+', сверена полностью');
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
   e('p',{class:'portal-meta study-sheet-status'},n?(n.provenance??'Авторский пример по теме. Это не копия страницы учебника.'):'Номер есть в указателе, но учебного материала по нему пока нет.'));
  const exercises=n?[
    ...(lesson?[e('h4',{class:'portal-eyebrow study-lesson-number'},'Урок '+lesson)]:[]),
    e('p',{},n.rule),...(surface?[surface]:[]),e('h4',{},'Попробуй сам'),
    e('ol',{class:'study-worklist'},...(n.groups?n.groups.map(([prompt,lines])=>e('li',{class:'study-sheet-exercise'},e('p',{},prompt),...(lines.length?[e('ul',{class:'study-diagram'},...lines.map(x=>e('li',{class:'study-diagram-cell'},x)))]:[]))):n.practice.map(x=>e('li',{class:'study-sheet-exercise'},x))))
   ]:[e('p',{},'Здесь не подставляется одноимённая страница из другого выпуска.')];
  host.append(e('article',{class:'portal-section study-sheet'+(n?'':' study-sheet--empty')},heading,...exercises,...(n?.held?.length?[e('p',{class:'portal-meta'},...n.held)]:[]),within));
 }
 if(available.length)host.append(e('section',{class:'portal-section','aria-label':'Подготовленные страницы'},e('h3',{},'Есть материалы'),e('div',{class:'portal-actions'},...available.map(k=>pageLink('Стр. '+k[2],...k)))));
 host.append(readiness,list);
}
