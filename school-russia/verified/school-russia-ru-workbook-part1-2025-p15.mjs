const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const word=(e,s,role)=>e('span',{style:'text-decoration:underline;text-decoration-style:'+(role===2?'double':'solid')+';','aria-label':s+(role===2?', сказуемое':', подлежащее')},s);
const marked=(e,...parts)=>e('p',{},...parts.map(t=>Array.isArray(t)?word(e,...t):t));
const editionNote=(page,tasks,next,other)=>{const v=verification(page,tasks,next);return {...v,provenance:{...v.provenance,comparisonPrintedTasks:other,note:'Номера взяты по явной вкладке 2025 и независимо проверены по страницам указателя. Печатный снимок используется для сравнения формы. В другом тираже похожие упражнения могут иметь другие номера; физический экземпляр 2025 и тираж 2026 не подтверждены.'}};};
export const pageRuWorkbookPart1_2025_15={...base,page:15,title:'Главные и второстепенные члены предложения',section:'Предложение',first:30,tasks:[
 {number:30,title:'Два предложения из слов',prompt:'Составь из данных слов два предложения. Запиши их и подчеркни главные члены.',items:['заря, над, край, запел, осветила, восточный, долиной, звонко, облаках, в, неба, жаворонок.'],illustration:e=>lines(e,3),
 work:['Заря осветила восточный край неба.','Над долиной в облаках звонко запел жаворонок.'],
 steps:['Раздели слова на две группы: что сделала заря и что сделал жаворонок. Подлежащее подчеркни одной чертой, сказуемое — двумя.'],
 workedIllustration:e=>e('div',{},marked(e,['Заря',1],' ',['осветила',2],' восточный край неба.'),marked(e,'Над долиной в облаках звонко ',['запел',2],' ',['жаворонок',1],'.'))},
 {number:31,title:'Что общего в предложениях о стрижах',prompt:'Сравни оба предложения по главным и второстепенным членам. Распространи одно из них словами, поясняющими сказуемое, запиши и подчеркни основу.',items:['Стрижи улетели.','Стрижи улетели!'],illustration:e=>lines(e,2),
 work:['Общее: одна и та же основа «стрижи улетели». Второстепенных членов нет, значит оба предложения нераспространённые.','Первое произносят спокойно, второе с восклицанием. Пример распространённого: «Стрижи улетели осенью на юг».'],
 steps:['Кто? Стрижи. Что сделали? Улетели. От сказуемого спроси «когда?» (осенью) и «куда?» (на юг). Эти слова добавили подробности, но основа не изменилась.'],
 workedIllustration:e=>marked(e,['Стрижи',1],' ',['улетели',2],' осенью на юг.')},
 {number:32,title:'Вопрос только с главными членами',prompt:'Запиши нераспространённое вопросительное предложение и подчеркни в нём сказуемое.',items:[],illustration:e=>lines(e,2),work:['Пример: «Самолёт приземлился?» Сказуемое: «приземлился».'],
 steps:['Здесь только подлежащее и сказуемое. Ничего о времени или месте не добавляем. В конце ставим вопросительный знак.'],
 workedIllustration:e=>marked(e,'Самолёт ',['приземлился',2],'?')}
]};
