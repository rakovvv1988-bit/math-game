const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const pics=[
 ['Овощ с округлой луковицей и зелёными перьями','<path fill="#66a858" d="M47 54Q19 27 33 8Q46 25 52 47Q47 15 61 5Q64 31 58 54Q73 25 84 21Q78 47 62 59Z"/><path fill="#d2a054" stroke="#885d40" stroke-width="2" d="M48 51Q36 58 32 70Q28 87 50 89Q73 89 73 74Q71 62 59 51Z"/><path d="M42 88l-5 8M50 89v8M58 88l6 8" stroke="#885d40" stroke-width="2"/>'],
 ['Спортивное оружие со струной и стрелой','<path d="M44 11Q92 48 44 87" fill="none" stroke="#915838" stroke-width="5"/><path d="M44 11V87" stroke="#56677f" stroke-width="2"/><path d="M24 50H87m-12-7 12 7-12 7" fill="none" stroke="#2f587f" stroke-width="3"/>'],
 ['Переплетённые длинные волосы с бантиком','<path d="M54 3Q41 17 51 24Q63 30 55 38T53 52T46 67T40 81" stroke="#865347" stroke-width="14" fill="none"/><path d="M46 9l13 7m-13 9 15 9M48 43l9 8m-13 7 11 8M39 74l9 8" stroke="#dfae81" stroke-width="3"/><path d="M40 77 19 68 20 86 39 82 56 94 56 75Z" fill="#ca5476"/>'],
 ['Полевой инструмент с длинной ручкой и дугообразным лезвием','<path d="M24 87 49 24" stroke="#98613e" stroke-width="7" stroke-linecap="round"/><path d="M47 28Q76 11 91 45Q71 28 45 39Z" fill="#90a5ba" stroke="#47667e" stroke-width="2"/>'],
 ['Балаганная кукла в колпаке','<path d="M36 40Q31 20 48 21L63 7 75 29 60 39Z" fill="#e06b3f"/><circle cx="48" cy="41" r="13" fill="#f3c490"/><path d="M42 53 24 68 35 73 41 66v22h19V65l14 7 5-11-20-10Z" fill="#d95762"/><circle cx="64" cy="8" r="5" fill="#eac548"/><path d="M44 46q6 4 10-1" fill="none" stroke="#78483f" stroke-width="2"/>'],
 ['Зелёные веточки с резными листочками','<path d="M48 90Q57 54 37 19M50 87Q49 50 70 17M47 81Q40 51 21 51M55 82Q58 60 81 50" fill="none" stroke="#3b7c42" stroke-width="4"/><g fill="#529c4e" stroke="#447c43"><path d="M40 34Q20 28 23 14L30 17 34 8 40 14 48 10Q58 22 40 34Z"/><path d="M66 31Q57 17 66 8L72 14 77 9 79 16 87 15Q89 27 66 31Z"/><path d="M27 58Q8 58 8 45l7 3 4-7 6 5 7-4Q42 47 27 58Z"/><path d="M72 59Q68 48 74 42l7 4 6-7 4 6 6 2Q96 57 72 59Z"/></g>']
];
const terms=['лук','лук','коса','коса','Петрушка','петрушка'];
const draw=d=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'+d+'</svg>');
const cards=(e,filled)=>e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(5.5rem,1fr));gap:.5rem;'},...pics.map(([label,svg],i)=>e('figure',{style:'margin:0;text-align:center;'},e('img',{src:draw(svg),alt:label,width:'86',height:'86',style:'width:min(100%,86px);height:auto;'}),filled?ruled(e,terms[i]):lines(e,1))));
export const pageRuWorkbookPart1_2025_26={...base,page:26,title:'Омонимы',section:'Слово в языке и речи',first:59,tasks:[
 {number:59,title:'Одинаковая форма, разные слова',prompt:'Вставь термин в определение. В паре назовите словарь, где можно найти такие слова, выберите пару и придумайте с ней два предложения.',
 items:['_____ — разные слова с одинаковым звучанием и написанием, но с разными значениями.'],
 work:['Омонимы. Их можно найти в словаре омонимов; в толковом словаре они обычно даны отдельными статьями.','Пример: «У двери лежал ключ». «Из-под камня бил холодный ключ».'],
 steps:['В первом случае ключом открывают замок, во втором ключ — источник воды. Общего значения у этих слов нет.']},
 {number:60,title:'Угадай слово по двум значениям',prompt:'Отгадай загадку в тетради, подчеркни знакомые орфограммы. Заполни две строки: одно и то же слово и по одному толкованию из загадки.',
 items:['Ориентир: одно слово обозначает жилище зверька, а его тёзка — редкий пушной зверёк.','_____ — это _____.','_____ — это _____.'],
 work:['Норка — это жилище для зверька, сверчка и паучка.','Норка — это редкий пушной зверёк.'],
 steps:['Отметь «жи» в «жилище», мягкий знак в «зверька», сочетания «чк» в «сверчка» и «паучка». В «редкостный» т не слышится ясно: проверь словом «редкость». Слово «зверёк» сопоставь со словом «зверь».'],
 workedIllustration:e=>e('div',{},ruled(e,'Норка — это жилище для зверька, сверчка и паучка.'),ruled(e,'Норка — это редкий пушной зверёк.'))},
 {number:61,title:'Три пары рисунков',prompt:'Рассмотри шесть рисунков и подпиши их словами-омонимами.',items:[],illustration:e=>cards(e,false),
 work:['Лук (овощ) и лук (оружие со стрелой).','Коса (причёска) и коса (инструмент для скашивания травы).','Петрушка (кукольный персонаж) и петрушка (растение).'],
 steps:['Одинаковые подписи к двум разным предметам образуют пару. Имя героя в предложении пишется с заглавной буквы: Петрушка.'],
 workedIllustration:e=>cards(e,true)}
]};
