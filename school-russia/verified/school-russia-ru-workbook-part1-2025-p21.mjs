const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const defs=['Абзац — красная строка, отступ в начале строки.','Этикет — принятый порядок поведения.','Флора — животный мир.','Лексика — словарный состав языка.','Невежда — грубый невоспитанный человек.'];
const groups=[['Ткань','шёлк','шляпка','бархат','шерсть',2],['Обувь','ботинки','сапоги','варежки','лапти',3],['Одежда','платье','брюки','туфли','блузка',3],['Посуда','тарелка','чай','чайник','стакан',2]];
const opts=(e,show)=>e('ul',{style:'list-style:none;padding-inline-start:0;'},...defs.map((d,i)=>e('li',{},e('span',{'aria-label':show&&[2,4].includes(i)?'Отмечено':'Не отмечено'},show&&[2,4].includes(i)?'☑ ':'☐ '),d)));
const rows=(e,show)=>e('div',{},...groups.map(([group,a,b,c,d,odd],i)=>e('p',{},(show||i===0?group:'_____')+' — ',...[a,b,c,d].flatMap((t,j)=>[show&&j+1===odd?e('u',{},t):t,j===3?'.':', ']))));
export const pageRuWorkbookPart1_2025_21={...base,page:21,title:'Лексическое значение слова',section:'Слово в языке и речи',first:44,tasks:[
 {number:44,title:'Какие определения неверны',prompt:'Отметь неправильные определения и объясни верное значение этих слов.',items:[],illustration:e=>opts(e,false),
 work:['Отметь третье и пятое утверждения. Флора — растительный мир. Невежда — человек, которому не хватает знаний; грубого, невоспитанного человека называют невежей.'],
 steps:['Не путай флору с фауной: фауна — животный мир. У «абзаца» есть значение красной строки, а также части текста между двумя такими отступами.'],
 workedIllustration:e=>opts(e,true)},
 {number:45,title:'Лишнее слово в каждой группе',prompt:'В каждом ряду подчеркни лишнее слово и подпиши общее название остальных. Выпиши многозначные слова и объясни их значения.',items:[],
 illustration:e=>e('div',{},rows(e,false),lines(e,1)),
 work:['Ткань: лишняя шляпка. Обувь: лишние варежки. Одежда: лишние туфли. Посуда: лишний чай.',
 'Например, шляпка — головной убор или верхняя часть гриба либо гвоздя; шерсть — покров животного или материал для пряжи и ткани; тарелка — посуда или металлический ударный инструмент (тарелки).',
 'Другие понятные примеры: ткань — материя или часть живого организма; шёлк — волокно или ткань; чай — растение, заварка или напиток; чайник — сосуд для воды или, разговорно, новичок; стакан — сосуд или количество, которое в него входит.'],
 steps:['Сравни, что названо в каждом ряду, затем найди слово из другой группы. Для многозначного слова придумай разные сочетания: «шляпка гриба» и «соломенная шляпка» означают разные вещи.'],
 workedIllustration:e=>rows(e,true)},
 {number:46,title:'Одно значение в толковом словаре',prompt:'Найди в толковом словаре учебника любое однозначное слово. Запиши его и значение.',items:[],illustration:e=>lines(e,2),
 work:['Пример: родственник — человек, который состоит с кем-нибудь в родстве.'],
 steps:['Посмотри, сколько значений отдельно перечислено в выбранном словаре. Подходит статья, где записано одно значение. Это пример: можно выбрать другое слово из словаря.'],
 workedIllustration:e=>ruled(e,'Родственник — человек, который состоит с кем-нибудь в родстве.')}
]};
