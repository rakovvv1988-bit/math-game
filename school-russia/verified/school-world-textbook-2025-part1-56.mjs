// Плешаков · Окружающий мир, учебник, ч. 1 · с. 56. Современная пагинация, не сверка печатного экземпляра 2025.
function swatches(e){
 const colors=[['красный','#b95d53'],['оранжевый','#c98052'],['жёлтый','#ddbf65'],['зелёный','#7ea077'],['голубой','#9bbfce'],['синий','#6f9cb4'],['фиолетовый','#9386aa'],['белый','#fbfaf2']];
 return e('div',{'aria-label':'Полоски: красная, оранжевая, жёлтая, зелёная, голубая, синяя, фиолетовая и белая',style:'display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:.3rem;max-width:38rem;margin:.75rem auto'},
   ...colors.map(([title,color])=>e('span',{title,'aria-label':title,style:'display:block;min-height:3.75rem;background:'+color+';border:1px solid #879391;border-radius:.2rem'})));
}
function filter(e){
 const art=[
  ['Сложи бумагу','<rect x="27" y="12" width="38" height="58" rx="2" fill="#e1d5b2" stroke="#9e9179" stroke-width="2"/><path d="M46 12v58m-19-29h38" stroke="#a99b83" stroke-width="1.5" stroke-dasharray="3 2"/>'],
  ['Наметь и вырежи дугу','<rect x="28" y="20" width="43" height="35" rx="2" fill="#e1d5b2" stroke="#9e9179" stroke-width="2"/><path d="M28 53q12-23 42-31" fill="none" stroke="#a99b83" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M39 61L24 42m15 19 10-19" stroke="#7d8f95" stroke-width="2.4"/><circle cx="34" cy="68" r="4" fill="none" stroke="#7d8f95" stroke-width="2"/><circle cx="43" cy="68" r="4" fill="none" stroke="#7d8f95" stroke-width="2"/>'],
  ['Раскрой бумажный конус','<path d="M19 30q27-20 54 0L45 69z" fill="#e1d5b2" stroke="#9e9179" stroke-width="2"/><ellipse cx="46" cy="30" rx="26" ry="9" fill="#ede3c3" stroke="#9e9179" stroke-width="2"/>'],
  ['Установи фильтр в воронку','<path d="M16 23h62L50 49v14h-6V49z" fill="#e8e4d7" stroke="#82969b" stroke-width="2"/><path d="M25 25h45L47 44z" fill="#e1d5b2" stroke="#9e9179" stroke-width="1.5"/><path d="M29 56v17h37V56m-34 11h30" fill="none" stroke="#7899a9" stroke-width="2"/>']
 ];
 return e('div',{'aria-label':'Четыре шага бумажного фильтра из рисунка-инструкции',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([title,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="93" height="85" viewBox="0 0 93 85"><rect width="93" height="85" rx="12" fill="#eef2e7"/>'+shape+'</svg>'),alt:'',width:93,height:85}),e('figcaption',{},title))));
}
const practice='Практическая работа';
export const worldTextbook2025Part1Page56={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:56,volume:'world-textbook-1',
 title:'Вода',section:'Эта удивительная природа',lesson:null,partial:true,first:1,
 introParagraphs:['Свойства воды. Выполни опыты по инструкции учителя и учебника. Назови цель каждого, расскажи, что делали, и запиши собственные наблюдения и выводы. Затем сверься со страницами самопроверки.'],
 sections:[{id:'practice',title:practice,technicalNumbers:[1,2,3,4,5]}],
 tasks:[
  {number:1,section:practice,sectionId:'practice',prompt:'Опусти ложку в стакан с чистой водой. Видна ли ложка и о чём это говорит?',
   work:['Ложку видно. В прозрачном стакане через чистую воду можно видеть предмет.'],steps:['Цель опыта — проверить прозрачность. Обычная чистая вода в небольшом стакане прозрачна.']},
  {number:2,section:practice,sectionId:'practice',prompt:'Сравни чистую воду с цветными полосками. Видно ли у воды собственную окраску?',
   illustration:swatches,
   work:['В небольшом стакане собственную окраску чистой воды обычно не видно; в этом опыте говорят, что вода бесцветна.'],steps:['Цель — проверить, есть ли заметный цвет, а не прозрачность.']},
  {number:3,section:practice,sectionId:'practice',prompt:'Определи, имеет ли запах чистая вода, которую дал учитель.',
   work:['У чистой воды в этом опыте нет заметного запаха.'],steps:['Не нюхай неизвестные жидкости. Отсутствие запаха не доказывает, что вода пригодна для питья.']},
  {number:4,section:practice,sectionId:'practice',prompt:'В один стакан с водой насыпь немного соли, в другой — столько же измельчённого мела. Перемешай и сравни, что получилось.',
   work:['Соль растворяется, и отдельные крупинки перестают быть видны. Мел делает воду мутной; его частицы затем могут осесть.'],steps:['Вывод: вода растворяет не все вещества. Мутную смесь и учебный раствор не пробуют.']},
  {number:5,section:practice,sectionId:'practice',prompt:'Сделай бумажный фильтр по рисунку и пропусти через него выданную учителем мутную воду. Что замечаешь?',
   illustration:filter,
   work:['Часть видимых частиц задержалась на бумаге, поэтому вода после фильтра может стать прозрачнее. Запиши, что получилось именно у тебя.'],steps:['Обычный бумажный фильтр не удаляет все растворённые вещества и микробы. После такого опыта воду пить нельзя.']}
 ]
};
