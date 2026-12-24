const phase=(page,title,lesson,first,tasks)=>({subject:'world',kind:'workbook',year:2025,editionYear:2025,part:1,page,title,lesson,lessonLabel:'§ '+lesson+'. '+title,section:'Эта удивительная природа',first,tasks});
const partial=coverageNote=>({partial:true,coverage:'partial-reference',coverageNote});
const br='1px solid currentColor', box='border:'+br+';border-radius:.7rem;padding:.42rem;text-align:center;min-width:0;overflow-wrap:anywhere';
const grid='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8.6rem),1fr));gap:.5rem;max-width:680px';
const grid3='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.4rem;max-width:680px';
function svg(e,body,alt,w=140,h=106){
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:100%;height:auto;max-width:'+w+'px;display:block;margin:.25rem auto'});
}
function table(e,headers,rows,aria){
 return e('table',{style:'border-collapse:collapse;width:100%;max-width:730px;table-layout:fixed','aria-label':aria},
  e('thead',{},e('tr',{},...headers.map(h=>e('th',{scope:'col',style:'text-align:left;padding:.38rem;border:'+br+';overflow-wrap:anywhere'},h)))),
  e('tbody',{},...rows.map(row=>e('tr',{},...row.map((cell,i)=>e(i===0?'th':'td',{...(i===0?{scope:'row'}:{}),style:'padding:.35rem;text-align:left;border:'+br+';overflow-wrap:anywhere;font-weight:'+(i===0?600:400)},cell||' '))))));
}
const fields=(e,n,label)=>e('div',{'aria-label':label,style:'max-width:630px'},...Array.from({length:n},()=>e('div',{style:'border-bottom:'+br+';min-height:1.55rem;opacity:.62'},' ')));
const animal='Охрана животных', fungi='В царстве грибов';
const rare=[['Морж','','Толстое тело, два длинных бивня.'],['Тигр','🐅','Большая полосатая кошка.'],['Орёл-беркут','🦅','Крупная хищная птица с крючковатым клювом.'],['Жук-красотел','🪲','Жук с плотными блестящими надкрыльями.'],['Фламинго','🦩','Длинные ноги, розовые перья и изогнутый клюв.']];
const walrus='<rect width="140" height="106" rx="13" fill="#e2f0f3"/><path d="M22 75q-6-21 17-28 15-12 40-7 12-15 33-5 24 13 3 33-12 13-65 12z" fill="#a38673"/><path d="M100 58q1 23 5 26l4-22m8-3 3 19 5-18" fill="#fff1d2" stroke="#8f775e" stroke-width="1"/><circle cx="116" cy="45" r="2" fill="#605147"/>';
const tiles=[3,1,2,0,4];
function rareAnimals(e,solved){
 return e('div',{},
 !solved?e('div',{style:grid3},...tiles.map(i=>{const [name,icon,desc]=rare[i];return e('div',{style:box},icon?e('span',{role:'img','aria-label':desc,style:'font-size:clamp(1.45rem,6vw,2.1rem)'},icon):svg(e,walrus,desc), e('div',{style:'font-size:.8em'},desc));})):null,
 e('div',{style:'display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:.35rem'},...rare.map(([name,icon,desc],i)=>e('div',{style:box+';grid-column:span '+(i<2?3:2)+';min-width:0;overflow-wrap:anywhere'},e('strong',{style:'font-size:.9em'},name),
 solved?(icon?e('div',{role:'img','aria-label':desc,style:'font-size:clamp(1.45rem,6vw,2.1rem)'},icon):svg(e,walrus,desc)):e('div',{style:'min-height:1.55rem'},'________')))));
}
const rules=[
 ['🏠','Кормушка и домик для птиц','Зимой помогай птицам: подсыпай подходящий корм. Весной можно развесить скворечники со взрослым.'],
 ['🪺','Гнездо','Наблюдай за гнёздами издалека и не тревожь птиц.'],
 ['🦮','Собака на поводке','Весной и летом держи собаку на поводке там, где могут быть гнёзда и детёныши.'],
 ['🐣','Птенец','Не уноси домой здоровых птенцов и детёнышей зверей.']
];
function careRules(e,solved){return e('div',{style:grid},...rules.map(([s,name,w],i)=>e('div',{style:box},
 e('span',{role:'img','aria-label':name,style:'font-size:1.8rem'},s),e('p',{style:'margin:.25rem 0'},solved?(i+1)+'. '+w:'________'))));}
function tiger(e){
 return svg(e,'<rect width="270" height="145" rx="16" fill="#dbeaf3"/><path d="M0 104Q65 78 128 103t142-2v44H0Z" fill="#f3f5ef"/><path d="M36 87 56 34 71 87Zm144-3 31-62 28 62Z" fill="#759b8e"/><path d="M82 103q29-26 77-18 17 2 28 1 4-18 28-13 18 2 23 15 3 9-11 13l-16 5-14 3-10 15h-17l10-17h-36l-9 17h-15l7-21H98L89 124H73l7-16q-16 2-23-12 7-5 25 7Z" fill="#cc884d"/><path d="M96 94l9 13m13-20 11 19m12-21 11 16m13-13 12 13m19-20 7 11m9-15 6 13" stroke="#704936" stroke-width="4"/><circle cx="227" cy="87" r="2.5" fill="#382a2a"/><path d="M218 98q11-4 18-3l-10 8Z" fill="#eee7d7"/>','Амурский тигр в зимнем лесу. Условная иллюстрация к докладу.',270,145);
}
function report(e,solved){
 return e('div',{},solved?tiger(e):null,table(e,['План сообщения','Что записать'],[
 ['Название',solved?'Амурский тигр':''],['Где живёт',solved?'Леса российского Дальнего Востока':''],['Чем интересен',solved?'Большая полосатая кошка, приспособленная к холодной зиме':''],['Что угрожает',solved?'Браконьерство, исчезновение лесов и уменьшение числа копытных':''],['Как охраняют',solved?'Охраняемые территории, охрана леса и борьба с браконьерством':''],
 ['Один из источников',solved?e('a',{href:'https://parkbikin.com/o-parke/obitateli-bikina/',target:'_blank',rel:'noopener noreferrer'},'Парк «Бикин»: обитатели'):'']],'План сообщения о редком животном'));
}
const artGallery=[
 ['Морская звезда','Иглокожие','<path d="M70 13 78 42 110 38 88 60 97 89 71 73 44 89 53 60 29 38 62 42Z" fill="#ed9871" stroke="#b86952" stroke-width="2"/><circle cx="70" cy="54" r="10" fill="#f2bc86"/>'],
 ['Воробей','Птицы','<ellipse cx="70" cy="62" rx="29" ry="19" fill="#caab83"/><ellipse cx="57" cy="62" rx="19" ry="10" fill="#a68160"/><circle cx="94" cy="44" r="15" fill="#ba9978"/><path d="m109 44 13 3-13 5M49 66l-22 6 7-12" fill="#816a54"/><circle cx="101" cy="41" r="2" fill="#4a3e39"/><path d="M73 80l-4 11m13-12 3 10" stroke="#8f775e" stroke-width="2"/>'],
 ['Рыба-клоун','Рыбы','<path d="M36 61 19 43v31ZM33 60q20-36 58-19 19 8 25 20-8 21-33 22-33 3-50-23Z" fill="#e78851" stroke="#8d694e" stroke-width="2"/><path d="M48 44q-3 11 1 31m28-35q-7 23 2 42m16-34q-3 10 1 26" stroke="#fff1dd" stroke-width="7"/><circle cx="105" cy="58" r="3" fill="#5b4840"/>']
];
function artAnimals(e,solved){
 return e('div',{style:grid3},...artGallery.map(([name,group,art],i)=>e('div',{style:box},svg(e,'<rect width="140" height="106" rx="13" fill="#e8f2f1"/>'+(solved?art:''),solved?name:'Поле для рисунка '+(i+1)),e('strong',{style:'font-size:.9em'},solved?name+' — '+group.toLowerCase():'________'))));
}
const mushroomSvg='<rect width="270" height="175" rx="15" fill="#e7f2e7"/><path d="M0 109q60-15 128 0t142-3v69H0Z" fill="#bb9672"/><path d="m120 72-13 43 50 2-11-46" fill="#f5e7cc" stroke="#947859" stroke-width="2"/><path d="M73 72q8-46 60-47 51 3 63 48-61 25-123-1Z" fill="#b8875e" stroke="#8b6446" stroke-width="2"/><path d="M112 117q4 24-44 30m55-29q-9 34-28 44m36-44q3 27 16 48m-13-46q15 24 40 29m-39-29q25 12 61 13m-72-9-24 13m49-8 31 16" fill="none" stroke="#f6e8ca" stroke-width="2"/>';
function mushroom(e,solved){
 return e('div',{},svg(e,mushroomSvg,'Над землёй гриб с верхней и нижней частями, в почве белые ветвящиеся нити.',270,175),
 table(e,['Куда указывает подпись','Что это'],[['Верхняя часть',solved?'Шляпка':''],['Опора под верхней частью',solved?'Ножка':''],['Нити в почве',solved?'Грибница':'']],'Части шляпочного гриба'));
}
const rareFungi=[
 ['Решёточник красный','Красно-оранжевая решётка; в рисунке есть крупные отверстия.','<path d="M35 88q-12-34 7-52 18-20 43-12 22 6 24 31 3 21-13 31Z" fill="none" stroke="MAIN" stroke-width="7"/><path d="M39 43 47 64 37 84m21-56 2 17 18 7 11-21M46 64l14-19m-6 39 15-13 19 8m-19-8 9-19 19 7 10-13m-18 33 8-20" fill="none" stroke="MAIN" stroke-width="6" stroke-linecap="round"/>','#cf654c'],
 ['Грифола курчавая','Множество небольших серо-бурых шляпок в одном пучке.','<path d="M72 92q-30-13-36-40m37 39q19-16 26-38m-27 35-6-53" fill="none" stroke="#938573" stroke-width="3"/><g fill="MAIN" stroke="#897b71" stroke-width="1.6"><path d="M20 53q15-24 32 0-19 12-32 0Z"/><path d="M32 36q20-22 38 1-19 14-38-1Z"/><path d="M62 35q17-26 35 0-16 12-35 0Z"/><path d="M84 55q18-28 36-2-17 13-36 2Z"/><path d="M51 62q17-27 37 2-21 11-37-2Z"/><path d="M27 72q14-22 26 0-15 9-26 0Z"/><path d="M81 75q11-21 29-1-12 11-29 1Z"/></g>','#a49686']
];
function fungiColor(e,solved){return e('div',{style:grid},...rareFungi.map(([name,desc,art,color])=>e('div',{style:box},svg(e,'<rect width="140" height="106" rx="13" fill="'+(solved?'#e7f2e7':'#f8f8f3')+'"/>'+art.replaceAll('MAIN',solved?color:'#ddd9d2'),solved?desc:name+' — контур для раскрашивания'),e('strong',{},name))));}
const foundFungi=[
 ['Подосиновик','<path d="M61 49 58 79q11 6 21 0l-2-29z" fill="#e6d5bd" stroke="#988672"/><path d="M36 50q6-29 34-29 28 0 34 29-34 14-68 0Z" fill="#c77748"/>'],
 ['Белый гриб','<path d="M58 48q-7 20-1 35h30q1-19-8-35Z" fill="#e9dcc6" stroke="#998470"/><path d="M29 52q14-33 41-31 31-2 42 30-42 14-83 1Z" fill="#9d6949"/>'],
 ['Опята','<path d="M53 40l-8 40m27-44-11 44m28-30-7 32" stroke="#a18268" stroke-width="5"/><path d="M31 42q19-22 41-1-19 11-41 1m22-9q16-19 36 2-17 10-36-2m16 18q18-22 37-1-19 13-37 1" fill="#b78a58" stroke="#926b47"/>']
];
function discovery(e,solved){return e('div',{style:grid3},...foundFungi.map(([name,art],i)=>e('div',{style:box},svg(e,'<rect width="140" height="106" rx="13" fill="#edf4e9"/>'+(solved?art:''),solved?'Пример рисунка: '+name:'Место для рисунка '+(i+1)),e('strong',{},solved?name:'________'))));}
export const worldWorkbook2025Part1Page49={
 ...phase(49,animal,21,1,[
 {number:1,prompt:'Устно расскажи, что для тебя значат животные, и запиши названия любимых.',
  items:['Можно вспомнить как домашних, так и диких животных.'],
  work:'Мне нравятся собаки и белки. С собакой можно играть, а за белкой интересно наблюдать издалека, когда она прячет запасы.',
  steps:['Напиши свои названия. В устном рассказе объясни, что именно тебе интересно: привычка, внешность или роль в природе.'],
  illustration:e=>fields(e,2,'Мои любимые животные')},
 {number:2,prompt:'Разложи фотографии из приложения по окошкам с названиями животных Красной книги.',
  items:['Мама Серёжи и Нади предлагает проверить себя. Сначала разложи фотографии без клея, сравни их с учебником и только потом наклей.'],
  work:'У моржа два бивня, тигра узнают по полосам, беркута — по облику крупного орла, жука-красотела — по телу жука с блестящими надкрыльями, фламинго — по длинным ногам и розовому оперению.',
  steps:['Сопоставляй название с правильным животным, а не с порядком картинок в приложении.','Подписи в задании краткие. В списках охраны бывает указан не весь вид, а конкретный подвид или популяция.'],
  illustration:e=>rareAnimals(e,false),workedIllustration:e=>rareAnimals(e,true),
  coverage:'source-verified'}
 ]),
 coverage:'source-verified',coverageNote:'Оба задания и все пять подписей сверены с выбранной версией 2025 года. Вместо фотографий показаны наши рисунки.'
};
export const worldWorkbook2025Part1Page50=phase(50,animal,21,3,[
 {number:3,prompt:'Запиши четыре правила поведения по условным знакам.',
  items:['Формулируй кратко: одно понятное действие для каждого знака.'],
  work:'Зимой подкармливай птиц, весной помогай с домиками. Не тревожь гнёзда. Держи собаку под контролем. Не уноси здоровых птенцов и зверят.',
  steps:['Уходи от гнезда спокойно, наблюдай с расстояния. Не нужно объяснять запрет мифом о том, что родители бросят птенца из-за человеческого запаха.','Оперившемуся птенцу на земле часто всё ещё помогают родители. Если тебе кажется, что животное ранено, скажи взрослому.'],
  illustration:e=>careRules(e,false),workedIllustration:e=>careRules(e,true)},
 {number:4,prompt:'Подготовь короткое сообщение об одном животном из Красной книги России.',
  items:['Запиши главное: кто это, где живёт, почему нуждается в охране и кто ему помогает. Укажи источник сведений.'],
  work:'Амурский тигр живёт в лесах Дальнего Востока России. Это крупная полосатая кошка с густой шерстью. Тигру угрожают браконьерство, потеря лесов и сокращение числа животных, на которых он охотится. Одно из важных мест его охраны — национальный парк «Бикин».',
  steps:['Можно выбрать другое животное. Проверяй его точное название, место обитания и меры охраны по научному или официальному источнику.','Для этого примера использованы страница национального парка «Бикин» об обитателях и стратегия Минприроды России по охране амурского тигра до 2034 года.'],
  illustration:e=>report(e,false),workedIllustration:e=>report(e,true)}
]);
export const worldWorkbook2025Part1Page51=phase(51,animal,21,5,[
 {number:5,prompt:'Нарисуй животных разных групп, которые тебе особенно интересны.',
  items:['Выбери несколько животных и подпиши их названия под рисунками.'],
  work:'Пример выбора: морская звезда (иглокожие), воробей (птицы), рыба-клоун (рыбы). Можно нарисовать других животных.',
  steps:['Выбирай из разных групп, а не трёх разных птиц. Подумай, какой признак сразу подскажет, кто на рисунке: лучи, клюв или плавники.'],
  illustration:e=>artAnimals(e,false),workedIllustration:e=>artAnimals(e,true)}
]);
export const worldWorkbook2025Part1Page52=phase(52,fungi,22,1,[
 {number:1,prompt:'Нарисуй шляпочный гриб и подпиши его части. Отдельно зарисуй грибы, которые тебе доводилось собирать, и подпиши названия.',
  items:['Если раньше не собирал грибы, можно показать пример по атласу и подписать, что это не твои находки.'],
  work:'Сверху — шляпка, под ней — ножка, в почве — грибница. Шляпка и ножка составляют плодовое тело того гриба, который изображён на схеме.',
  steps:['На схеме отметь грибницу в виде разветвлённых нитей. Это не корни растения.','Рисунки белого гриба, подосиновика и опят даны как примеры. По учебному рисунку нельзя определять, безопасен ли гриб для еды.'],
  illustration:e=>e('div',{},mushroom(e,false),e('p',{},'Мои зарисовки грибов'),discovery(e,false)),
  workedIllustration:e=>e('div',{},mushroom(e,true),e('p',{},'Примеры зарисовок'),discovery(e,true))},
 {number:2,prompt:'Раскрась два гриба из учебного задания по образцу в учебнике.',
  items:['На рисунках решёточник красный и грифола курчавая. Сравни их форму и окраску с образцами.'],
  work:'Решёточник — красно-оранжевый, похож на решётку. Грифола — пучок серых или серо-бурых шляпок.',
  steps:['У первого гриба оставь светлые отверстия между ветвями решётки. У второго различи много небольших шляпок.','Это учебная раскраска о редких грибах, а не инструкция по сбору или проверке съедобности.'],
  illustration:e=>fungiColor(e,false),workedIllustration:e=>fungiColor(e,true)}
]);
export const worldWorkbook2025Part1Pages49to52={49:worldWorkbook2025Part1Page49,50:worldWorkbook2025Part1Page50,51:worldWorkbook2025Part1Page51,52:worldWorkbook2025Part1Page52};
