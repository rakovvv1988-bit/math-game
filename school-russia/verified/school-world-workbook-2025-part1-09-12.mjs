const svgImg=(e,body,alt,w,h)=>e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:String(w),height:String(h),style:'max-width:100%;height:auto'});
const pathShield='M13 10h70v48c0 11-13 25-35 33C26 83 13 69 13 58Z';
const emblems=[
 {region:'Еврейская автономная область',alt:'Золотой тигр и две узкие голубые полосы на бирюзовом щите',shape:'<path d="'+pathShield+'" fill="#5bbecb" stroke="#28697a" stroke-width="2"/><path d="M17 25h62m-54 44h46" stroke="#dcf4f9" stroke-width="7"/><path d="M17 25h62m-54 44h46" stroke="#3383b0" stroke-width="2"/><path d="M26 50q8-11 19-9l13 3 8-7 12 5-2 9-12 5-5 9h-5l1-11-13 1-3 9h-6l3-12q-10 2-14-2l-3-7" fill="#ecaa4a" stroke="#7d513e" stroke-width="2"/><path d="m44 42 2 10m7-9 2 9m15-13 1 11m-32-3 1 7" stroke="#594343" stroke-width="2"/>'},
 {region:'Республика Татарстан (Татарстан)',alt:'Белый крылатый барс на красном круге с зелёной каймой',shape:'<circle cx="48" cy="48" r="41" fill="#eac060"/><circle cx="48" cy="48" r="38" fill="#267857"/><circle cx="48" cy="48" r="31" fill="#bd4146"/><path d="M33 53q5-10 13-9l11 1 6-9 13 3-2 9-12 5-6 10h-5l2-12-11 2-7 9h-6l6-11q-5 0-9-5" fill="#fff5df"/><path d="M49 44 38 29q4-3 15 0l9 12-6 3z" fill="#fff5df"/><circle cx="49" cy="49" r="5" fill="#e8b44d"/>'},
 {region:'Ненецкий автономный округ',alt:'Серебряное пламя в синем круге, зелёный и белый зубчатый узор',shape:'<path d="'+pathShield+'" fill="#edf4f4" stroke="#485e68" stroke-width="2"/><path d="M14 54 29 47l9 7 11-8 9 8 11-7 13 7v5c0 10-13 24-34 31C27 81 14 67 14 59Z" fill="#328a58"/><circle cx="48" cy="50" r="15" fill="#287ba7"/><path d="M48 38q6 7 4 11 4 1 4 6a8 8 0 0 1-16 0q1-5 5-9 1 3 2 2 2-4 1-10Z" fill="#f3f5f4"/><path d="m34 34 14-8 14 8m-23-4 9-10 9 10m-21 35 12 7 12-7" fill="none" stroke="#338858" stroke-width="2"/>'},
 {region:'Краснодарский край',alt:'Золотая крепость на зелёном щите; наверху корона и по сторонам знамёна',shape:'<path d="M12 17 26 23v43l-14-7Zm72 0-14 6v43l14-7Z" fill="#5293bd" stroke="#caac55" stroke-width="2"/><path d="'+pathShield+'" fill="#3c845b" stroke="#946c40" stroke-width="2"/><path d="m27 48 10 0v9h22v-9h10v22H27z" fill="#e2bb60" stroke="#a67736" stroke-width="2"/><path d="M37 67v-7m22 7v-7m-14 10v-8h6v8" stroke="#816239" stroke-width="2"/><path d="m34 18-3-11 9 5 8-9 8 8 9-5-3 12Z" fill="#e1b458" stroke="#ab7f40" stroke-width="2"/>'},
 {region:'Сахалинская область',alt:'Парусное судно, лазурные волны и два вулкана на светлом щите',shape:'<path d="'+pathShield+'" fill="#edf2f2" stroke="#4b7691" stroke-width="2"/><path d="M15 62q8-8 16 0t16 0 16 0 16 0v4C73 75 61 84 48 89 35 84 22 75 15 66z" fill="#4590b6"/><path d="m20 50 14-16 10 16m8 0 13-22 13 22" fill="#58967a"/><path d="M32 57h35l-7 6H39Zm13-5V28m3 2 11 15H48Z" fill="#885f4b" stroke="#885f4b" stroke-width="2"/><path d="m43 31-9 13h9Z" fill="#fff8d8"/>'}
];
function regionMatch(e,solved) {
 const cards=e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:0.5rem'},
  ...emblems.map(({region,alt,shape},i)=>e('figure',{style:'display:grid;justify-items:center;margin:0;padding:0.35rem;border:1px solid currentColor;border-radius:0.55rem'},
   svgImg(e,shape,alt,96,98),e('figcaption',{},String.fromCharCode(65+i)+(solved?' · '+region:'')))));
 return e('div',{},cards,solved?null:e('ol',{style:'columns:2;min-width:0;padding-left:1.55rem'},...[2,0,1,4,3].map(i=>e('li',{},emblems[i].region))));
}
function fillTable(e, fields, answers) {
 return e('table',{style:'border-collapse:collapse;max-width:680px;width:100%;table-layout:fixed'},
  e('tbody',{},...fields.map((name,i)=>e('tr',{},e('th',{scope:'row',style:'text-align:left;border:1px solid currentColor;padding:0.45rem;font-weight:600'},name),
   e('td',{style:'width:55%;border:1px solid currentColor;padding:0.45rem;min-height:1.35rem'},answers?.[i]??' ')))));
}
const homeFields=['Субъект Российской Федерации','Столица или административный центр','Мой город или село'];
const homeAnswers=['Новосибирская область','Новосибирск','Бердск'];
const spruce=['Солнце','цапля','воздух','кувшинка','почва','ласточка','жираф','клёст','дятел','пингвин','белка','лесная мышь','муравьи'];
const locSpruce=new Set(['Солнце','воздух','почва','дятел','белка','муравьи']);
const alsoSpruce=new Set(['клёст','лесная мышь']);
function spruceWords(e,solved){
 return e('div',{style:'line-height:1.7;display:flex;flex-wrap:wrap;gap:0.15rem 0.6rem'},...spruce.map(w=>e('span',{
  style:solved&&(locSpruce.has(w)||alsoSpruce.has(w))?'text-decoration:underline '+(alsoSpruce.has(w)?'dotted':'solid')+';text-underline-offset:0.2em':'',
  'aria-label':solved? w+(locSpruce.has(w)?', в примере':alsoSpruce.has(w)?', тоже возможный ответ':''):w
 },w)));
}
const habitatArt=[
 {name:'Лес',alt:'Дерево, трава и кусты',source:'<rect width="190" height="100" rx="8" fill="#e6f4f4"/><path d="M0 74q54-28 100 0t90-5v31H0z" fill="#90be76"/><path d="M51 79V37m0 22-12-10" stroke="#784b3d" stroke-width="5"/><path d="M51 15 24 61h54z" fill="#4a8d64"/><path d="M119 77V45" stroke="#784b3d" stroke-width="4"/><circle cx="119" cy="38" r="18" fill="#5b9e6d"/>'},
 {name:'Водоём',alt:'Берег с камышом, вода и листья кувшинки',source:'<rect width="190" height="100" rx="8" fill="#e6f4f4"/><path d="M0 50q45-13 92 0t98 0v50H0z" fill="#67b6da"/><path d="M0 49q28-16 66 8L0 75z" fill="#c6bd83"/><path d="M19 54V24m10 30V15m11 41V28" stroke="#6b8755" stroke-width="3"/><g fill="#4d9870"><ellipse cx="112" cy="66" rx="15" ry="5"/><ellipse cx="141" cy="84" rx="13" ry="4"/></g>'}
];
function habitats(e,solved){
 return e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:0.65rem;max-width:530px'},...habitatArt.map(({name,alt,source},i)=>
  e('figure',{style:'margin:0;text-align:center'},svgImg(e,source,alt,190,100),e('figcaption',{},name+(solved?': '+['кабан с поросятами','щука, окунь и речной рак'][i]:'')))));
}
const crossword=[
 ['ЗУБР',0,'Большой лесной бык с горбом.'],['КАБАН',1,'Дикая свинья с клыками.'],['ЛИПА',2,'Дерево с душистыми цветками; на них прилетают пчёлы.'],
 ['СОСНА',1,'Хвойное дерево с длинными иголками, растущими парами.'],['ТЕТЕРЕВ',6,'Лесная птица; у самца хвост похож на лиру.'],['ЕЛЬ',0,'Хвойное дерево с короткими иголками и поникающими шишками.'],
 ['ДУБ',0,'Дерево, на котором растут жёлуди.'],['ОЛЕНЬ',3,'Лесное животное, у самцов бывают ветвистые рога.'],['ЛИСИЦА',1,'Хищница с рыжей шерстью и пушистым хвостом.'],['БАРСУК',5,'Зверь с тёмными полосами на белой морде, живёт в норе.']
];
function crosswordSheet(e,solved) {
 return e('div',{style:'display:grid;gap:0.35rem'},...crossword.map(([answer,at,clue],i)=>e('div',{style:'display:grid;grid-template-columns:1.4rem minmax(0,1fr);align-items:center;gap:0.3rem'},
  e('span',{},String(i+1)+'.'),e('div',{},e('div',{style:'display:grid;grid-template-columns:repeat(12,minmax(0,1.3rem));gap:0.03rem;max-width:290px','aria-label':solved?answer:answer.length+' клеток, выделенная буква '+answer[at]},
   ...Array.from(answer).map((letter,k)=>e('span',{style:'grid-column:'+(7-at+k)+';display:grid;place-items:center;aspect-ratio:1;border:1px solid currentColor;font-size:0.86em'+(k===at?';background:#e8c974;color:#2a2520':''),'aria-hidden':'true'},k===at||solved?letter:''))),e('span',{style:'font-size:0.88em'},clue)))));
}
const readingFields=['Книги об экологии; подчеркни ту, которую прочитал','Тема сообщения','План сообщения'];
const readingAnswers=['Великан на поляне, или Первые уроки экологической этики','Как гулять в лесу и не вредить его обитателям','1. Почему важно ходить по тропам. 2. Что делать с мусором после прогулки. 3. Как наблюдать за животными и не пугать их.'];
const projectFields=['Цель проекта','Форма работы','Этапы работы','Мои обязанности','Сроки','Как оформить результат','План выступления'];
const projectAnswers=['Узнать, как учительница сельской школы организовала обмен книгами для детей.','Вдвоём с одноклассником.','С разрешения педагога задать вопросы о проекте, сравнить сведения, подготовить рисунок и краткий доклад.','Записать ответы и нарисовать схему обмена книгами.','Две недели.','Плакат с рисунком книжной полки и небольшими подписями.','Кто придумал обмен книгами; как он работает; почему это помогло людям.'];
const makePage=(page,title,lesson,first,tasks)=>({subject:'world',kind:'workbook',year:2025,editionYear:2025,part:1,page,title,lesson,lessonLabel:lesson==null?'Проектные задания':'§ '+lesson+'. '+title,section:'Как устроен мир',first,tasks});
export const worldWorkbook2025Part1Page09=makePage(9,'Наша страна — Российская Федерация',4,3,[
 {number:3,prompt:'Соедини каждое изображение герба с названием его региона.',items:[],illustration:e=>regionMatch(e,false),workedIllustration:e=>regionMatch(e,true),
  work:emblems.map(({region},i)=>String.fromCharCode(65+i)+' — '+region+'.'),steps:['Смотри на отличительные знаки: тигр и полосы, белый крылатый барс, пламя в синем круге, крепость на зелёном поле, парусник и волны. Буквы относятся к этой схеме.']},
 {number:4,prompt:'Заполни таблицу о месте, где живёшь: назови свой регион, его административный центр и свой город или село.',items:[],
  illustration:e=>fillTable(e,homeFields),workedIllustration:e=>fillTable(e,homeFields,homeAnswers),
  work:homeFields.map((f,i)=>f+' — '+homeAnswers[i]+'.'),steps:['Это пример заполнения. Если твой город или село другое, подставь собственное название и проверь регион.']}
]);
export const worldWorkbook2025Part1Page10={...makePage(10,'Что такое экология',5,1,[
 {number:1,prompt:'Загляни в учебник и своими словами допиши, что такое окружающая среда и экология.',items:['а) Окружающая среда — …','б) Экология — …'],
  work:['а) Окружающая среда — всё вокруг организма, с чем связана его жизнь.','б) Экология — наука о том, как организмы связаны между собой и с тем, что их окружает.'],
  steps:['Для дерева важны, например, почва, влага и свет. Эколог изучает, как такие условия и другие живые существа влияют на дерево.']},
 {number:2,prompt:'Подчеркни в списке то, что может окружать ель в лесу. Устно объясни свой выбор.',items:[],
  illustration:e=>spruceWords(e,false),workedIllustration:e=>spruceWords(e,true),
  work:['В примере: Солнце, воздух, почва, дятел, белка и муравьи.','Клёст и лесная мышь тоже могут жить рядом с елью и кормиться её семенами. Эти варианты подчёркнуты пунктиром.'],
  steps:['Назови отдельно условия неживой природы и живых соседей ели. Если добавляешь другого обитателя из списка, объясни, как он связан с елью.']},
 {number:3,prompt:'Возьми картинки из приложения и распредели их по средам обитания. Дай соседу проверить раскладку, затем приклей картинки.',items:[],partial:true,
  illustration:e=>habitats(e,false),workedIllustration:e=>habitats(e,true),
  work:['В лесу — кабан с поросятами. В пресном водоёме — среди прочих животных щука, окунь и речной рак.','Часть обитателей уже нарисована в тетради. Сравни детали приложения с незаполненным рисунком.'],
  steps:['Кабана с поросятами помести на лесную поляну. Щука и речной рак живут в воде. Затем попроси соседа проверить работу.']}
]),partial:true,coverage:'partial-reference',coverageNote:'Номера 1–3 сверены с указателем 2025 года. Уточнены обитатели на заполненном образце; отдельно лежащие детали приложения не сверены.'};
export const worldWorkbook2025Part1Page11=makePage(11,'Что такое экология',5,4,[
 {number:4,prompt:'Выполни задание учебника о книгах по экологии. Запиши названия, выдели прочитанную книгу, подготовь тему и план выступления.',items:[],
  illustration:e=>fillTable(e,readingFields),workedIllustration:e=>fillTable(e,readingFields,readingAnswers),
  work:['Пример книги: «Великан на поляне, или Первые уроки экологической этики» (А. Плешаков, А. Румянцев).','Тема: как гулять в лесу и не вредить его обитателям.','План: держаться троп; уносить свой мусор; наблюдать за животными не мешая им.'],
  steps:['Пиши свою прочитанную книгу, если выбирал другую. На каждый пункт плана достаточно подготовить один пример.']},
 {number:5,prompt:'Разгадай, какие растения и животные встречаются в Приокско-Террасном заповеднике. Впиши их названия в кроссворд.',items:[],
  illustration:e=>crosswordSheet(e,false),workedIllustration:e=>crosswordSheet(e,true),
  work:crossword.map(([word],i)=>(i+1)+'. '+word.toLowerCase()+'.'),steps:['Число букв должно совпасть с длиной строки. Выделенная вертикаль читается «ЗАПОВЕДНИК». Сетка и краткие подсказки здесь отрисованы заново.']}
]);
export const worldWorkbook2025Part1Page12={...makePage(12,'Богатства, отданные людям',null,1,[
 {number:1,unnumbered:true,displayNumber:'',sectionId:'project',prompt:'Начни проект о человеке, который помог другим своим трудом или знаниями. Запланируй работу, выступление и оформление.',items:[],
  illustration:e=>fillTable(e,projectFields),workedIllustration:e=>fillTable(e,projectFields,projectAnswers),
  work:projectFields.map((f,i)=>f+' — '+projectAnswers[i]),steps:['Это пример плана, а не рассказ о конкретной школе. Выбери реального героя, проверь сведения и заполни план своими данными.','Фотографии и рисунки, оценку работы и благодарности оформи после завершения проекта. В тетради проект идёт на развороте 12–13.']}
]),sections:[{id:'project',title:'Проект',technicalNumbers:[1]}],partial:true,coverage:'partial-reference',coverageNote:'Указатель 2025 года показывает один проект на развороте 12–13; точная граница полей на стр. 12 не подтверждена отдельно.'};
