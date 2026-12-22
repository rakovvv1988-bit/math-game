const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const trace=[['след','ед. ч.','следы: д'],['следочки','мн. ч.','след: е'],['лужи','мн. ч.','жи с и'],['снега','мн. ч.','снег: е'],['дорожка','ед. ч.','дорожек: ж'],['иголки','ед. ч.','у иголки: окончание -и'],['стёжка','ед. ч.','стёжек: ж'],['следы','мн. ч.','след: е']];
export const pageRuWorkbookPart2_2025_15={...base,page:15,title:'Число имён существительных',section:'Имя существительное',first:27,tasks:[
 {number:27,title:'Какие следы остаются',prompt:'Прочитай стихотворение И. Ищука и запиши заголовок. В выделенных существительных отметь знакомые орфограммы, подпиши число и на эту же тему напиши своё предложение.',
 items:[],illustration:e=>e('div',{},lines(e,1),e('p',{},'Краткий ориентир: следы остаются от дождя, зимы, луны, иголки и кошки.'),e('p',{},'Слова для разбора: '+trace.map(t=>t[0]).join(', ')+'.'),lines(e,2)),
 work:['Заголовок: «Какие бывают следы».',...trace.map(([t,n,r])=>t+' — '+n+'; '+r+'.'),'Пример: «После дождя на тропинке остались мокрые следы».'],
 steps:['Смотри на форму слова в стихотворении: «следочки» — это несколько следочков, значит множественное число. «У иголки» — форма одного предмета, хотя тоже заканчивается на -и.'],
 workedIllustration:e=>e('div',{},ruled(e,'Какие бывают следы'),...trace.map(([t,n])=>e('p',{},t+' — '+n)),ruled(e,'После дождя на тропинке остались мокрые следы.'))},
 {number:28,title:'Одинаковая буква, разные названия',prompt:'Вставь О/о и А/а. Подчеркни нарицательные существительные и подпиши их число.',items:['Улетел _рёл за город _рёл.','_ртём _рбузов купил пять _рбузов.'],
 work:['Улетел орёл за город Орёл. Артём Арбузов купил пять арбузов.','Нарицательные: орёл (ед. ч.), город (ед. ч.), арбузов (мн. ч.).'],
 steps:['Птицу и плод называем со строчной буквы. Название города, имя человека и фамилию пишем с заглавной. «Пять» — числительное, не подчёркиваем.'],
 workedIllustration:e=>e('div',{},e('p',{},'Улетел ',e('u',{},'орёл'),' за ',e('u',{},'город'),' Орёл.'),e('p',{},'Артём Арбузов купил пять ',e('u',{},'арбузов'),'.'))}
]};
