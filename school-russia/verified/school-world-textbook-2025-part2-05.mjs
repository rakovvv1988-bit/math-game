// Плешаков · Окружающий мир, учебник, ч. 2 · с. 5. Современная пагинация, не сверка печатного экземпляра 2025.
function waterSigns(e){
 const art=[
  ['Вода течёт из трубы','<path d="M12 17h52v10H12z" fill="#7293a0"/><path d="M39 22q4 15 9 23 3 6-2 10-10 7-14-4-1-6 7-29" fill="#7fb2ca"/><ellipse cx="41" cy="61" rx="26" ry="7" fill="#a5ccda"/>'],
  ['Знакомые вентили горячей и холодной воды','<path d="M20 17v46m41-46v46" stroke="#76a5bf" stroke-width="9"/><path d="M61 17v46" stroke="#cf9276" stroke-width="9"/><circle cx="20" cy="36" r="13" fill="#a6c8cf" stroke="#4b7284" stroke-width="2"/><circle cx="61" cy="48" r="13" fill="#e0b59b" stroke="#926c59" stroke-width="2"/><path d="M13 36h14m-7-7v14m34 5h14m-7-7v14" stroke="#486c72" stroke-width="2"/>'],
  ['Сообщить взрослому и диспетчеру','<path d="M21 19q8-11 17-11l7 10-7 11 8 10 12-5 10 8q-8 22-25 16-21-9-24-25-1-8 2-14z" fill="#739e9a"/>']
 ];
 return e('div',{'aria-label':'Три условных знака об аварии водопровода',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([label,shape])=>e('figure',{style:'display:grid;justify-items:center;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="82" height="76" viewBox="0 0 82 76"><rect width="82" height="76" rx="12" fill="#f3f0e2"/>'+shape+'</svg>'),alt:'',width:82,height:76}),e('figcaption',{},label))));
}
const discussion='Подумай';
const team='Работа в командах';
export const worldTextbook2025Part2Page05={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:5,volume:'world-textbook-2',
 title:'Огонь, вода и газ',section:'Наша безопасность',lesson:null,partial:true,first:1,
 introParagraphs:['Продолжение №1: во время пожара не пользуйся лифтом. Не пытайся идти через густой дым.'],
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1],unnumbered:true},{id:'team',title:team,technicalNumbers:[2,3]}],
 tasks:[
  {number:1,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Как действовать, если пожар возник в другой квартире, а лестничная площадка и подъезд заполнились дымом? Сверь ответ со страницами для самопроверки.',
   work:['Не выходи в сильно задымлённый подъезд. Закрой дверь, позвони 101 или 112 и скажи адрес, этаж и где ты находишься. Если это безопасно, дай знать о себе из окна или с балкона.'],
   steps:['Не пользуйся лифтом и не прыгай с высоты. Слушай указания диспетчера.']},
  {number:2,section:team,sectionId:'team',prompt:'В квартире прорвало водопровод. Объясни по условным знакам, что будешь делать. Затем сверь ответ с учебником.',
   illustration:waterSigns,
   work:['Сразу позови взрослого или позвони ему. Если к знакомому крану можно безопасно подойти и взрослые заранее научили тебя, перекрой воду. Если это невозможно, сразу сообщи в аварийную службу дома; можно попросить помощи у соседей.'],
   steps:['Не подходи к воде рядом с розетками и проводами. Не пытайся самостоятельно чинить трубу или перекрывать неизвестное оборудование.']},
  {number:3,section:team,sectionId:'team',continuedOn:6,
   prompt:'Что делать, если дома чувствуется запах газа? Объясни по условным знакам на с. 6 и сверь ответ с текстом.',
   work:['Не зажигай огонь, не трогай выключатели и электроприборы. Выйди из помещения и предупреди взрослого. Снаружи позвони 104 или 112.'],
   steps:['Не ищи источник утечки и не задерживайся в квартире. Телефоном пользуйся после выхода в безопасное место.']}
 ],
 afterTasks:[{after:2,kind:'reading',text:'Заранее узнай у взрослых, откуда звонить в аварийную службу дома. Если источник протечки неясен, не трать время на самостоятельный поиск.'},
  {after:3,kind:'reading',text:'При запахе газа главное — не создавать искру и сразу уйти в безопасное место. Условные знаки и номера служб находятся на следующей странице.'}]
};
