// Pleshakov, workbook 2025, part 2 p.10.
const signs=[
 {name:'Дорожные работы',shape:'triangle'},
 {name:'Обгон запрещён',shape:'circle'},
 {name:'Пункт медицинской помощи',shape:'panel'}
];
const quiz=[
 ['В каждой стране используются совершенно свои дорожные знаки.',false],
 ['Обычный предупреждающий знак имеет форму белого треугольника с красной каймой.',true],
 ['«Скользкая дорога» — запрещающий знак.',false],
 ['Запрещающие знаки имеют форму синих квадратов или прямоугольников с рисунками.',false],
 ['Сервис — это обслуживание.',true],
 ['«Подача звукового сигнала запрещена» — знак сервиса.',false]
];
const car=(x,ink)=>'<g transform="translate('+x+',0)"><path d="M0 34l4-7h10l4 7v9H0z" fill="'+ink+'"/><path d="M5 29h8l2 5H3z" fill="#fffdf7"/><path d="M4 42v4m10-4v4" stroke="'+ink+'" stroke-width="2.5"/></g>';
function sign(e,{name,shape},solved){
 const edge=solved?'#bf4345':'#303b4b', bg='#fffdf7';
 const triangle='<path d="M36 8 67 62H5z" fill="'+bg+'" stroke="'+edge+'" stroke-width="'+(solved?5:1.75)+'" stroke-linejoin="round"/>'+
  '<circle cx="32" cy="31" r="3" fill="#303b4b"/><path d="m31 35 6 6 6 1m-6-1-3 9-7 6m7-6 7 6m-2-20 8 15m3 0 6 6H45z" fill="none" stroke="#303b4b" stroke-width="2.5" stroke-linecap="round"/>';
 const circle='<circle cx="36" cy="36" r="28" fill="'+bg+'" stroke="'+edge+'" stroke-width="'+(solved?5:1.75)+'"/>'+car(15,solved?'#c04244':'#344151')+car(38,'#344151');
 const panel='<rect x="14" y="6" width="44" height="60" rx="3" fill="'+(solved?'#287eae':bg)+'" stroke="'+(solved?'#287eae':'#303b4b')+'" stroke-width="1.5"/><rect x="20" y="12" width="32" height="33" fill="'+bg+'" stroke="'+(solved?bg:'#303b4b')+'" stroke-width="1.1"/><path d="M33 18h6v8h8v6h-8v8h-6v-8h-8v-6h8z" fill="'+(solved?'#c04244':'none')+'" stroke="'+(solved?'#c04244':'#303b4b')+'"/>';
 const body=shape==='triangle'?triangle:shape==='circle'?circle:panel;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72">'+body+'</svg>';
 return e('figure',{style:'display:grid;justify-items:center;gap:.22rem;margin:0;text-align:center'},
  e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:name+(solved?', цветной образец':', контур'),width:'72',height:'72'}),e('figcaption',{},name));
}
function pictures(e,done){
 return e('div',{style:'display:flex;flex-wrap:wrap;gap:.6rem'},...signs.map(s=>sign(e,s,done)));
}
function questionList(e,done){
 return e('ol',{'aria-label':'Шесть утверждений мини-экзамена'},...quiz.map(([q,t])=>e('li',{},q+' ',...['Да','Нет'].map((a,i)=>{
  const checked=done&&i===(t?0:1);
  return e('span',{style:'display:inline-block;margin:.15rem .2rem;padding:.1rem .42rem;border:1px solid currentColor;border-radius:1em;'+(checked?'font-weight:750;outline:1px solid currentColor;':''),
   ...(checked?{'aria-label':a+', верный ответ'}:{})},a);
 }))));
}
export const worldWorkbook2025Part2Page10={
 subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:10,title:'Дорожные знаки',lesson:3,lessonLabel:'§ 3. Дорожные знаки',section:'Наша безопасность',first:2,
 tasks:[
  {number:2,prompt:'Раскрась три дорожных знака. Если сомневаешься в цвете, проверь по учебнику.',items:[],illustration:e=>pictures(e,false),workedIllustration:e=>pictures(e,true),
   work:['«Дорожные работы»: красная кайма, светлый фон, тёмный силуэт.','«Обгон запрещён»: красная кайма, белый фон, левая машина красная, правая тёмная.','«Пункт медицинской помощи»: синий прямоугольник, белое поле и красный крест.'],
   steps:['Посмотри, как отличаются форма и цвета у предупреждающего, запрещающего знака и знака сервиса.']},
  {number:3,prompt:'Мини-экзамен Мудрой Черепахи: определи, какие утверждения верны, и обведи «Да» или «Нет».',items:[],illustration:e=>questionList(e,false),workedIllustration:e=>questionList(e,true),
   work:['1 — Нет; 2 — Да; 3 — Нет; 4 — Нет; 5 — Да; 6 — Нет.'],
   steps:['Многие дорожные знаки похожи в разных странах: существуют международные правила, хотя местные отличия тоже есть.','Белый треугольник с красной каймой — обычная форма предупреждения; пример «Скользкая дорога» предупреждает, а не запрещает. Для группы существуют исключения по форме.','Знак про гудок сообщает о запрете. Знаки сервиса сообщают, где можно получить услугу.']}
 ]};
