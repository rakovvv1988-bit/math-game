// Плешаков · Окружающий мир, учебник, ч. 2 · с. 6. Современная пагинация, не сверка печатного экземпляра 2025.
function gasSigns(e){
 const art=[
  ['Выйди в безопасное место','<path d="M15 64V15h37v49M23 63h22V22H23z" fill="#83a6a2"/><path d="M39 44h30m-10-10 11 10-11 10" fill="none" stroke="#486c72" stroke-width="4" stroke-linecap="round"/>'],
  ['Не зажигай огонь','<circle cx="41" cy="38" r="27" fill="none" stroke="#ca6859" stroke-width="4"/><path d="M41 19q12 11 5 19 8-2 10-7 11 17-11 23-19 0-19-11 0-7 5-11-1 7 6 8 4-7 4-21z" fill="#d8795b"/><path d="M21 57l40-39" stroke="#ca6859" stroke-width="4"/>'],
  ['Не трогай электроприборы и выключатели','<circle cx="41" cy="38" r="27" fill="none" stroke="#ca6859" stroke-width="4"/><rect x="28" y="24" width="26" height="28" rx="4" fill="#9ab4b4"/><path d="M42 25l-6 15h8l-5 12m-18 5 40-39" stroke="#ca6859" stroke-width="4" fill="none"/>'],
  ['Позвони снаружи: 104 или 112','<path d="M21 19q8-11 17-11l7 10-7 11 8 10 12-5 10 8q-8 22-25 16-21-9-24-25-1-8 2-14z" fill="#739e9a"/><text x="40" y="71" font-size="12" font-family="system-ui,sans-serif" text-anchor="middle" fill="#344b57">104 / 112</text>']
 ];
 return e('div',{'aria-label':'Четыре безопасных действия при запахе газа',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([label,shape])=>e('figure',{style:'display:grid;justify-items:center;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="82" height="76" viewBox="0 0 82 76"><rect width="82" height="76" rx="12" fill="#f3f0e2"/>'+shape+'</svg>'),alt:'',width:82,height:76}),e('figcaption',{},label))));
}
const review='Проверь себя';
const homework='Задания для домашней работы (на выбор)';
export const worldTextbook2025Part2Page06={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:6,volume:'world-textbook-2',
 title:'Огонь, вода и газ',section:'Наша безопасность',lesson:null,partial:true,first:1,
 introIllustration:gasSigns,introIllustrationBeforeText:true,
 introParagraphs:['Продолжение №3 со с. 5. При запахе газа опасны огонь и искра. Не включай и не выключай свет, не пользуйся приборами или телефоном в квартире. Выйди и сообщи взрослым и аварийной службе из безопасного места.'],
 sections:[{id:'review',title:review,technicalNumbers:[1,2,3,4]},{id:'homework',title:homework,choice:true,technicalNumbers:[5,6]}],
 afterTasks:[{after:4,kind:'summary',text:'Заранее запомни, как выйти из дома и куда звонить при пожаре, протечке или запахе газа. В опасной ситуации не задерживайся ради вещей и обратись за помощью.'}],
 tasks:[
  {number:1,section:review,sectionId:'review',prompt:'Как действовать при пожаре?',
   work:['Немедленно уходи безопасным путём, не пользуйся лифтом. Из безопасного места позвони 101 или 112 и назови адрес.'],
   steps:['Если свободного выхода нет, не иди в сильный дым: закрой дверь, позвони 112 и сообщи, где тебя найти.']},
  {number:2,section:review,sectionId:'review',prompt:'Что делать, если повреждён водопровод?',
   work:['Позови взрослого и сообщи диспетчеру дома. Если безопасно и ты умеешь, можно закрыть заранее известный вентиль, не подходя к проводам и электрическим приборам.'],
   steps:['Если не знаешь, как перекрыть воду, или к вентилю нельзя подойти без риска, не пробуй сам. Проси помощи взрослых или соседей.']},
  {number:3,section:review,sectionId:'review',prompt:'Какие действия нужны, а какие запрещены, если дома пахнет газом?',
   work:['Выйди и позвони 104 или 112 снаружи. Внутри не зажигай огонь, не трогай выключатели и электроприборы, не пользуйся телефоном.'],
   steps:['Не пытайся найти причину запаха: на это можно потерять время. Объясни спасателям, где ты почувствовал запах.']},
  {number:4,section:review,sectionId:'review',prompt:'По каким номерам вызвать пожарных и аварийную газовую службу?',
   work:['Пожарные — 101; аварийная газовая служба — 104; единый номер экстренной помощи — 112.'],
   steps:['Если не помнишь отдельный номер, набери 112. Вызов делай из безопасного места.']},
  {number:5,displayNumber:'1',section:homework,sectionId:'homework',prompt:'Рассмотри школьный план эвакуации. Найди свой класс и стрелки до выхода. Вместе с учителем пройди и запомни путь.',
   work:['Сначала найди на плане отметку «Вы находитесь здесь» или номер кабинета. Затем проследи путь к отмеченному выходу, проверь его с учителем и запомни важные повороты.'],
   steps:['Во время настоящей эвакуации слушай учителя, не возвращайся за вещами.']},
  {number:6,displayNumber:'2',section:homework,sectionId:'homework',prompt:'Попроси взрослого показать, где в квартире перекрывается холодная и горячая вода, а где находится кран газовой плиты.',
   work:['Рассмотрите вентили вместе в обычной безопасной обстановке. Запомни, какой взрослый отвечает за оборудование и где записаны номера служб. Газовое оборудование не трогай самостоятельно.'],
   steps:['При аварии действуй по правилам выше: при запахе газа не задерживайся, выйди и позвони из безопасного места.']}
 ]
};
