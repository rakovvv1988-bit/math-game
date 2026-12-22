// Плешаков · Окружающий мир, учебник, ч. 2 · с. 15. Современная пагинация, не сверка печатного экземпляра 2025.
function signs(e,cards){
 return e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...cards.map(([label,mark])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="86" height="82" viewBox="0 0 86 82">'+mark+'</svg>'),alt:'',width:86,height:82}),e('figcaption',{},label))));
}
const triangle='<path d="M43 7L78 72H8z" fill="#fffbf1" stroke="#c95850" stroke-width="6" stroke-linejoin="round"/>';
const sq='<rect x="11" y="8" width="64" height="65" rx="4" fill="#528eb6"/>';
const walker='<circle cx="44" cy="33" r="4" fill="#344959"/><path d="M43 40l-3 11m0-10-8 9m11-8 8 8m-11 1-8 13m8-13 9 13M25 67h36" fill="none" stroke="#344959" stroke-width="3.8" stroke-linecap="round"/>';
function compareSigns(e){return signs(e,[
 ['Треугольный знак предупреждает: переход впереди',triangle+walker],
 ['Синий квадрат обозначает место перехода',sq+'<path d="M43 14L67 67H19z" fill="#faf8ef"/>'+walker]
]);}
function reviewSigns(e){return signs(e,[
 ['Машина и извилистые следы',triangle+'<path d="M27 44l4-9 22 3 6 10-2 8-31-5z" fill="#384754"/><path d="M33 59q-8 4 5 7m13-5q-7 4 4 6" fill="none" stroke="#384754" stroke-width="2.8" stroke-linecap="round"/>'],
 ['Две машины в красном круге','<circle cx="43" cy="41" r="31" fill="#fffbf1" stroke="#c95850" stroke-width="6"/><path d="M21 43l4-9h12l4 9v8H21z" fill="#c95850"/><path d="M47 43l4-9h12l4 9v8H47z" fill="#384754"/>'],
 ['Белая стрелка в синем круге','<circle cx="43" cy="41" r="34" fill="#528eb6"/><path d="M43 17L31 34h7v29h10V34h7z" fill="#f8fbf2"/>'],
 ['Автобус на синей табличке',sq+'<rect x="22" y="18" width="42" height="38" rx="3" fill="#faf8ef"/><rect x="25" y="25" width="36" height="18" rx="3" fill="#344959"/><path d="M29 30h5m5 0h6m5 0h6" stroke="#faf8ef" stroke-width="3"/><circle cx="32" cy="45" r="3" fill="#344959"/><circle cx="54" cy="45" r="3" fill="#344959"/>'],
 ['Красный крест на синей табличке',sq+'<rect x="21" y="17" width="44" height="39" fill="#faf8ef"/><path d="M39 23h8v9h9v8h-9v9h-8v-9h-9v-8h9z" fill="#c95850"/>']
]);}
const discussion='Обсудим';
const review='Проверь себя';
const homework='Задания для домашней работы (на выбор)';
export const worldTextbook2025Part2Page15={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:15,volume:'world-textbook-2',
 title:'Дорожные знаки',section:'Наша безопасность',lesson:null,partial:true,first:1,
 introParagraphs:['Треугольный знак с человеком предупреждает водителя, что переход впереди. Синий квадрат с пешеходом показывает место перехода. Не начинай переход там, где есть только предупреждающий знак.'],
 introIllustration:compareSigns,
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1],unnumbered:true},{id:'review',title:review,technicalNumbers:[2,3,4,5,6,7]},{id:'homework',title:homework,choice:true,technicalNumbers:[8,9]}],
 afterTasks:[{after:7,kind:'summary',illustration:reviewSigns,illustrationBeforeText:true,text:'В уроке рассмотрены предупреждающие, запрещающие, предписывающие, информационные знаки, знаки особых предписаний и знаки сервиса.'}],
 tasks:[
  {number:1,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',prompt:'Обсудите дорожные знаки из учебника. Какие особенно важно знать пешеходу?',
   work:['Пешеходу полезно узнавать место обычного, подземного и надземного перехода, пешеходную дорожку и пешеходную зону.'],
   steps:['Сравни красный треугольник и синий квадрат вверху: оба напоминают о переходе, но только квадрат обозначает его место.']},
  {number:2,displayNumber:'1',section:review,sectionId:'review',prompt:'Назови группы дорожных знаков из урока и найди их примеры на рисунке.',
   work:['Слева направо: предупреждающий, запрещающий, предписывающий, знак особых предписаний и знак сервиса. В уроке есть ещё информационные знаки, но в этой строке их не показали.'],
   steps:['Отличить знаки помогают форма, цвет и рисунок. У знака сервиса в конце ряда красный крест — подсказка о медицинской помощи.']},
  {number:3,displayNumber:'2',section:review,sectionId:'review',prompt:'Как выглядят предупреждающие знаки? Приведи примеры.',
   work:['Многие — светлые треугольники с красной каймой. Например, «Скользкая дорога», «Дорожные работы» и «Дикие животные».'],
   steps:['Они предупреждают о том, что может оказаться впереди.']},
  {number:4,displayNumber:'3',section:review,sectionId:'review',prompt:'Как выглядят запрещающие знаки? Приведи примеры.',
   work:['Многие имеют круглую форму и красную кайму, некоторые перечёркнуты. Примеры: «Движение запрещено» и «Обгон запрещён».'],
   steps:['«Въезд запрещён» легко узнать по белой полосе на красном круге.']},
  {number:5,displayNumber:'4',section:review,sectionId:'review',prompt:'Как узнать предписывающие знаки? Назови примеры.',
   work:['Они часто выглядят как синие круги со светлым рисунком. Например, «Движение прямо» и «Пешеходная дорожка».'],
   steps:['Такие знаки говорят, что именно разрешено или как нужно двигаться.']},
  {number:6,displayNumber:'5',section:review,sectionId:'review',prompt:'Приведи примеры знаков особых предписаний.',
   work:['«Пешеходный переход», «Место остановки трамвая», «Пешеходная зона».'],
   steps:['Например, знак остановки помогает понять, где предусмотрена посадка на транспорт.']},
  {number:7,displayNumber:'6',section:review,sectionId:'review',prompt:'Чем различаются информационные знаки и знаки сервиса? Приведи примеры.',
   work:['Информационные сообщают, где что находится или какой режим движения рекомендован: например, «Указатель расстояний». Сервисные обозначают места, где оказывают помощь или услуги: например, «Пункт медицинской помощи».'],
   steps:['Сравни: один знак сообщает расстояние до города, другой указывает, где можно заправиться.']},
  {number:8,displayNumber:'1',section:homework,sectionId:'homework',prompt:'Добавь в словарик слова «предписание» и «сервис».',
   work:['Предписание — указание, как нужно поступить. Сервис — обслуживание, то есть помощь или услуги.'],
   steps:['К каждому слову добавь в словарик пример знака.']},
  {number:9,displayNumber:'2',section:homework,sectionId:'homework',prompt:'Запомни как можно больше изображённых в учебнике знаков. Затем закрой подписи рукой или полоской бумаги и проверь себя.',
   work:['Начни с пяти разных знаков. Попробуй без подсказки назвать каждый знак и его группу, затем открой подпись и проверь.'],
   steps:['Те знаки, которые спутал, положи в отдельную стопку повторения или выпиши их номера.']}
 ]
};
