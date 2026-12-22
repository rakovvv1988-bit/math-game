// Плешаков · Окружающий мир, учебник, ч. 1 · с. 52. Современная пагинация, не сверка печатного экземпляра 2025.
function scenes(e){
 const art=[
  ['Птицы в небе','<path d="M0 83q39-15 76-5t75-1v22H0z" fill="#9fc8d5"/><g fill="none" stroke="#f8f6e8" stroke-linecap="round"><path d="M22 30q23-3 50 16 24-19 55-16" stroke-width="8"/><path d="M71 45l6 10" stroke-width="5"/><path d="M109 15q8-2 17 5 7-6 15-6m-123 56q8-2 17 5 7-6 15-6" stroke-width="3"/></g>'],
  ['Градирни предприятия','<path d="M0 84q48-8 81-3t70 4v14H0z" fill="#aabea5"/><path d="M25 86q8-24 8-54h29q1 32 9 54zm42 0q12-31 13-65h34q0 38 14 65z" fill="#b9b6a2" stroke="#8e958c" stroke-width="2"/><path d="M25 33q11 6 22 5 13 0 23-5m6-11q17 7 28 5 12 0 17-5" fill="none" stroke="#d7d9ca" stroke-width="3"/>']
 ];
 return e('div',{'aria-label':'Две самостоятельные иллюстрации: птицы и предприятие',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([title,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="151" height="99" viewBox="0 0 151 99"><rect width="151" height="99" rx="12" fill="#bfdbe3"/>'+shape+'</svg>'),alt:'',width:151,height:99}),e('figcaption',{},title))));
}
const study='Работа с текстом';
export const worldTextbook2025Part1Page52={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:52,volume:'world-textbook-1',
 title:'Воздух и его охрана',section:'Эта удивительная природа',lesson:null,partial:true,first:2,
 sections:[{id:'study',title:study,technicalNumbers:[2]}],
 tasks:[{number:2,section:study,sectionId:'study',continuedOn:53,
  prompt:'Прочитай «Воздух должен быть чистым!». Выпиши или назови: 1) откуда берутся загрязнения; 2) что помогает защищать воздух.',
  work:['В этом тексте среди источников названы выбросы предприятий и выхлопные газы автомобилей.','Для охраны воздуха используют очистные установки, транспорт без выхлопа во время движения и станции, которые следят за качеством воздуха.'],
  steps:['Раздели ответ на две колонки: «Что загрязняет» и «Что помогает». Машина с электродвигателем не даёт выхлопа при движении, но это не означает, что весь транспортный цикл совсем не влияет на воздух.']}
 ],
 afterTasks:[{after:2,kind:'reading',title:'Воздух должен быть чистым!',text:'Живым существам нужен пригодный для дыхания воздух. В больших городах в воздух могут попадать вещества из разных источников. Продолжение текста, которое понадобится для ответа, находится на следующей странице.',illustration:scenes}]
};
