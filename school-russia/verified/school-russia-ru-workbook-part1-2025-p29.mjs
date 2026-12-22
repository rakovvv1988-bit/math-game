const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const list=['верный','язык','товарищ','повесить','гласный','русский','нос','звук','длинный','пальто'];
const phrase=['Набрать в рот воды','Сидеть сложа руки','Одержать победу','Кривить душой','Ворон считать'];
const meaning=['обманывать','победить','глядеть по сторонам','ничего не делать','молчать'];
const connect=[4,3,1,0,2];
const line1='Каша в голове у дяди Саши,';
const line2='И ботинки просят каши.';
export const pageRuWorkbookPart1_2025_29={...base,page:29,title:'Что такое фразеологизмы?',section:'Слово и словосочетание',first:67,tasks:[
 {number:67,title:'Обычные сочетания и переносный смысл',prompt:'Составь и запиши осмысленные словосочетания из данных слов, меняя окончания при необходимости. Найди среди них фразеологизмы и объясни значения.',items:[list.join(', ')+'.'],illustration:e=>lines(e,2),
 work:['Примеры обычных сочетаний: верный товарищ, русский товарищ, русский язык, язык товарища, гласный звук, верный звук, длинный звук, звук языка, длинный нос, нос товарища, длинное пальто, русское пальто, пальто товарища, повесить пальто.',
 'Фразеологизмы: «длинный язык» — о том, кто болтает лишнее; «повесить нос» — приуныть, огорчиться.'],
 steps:['Проверь, что слова могут обозначать понятную пару: предмет и его признак или действие и предмет. Устойчивое выражение надо понимать целиком, не буквально. Например, человек может «повесить нос», даже если не наклонил голову.']},
 {number:68,title:'Два выражения со словом «каша»',prompt:'Объясни выделенные выражения и спиши две строки А. Шибаева.',items:[],
 illustration:e=>e('div',{},e('p',{},e('strong',{},'Каша в голове'),' у дяди Саши,'),e('p',{},'И ботинки ',e('strong',{},'просят каши'),'.'),lines(e,2)),
 work:['«Каша в голове» — мысли перепутались, в них нет порядка.','«Ботинки просят каши» — обувь сильно износилась, у носка разошлась подошва.'],
 steps:['Это игра смыслов: речь не о настоящей каше и не о живых ботинках. При списывании сохрани запятую в первой строке и точку в конце.'],
 workedIllustration:e=>e('div',{},ruled(e,line1),ruled(e,line2))},
 {number:69,title:'Пять выражений и пять значений',prompt:'Соедини каждое выражение со своим значением. Придумай и произнеси предложение с любым из них.',
 items:[],illustration:e=>e('table',{style:'max-width:100%;border-spacing:.5rem .3rem;','aria-label':'Фразеологизмы и перемешанные значения'},e('tbody',{},...phrase.map((s,i)=>e('tr',{},e('td',{},s),e('td',{},meaning[i]))))),
 work:phrase.map((p,i)=>p+' — '+meaning[connect[i]]+'.').concat(['Пример: «Не считай ворон, а смотри, куда ставишь ноги!»']),
 steps:['Ищи общий смысл выражения, а не значения отдельных слов. «Ворон считать» — отвлекаться, смотреть по сторонам.'],
 workedIllustration:e=>e('div',{},...phrase.map((p,i)=>ruled(e,p+' → '+meaning[connect[i]]+'.')))}
]};
