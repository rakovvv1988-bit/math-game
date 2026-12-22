const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const caps=(e,s)=>s.split(/(?=[А-ЯЁ])/u).flatMap(w=>w?[e('u',{},w[0]),w.slice(1)]:[]);
const own=['Пётр Первый','Петра','Адмиралтейском острове','Морская академия'];
const tongue=['УКОНДРАТАКУРТКАКОРОТКОВАТА','ПОШЛАПОЛЯПОЛОТЬВПОЛЕ'];
export const pageRuWorkbookPart2_2025_12={...base,page:12,title:'Собственные и нарицательные имена существительные',section:'Имя существительное',first:19,tasks:[
 {number:19,title:'Москва-река и Кремль',prompt:'В стихотворении Н. Кончаловской вставь пропущенные буквы. Объясни строчные и заглавные буквы, подчеркни собственные неодушевлённые существительные.',
 items:['Ориентир: на месте Кремля над Москвой-рекой когда-то был дремучий бор.','Пропуски: М_сквой-р_кой, ст_ит, Кремл_, др_мучий, в_дился.'],
 work:['Москвой-рекой, стоит, Кремль, дремучий, водился. Подчеркни «Москвой-рекой» и «Кремль».'],
 steps:['«Москва» — словарное название. Проверяем «рекой» — ре́чка, «стоит» — сто́я, «дремучий» — дрёма, «водился» — во́дится. В «Кремль» мягкий знак обозначает мягкость л. В начале стихотворных строк заглавная может стоять и у нарицательного слова или предлога.'],
 workedIllustration:e=>e('p',{},e('u',{},'Москвой-рекой'),', ',e('u',{},'Кремль'),'.')},
 {number:20,title:'Пётр Первый и Морская академия',prompt:'Определи тему отрывка. Укажи цифрой, сколько в нём употреблено собственных имён по счёту упражнения, и подчеркни заглавные буквы.',
 items:['Ориентир: создателем русского флота считают Петра Первого. По указу Петра осенью 1715 года на Адмиралтейском острове открыли Морскую академию для обучения морских офицеров.','Количество: ___.'],
 work:['Тема — создание русского флота и открытие Морской академии при Петре Первом.','В рабочем ответе — 5: заглавные в словах Пётр, Первый, Петра, Адмиралтейском, Морская. При счёте цельных названий здесь четыре употребления: имя Петра встречается дважды.'],
 steps:['Выпиши названия в тех формах, в которых они стоят в тексте. В «Пётр Первый» заглавной начинается каждое из двух слов, у названий острова и академии — первое.'],
 workedIllustration:e=>e('div',{},ruled(e,'5'),e('p',{},...own.flatMap((w,i)=>[...caps(e,w),i===own.length-1?'.':'; '])))},
 {number:21,title:'Две скороговорки без пробелов',prompt:'Расшифруй записи, перепиши скороговорки и подчеркни заглавные буквы в именах собственных. Объясни записанное.',
 items:tongue,illustration:e=>lines(e,2),
 work:['У Кондрата куртка коротковата.','Пошла Поля полоть в поле.'],
 steps:['После предлогов «у» и «в» нужен пробел. Заглавные в имени Кондрат и имени Поля отмечаем; «У» и «Пошла» пишем с заглавной только потому, что они начинают предложения.'],
 workedIllustration:e=>e('div',{},e('p',{},'У ',e('u',{},'К'),'ондрата куртка коротковата.'),e('p',{},'Пошла ',e('u',{},'П'),'оля полоть в поле.'))}
]};
