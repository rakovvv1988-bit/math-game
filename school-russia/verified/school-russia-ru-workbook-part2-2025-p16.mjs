const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const gaps=['Муж_к','М_дведушко','вмест_','воз_му','к_решки','в_ршки'];
export const pageRuWorkbookPart2_2025_16={...base,page:16,title:'Число имён существительных',section:'Имя существительное',first:29,tasks:[
 {number:29,title:'Диалог из народной сказки о репе',prompt:'Вставь пропущенные буквы и поставь конечные знаки. Запиши название сказки перед диалогом. Подпиши число существительных и запиши выделенные слова в другом числе.',
 items:[],illustration:e=>e('div',{},lines(e,1),e('p',{},'Ориентир: медведь грозит мужику. Мужик предлагает сеять репу вместе и делить верх и корни.'),e('p',{},gaps.join(', ')+'.'),lines(e,1)),
 work:['«Вершки и корешки». Пропуски: и, е, е, ь, о, е.','Конечные знаки в записи: точка после «сломаю», точка после «сеять», точка после «вершки».','Мужик, Медведушко, репу — ед. ч.; корешки, вершки — мн. ч. В другом числе: корешок, вершок.'],
 steps:['Мужик пишется с жи; медведь и вместе сверяем по словарю. В «возьму» ь обозначает мягкость з, а не разделяет звуки. Для «корешки» и «вершки» помогают «ко́рень» и «верх».'],
 workedIllustration:e=>e('div',{},ruled(e,'Вершки и корешки'),ruled(e,'Корешки — корешок; вершки — вершок.'))},
 {number:30,title:'Бэмби и белохвостый олень',prompt:'Вставь буквы и объясни написание. Выполни один пункт на выбор: подчеркни одушевлённое собственное имя; подпиши число всех существительных; выпиши выделенные слова в начальной форме.',
 items:['Отрывок описывает Бэмби и белохвостого оленя, который живёт от Бразилии до Северной Америки. Пропуски: д_тёныш, б_лохвостого, краса_ца, ж_вёт.'],illustration:e=>lines(e,1),
 work:['Детёныш, белохвостого, красавца, живёт.','1. Бэмби — собственное имя, одушевлённое. 2. Бэмби, детёныш, красавца, оленя, Бразилии, Америки — ед. ч.; просторах — мн. ч. 3. Красавец, олень, Бразилия.'],
 steps:['Проверки: «де́ти», «бе́лый», «краса́вец» показывает в, «жи» пишем с и. Для начальной формы задай «кто?» или «что?» и поставь слово в единственное число.'],
 workedIllustration:e=>e('div',{},e('p',{},'1. ',e('u',{},'Бэмби'),'.'),ruled(e,'3. Красавец, олень, Бразилия.'))}
]};
