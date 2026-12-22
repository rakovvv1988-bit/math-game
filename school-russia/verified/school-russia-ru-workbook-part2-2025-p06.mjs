const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const fragments=['ле_ко','сн_ж_нка','ш_л','ноч_ю','сне_','комн_те','св_тло','ч_ть','пор_шит','л_тучий','со_нце','вст_ёт'];
const answers=['легко','снежинка','шёл','ночью','снег','комнате','светло','чуть','порошит','летучий','солнце','встаёт'];
const subjectWords=['снежинка','стекло','ночью','снег','снега','комнате','пушок','солнце'];
const snow=e=>glyph(e,'Заснеженный домик и снежинки','<path d="M3 73q62-14 129 1" stroke="#769bb8" stroke-width="2" fill="none"/><path d="M25 42h56v29H25Z" fill="#a68166" stroke="#655451" stroke-width="2"/><path d="M19 48 53 18 89 47 82 51 53 33 28 51Z" fill="#d6e5f1" stroke="#6b8aa3" stroke-width="2"/><path d="M42 54h14v12H42Z" fill="#fad17a" stroke="#70544b"/><path d="M49 54v12m-7-6h14m57-37v22m-10-17 19 12m0-12-19 12m-5-28v12m-5-9 10 6m0-6-10 6" stroke="#6594b4" stroke-width="1.6"/>');
const roots=['снежинка','снег','снежок','снеговик'];
const root=(e,t)=>{const end=t.startsWith('снеж')?'снеж':'снег';return e('span',{},e('span',{style:'border-top:1px solid currentColor;border-radius:12px 12px 0 0;','aria-label':'Корень '+end},end),t.slice(end.length));};
export const pageRuWorkbookPart2_2025_06={...base,page:6,title:'Что обозначают имена существительные?',section:'Имя существительное',lessonLabel:'Повторение',first:6,tasks:[
 {number:6,title:'Определение существительного',prompt:'Заполни три пропуска в определении.',items:['Имя существительное — часть _____, которая обозначает _____ и отвечает на вопросы _____.'],
 work:['Речи; предмет; кто? что?'],
 steps:['Предмет в грамматике — не только вещь. Существительные называют также людей, животных и явления: «учитель», «лиса», «снег».'],
 workedIllustration:e=>ruled(e,'Имя существительное — часть речи, которая обозначает предмет и отвечает на вопросы кто? что?')},
 {number:7,title:'Имена существительные в стихотворении о снеге',prompt:'В стихотворении А. Твардовского в тетради вставь буквы и объясни написание. Подчеркни существительные и скажи, что они называют. Выпиши выделенное слово, подбери родственные существительные и выдели корень.',
 items:[],illustration:e=>e('div',{},e('p',{},'Ориентир: снежинка села на стекло, за ночь выпал снег, и зимой комната стала светлее.'),e('p',{},'Слова с пропусками: '+fragments.join(', ')+'.'),snow(e),lines(e,1)),
 work:[answers.join(', ')+'.',
 'Подчеркни слова: '+subjectWords.join(', ')+'. Снежинка и снег — зимние осадки, стекло — материал оконного стекла, ночь — время суток, комната — помещение, пушок — здесь лёгкий снег, солнце — небесное тело.',
 'Родственные существительные: снежинка, снег, снежок, снеговик. Корень снег-/снеж-, г и ж чередуются.'],
 steps:['Легко — лёгок; снежинка — снег, сочетание жи с и; шёл — шедший; ночью — разделительный ь перед ю; снег — снега́.',
 'Комната — словарное слово; светло — свет; чуть — чу с у; порошит — поро́ша; летучий — полёт; солнце — солнечный (л слышится); встаёт — встать. В «снега» падежная форма того же слова, а не отдельное родственное слово.'],
 workedIllustration:e=>e('div',{},e('p',{},...subjectWords.flatMap((w,i)=>[e('u',{},w),i===subjectWords.length-1?'.':', '])),e('p',{},...roots.flatMap((w,i)=>[root(e,w),i===roots.length-1?'.':', '])))}
]};
