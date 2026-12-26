const root=document.querySelector('#portal-materials-root');
const data={
 math:{name:'Математика',author:'Петерсон и Моро',icon:'±',textbook:'textbook-peterson.html',workbook:'peterson/virtual-workbook.html'},
 ru:{name:'Русский язык',author:'Канакина, Горецкий',icon:'Аа'},
 world:{name:'Окружающий мир',author:'Плешаков',icon:'✦'}
};
const params=new URLSearchParams(location.search);
const subject=params.get('subject');
const active=Object.hasOwn(data,subject)?data[subject]:null;
const E=(tag,cls,...kids)=>{const a=document.createElement(tag);if(cls)a.className=cls;a.append(...kids);return a;};
const a=(href,cls,...kids)=>{const link=E('a',cls,...kids);link.href=href;return link;};
function card(href,mark,label,desc,action){
 const icon=E('span','portal-card-icon',mark);icon.setAttribute('aria-hidden','true');
 return a(href,'portal-card',icon,E('h2','',label),E('p','',desc),E('span','portal-card-go',action+' →'));
}
if(active){
 document.title=active.name+' · Учебные материалы';
 const go=type=>active[type]??('shkola-rossii.html?'+new URLSearchParams({subject,book:type}));
 root.replaceChildren(a('materials.html','portal-secondary-link','← Все предметы'),
 E('p','portal-eyebrow','3 класс · '+(subject==='math'?'Петерсон и Моро':active.author)),E('h1','',active.name),
 E('p','portal-lead','Выбери, по какому пособию занимаешься.'),
 E('div','portal-grid material-options',card(go('textbook'),'▤',subject==='math'?'Учебник · Петерсон':'Учебник','Открой нужную часть и страницу.','Открыть учебник'),card(go('workbook'),'▦',subject==='math'?'Рабочая тетрадь · Петерсон':'Рабочая тетрадь','Найди страницу и разбор задания.','Открыть тетрадь'),...(subject==='math'?[card('moro-catalog.html','▤','Учебник · Моро','Школа России. Выбери выпуск, часть и страницу.','Открыть учебник'),card('moro-catalog.html?year=2026&type=work&part=1','▦','Рабочая тетрадь · Моро','Издания и ISBN · задания пока не добавлены.','Смотреть издания')]:[])));
}else{
 root.replaceChildren(E('p','portal-eyebrow','Учебные материалы · 3 класс'),E('h1','','Выбери предмет'),
 E('p','portal-lead','Затем выбери учебник или рабочую тетрадь.'),
 E('div','portal-grid',...Object.entries(data).map(([id,x])=>card('materials.html?subject='+id,x.icon,x.name,x.author,'Выбрать пособие')),card('grade3-catalog.html?subject=reading','Л','Литературное чтение','Климанова · каталог изданий','Об изданиях'),card('grade3-catalog.html?subject=english','En','Английский язык','Spotlight · каталог изданий','Об изданиях')));
}
