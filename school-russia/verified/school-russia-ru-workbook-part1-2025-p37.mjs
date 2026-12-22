const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const verify=(p,t,n,images)=>{const v=verification(p,t,n);return {...v,provenance:{...v.provenance,reference2025ImagesVerified:images,note:v.provenance.note+((t.every(k=>images.includes(k)))?'':' Отдельные изображения вкладки 2025 недоступны; полный состав, условия и нумерация сверены с печатным листом и независимым указателем.')}};};
const root=(e,a,b='',c='')=>e('span',{},a,e('span',{style:'border-top:1px solid currentColor;border-radius:12px 12px 0 0;','aria-label':'Корень '+b},b),c);
const vowelLetters=['а','е','ё','и','о','у','ы','э','ю','я'];
const targets=['е','ё','ю','я'];
const prep=['х_тите','т_нцевать','_сенним','гор_дом','л_тать','круж_ть','прощ_льный'];
const cols=[['о','ягода, молоко, собака'],['а','карандаш, машина, макароны'],['е','берёза, пенал, ветер']];
export const pageRuWorkbookPart1_2025_37={...base,page:37,title:'Слово и слог. Звуки и буквы',section:'Слово в языке и речи',first:90,tasks:[
 {number:90,title:'Гласные звуки и буквы',prompt:'Дополни оба списка. Подчеркни буквы, которые могут передать гласный и мягкость предыдущего согласного либо сочетание [й’] с гласным.',
 items:['Гласные звуки: [а], _____.','Буквы гласных: а, _____.'],
 work:['Звуков шесть: [а], [о], [у], [ы], [и], [э].','Букв десять: '+vowelLetters.join(', ')+'. Подчеркни е, ё, ю, я.'],
 steps:['После согласного эти буквы чаще показывают его мягкость: «люк». В начале слова, после гласной либо разделительного ъ или ь они могут передавать два звука: «юла», «поёт», «подъём», «вьюга».'],
 workedIllustration:e=>e('p',{},...vowelLetters.flatMap((w,i)=>[targets.includes(w)?e('u',{},w):w,i===vowelLetters.length-1?'.':', ']))},
 {number:91,title:'Вопросы к осенним листьям',prompt:'Выразительно прочитай стихотворение Т. Озеровой в тетради. Вставь и объясни буквы, подчеркни обращение и определи вид предложений по цели высказывания.',
 items:['Краткий ориентир: автор обращается к осенним листьям и спрашивает, хотят ли они танцевать и пригласить на прощальный бал.','Слова с пропусками: '+prep.join(', ')+'.'],
 work:['хотите, танцевать, осенним, городом, летать, кружить, прощальный.','Обращение: «листья». Оба предложения вопросительные.'],
 steps:['Проверки: «хо́чешь», «та́нцы», «о́сень», «горо́док», «полёт», «проща́ние». В «кружить» пишем жи с и. Слово «листья» называет того, к кому обращаются, поэтому в строке с двух сторон стоят запятые.'],
 workedIllustration:e=>e('p',{},'Обращение: ',e('u',{},'листья'),'.')},
 {number:92,title:'Словарные слова на три буквы',prompt:'Придумай и запиши по три слова с непроверяемой буквой о, а или е. Проверь написание по словарю.',
 items:[],illustration:e=>e('div',{},ruled(e,'о: ягода, _____'),ruled(e,'а: _____'),ruled(e,'е: _____')),
 work:cols.map(([v,w])=>v+': '+w+'.'),
 steps:['Для о можно использовать напечатанный пример «ягода» и добавить два слова. Отметь именно ту букву, которую нужно запомнить, а не все гласные в слове.'],
 workedIllustration:e=>e('div',{},...cols.map(([v,w])=>ruled(e,v+': '+w+'.')))}
]};
