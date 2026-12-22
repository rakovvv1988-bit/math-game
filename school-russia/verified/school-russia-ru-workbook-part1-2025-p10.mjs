const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const museumTypes=['повествовательные','побудительные'];
const givens=['В музее не трогай экспонаты руками.','В музее внимательно слушай экскурсовода.'];
export const pageRuWorkbookPart1_2025_10={...base,page:10,title:'Виды предложений по цели высказывания',section:'Предложение',first:18,tasks:[
 {number:18,title:'Три цели высказывания',prompt:'Дополни определение и проверь себя по учебнику, стр. 17–18.',items:['По цели высказывания предложения бывают:'],illustration:e=>lines(e,2),work:['Повествовательными, вопросительными, побудительными.'],steps:['Сообщение — повествовательное. Вопрос — вопросительное. Просьба, совет, побуждение или запрет — побудительное.'],workedIllustration:e=>ruled(e,'повествовательными, вопросительными, побудительными.')},
 {number:19,title:'Знаки в диалоге В. Берестова',prompt:'В диалоге из тетради поставь нужный знак в конце каждой из четырёх реплик и объясни свой выбор.',
 items:['По порядку: вопрос о том, чему сперва учится птица _ / ответ «Летать» _ / вопрос о том, чему сперва учится школьник _ / ответ «Читать» _.'],work:['По порядку: ?, ., ?, .'],steps:['В первой и третьей репликах спрашивают, поэтому ставим вопросительный знак. Вторая и четвёртая спокойно отвечают на вопросы: ставим точку. Даже одно слово может быть завершённым ответом.']},
 {number:20,title:'Два музейных правила',prompt:'Объясни выделенные слова, отметь вид предложений по цели высказывания и составь свои предложения того же вида.',items:[],
 illustration:e=>e('div',{},e('p',{},'В музее не трогай ',e('strong',{},'экспонаты'),' руками.'),e('p',{},'В музее внимательно слушай ',e('strong',{},'экскурсовода'),'.'),checks(e,museumTypes),lines(e,1)),
 work:['Экспонат — предмет, который показывают посетителям музея или выставки. Экскурсовод — человек, который проводит экскурсию и рассказывает, что видят посетители.','Оба предложения побудительные: первое запрещает действие, второе советует, как вести себя.','Свои примеры: «Не бегай по залу». «Подойди к витрине».'],
 steps:['Найди слова «не трогай» и «слушай»: это обращённые к слушателю указания, а не спокойный рассказ о музее.'],
 workedIllustration:e=>e('div',{},checks(e,museumTypes,'побудительные'),ruled(e,'Не бегай по залу. Подойди к витрине.'))}
]};
