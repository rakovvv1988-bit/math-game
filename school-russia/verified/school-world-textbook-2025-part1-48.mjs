// Плешаков · Окружающий мир, учебник, ч. 1 · с. 48. Современная пагинация, не сверка печатного экземпляра 2025.
function plants(e){
 const art=[
  ['Яблоки','<path d="M37 33q-19-11-25 9-5 19 13 32 9 6 16-1 13 6 24-9 13-27-5-32-9-3-19 4z" fill="#d39666" stroke="#ad735b" stroke-width="2"/><path d="M42 36q1-12 5-18m0 7q6-13 22-9-4 12-22 9z" fill="#7da174" stroke="#627e5c" stroke-width="2"/>'],
  ['Лимоны','<path d="M18 45q5-20 27-21 17 1 24 11l10 7-5 9q-5 24-26 27-17 1-27-10l-8-4 5-8z" fill="#e4bd5e" stroke="#b49755" stroke-width="2"/><path d="M54 26q6-16 23-13-4 13-23 13z" fill="#7da174" stroke="#627e5c" stroke-width="2"/>'],
  ['Щавель','<g fill="#83a478" stroke="#638565" stroke-width="2"><path d="M44 76q-24-13-27-41 24 9 27 41z"/><path d="M48 75q-14-26-2-58 20 24 2 58z"/><path d="M51 76q4-30 30-40 1 27-30 40z"/><path d="M42 79q-19-2-31-16 13-3 31 16zm10 0q12-19 31-20-4 15-31 20z"/></g>']
 ];
 return e('div',{'aria-label':'Три примера растений с органическими кислотами',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([title,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="93" height="90" viewBox="0 0 93 90"><rect width="93" height="90" rx="12" fill="#eef2e7"/>'+shape+'</svg>'),alt:'',width:93,height:90}),e('figcaption',{},title))));
}
const practice='Практическая работа';
export const worldTextbook2025Part1Page48={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:48,volume:'world-textbook-1',
 title:'Разнообразие веществ',section:'Эта удивительная природа',lesson:null,partial:true,first:1,
 sections:[{id:'practice',title:practice,technicalNumbers:[1,2]}],
 tasks:[
  {number:1,section:practice,sectionId:'practice',prompt:'Вместе с учителем выясни, есть ли крахмал в выданных образцах. Ищи изменение цвета при школьной пробе с раствором йода.',
   work:['Если появилась тёмно-синяя или сине-фиолетовая окраска, опыт показывает наличие крахмала. Записывай фактический цвет каждого образца.'],
   steps:['Учитель готовит раствор и показывает безопасный порядок действий. Не проводи пробу один и не ешь образцы после проверки.']},
  {number:2,section:practice,sectionId:'practice',prompt:'Запиши и зарисуй результаты исследования в рабочей тетради.',
   work:['Шаблон: название образца → цвет до и после опыта → вывод о крахмале. Например, у кусочка картофеля может появиться тёмное пятно, если в нём обнаружен крахмал.'],
   steps:['Зарисуй каждый свой образец и закрась место, где заметил изменение. Не заменяй результат опыта догадкой: если цвет не изменился, запиши это наблюдение.']}
 ],
 afterTasks:[
  {after:2,kind:'reading',text:'Лимонная кислота есть в лимонах, яблочная — в яблоках, щавелевая — в щавеле. При скисании молока образуется молочная кислота.',illustration:plants},
  {after:2,kind:'reading',text:'Некоторые кислоты в пище придают кислый вкус, но неизвестные вещества пробовать нельзя. Концентрированные растворы могут вызывать ожоги. Столовый уксус — водный раствор уксусной кислоты. Из-за загрязнения воздуха могут образовываться кислоты, которые затем попадают на землю с осадками. Об этом подробнее на следующем листе.'}
 ]
};
