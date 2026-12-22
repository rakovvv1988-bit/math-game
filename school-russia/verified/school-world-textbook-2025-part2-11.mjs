// Плешаков · Окружающий мир, учебник, ч. 2 · с. 11. Современная пагинация, не сверка печатного экземпляра 2025.
function railSigns(e){
 const art=[
  ['Не стой у края платформы','<path d="M56 59h18m-15-6h10m-9-24h8l5 22H55z" stroke="#45566a" stroke-width="2" fill="#9aafb4"/><path d="M14 60h32l7-9m-19-14v15m-4-10h8m-4 10-5 8m5-8 5 8" stroke="#45566a" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="34" cy="33" r="3" fill="#45566a"/>'],
  ['Не играй на железнодорожных путях','<path d="M48 25l-9 37m17-37 16 37m-30-13h24m-26 8h30m-21-19h10M17 53l7-10 10 5m-10-5 1-8m-1 8-7-5m7-3 7 3" stroke="#45566a" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="26" cy="30" r="3" fill="#45566a"/><circle cx="33" cy="53" r="3" fill="#45566a"/>'],
  ['Не прыгай с платформы','<path d="M13 57h22l7-11m8 17h24m-19-23-8 10-6 7m6-7 11 2 6 8m-15-17-10 3m10-3 10-5" stroke="#45566a" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="54" cy="35" r="3" fill="#45566a"/>']
 ];
 return e('div',{'aria-label':'Три знака безопасности на железной дороге',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([title,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="86" height="82" viewBox="0 0 86 82"><rect width="86" height="82" rx="12" fill="#f3f0e2"/>'+shape+'<circle cx="43" cy="41" r="31" fill="none" stroke="#c96352" stroke-width="4"/><path d="M22 18l43 46" stroke="#c96352" stroke-width="4"/></svg>'),alt:'',width:86,height:82}),e('figcaption',{},title))));
}
const discussion='Знаки безопасности';
const review='Проверь себя';
const homework='Задания для домашней работы (на выбор)';
export const worldTextbook2025Part2Page11={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:11,volume:'world-textbook-2',
 title:'Чтобы путь был счастливым',section:'Наша безопасность',lesson:null,partial:true,first:1,
 introParagraphs:['Продолжение правил для самолёта: в салоне ходят только когда это разрешено. В кабину пилотов не заходят. После посадки оставайся на месте до полной остановки и указаний экипажа.'],
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1],unnumbered:true},{id:'review',title:review,technicalNumbers:[2,3,4]},{id:'homework',title:homework,choice:true,technicalNumbers:[5,6]}],
 afterTasks:[{after:4,kind:'summary',text:'В разных поездках мы бываем и пешеходами, и пассажирами. Правила помогают выбирать безопасные действия на улице, на вокзале и в самом транспорте.'}],
 tasks:[
  {number:1,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Рассмотри три знака безопасности и объясни своими словами, что каждый из них запрещает.',
   illustration:railSigns,
   work:['Первый не позволяет стоять у края платформы. Второй запрещает играть на путях. Третий запрещает прыгать с платформы.'],
   steps:['Все эти действия опасны рядом с поездом. Для посадки дождись полной остановки и пользуйся разрешённым входом.']},
  {number:2,displayNumber:'1',section:review,sectionId:'review',prompt:'Какие основные правила должен соблюдать пешеход?',
   work:['Иди по тротуару или пешеходной дорожке. Переходи дорогу по переходу. На регулируемом переходе жди зелёного, а перед выходом убедись, что безопасно.'],
   steps:['Не стой у самого края дороги и не беги на переход.']},
  {number:3,displayNumber:'2',section:review,sectionId:'review',prompt:'Как безопасно вести себя на вокзале и в аэропорту?',
   work:['Не уходи от сопровождающих взрослых, следи за своими вещами. Не трогай чужие оставленные предметы и сообщай о них сотруднику. Если потерялся, позвони взрослому или обратись к сотруднику.'],
   steps:['На вокзале держись за линией безопасности. На причале отойди от края.']},
  {number:4,displayNumber:'3',section:review,sectionId:'review',prompt:'Какие правила действуют в поезде, на судне и в самолёте?',
   work:['В поезде не высовывайся из окна и без взрослого не переходи в соседний вагон. На судне не бегай по палубе, не перегибайся через борт, слушай инструктаж. В самолёте следуй указаниям экипажа, в том числе о ремне и электронных устройствах.'],
   steps:['На всех видах транспорта обращай внимание на предупреждающие знаки и слушай работников транспорта.']},
  {number:5,displayNumber:'1',section:homework,sectionId:'homework',prompt:'Составь короткое обещание пешехода и запиши его в рабочую тетрадь.',
   work:['Пример: «Я хожу по тротуару. Дорогу перехожу по переходу, на зелёный сигнал и только когда это безопасно. У края дороги не стою и на переход не выбегаю».'],
   steps:['Можно выбрать свои слова, сохранив три главных правила.']},
  {number:6,displayNumber:'2',section:homework,sectionId:'homework',prompt:'По материалу урока составь памятку безопасного поведения для путешественника.',
   work:['Будь рядом со взрослыми. Не подходи к краю пути или причала. Не трогай оставленные вещи. Слушай инструктаж работников транспорта и соблюдай указания во время поездки.'],
   steps:['Короткую памятку удобно разделить на три части: ожидание, посадка, поездка.']}
 ]
};
