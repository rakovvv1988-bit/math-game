const params=new URLSearchParams(location.search);
const book=params.getAll('book').length===1&&params.get('book')==='workbook'?'workbook':'textbook';
const workbook=book==='workbook';
const E=(tag,cls,...children)=>{const a=document.createElement(tag);if(cls)a.className=cls;a.append(...children);return a;};
const data=[
 ['±','Математика','Петерсон · 3 класс',workbook?'peterson/virtual-workbook.html':'peterson/index.html?book=textbook'],
 ['Аа','Русский язык','Канакина, Горецкий · Школа России', 'shkola-rossii.html?subject=ru&book='+book],
 ['✦','Окружающий мир','Плешаков · Школа России','shkola-rossii.html?subject=world&book='+book]
];
const heading=workbook?'Решения в рабочих тетрадях':'Решения по учебникам';
document.title=heading+' · Кубосчёт';
for(const link of document.querySelectorAll('[data-material]'))if(link.dataset.material===book)link.setAttribute('aria-current','page');
const tile=([mark,title,desc,href])=>{
 const a=E('a','portal-card',E('span','portal-card-icon',mark),E('h2','',title),E('p','',desc),E('span','portal-card-go',(workbook?'К рабочим тетрадям':'К учебникам')+' →'));
 a.href=href;a.querySelector('.portal-card-icon').setAttribute('aria-hidden','true');return a;
};
document.getElementById('portal-materials-root').replaceChildren(
 E('p','portal-eyebrow','Учебный портал · 3 класс'),E('h1','',heading),
 E('p','','Сначала выбери предмет, затем пособие и часть. Там, где материала пока нет, это будет указано.'),
 E('div','portal-grid',...data.map(tile)));
