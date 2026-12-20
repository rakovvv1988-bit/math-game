// Bibliographic page bounds, not a claim that the corresponding content is available.
export const editions = Object.freeze({2022:Object.freeze([112,96,80]),2024:Object.freeze([112,96,80])});
const pick=(p,key,re,fallback)=>{const a=p.getAll(key);return a.length===1&&re.test(a[0])?Number(a[0]):fallback;};
export function editionSelection(search){
 const p=new URLSearchParams(search),year=pick(p,'year',/^202[24]$/,2022),part=pick(p,'part',/^[123]$/,1);
 const max=editions[year][part-1],wanted=pick(p,'page',/^[1-9][0-9]{0,2}$/,0);
 return {year,part,max,page:wanted<=max?wanted:0};
}
const notes={
 '2022/1/82':{title:'Свойства действий с многозначными числами',rule:'В сумме можно переставить слагаемые и сгруппировать их так, чтобы удобнее было считать. При вычитании просто менять числа местами нельзя.',practice:['Перегруппируй слагаемые: 18 250 + 375 + 625 + 750.','Сравни без калькулятора: (26 000 + 360) − 25 000 и (26 000 − 25 000) + 360.']},
 '2024/1/82':{title:'Многозначные числа',rule:'Значение цифры зависит от её места. Удобно читать длинное число группами по три цифры, начиная с правого края.',practice:['Разложи 204 081 по разрядам. Какие разряды нулевые?','Поменяй местами цифры десятков и тысяч в числе 36 720. Запиши новое число.']},
 '2024/1/95':{title:'Единицы длины',rule:'Когда одну и ту же длину выражаем в более мелких единицах, число становится больше: например, в одном метре сто сантиметров.',practice:['Вырази 3 м 18 см в сантиметрах.','Вырази 4 км 70 м в метрах.']}
};
// These models use our own examples, not images or exercise text from a book.
const models={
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
 const sample=Object.keys(notes).map(x=>x.split('/').map(Number)).find(([y,p])=>y===year&&p===part);
 const list=e('details',{},e('summary',{},'Все номера: 1–'+max),e('div',{class:'portal-actions'},...Array.from({length:max},(_,i)=>link(String(i+1),href(year,part,i+1),page===i+1))));
 host.replaceChildren(years,parts,e('h2',{},year+' · Часть '+part),form);
 if(page){
  const key=[year,part,page].join('/'),n=notes[key],model=models[key];
  const within=e('nav',{class:'portal-actions','aria-label':'Соседние страницы'});
  if(page>1)within.append(link('← Предыдущая',href(year,part,page-1)));
  if(page<max)within.append(link('Следующая →',href(year,part,page+1)));
  const surface=model?e('figure',{class:'study-surface'},
   e('figcaption',{},model.label),
   e('ol',{class:'study-diagram'},...model.cells.map(cell=>e('li',{class:'study-diagram-cell'},cell)))):null;
  const heading=e('header',{class:'study-sheet-heading'},e('p',{class:'portal-eyebrow'},'Страница '+page),
   e('h3',{},n?.title??'Материал ещё не подготовлен'),
   e('p',{class:'portal-meta study-sheet-status'},n?'Авторский пример по теме. Это не копия страницы учебника.':'Номер есть в указателе, но учебного материала по нему пока нет.'));
  const exercises=n?[
    e('p',{},n.rule),...(surface?[surface]:[]),e('h4',{},'Попробуй сам'),
    e('ol',{class:'study-worklist'},...n.practice.map(x=>e('li',{class:'study-sheet-exercise'},x)))
   ]:[e('p',{},'Здесь не подставляется одноимённая страница из другого выпуска.')];
  host.append(e('article',{class:'portal-section study-sheet'+(n?'':' study-sheet--empty')},heading,...exercises,within));
 }else if(sample)host.append(e('div',{class:'portal-actions'},link('Открыть учебный пример · стр. '+sample[2],href(...sample))));
 host.append(list);
}
