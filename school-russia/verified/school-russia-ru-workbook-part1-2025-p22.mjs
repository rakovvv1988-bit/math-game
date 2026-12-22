const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const choices=['мягкий хлеб','мягкий свет','мягкий климат','мягкий характер'];
const fixed1='В комнате погас свет, и мы зажгли свечку.';
const fixed2='Я каждое утро проветриваю комнату.';
export const pageRuWorkbookPart1_2025_22={...base,page:22,title:'Лексическое значение слова',section:'Слово в языке и речи',first:47,tasks:[
 {number:47,title:'Один предмет и образное сравнение',prompt:'В четырёх фрагментах из тетради найди слова с несколькими значениями. Подчеркни только те, которые здесь употреблены переносно.',
 items:['А. Пушкин: князь строит белочке хрустальный дом.','Ф. Тютчев: день кажется хрустальным.','О. Высотская: после ночного мороза орешник как будто в серебре.','А. Пушкин: громко звенит дорожный колокольчик.'],
 work:['Примеры многозначных: «хрустальный», «серебро», «колокольчик», «дом», «греметь».','Подчеркни «хрустальный» во втором фрагменте и «серебре» в третьем. День не из хрусталя, а кажется ясным, прозрачным; орешник покрыт серебристым инеем, а не металлом.'],
 steps:['В первом фрагменте хрусталь — материал сказочного дома. В четвёртом колокольчик действительно издаёт звук, а не означает цветок. Многозначное слово не обязательно употреблено переносно именно здесь.'],
 workedIllustration:e=>e('div',{},e('p',{},'2. День кажется ',e('u',{},'хрустальным'),'.'),e('p',{},'3. Орешник в ',e('u',{},'серебре'),'.'))},
 {number:48,title:'Когда «мягкий» значит «тёплый»',prompt:'Отметь сочетание, в котором можно заменить «мягкий» на «тёплый», не потеряв исходный смысл.',
 items:[],illustration:e=>checks(e,choices),
 work:['Мягкий климат → тёплый климат. Здесь говорится о погоде, например о не слишком холодных зимах.'],
 steps:['Мягкий хлеб может быть свежим, но уже холодным. Мягкий свет не режет глаза, а мягкий характер означает покладистый характер. Поэтому в этих сочетаниях «мягкий» не значит «тёплый».'],
 workedIllustration:e=>checks(e,choices,'мягкий климат')},
 {number:49,title:'Какие слова не сочетаются',prompt:'Объясни, отчего два предложения звучат смешно. Исправь их, запиши и подчеркни основы сложного предложения.',
 items:['«Включили свечку» после того, как погас свет.','«Проветриваю свою форточку» каждое утро.'],
 illustration:e=>lines(e,2),work:[fixed1,fixed2,'Первая основа: «свет погас». Вторая: «мы зажгли».'],
 steps:['Свечу зажигают, а не включают. Форточку открывают, чтобы проветрить комнату. Во втором предложении допустим и другой исправленный вариант: «Я каждое утро открываю форточку».'],
 workedIllustration:e=>e('div',{},e('p',{},'В комнате ',e('span',{style:'text-decoration:underline double;'},'погас'),' ',e('u',{},'свет'),', и ',e('u',{},'мы'),' ',e('span',{style:'text-decoration:underline double;'},'зажгли'),' свечку.'),ruled(e,fixed2))}
]};
