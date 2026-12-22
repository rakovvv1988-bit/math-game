const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const caps=(e,s)=>s.split(/(?=[А-ЯЁ])/u).flatMap(w=>w?[e('u',{},w[0]),w.slice(1)]:[]);
const options=['река дон','река Дон','журнал «Трамвай»','журнал Трамвай','улица Мира','улица «Мира»','планета Земля','Планета Земля'];
const checklist=(e,show)=>e('ul',{style:'list-style:none;padding-inline-start:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.25rem .65rem;'},...options.map((w,i)=>{const selected=show&&[1,2,4,6].includes(i);return e('li',{},e('span',{'aria-label':selected?'Отмечено':'Не отмечено'},selected?'☑ ':'☐ '),w);}));
export const pageRuWorkbookPart2_2025_14={...base,page:14,title:'Собственные и нарицательные имена существительные',section:'Имя существительное',first:24,tasks:[
 {number:24,title:'Города и их жители',prompt:'Заполни два предложения: в каждом назови город и его жителей. Подчеркни знакомые орфограммы.',
 items:['В городе _____ живут _____.','В городе _____ живут _____.'],
 work:['В городе Ростове живут ростовчане.','В городе Пскове живут псковичи.'],
 steps:['Ростов и Псков — названия городов, поэтому пишем с большой буквы. Названия жителей — с маленькой. В слове «живут» выдели жи, в «городе» вторую о помогает проверить «горо́док».'],
 workedIllustration:e=>e('div',{},...['Ростове|ростовчане','Пскове|псковичи'].map(r=>{const [city,people]=r.split('|');return e('p',{},'В гор',e('u',{},'о'),'де ',...caps(e,city),' ',e('u',{},'жи'),'вут ',people,'.');}))},
 {number:25,title:'Где нужны заглавная буква и кавычки',prompt:'Отметь верные записи и проверь себя.',items:[],illustration:e=>checklist(e,false),
 work:['река Дон; журнал «Трамвай»; улица Мира; планета Земля.'],
 steps:['Родовые слова «река», «улица», «планета», «журнал» здесь пишутся с маленькой буквы. Название журнала заключаем в кавычки, а название улицы, реки и планеты — нет.'],
 workedIllustration:e=>checklist(e,true)},
 {number:26,title:'Книга Ивана Фёдорова',prompt:'Озаглавь отрывок. Из первого предложения выпиши только собственные имена в начальной форме и подчеркни неодушевлённое.',
 items:[],illustration:e=>e('div',{},lines(e,1),e('p',{},'Ориентир по отрывку: В отрывке говорится о первой в России печатной книге для обучения чтению, выпущенной более 400 лет назад Иваном Фёдоровым. В ней были буквы, числа и правила грамматики. В первом предложении названы страна и печатник.'),lines(e,1)),
 work:['Пример заголовка: «Первая печатная книга для обучения чтению».','Собственные имена: Россия, Иван Фёдоров. Неодушевлённое: Россия.'],
 steps:['В тексте стоят «в России» и «Иваном Фёдоровым». Верни начальную форму: «Россия», «Иван Фёдоров». «Книга», «чтение» и «год» — нарицательные и в эту запись не входят.'],
 workedIllustration:e=>e('div',{},ruled(e,'Первая печатная книга для обучения чтению'),e('p',{},e('u',{},'Россия'),', Иван Фёдоров.'))}
]};
