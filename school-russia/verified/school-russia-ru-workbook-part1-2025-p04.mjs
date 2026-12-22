const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const left=['Не торопись отвечать,','Язык болтуна','Хлеб-соль кушай,','Умей сказать,'];
const right=['а умные речи слушай.','умей и смолчать.','торопись слушать.','не доведёт до добра.'];
const pair=[2,3,0,1];
const proverbs=left.map((start,i)=>start+' '+right[pair[i]]);
const unsorted=(e)=>e('table',{style:'margin:.5rem 0;max-width:100%;border-spacing:.5rem .3rem;','aria-label':'Начала и перемешанные окончания пословиц'},e('tbody',{},...left.map((start,i)=>e('tr',{},e('td',{},start),e('td',{},right[i])))));
export const pageRuWorkbookPart1_2025_04={...base,page:4,title:'Зачем нужно знать русский язык?', section:'Язык и речь',first:4,tasks:[
 {number:4,title:'Русский язык в России',prompt:'Вставь пропущенное словосочетание и своими словами объясни получившуюся мысль.',
 items:['_____ — язык русского народа и общий язык общения для людей разных народов России.'],
 work:['В пропуске: «Русский язык».','У разных народов могут быть свои родные языки. Русский помогает людям с разными родными языками понимать друг друга в России.'],
 steps:['Сначала найди название языка, который подходит к обеим частям предложения. Затем объясни различие между родным и общим языком общения.'],
 workedIllustration:e=>ruled(e,'Русский язык')},
 {number:5,title:'Начала и окончания пословиц',prompt:'Соедини начала и окончания четырёх пословиц, объясни смысл любой и одну запиши.',items:[],
 illustration:e=>e('div',{},unsorted(e),lines(e,2)),
 work:proverbs,
 steps:['Каждая половинка используется один раз. Например, в первой пословице советуют сперва выслушать человека до конца и только потом ответить. Записать можно любую из четырёх.'],
 workedIllustration:e=>ruled(e,proverbs[0])},
 {number:6,title:'Пропущенные буквы у К. Паустовского',prompt:'Впиши пропущенные буквы в отрывок К. Паустовского в своей тетради. Затем объясни, что автор хотел сказать о русском языке.',
 items:['Слова с пропусками в порядке текста: ру__ким, ч_деса, ж_зни, нел_зя, ру__ким.'],
 work:['русским, чудеса, жизни, нельзя, русским.','Русский язык богат: с его помощью можно рассказать о событиях, высказать мысль и передать чувства.'],
 steps:['В «русским» два с: корень рус- и суффикс -ск-. Сочетания чу и жи пишутся с у и и. В слове «нельзя» мягкий знак показывает мягкость л.']}
]};
