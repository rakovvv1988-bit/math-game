const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const parts=[['музыкальный','прилагательное','какой? Признак предмета.'],['фонтан','существительное','что? Предмет.'],['они','местоимение','указывает на детей, не называя их.'],['выпускают','глагол','что делают? Действие.'],['и','союз','связывает слова или части предложения.'],['под','предлог','употребляется с существительным: под музыку.'],['скульптор','существительное','кто? Название человека по профессии.']];
const names=[['Санкт-Петербург','город'],['Мир детям','название фонтана'],['Земля','планета'],['Константин Иванович Гарапач','имя, отчество и фамилия скульптора']];
const capitals=(e,s)=>s.split(/(?=[А-ЯЁ])/u).flatMap(w=>w?[e('u',{},w[0]),w.slice(1)]:[]);
export const pageRuWorkbookPart2_2025_03={...base,page:3,title:'Что такое части речи?',section:'Части речи',first:1,tasks:[
 {number:1,title:'Музыкальный фонтан «Мир детям»',prompt:'По тексту из тетради определи тему и напиши заголовок перед текстом. Объясни три термина. Для выделенных слов назови части речи и объясни свой выбор. Найди имена собственные, скажи, что они называют, и подчеркни заглавные буквы.',
 items:[],
 illustration:e=>e('div',{},lines(e,1),e('p',{},'Краткий ориентир: в Санкт-Петербурге есть фонтан «Мир детям». Дети разных стран водят хоровод вокруг изображения Земли и выпускают голубя. Скульптор Константин Иванович Гарапач показал дружбу детей, а струи фонтана движутся под музыку.'),
 e('p',{},'Для толкования: скульптор, скульптурная композиция, монумент.'),e('p',{},'Выделенные слова: '+parts.map(p=>p[0]).join(', ')+'.')),
 work:['Тема — музыкальный фонтан и его замысел: дружба детей мира. Заголовок: «Музыкальный фонтан».',
 'Скульптор создаёт объёмные произведения искусства. Скульптурная композиция — несколько фигур, связанных одним замыслом. Монумент — большой памятник.',
 ...parts.map(([w,p,why])=>w+' — '+p+': '+why),...names.map(([n,d])=>n+' — '+d+'.')],
 steps:['Для самостоятельных частей речи помогают вопрос и значение. «И» связывает, а «под» относится к существительному. В собственных названиях отмечаем начальные заглавные: у Санкт-Петербурга их две, а у имени, отчества и фамилии — по одной.'],
 workedIllustration:e=>e('div',{},ruled(e,'Музыкальный фонтан'),...names.map(([n,d])=>e('p',{},...capitals(e,n),' — '+d+'.')))}
]};
