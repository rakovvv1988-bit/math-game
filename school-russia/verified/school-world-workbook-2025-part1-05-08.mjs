const svgImg=(e,body,alt,w,h)=>e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:String(w),height:String(h),style:'max-width:100%;height:auto'});
const cityArt='<rect width="440" height="210" rx="14" fill="#dcf0fa"/><circle cx="386" cy="40" r="22" fill="#ffd46a"/><path d="M0 148C58 127 125 142 175 132S324 123 440 150V210H0Z" fill="#bfdca5"/><path d="M0 177C99 191 152 160 227 170S378 190 440 169V210H0Z" fill="#66bad7"/><g stroke="#c99158" stroke-width="3"><path d="M58 139V88h64v51" fill="#ffe2a6"/><path d="m50 91 40-28 41 28z" fill="#d5715b"/><path d="M140 144V79h54v65" fill="#fff1cd"/><path d="M146 78 154 62h34l-7 16z" fill="#4a6c89" stroke="#4a6c89"/></g><g fill="#4d849c"><path d="M71 101h13v13H71zm26 0h13v13H97zm55-7h11v13h-11zm19 0h11v13h-11zm0 25h11v13h-11z"/></g><path d="M81 176Q207 110 341 176M84 178h255" fill="none" stroke="#5b636b" stroke-width="9"/><g stroke="#5b636b" stroke-width="3"><path d="M114 160v18m32-31v31m38-38v38m38-38v38m38-31v31m35-19v19"/></g><g stroke="#405965" stroke-width="3"><path d="M289 112v39m0-39 16-29m-16 29-20-20m20 20 25 6M343 122v28m0-28 11-22m-11 22-18-10m18 10 15 9"/></g><g fill="#397f54"><circle cx="231" cy="133" r="10"/><circle cx="245" cy="127" r="12"/><circle cx="377" cy="137" r="12"/></g>';
const drawingSpace=e=>e('figure',{style:'margin:0;max-width:440px'},
  e('div',{style:'aspect-ratio:2.1;min-height:110px;border:1px dashed currentColor;border-radius:0.65rem;display:grid;place-items:center'},e('span',{},'Место для рисунка')));
const citySolution=e=>e('figure',{style:'margin:0;max-width:440px'},
  svgImg(e,cityArt,'Пример: у реки стоят дома с солнечными панелями, через воду перекинут мост, рядом работают ветровые установки',440,210),
  e('figcaption',{},'Один из вариантов рисунка'));
const innerWorld=['Знания','руки','характер','мечты','возраст','переживания','глаза','причёска','настроение','рост и вес','мысли'];
const innerCorrect=new Set(['Знания','характер','мечты','переживания','настроение','мысли']);
function wordShelf(e,words,match,solved){
 return e('div',{style:'display:flex;flex-wrap:wrap;gap:0.35rem 0.6rem;line-height:1.55'},
  ...words.map(word=>{const color=solved?match(word):null;return e('span',{style:'padding:0 0.3rem'+(color?';text-decoration:underline;text-underline-offset:0.22em;text-decoration-thickness:0.13em;text-decoration-color:'+color:'' )},word);}));
}
const qualities=[
 ['Доброта','помочь однокласснику, которому трудно.'],
 ['Честность','сказать правду, даже если ты ошибся.'],
 ['Ответственность','сделать вовремя то, что пообещал.'],
 ['Отзывчивость','заметить, когда кому-то нужна помощь, и откликнуться.']
];
function qualityCells(e,solved){
 return e('div',{style:'display:grid;gap:0.35rem'},
  ...qualities.map(([word],i)=>e('div',{style:'display:flex;gap:0.08rem;flex-wrap:wrap','aria-label':solved?word:'Строка '+(i+1)+', '+word.length+' клеток'},
   ...Array.from(word.toUpperCase()).map(l=>e('span',{style:'width:1.15em;height:1.25em;display:inline-grid;place-items:center;border:1px solid currentColor','aria-hidden':'true'},solved?l:'')))),
  e('div',{style:'font-weight:550'},'Любовь к Родине'));
}
const societyWords=['Столица','Национальный костюм','Совместное хозяйство','Государственные границы','Жизнь под одной крышей','Государственный язык','Забота друг о друге','Территория','Родной язык','Национальные танцы'];
const societyGroups=[
 {tag:'семья', namedColor:'розовый', color:'#cc4785', words:['Совместное хозяйство','Жизнь под одной крышей','Забота друг о друге']},
 {tag:'народ', namedColor:'зелёный', color:'#398443', words:['Национальный костюм','Родной язык','Национальные танцы']},
 {tag:'страна', namedColor:'синий', color:'#3875ce', words:['Столица','Государственные границы','Государственный язык','Территория']}
];
const societyMark=word=>societyGroups.find(g=>g.words.includes(word))?.color;
function society(e,solved) {
 return e('div',{},
   e('p',{style:'margin:0 0.15rem 0.4rem'},...societyGroups.map(g=>e('span',{style:'margin-right:0.65rem;border-bottom:0.14em solid '+g.color},g.namedColor+' — '+g.tag))),
   wordShelf(e,societyWords,societyMark,solved));
}
const redShield='<path d="M11 8h74v51c0 12-15 23-37 33C26 82 11 71 11 59z" fill="#b52d43" stroke="#733446" stroke-width="2"/>';
const emblems=[
 {city:'Санкт-Петербург', alt:'Два серебряных якоря крест-накрест и золотой скипетр на красном щите',
  art:redShield+'<g stroke="#f6f7fa" fill="none" stroke-width="4" stroke-linecap="round"><path d="M27 29 62 68m-8 0q1 8 9 8t9-8M67 28 34 68m-8 0q1 8 9 8t9-8"/></g><path d="M48 23v50m-6-48q6-10 12 0" fill="none" stroke="#f7c15a" stroke-width="5"/>'},
 {city:'Москва',alt:'Серебряный всадник на коне, синяя накидка и тёмный змей на красном щите',
  art:redShield+'<path d="M23 56 34 42l17 4 14-7 12 4-5 12-11 4-5 11h-7l2-11-16 1-7 10h-6l3-12z" fill="#eff3f5"/><path d="m43 32-15 9-7 8 16-1 13-9z" fill="#477ab1"/><circle cx="49" cy="30" r="6" fill="#eff3f5"/><path d="m46 37 10 9m-8-7 16 28" stroke="#eef3f6" stroke-width="3"/><path d="M39 76q12-9 20-3t14-7" fill="none" stroke="#28222e" stroke-width="4"/>'},
 {city:'Севастополь',alt:'Золотая звезда, силуэт памятника Затопленным кораблям и золотая лавровая ветвь на двухцветном щите',
  art:'<path d="M11 8h74v51c0 12-15 23-37 33C26 82 11 71 11 59z" fill="#eef2f6" stroke="#49617c" stroke-width="2"/><path d="M12 9v49c0 12 14 22 36 33 12-6 22-12 30-19z" fill="#4585ba"/><path d="m64 18 2.8 7.6 8.1.3-6.3 5.1 2.3 7.7-6.9-4.5-6.9 4.5 2.3-7.7-6.3-5.1 8.1-.3z" fill="#d4ab46"/><path d="M30 61h14m-11-3 2-17h4l2 17m-8-20 4-4 4 4m-13 25 8-4 9 4" fill="none" stroke="#f2f5f6" stroke-width="2"/><path d="m61 65-10 15m8-13q5 1 4-5m-8 10q5 1 5-4m-6 5q-5 1-4-4" fill="none" stroke="#e4b85a" stroke-width="2"/>'}
];
function emblemsSheet(e,solved) {
 return e('div',{style:'display:grid;max-width:540px;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:0.5rem'},
  ...emblems.map(({city,alt,art})=>e('figure',{style:'margin:0;display:grid;justify-items:center;gap:0.15rem;padding:0.4rem;border:1px solid currentColor;border-radius:0.6rem'},
   svgImg(e,art,alt,96,98),e('figcaption',{style:'min-width:5.7rem;min-height:1.4rem;border-bottom:1px solid currentColor;text-align:center','aria-label':solved?city:'Место для названия'},solved?city:''))));
}
const districts=['Республики','Края','Области','Города федерального значения','Автономная область','Автономные округа'];
const districtAnswers=['Татарстан, Карелия','Алтайский край, Красноярский край','Новосибирская область, Томская область','Москва, Санкт-Петербург','Еврейская автономная область','Ненецкий автономный округ, Чукотский автономный округ'];
const page=(number,title,lesson,first,tasks)=>({subject:'world',kind:'workbook',year:2025,editionYear:2025,part:1,page:number,title,lesson,lessonLabel:'§ '+lesson+'. '+title,section:'Как устроен мир',first,tasks});
export const worldWorkbook2025Part1Page05=page(5,'Человек',2,1,[
 {number:1,prompt:'Нарисуй что-нибудь удивительное, что люди создали своим умом. Объясни рисунок устно, посмотри работы одноклассников и обсудите их.',items:[],illustration:drawingSpace,workedIllustration:citySolution,
  work:['Я нарисовал город у реки: люди построили дома, мост и установки, которые используют солнце и ветер для получения энергии.'],
  steps:['Выбери объекты, созданные человеком, и объясни, чем каждый помогает людям. Рисунок может быть совсем другим.']},
 {number:2,prompt:'Подчеркни только то, что относится к внутреннему миру человека.',items:[],
  illustration:e=>wordShelf(e,innerWorld,()=>null,false),workedIllustration:e=>wordShelf(e,innerWorld,w=>innerCorrect.has(w)?'currentColor':null,true),
  work:['Знания, характер, мечты, переживания, настроение, мысли.'],
  steps:['К внутреннему миру относятся мысли, чувства и знания. Руки, глаза и причёска описывают внешность, а возраст, рост и масса — другие признаки, которые можно измерять.']},
 {number:3,prompt:'Найди в учебнике примеры лучших человеческих качеств, запиши их по буквам в клетках и объясни каждое качество устно.',items:[],
  illustration:e=>qualityCells(e,false),workedIllustration:e=>qualityCells(e,true),
  work:[...qualities.map(([q,ex])=>q+' — '+ex),'Любовь к Родине — беречь то, что важно людям твоей страны: природу, историю и культуру.'],
  steps:['Для устного объяснения приведи короткий пример поступка. Слова на листе можно вписать, сверяясь со своим учебником.']}
]);
export const worldWorkbook2025Part1Page06=page(6,'Общество',3,1,[
 {number:1,prompt:'Подчеркни каждое выражение цветом той группы, к которой оно относится.',items:[],
  illustration:e=>society(e,false),workedIllustration:e=>society(e,true),
  work:societyGroups.map(g=>g.namedColor+' ('+g.tag+'): '+g.words.join(', ')+'.'),
  steps:['Общее хозяйство, совместный дом и взаимная забота описывают семью. Родной язык и традиции относятся к народу. Столица, границы, государственный язык и территория относятся к стране.']},
 {number:2,prompt:'Узнай, чем занимается «Движение Первых» и какие ценности оно называет важными. Кратко запиши главное и добавь интересную новость движения.',items:[],
  work:['Это движение для детей и молодёжи. Среди его ценностей — дружба, взаимопомощь и уважение к людям. Участники могут заниматься добровольчеством, учиться и исследовать природу.','Пример новости: в ноябре 2025 года в Краснодарском крае прошёл федеральный этап юннатских экспедиций. Ребята наблюдали за природой и занимались полевыми исследованиями.'],
  steps:['Выбери интересную новость с датой, запиши, что произошло и где. Пример можно заменить другой проверенной новостью.']}
]);
export const worldWorkbook2025Part1Page07=page(7,'Общество',3,3,[
 {number:3,prompt:'Узнай, кто такие волонтёры. Запиши, какую общественную работу они выполняют. Устно объясни, почему их помощь важна.',items:[],
  work:['Волонтёры — люди, которые добровольно и бесплатно помогают другим. Они могут собирать вещи для семей в беде, доставлять продукты пожилым людям или вместе убирать мусор в парке.'],
  steps:['Их помощь важна: вместе люди справляются с делами, на которые у одного человека не хватит сил.']},
 {number:4,prompt:'Выясни и запиши, где и как школьник может учиться дополнительно: например, освоить дизайн, робототехнику или начать заниматься наукой.',items:[],
  work:['В школьном кружке можно собирать модели роботов. В доме творчества можно учиться рисовать и делать макеты. В центре дополнительного образования можно проводить простые опыты под руководством педагога.'],
  steps:['Назови не только место, но и занятие. Можно выбрать реальные кружки своего города или села.']},
 {number:5,prompt:'Запиши примеры общественных организаций, которые поддерживают людей в беде и семьи, которым нужна особая помощь.',items:[],
  work:['Фонд «Подари жизнь» помогает тяжело больным детям и их семьям. Российский Красный Крест помогает людям, пострадавшим при чрезвычайных ситуациях, и другим людям, которым нужна поддержка.'],
  steps:['Рядом с названием каждой организации напиши, кому и какая помощь нужна.']},
 {number:6,prompt:'Выясни, где люди старшего возраста в твоём городе или селе могут общаться, встречаться по интересам и интересно проводить время.',items:[],
  work:['Пример для Новосибирска: в городских библиотеках и домах культуры проводят встречи и творческие занятия для пожилых людей. На них можно пообщаться, послушать книги или принять участие в мастер-классе.'],
  steps:['Укажи название своего населённого пункта и конкретное место. Пример из другого города пригодится только как образец.']}
]);
export const worldWorkbook2025Part1Page08=page(8,'Наша страна — Российская Федерация',4,1,[
 {number:1,prompt:'Открой карту в учебнике на страницах 18–19. Подбери по одному или два примера для каждого вида субъектов.',items:districts,
  work:districts.map((kind,i)=>kind+': '+districtAnswers[i]+'.'),
  steps:['Смотри на полное название на карте. Например, Новосибирская область относится к областям, а Алтайский край — к краям. Для строки об автономной области достаточно одного примера.']},
 {number:2,prompt:'Подпиши города под изображениями их гербов.',items:[],illustration:e=>emblemsSheet(e,false),workedIllustration:e=>emblemsSheet(e,true),
  work:['На этой схеме слева направо: Санкт-Петербург, Москва, Севастополь.'],
  steps:['Санкт-Петербург узнаётся по якорям и скипетру; Москва — по всаднику; Севастополь — по звезде и памятнику Затопленным кораблям. Иллюстрации здесь упрощены; при сверке ориентируйся на сами символы.']}
]);
