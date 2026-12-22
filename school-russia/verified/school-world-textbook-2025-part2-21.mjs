// Плешаков · Окружающий мир, учебник, ч. 2 · с. 21. Современная пагинация, не сверка печатного экземпляра 2025.
function plants(e){
 const art=[
  ['Белена','<path d="M47 72V23m0 32-19-9 5-9 14 9m2-4 18-14 3 10-17 11m-7 12-17-1 6-7 12 4" fill="#84a475" stroke="#688763" stroke-width="2"/><path d="M45 31q-15-9-5-17 7-5 12 3 10-3 13 3-1 11-13 13z" fill="#e0c995" stroke="#9e9179" stroke-width="2"/><circle cx="50" cy="24" r="4" fill="#7c5c6e"/>'],
  ['Вороний глаз','<path d="M47 73V22m0 23q-19-21-33-10 3 14 31 16-21 7-27 21 21 2 29-20 1 24 24 21-4-20-23-23 23 0 30-17-19-7-31 13" fill="#84a475" stroke="#688763" stroke-width="2"/><circle cx="47" cy="20" r="8" fill="#667792" stroke="#515d73" stroke-width="2"/>'],
  ['Дурман','<path d="M48 74V40m0 14-24-9 5-8 19 9 23-10 6 8-29 12m-1 7-16-3 4 9 12-3" fill="#84a475" stroke="#688763" stroke-width="2.2"/><path d="M47 43L36 24l-13-7 8-6 7 3 9-5 8 4 11-2 7 7-15 6z" fill="#f3efdc" stroke="#b3a98a" stroke-width="2"/>'],
  ['Ландыш','<path d="M48 76q-25-24-24-47 20 9 24 47 5-32 19-52 10 18-19 52z" fill="#84a475" stroke="#688763" stroke-width="2"/><path d="M45 69q3-36 11-49" fill="none" stroke="#688763" stroke-width="2"/><g fill="#f4efdf" stroke="#b0ad91"><path d="M54 23q-8 0-5 9h8q3-9-3-9zM50 34q-8 0-5 9h8q3-9-3-9zM47 46q-8 0-5 9h8q3-9-3-9z"/></g>'],
  ['Волчье лыко','<path d="M46 75l6-55m-3 26q-22-20-29-8 13 12 28 11m2-10q19-22 26-9-9 14-26 14m2-13q-13-18-20-12 5 10 20 15" fill="#84a475" stroke="#688763" stroke-width="2"/><g fill="#c5796d" stroke="#a4635d" stroke-width="1"><circle cx="48" cy="46" r="4"/><circle cx="53" cy="52" r="4"/><circle cx="47" cy="56" r="4"/><circle cx="51" cy="62" r="4"/></g>']
 ];
 return e('div',{'aria-label':'Пять схематичных растений из учебной иллюстрации; не определитель съедобности',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([title,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="93" height="85" viewBox="0 0 93 85"><rect width="93" height="85" rx="12" fill="#eef2e7"/>'+shape+'</svg>'),alt:'',width:93,height:85}),e('figcaption',{},title))));
}
const practice='Работа с атласом';
export const worldTextbook2025Part2Page21={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:21,volume:'world-textbook-2',
 title:'Природа и наша безопасность',section:'Наша безопасность',lesson:null,partial:true,first:1,
 introParagraphs:['Продолжение правил о грозе. На открытом месте нельзя рассчитывать на куст или яму как на надёжное укрытие. Заранее уйди со взрослым в закрытое здание или автомобиль с жёсткой крышей.'],
 sections:[{id:'practice',title:practice,technicalNumbers:[1],unnumbered:true}],
 tasks:[{number:1,displayNumber:'',unnumbered:true,section:practice,sectionId:'practice',continuedOn:22,
  prompt:'Рассмотри иллюстрации опасных растений и грибов на с. 21–22. Какие признаки видно на рисунках? Найди сведения по названиям в атласе-определителе.',
  illustration:plants,
  work:['На рисунках растений можно сравнить форму листьев, цветки и плоды. Например, у ворониного глаза показаны крупные листья и одна тёмная ягода, у ландыша — белые цветки-колокольчики, у дурмана — крупный трубчатый цветок.'],
  steps:['Для грибов со с. 22 сравни только то, что видно на рисунке: форму и цвет шляпки, ножку и то, растут ли они группой. Такие признаки помогают работать с атласом, а не определять, можно ли что-то есть.']}
 ]
};
