const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const mk=(e,w,k)=>e('span',{style:'text-decoration:underline '+(k===2?'double':'solid')+';','aria-label':w+(k===2?', сказуемое':', подлежащее')},w);
const lex=[
 ['картуз','мужская шапка с козырьком','существительное'],['косоворотка','рубаха, у которой застёжка сбоку от середины','существительное'],
 ['сафьяновый','сделанный из мягкой выделанной кожи, сафьяна','прилагательное'],['голенище','верхняя часть сапога, которая охватывает голень','существительное'],['дрожки','лёгкая повозка, в которую впрягали лошадь','существительное']
];
const chunks=['(Во)льду','(о)кошко','(про)руби́','(у)дочку','(в)руку','(вы)лови','(из) (про́)руби'];
export const pageRuWorkbookPart2_2025_08={...base,page:8,title:'Что обозначают имена существительные?',section:'Имя существительное',lessonLabel:'Повторение',first:10,tasks:[
 {number:10,title:'Незнакомые слова из рассказа И. Бунина',prompt:'Прочитай отрывок в тетради. Отметь незнакомые слова, объясни, почему они могут быть незнакомы, найди существительные и уточни значения по словарю или у взрослого.',
 items:['Краткий ориентир: девятилетний Илья едет с отцом в лёгкой повозке. На мальчике картуз, шёлковая косоворотка и сапожки с сафьяновым ободком на голенищах. В отрывке повозка называется «дрожки».'],
 work:lex.map(([w,d,p])=>w+' — '+d+' ('+p+').'),
 steps:['Названия старинной одежды и транспорта сейчас слышны редко. Существительные здесь называют вещи и отвечают на «что?», а «сафьяновый» обозначает признак и отвечает на «какой?».']},
 {number:11,title:'«Вот такую щуку!»: слитно или раздельно',prompt:'Убери скобки и перепиши стихотворение Я. Козловского из тетради. Укажи части речи выделенных слов и объясни, чем различаются одинаково написанные формы.',
 items:['Фрагменты со скобками: '+chunks.join(', ')+'.','Выделено в тетради: «такую щуку», «проруби́», «про́руби».'],illustration:e=>lines(e,5),
 work:['Во льду, окошко, проруби́, удочку, в руку, вылови, из про́руби.','«Такую» — местоимение, «щуку» — существительное, «проруби́» — глагол, «про́руби» — существительное в сочетании «из проруби».'],
 steps:['Предлоги пишем отдельно: во льду, в руку, из проруби. Между предлогом и существительным можно вставить слово: «из этой проруби». В «вылови» вы- — приставка, а «удочку» и «окошко» пишем целиком.',
 'Различай по смыслу и ударению: «проруби́» отвечает на «что сделай?», «из про́руби» — на «из чего?».']}
]};
