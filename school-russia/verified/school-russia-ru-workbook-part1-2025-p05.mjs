const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const orderWords=['В домике на улице Колокольчиков жили 16 малышей-коротышей.','Он много знал, потому что читал разные книги.','За большие знания его прозвали Знайкой.','Самого главного коротышку звали Знайкой.'];
const order=[1,4,3,2];
const petuhTypes=['описание','повествование'];
export const pageRuWorkbookPart1_2025_05={...base,page:5,title:'Текст',section:'Текст. Предложение. Словосочетание',first:7,tasks:[
 {number:7,title:'Четыре предложения о Знайке',prompt:'Узнай сказку Н. Носова. Укажи в кружках порядок предложений, чтобы они составили связный текст. Это описание, рассуждение или повествование? Объясни выбор.',
 items:[],illustration:e=>circles(e,orderWords),
 work:['Сказка Н. Носова «Приключения Незнайки и его друзей».','В кружках сверху вниз: 1, 4, 3, 2. Порядок чтения строк: первая, четвёртая, третья, вторая.','По смыслу это характеристика Знайки, то есть описание героя: кто он, чем выделяется и откуда у него знания.'],
 steps:['Начни с места и всей группы. Потом представь героя, объясни прозвище и лишь в конце расскажи, откуда у него столько знаний. Две фразы с объяснением причины не превращают весь отрывок в рассуждение.'],
 workedIllustration:e=>circles(e,orderWords,order)},
 {number:8,title:'Отрывок Е. Носова о петухе',prompt:'Определи тему отрывка Е. Носова, запиши заголовок перед текстом и отметь его тип.',
 items:[],illustration:e=>e('div',{},lines(e,1),e('p',{},'Краткий ориентир: у петуха яркие перья на шее, серая спина с белыми крапинками и пышный хвост с тёмными изогнутыми перьями.'),checks(e,petuhTypes)),
 work:['Тема: внешний вид петуха. Подходящий заголовок: «Красивый петух».','Отметь «описание».'],
 steps:['В отрывке перечисляют приметы одного героя, а не рассказывают цепочку событий. Вопрос к тексту: «Как выглядит петух?»'],
 workedIllustration:e=>e('div',{},ruled(e,'Красивый петух'),checks(e,petuhTypes,'описание'))}
]};
