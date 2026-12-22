const phase=(page,title,lesson,first,tasks)=>({subject:'world',kind:'workbook',year:2025,editionYear:2025,part:1,page,title,lesson,lessonLabel:'§ '+lesson+'. '+title,section:'Эта удивительная природа',first,tasks});
function table(e,headers,rows,aria){
 return e('table',{style:'border-collapse:collapse;width:100%;max-width:760px;table-layout:fixed','aria-label':aria},
  e('thead',{},e('tr',{},...headers.map(h=>e('th',{scope:'col',style:'text-align:left;padding:0.38rem;border:1px solid currentColor;font-size:0.91em;overflow-wrap:anywhere'},h)))),
  e('tbody',{},...rows.map(row=>e('tr',{},...row.map((cell,i)=>e(i===0?'th':'td',{...(i===0?{scope:'row'}:{}),style:'height:1.55rem;padding:0.28rem;text-align:'+(i===0?'left':'center')+';border:1px solid currentColor;overflow-wrap:anywhere;font-weight:'+(i===0?600:400)},cell||' '))))));
}
const objectRows=[
 [['🐞','божья коровка'],['🍃','лист'],['🐦','птица'],['🌙','Луна']],
 [['📱','телефон'],['🔑','ключ'],['✏️','карандаш'],['☕','чашка']],
 [['🍎','яблоко'],['🥄','ложка'],['⌚','часы'],['☀️','Солнце']]
];
const rowLabels=['Только естественные тела','Только искусственные тела','Оба вида тел'];
const rowFills=['#378f63','#2c76c9','linear-gradient(90deg,#378f63 0 50%,#2c76c9 50% 100%)'];
const symbol=(e,icon,label,extra='')=>e('span',{role:'img','aria-label':label,title:label,style:'font-size:clamp(1.18rem,5vw,2rem);line-height:1.15;display:inline-grid;place-items:center;'+extra},icon);
function bodyRows(e,solved) {
 return e('div',{style:'display:grid;gap:0.5rem;max-width:610px'},...objectRows.map((row,i)=>
   e('div',{style:'display:grid;grid-template-columns:2.6rem repeat(4,minmax(1.5rem,1fr));align-items:center;gap:0.25rem;padding:0.32rem;border:1px solid currentColor;border-radius:0.55rem'},
    e('span',{style:'margin-left:0.5rem;display:inline-block;width:1.25rem;height:1.25rem;border-radius:50%;border:1px solid currentColor;background:'+(solved?rowFills[i]:'transparent'),
     'aria-label':solved?rowLabels[i]:'Кружок для отметки возле ряда '+(i+1)}),...row.map(([icon,name])=>symbol(e,icon,name)))));
}
const states=[['Соль',1],['Природный газ',3],['Сахар',1],['Вода',2],['Алюминий',1],['Железо',1],['Углекислый газ',3]];
const stateLabels=['','Твёрдое','Жидкое','Газообразное'];
const stateTable=(e,solved)=>table(e,['Вещество или смесь',...stateLabels.slice(1)],states.map(([s,k])=>[s,...[1,2,3].map(i=>solved&&i===k?'+':'')]),'Состояния при обычных условиях');
const categoryItems=[['Гвоздь','Тело'],['Железо','Вещество'],['Проволока','Тело'],['Медь','Вещество'],['Ложка','Тело'],['Алюминий','Вещество']];
function categories(e,solved){
 return e('div',{style:'max-width:570px;display:grid;gap:0.55rem'},
  e('p',{style:'margin:0'},'Две группы: «Тела» и «Вещества».'),
  table(e,['Что дано','К какой группе провести стрелку'],categoryItems.map(([text,kind])=>[text,solved?'→ '+kind.toLowerCase():'']),'Классификация тел и веществ'));
}
const crossword=[
 ['S','ВЕЩЕСТВА',1,3,0,'Заголовочное слово.'],
 ['H1','ВОДА',0,3,0,'Главное вещество, из которого состоят реки, озёра и моря.'],
 ['H2','САХАР',0,0,7,'Сладкое вещество, которое часто добавляют в конфеты.'],
 ['H3','КИСЛОТЫ',0,5,6,'Группа веществ, к которой относится, например, лимонная кислота.'],
 ['H4','ГЛЮКОЗА',0,8,3,'Другое название виноградного сахара.'],
 ['V1','СОДА',1,1,4,'Белый порошок, который добавляют в тесто при выпечке.'],
 ['V2','АЛЮМИНИЙ',1,6,0,'Лёгкий серебристый металл для посуды и проволоки.'],
 ['V3','ЖЕЛЕЗО',1,9,1,'Металл, который составляет основу обычного стального гвоздя.'],
 ['V4','КРАХМАЛ',1,14,1,'Вещество из картофеля, которое помогает загустить кисель.'],
 ['V5','СОЛЬ',1,12,2,'Приправа из солонки: её кладут в суп, но не в чай.']
];
function crosswordSheet(e,solved) {
 const cells=new Map();
 for(const [id,word,vertical,x,y] of crossword){
  [...word].forEach((letter,i)=>{
   const col=x+(vertical?0:i),row=y+(vertical?i:0),key=col+':'+row;
   const cell=cells.get(key)||{col,row,letter,prefill:false,starts:[]};
   if(id==='S')cell.prefill=true;
   else if(i===0)cell.starts.push((vertical?'↓':'→')+id.slice(1));
   cells.set(key,cell);
  });
 }
 const grid=e('div',{style:'display:grid;grid-template-columns:repeat(15,minmax(0,1fr));gap:0.06rem;width:100%;max-width:600px',role:'group','aria-label':solved?'Заполненная сетка кроссворда':'Сетка кроссворда с номерами, направлениями и выделенным словом «ВЕЩЕСТВА»'},
  ...Array.from(cells.values()).map(({col,row,letter,prefill,starts})=>
   e('div',{style:'position:relative;display:grid;place-items:center;aspect-ratio:1;min-width:0;grid-column:'+(col+1)+';grid-row:'+(row+1)+';border:1px solid currentColor;font-size:clamp(0.58rem,2.4vw,0.95rem);'+(prefill?'background:#ead192;color:#292d34':''),'aria-hidden':'true'},
    starts.length?e('small',{style:'position:absolute;top:0;left:1px;font-size:0.56em;line-height:1'},starts.join(' ')):null,
    e('span',{},prefill||solved?letter:''))));
 const group=(kind,label)=>e('div',{},e('h4',{},label),
  e('ol',{style:'padding-left:1.45rem;margin-top:0.25rem'},...crossword.filter(x=>x[0][0]===kind).map(([,word,,,,clue])=>e('li',{},solved?e('strong',{},word+' — '):null,clue))));
 return e('div',{style:'max-width:680px'},grid,group('H','По горизонтали'),group('V','По вертикали'));
}
const labHeaders=['Название продукта','Крахмал? + или −','Рисунок'];
const labSample=[['Картофель','+','🥔'],['Хлеб','+','🍞'],['Яблоко','−','🍎'],['Сыр','−','🧀']];
function resultImage(e,icon,mark,name){return e('span',{style:'display:inline-flex;align-items:center;gap:0.35rem'},
 symbol(e,icon,name,'font-size:1.45rem;'),e('span',{style:'display:inline-block;width:0.72rem;height:0.72rem;border-radius:50%;background:'+(mark==='+'?'#26315b':'#b77b35'),
 role:'img','aria-label':mark==='+'?'Темно-синее пятно':'Жёлто-коричневый след'}));}
function labTable(e,solved){return table(e,labHeaders,solved?labSample.map(([name,mark,icon])=>[name,mark,resultImage(e,icon,mark,name)]):Array.from({length:4},()=>['','','']),'Запись наблюдений за продуктами');}
export const worldWorkbook2025Part1Page17=phase(17,'Тела, вещества, частицы',7,1,[
 {number:1,prompt:'Найди ряд с одними естественными телами и закрась кружок зелёным. Ряд с одними искусственными телами отметь синим. Выбери, как раскрасить кружок у оставшегося ряда, и объясни почему.',items:[],
  illustration:e=>bodyRows(e,false),workedIllustration:e=>bodyRows(e,true),
  work:['1-й ряд — зелёный: божья коровка, лист, птица и Луна существуют в природе.','2-й ряд — синий: телефон, ключ, карандаш и чашку сделал человек.','3-й ряд — пополам зелёный и синий: яблоко и Солнце естественные, ложка и часы искусственные.'],
  steps:['Проверь происхождение каждого тела отдельно. Если в ряду есть тела обоих видов, пригодятся оба цвета.']},
 {number:2,prompt:'Запишите не меньше трёх новых примеров в каждую группу, не повторяясь с первым заданием. Послушайте другие ответы и добавьте по одному примеру одноклассников.',items:['а) Естественные тела.','б) Искусственные тела.'],
  work:['а) Гранитный валун, облако, сосновая шишка; дополнить можно снежинкой.','б) Велосипед, тетрадь, тарелка; дополнить можно линейкой.'],
  steps:['Добавленные примеры здесь только образец. В классе запиши то, что действительно назвали ребята.']}
]);
export const worldWorkbook2025Part1Page18=phase(18,'Тела, вещества, частицы',7,3,[
 {number:3,prompt:'Найди в тексте учебника названия веществ и выпиши их.',items:[],
  work:['Вариант по этой теме: сахар, алюминий, железо, вода, кислород, углекислый газ, крахмал. В школьном перечне также встречается природный газ; строго говоря, это смесь газов.'],
  steps:['Различай предмет и то, из чего он состоит: кусочек сахара — тело, сахар — вещество.']},
 {number:4,prompt:'Укажи стрелкой, что относится к телам, а что — к веществам.',items:[],illustration:e=>categories(e,false),workedIllustration:e=>categories(e,true),
  work:['Тела: гвоздь, проволока, ложка.','Вещества: железо, медь, алюминий.'],
  steps:['Гвоздь, проволока и ложка — конкретные предметы. Железо, медь и алюминий — названия материалов. Не надо считать, что всякая ложка непременно алюминиевая.']},
 {number:5,prompt:'Простым карандашом поставь «+» у обычного состояния каждого вещества или смеси.',items:[],illustration:e=>stateTable(e,false),workedIllustration:e=>stateTable(e,true),
  work:['Твёрдые: соль, сахар, алюминий и железо.','Жидкость: вода.','Газообразные: природный и углекислый газ.'],
  steps:['Речь об обычных условиях. Вода может стать льдом или паром, но в этой таблице имеется в виду жидкая вода.']}
]);
export const worldWorkbook2025Part1Page19=phase(19,'Разнообразие веществ',8,1,[
 {number:1,prompt:'Разгадай кроссворд о веществах. Заполни слова слева направо и сверху вниз по номерам и подсказкам.',items:[],
  illustration:e=>crosswordSheet(e,false),workedIllustration:e=>crosswordSheet(e,true),
  work:['По горизонтали: 1) вода, 2) сахар, 3) кислоты, 4) глюкоза.','По вертикали: 1) сода, 2) алюминий, 3) железо, 4) крахмал, 5) соль.'],
  steps:['Начни с коротких знакомых слов. На пересечении буква подходит обоим ответам. В этой иллюстрации сетка заново собрана под девять ответов.']}
]);
export const worldWorkbook2025Part1Page20=phase(20,'Разнообразие веществ',8,2,[
 {number:2,prompt:'Практическая работа: выясни, есть ли крахмал в продуктах. Во время опыта с учителем внеси в таблицу название каждого образца, поставь «+» или «−» и зарисуй, что увидел. Оцени, достигнута ли цель, и расскажи о результатах классу.',items:[],
  illustration:e=>labTable(e,false),workedIllustration:e=>labTable(e,true),
  work:['Цель: проверить наличие крахмала. Для школьной пробы учитель готовит пищевые образцы, пипетку и разбавленный раствор йода.','Пример наблюдений: картофель и хлеб — «+» (появился тёмно-синий след); яблоко и сыр — «−» (в этом примере след остался жёлто-коричневым).','Вывод: в части образцов проба показала крахмал. Сообщи классу, какие образцы проверял и как менялся цвет. Выслушай и сравни результаты других ребят.'],
  steps:['С йодом работай только вместе с учителем или взрослым, обработанные образцы не пробуй.','У яблок результат может зависеть от спелости, а у сыра — от состава. Записывай то, что действительно увидел, а не подгоняй ответ под пример.']}
]);
