// Плешаков · Окружающий мир, учебник, ч. 1 · с. 51. Современная пагинация, не сверка печатного экземпляра 2025.
function trials(e){
 const art=[
  ['Нагревание: видны пузырьки','<path d="M66 103h48" stroke="#cf947c" stroke-width="5" stroke-linecap="round"/><g fill="#e1f0eb" stroke="#78a8b7" stroke-width="1.5"><circle cx="151" cy="79" r="3"/><circle cx="154" cy="69" r="2"/><circle cx="149" cy="60" r="2.8"/></g>'],
  ['Охлаждение: вода движется по трубке','<path d="M75 65q13-19 31 0l-4 18q-16-3-31 1z" fill="#8bb4c8"/><path d="M144 92V48" stroke="#73a6c0" stroke-width="3"/><path d="M153 75V49m-5 6 5-6 5 6" fill="none" stroke="#648c9f" stroke-width="2"/>']
 ];
 const base='<path d="M78 40q0-12 9-12h57q10 0 10 10v50" stroke="#6b8797" stroke-width="3" fill="none"/><path d="M74 43h19m-15 0v15q-13 12-15 30-3 13 10 14h30q11-1 9-12-2-19-16-32V43" fill="#f3f7ef" stroke="#718a96" stroke-width="2.5"/><path d="M131 73h38l-4 27h-29z" fill="#a9cbd6" stroke="#7696a2" stroke-width="2"/><path d="M134 81h32" stroke="#d7e6ea" stroke-width="2"/>';
 return e('div',{'aria-label':'Две схемы школьных демонстраций с воздухом',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([title,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="210" height="120" viewBox="0 0 210 120"><rect width="210" height="120" rx="12" fill="#eef2e7"/>'+base+shape+'</svg>'),alt:'',width:210,height:120}),e('figcaption',{},title))));
}
const practice='Свойства воздуха';
const discussion='Объясни наблюдение';
export const worldTextbook2025Part1Page51={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:51,volume:'world-textbook-1',
 title:'Воздух и его охрана',section:'Эта удивительная природа',lesson:null,partial:true,first:3,
 sections:[{id:'practice',title:practice,technicalNumbers:[3,4]},{id:'discussion',title:discussion,technicalNumbers:[5]}],
 tasks:[
  {number:3,section:practice,sectionId:'practice',prompt:'Имеет ли чистый воздух собственный запах?',
   work:['Чистый воздух не имеет собственного запаха. Запахи еды или цветов мы ощущаем, когда вместе с воздухом до нас доходят вещества с запахом.'],
   steps:['Сравни две комнаты с разными запахами: это не разные «запахи воздуха», а разные примеси. По отсутствию запаха нельзя определить безопасность воздуха.']},
  {number:4,section:practice,sectionId:'practice',prompt:'По двум демонстрациям определи, что происходит с воздухом при нагревании и при охлаждении.',
   illustration:trials,
   work:['При нагревании в школьном опыте из трубки заметны пузырьки. При охлаждении вода поднимается по трубке. Для воздуха, который может менять объём, это показывает: при нагревании он расширяется, при охлаждении сжимается.'],
   steps:['Эти опыты показывает учитель. Сравни два наблюдения и запиши отдельный вывод для нагревания и охлаждения. Не нагревай колбы или закрытые сосуды самостоятельно.']},
  {number:5,displayNumber:'1',section:discussion,sectionId:'discussion',
   prompt:'Почему воздух расширяется при нагревании и сжимается при охлаждении? Объясни с помощью модели движущихся частиц и проверь себя на страницах самопроверки.',
   work:['При нагревании частицы газа в среднем движутся быстрее. Если газу есть куда расшириться и давление почти не меняется, он занимает больше места. При охлаждении частицы движутся медленнее и объём уменьшается.'],
   steps:['Важно: сами частицы не растут. Меняется то, насколько далеко они в среднем находятся друг от друга.']}
 ],
 afterTasks:[{after:4,kind:'summary',text:'В обычных условиях воздух прозрачен и бесцветен. Чистый воздух не имеет запаха. В показанных опытах воздух расширяется при нагревании и сжимается при охлаждении.'}]
};
