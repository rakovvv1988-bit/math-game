// Плешаков · Окружающий мир, учебник, ч. 2 · с. 4. Современная пагинация, не сверка печатного экземпляра 2025.
function signs(e){
 const cards=[
  ['Пожар','<path d="M37 9q13 13 9 23 10-3 10-11 12 11 7 28-5 14-22 14S17 54 18 42q0-12 11-22-1 12 6 13 5-9 2-24z" fill="#d8795b"/>'],
  ['Вызов помощи: 101 или 112','<path d="M21 19q8-11 17-11l7 10-7 11 8 10 12-5 10 8q-8 22-25 16-21-9-24-25-1-8 2-14z" fill="#739e9a"/><text x="40" y="71" font-size="12" font-family="system-ui,sans-serif" text-anchor="middle" fill="#344b57">101 / 112</text>'],
  ['Выход по безопасному пути','<path d="M15 64V15h37v49M23 63h22V22H23z" fill="#83a6a2"/><path d="M39 44h30m-10-10 11 10-11 10" fill="none" stroke="#486c72" stroke-width="4" stroke-linecap="round"/>']
 ];
 return e('div',{'aria-label':'Три условных знака о пожаре',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...cards.map(([label,shape])=>e('figure',{style:'display:grid;justify-items:center;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="82" height="76" viewBox="0 0 82 76"><rect width="82" height="76" rx="12" fill="#f3f0e2"/>'+shape+'</svg>'),alt:'',width:82,height:76}),e('figcaption',{},label))));
}
const discussion='Вспомни';
const team='Работа в командах';
export const worldTextbook2025Part2Page04={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:4,volume:'world-textbook-2',
 title:'Огонь, вода и газ',section:'Наша безопасность',lesson:null,partial:true,first:1,
 introParagraphs:['Тема урока — как действовать при пожаре, повреждении водопровода или утечке газа в доме.'],
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1],unnumbered:true},{id:'team',title:team,technicalNumbers:[2]}],
 tasks:[
  {number:1,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Вспомни номера экстренных служб, что обсуждалось на уроке «Домашние опасности» во 2 классе и какие правила пожарной безопасности ты знаешь.',
   work:['В России 112 — общий номер экстренной помощи, 101 — пожарные, 102 — полиция, 103 — скорая помощь, 104 — аварийная газовая служба.'],
   steps:['Например, не трогай спички и неисправные электроприборы. При пожаре не прячься и не задерживайся за вещами.']},
  {number:2,displayNumber:'1',section:team,sectionId:'team',continuedOn:5,
   prompt:'Как действовать, если в квартире пожар? Объясни по условным знакам, затем сверь ответ с учебником.',
   illustration:signs,
   work:['Не пытайся тушить пожар сам. Сразу выйди безопасным путём и предупреди людей рядом. Не пользуйся лифтом. Из безопасного места позвони 101 или 112 и назови адрес.'],
   steps:['Если дверь на пути выхода можно закрыть за собой без задержки, закрой её, не запирая. Если выход отрезан огнём или сильным дымом, не иди через дым: закройся в безопасной комнате, позвони 112 и скажи, где находишься.']}
 ],
 afterTasks:[{after:1,kind:'reading',text:'Распределите в командах три ситуации: пожар, авария водопровода и запах газа. Изучите безопасные действия и представьте результат классу.'},
  {after:2,kind:'reading',text:'Главное для ребёнка при пожаре — не тушить его самостоятельно и не прятаться. Если выход свободен, покинь опасное место и сообщи взрослым и спасателям.'}]
};
