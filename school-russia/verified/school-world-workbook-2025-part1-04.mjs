const natureRoles = [
  { icon:'🌳', alt:'Дерево и прогулочная тропинка', number:1, label:'помогает сохранить здоровье' },
  { icon:'🦋', alt:'Бабочка над цветком', number:2, label:'восхищает красотой' },
  { icon:'☀️', alt:'Солнце, вода и плоды', number:3, label:'даёт тепло, свет, воздух, воду и пищу' },
  { icon:'🪵', alt:'Древесина как материал', number:4, label:'даёт материалы для хозяйства' },
  { icon:'🔍', alt:'Лупа для наблюдения', number:5, label:'помогает делать открытия' },
  { icon:'🐦', alt:'Птица и забота о ней', number:6, label:'учит доброте' }
];
const natureRoleOrder = [2,3,1,5,6,4];
const instrumentData = [
  { value:'Длина', tool:'Линейка', icon:'📏', explanation:'На шкале линейки можно отсчитать сантиметры.' },
  { value:'Время', tool:'Часы', icon:'🕒', explanation:'По часам узнаём время и длительность.' },
  { value:'Температура', tool:'Термометр', icon:'🌡️', explanation:'По шкале термометра считываем градусы.' },
  { value:'Масса', tool:'Весы', icon:'⚖️', explanation:'По весам узнаём массу, например в граммах.' }
];
function natureKeys(e, solved) {
  return e('div', {style:'max-width:640px'},
    e('figure', {style:'margin:0 0 0.8rem'},
      e('figcaption', {style:'font-weight:650;margin-bottom:0.6rem'}, 'Что даёт человеку природа'),
      e('div', {style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(78px,1fr));gap:0.5rem'},
        ...natureRoles.map(({number, icon, alt}) => e('div', {
          style:'display:grid;justify-items:center;gap:0.25rem;border:1px solid currentColor;border-radius:0.65rem;padding:0.4rem'
        }, e('span', {style:'font-size:1.55rem',role:'img','aria-label':alt},icon),e('span', {},String(number)))))),
    e('ul', {style:'padding:0;list-style:none;margin:0'},
      ...natureRoleOrder.map(n=>e('li', {style:'display:flex;align-items:baseline;gap:0.55rem;padding:0.19rem 0'},
        e('span', {style:'display:inline-block;width:1.55rem;min-height:1.2rem;text-align:center;border-bottom:1px solid currentColor', 'aria-label':solved?'Номер '+n:'Место для номера'},solved?String(n):''),
        e('span', {}, natureRoles[n-1].label)))))
}
function instruments(e, solved) {
  if (solved) return e('ul', {style:'list-style:none;margin:0;padding:0;display:grid;gap:0.35rem'},
    ...instrumentData.map(({value,tool,icon})=>e('li',{},value+' → ',e('span',{'aria-hidden':'true'},icon+' '),tool)));
  return e('div', {style:'display:grid;grid-template-columns:repeat(2,minmax(100px,1fr));gap:0.6rem;max-width:620px'},
    e('div',{},e('strong',{},'Что измеряем'),e('ul',{style:'padding-left:1.15rem'},...instrumentData.map(({value})=>e('li',{},value)))),
    e('div',{},e('strong',{},'Чем измеряем'),e('ul',{style:'padding-left:1.15rem'},...[1,3,0,2].map(n=>e('li',{},e('span',{'aria-hidden':'true'},instrumentData[n].icon+' '),instrumentData[n].tool))))
  );
}
export const worldWorkbook2025Part1Page04 = {
  subject:'world',kind:'workbook',year:2025,editionYear:2025,part:1,page:4,
  title:'Природа',lesson:1,lessonLabel:'§ 1. Природа',section:'Как устроен мир',first:4,
  tasks:[
    {number:4,prompt:'К каждой фразе о природе подбери номер подходящей иллюстрации.',items:[],
      illustration:e=>natureKeys(e,false),workedIllustration:e=>natureKeys(e,true),
      work:['Номера сверху вниз: 2, 3, 1, 5, 6, 4.'],
      steps:['Соотнеси детали рисунка с мыслью: лупа напоминает об открытиях, дерево на прогулке — о здоровье, древесина — о материалах.']},
    {number:5,prompt:'Назови три способа, которыми изучают природу. Устно объясни каждый.',items:['1) ______','2) ______','3) ______'],
      work:['1) Наблюдение.','2) Опыт (эксперимент).','3) Измерение.'],
      steps:['Наблюдаем, когда следим за явлением и не меняем его: например, замечаем, когда птицы прилетают к кормушке.','Ставим опыт, когда меняем одно условие и сравниваем: например, одинаковые семена проращиваем в тепле и в более прохладном месте.','Измеряем, когда узнаём точное число: например, линейкой проверяем, на сколько сантиметров подрос росток.']},
    {number:6,prompt:'Соедини стрелкой каждую измеряемую величину с подходящим прибором.',items:[],
      illustration:e=>instruments(e,false),workedIllustration:e=>instruments(e,true),
      work:instrumentData.map(({value,tool})=>value+' → '+tool.toLowerCase()+'.'),
      steps:instrumentData.map(({explanation})=>explanation)}
  ]
};
