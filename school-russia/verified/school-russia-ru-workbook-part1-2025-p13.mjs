const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const rows=[
 [['Серебряные ',['паутинки',1],' ',['летели',2],' над полем.'],['паутинки → какие? → серебряные','летели → где? → над полем']],
 [['Ярко ',['сверкала',2],' над рекой ',['молния',1],'.'],['сверкала → как? → ярко','сверкала → где? → над рекой']],
 [['Утром ',['прилетели',2],' красногрудые ',['снегири',1],'.'],['прилетели → когда? → утром','снегири → какие? → красногрудые']],
 [['На небо ',['выплыло',2],' красное ',['солнышко',1],'.'],['выплыло → куда? → на небо','солнышко → какое? → красное']],
 [[['Тетерева',1],' ',['клевали',2],' берёзовые почки.'],['клевали → что? → почки','почки → какие? → берёзовые']]
];
const mark=(e,parts)=>e('p',{},...parts.map(t=>Array.isArray(t)?e('span',{style:'text-decoration:underline;text-decoration-style:'+(t[1]===2?'double':'solid')+';','aria-label':t[0]+(t[1]===2?', сказуемое':', подлежащее')},t[0]):t));
const plain=t=>t.map(x=>Array.isArray(x)?x[0]:x).join('');
export const pageRuWorkbookPart1_2025_13={...base,page:13,title:'Главные и второстепенные члены предложения',section:'Предложение',first:26,tasks:[
 {number:26,title:'Главные члены и основа',prompt:'Дополни определения четырьмя словами и сверь их по учебнику на стр. 27.',items:['Главные члены предложения — это _____ и _____.','Вместе они составляют _____ предложения.','Второстепенные члены _____ главные или другие члены предложения.'],
 work:['Подлежащее, сказуемое, основу, поясняют.'],steps:['Подлежащее называет, о ком или о чём говорится. Сказуемое сообщает, что говорится о подлежащем. Остальные члены добавляют подробности.']},
 {number:27,title:'Пять грамматических основ',prompt:'В пяти предложениях подчеркни основы. Стрелками покажи зависимость второстепенных членов и подпиши вопросы над стрелками.',items:rows.map(r=>plain(r[0])),
 illustration:e=>e('p',{'aria-label':'Подсказка, напечатанная на листе'},'В первой строке стрелка от «паутинки» к «серебряные», а от «летели» к «над полем» уже содержит вопрос «где?».'),
 work:['Основы: паутинки летели; молния сверкала; снегири прилетели; солнышко выплыло; тетерева клевали.'],
 steps:['Подлежащее отметь одной линией, сказуемое — двумя. Дальше задай вопрос от того слова, которое поясняется. В последней строке слово «берёзовые» поясняет не действие, а слово «почки».'],
 workedIllustration:e=>e('div',{},...rows.map(([parts,arrows])=>e('div',{},mark(e,parts),e('p',{style:'color:var(--notebook-ink,currentColor);padding-inline-start:.55rem;'},arrows.join(' · ')))))}
]};
