// Pleshakov, workbook 2025, part 2 p.7.
const signs=[
 {alt:'На табличке бегущий человек, рельсы и поезд.',fig:'play',answer:'Не играть на железнодорожных путях.'},
 {alt:'В круге человек стоит у края платформы рядом с рельсами.',fig:'edge',answer:'Не стоять на краю платформы.'},
 {alt:'В круге человек прыгает с платформы в сторону рельсов.',fig:'jump',answer:'Не прыгать с платформы.'}
];
const labels=[signs[1].answer,signs[2].answer,signs[0].answer];
const options=[
 {title:'В морском или речном порту',items:['Ждать судно у самого края причала.','Ждать судно в стороне от края.','Осторожно подниматься на судно.'],correct:[1,2]},
 {title:'Перед взлётом и посадкой',items:['Включить мобильный телефон.','Выпрямить спинку кресла.','Застегнуть ремень.'],correct:[1,2]},
 {title:'Когда пристегнуться в самолёте?',items:['После взлёта.','Когда включено табло «Пристегните ремни».','После посадки.'],correct:[1]}
];
function railSign(e,x){
 const frame=x.fig==='play'?'<rect x="7" y="7" width="82" height="82" rx="6" fill="white" stroke="#b53f43" stroke-width="8"/>':'<circle cx="48" cy="48" r="39" fill="white" stroke="#b53f43" stroke-width="7"/>';
 const rail='<path d="M56 19 43 75m23-56 13 56M53 36h17M50 46h23M47 57h29M44 69h36" stroke="#364153" fill="none" stroke-width="2.8"/><rect x="52" y="20" width="17" height="14" rx="3" fill="#364153"/><path d="M55 25h11" stroke="#eef4f7" stroke-width="2.4"/>';
 const figure=x.fig==='play'?'<circle cx="27" cy="39" r="4" fill="#364153"/><path d="m27 43-7 11 8 6 6 8m-14-14-8 9m15-19 7 3 6-4" fill="none" stroke="#364153" stroke-width="3"/><circle cx="35" cy="73" r="3" fill="#364153"/>':
  x.fig==='edge'?'<path d="M15 66h23V48" fill="none" stroke="#364153" stroke-width="2.7"/><circle cx="27" cy="39" r="4" fill="#364153"/><path d="M27 44v12m-5-7h10m-5 7-5 8m5-8 6 8" stroke="#364153" stroke-width="2.6" fill="none"/>':
   '<path d="M72 66h14v9M24 64l13-10 8 15m-8-15 13-6m-17 8-7-8" stroke="#364153" stroke-width="3" fill="none"/><circle cx="38" cy="46" r="4" fill="#364153"/>';
 const slash=x.fig==='play'?'':'<path d="M20 20l56 56" stroke="#b53f43" stroke-width="7"/>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">'+frame+rail+figure+slash+'</svg>'),alt:x.alt,width:'96',height:'96'});
}
function matching(e,done){
 return e('section',{'aria-label':'Три знака для соединения с запретами',style:'display:grid;gap:.45rem'},
  e('div',{style:'display:flex;flex-wrap:wrap;gap:.55rem'},...signs.map((s,i)=>e('figure',{style:'margin:0;text-align:center;max-width:145px'},railSign(e,s),e('figcaption',{},(i+1)+'.'+(done?' '+s.answer:''))))),
  ...(done?[]:[e('ul',{},...labels.map(label=>e('li',{},label)))]));
}
function choiceGroups(e,done){
 return e('div',{style:'display:grid;gap:.55rem'},...options.map(g=>e('section',{},e('strong',{},g.title),
  e('ul',{style:'list-style:none;padding-inline-start:0;margin:.25rem 0'},...g.items.map((text,i)=>{
   const right=done&&g.correct.includes(i);
   return e('li',{},e('span',{style:'display:inline-block;border:1px solid currentColor;width:1em;height:1em;margin-inline-end:.4em;text-align:center;','aria-label':right?'Верный ответ':'Место для отметки'},right?'+':' '),'абв'[i]+') '+text);
  })))));
}
export const worldWorkbook2025Part2Page07={
 subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:7,title:'Чтобы путь был счастливым',lesson:2,lessonLabel:'§ 2. Чтобы путь был счастливым',section:'Наша безопасность',first:4,
 tasks:[
  {number:4,prompt:'Рассмотри три знака безопасности. Соедини каждый знак с подходящим запретом.',items:[],
   illustration:e=>matching(e,false),workedIllustration:e=>matching(e,true),
   work:['Слева направо: не играть на железнодорожных путях; не стоять у края платформы; не прыгать с платформы.'],
   steps:['По положению человека на рисунке различи игру на путях, ожидание у самого края и прыжок вниз. За ограничительную линию не заходи.']},
  {number:5,prompt:'Выбери правильные действия пассажира в порту и в самолёте. В тетради отметь их знаком «+».',items:[],illustration:e=>choiceGroups(e,false),workedIllustration:e=>choiceGroups(e,true),
   work:['В порту: б, в. Перед взлётом и посадкой: б, в. Ремень в самолёте: б.'],
   steps:['Держись в стороне от края причала и поднимайся на борт спокойно, вместе со взрослым, по указанию экипажа.',
    'Перед взлётом и посадкой выпрями спинку кресла и застегни ремень. Оставайся пристёгнутым при включённом табло и выполняй указания экипажа; когда сидишь, безопаснее не расстёгивать ремень.']}
 ]};
