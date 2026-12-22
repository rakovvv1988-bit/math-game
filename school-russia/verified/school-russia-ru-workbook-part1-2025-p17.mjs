const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const word=(e,s,role)=>e('span',{style:'text-decoration:underline;text-decoration-style:'+(role===2?'double':'solid')+';','aria-label':s+(role===2?', сказуемое':', подлежащее')},s);
const marked=(e,...parts)=>e('p',{},...parts.map(t=>Array.isArray(t)?word(e,...t):t));
const editionNote=(page,tasks,next,other)=>{const v=verification(page,tasks,next);return {...v,provenance:{...v.provenance,comparisonPrintedTasks:other,note:'Номера взяты по явной вкладке 2025 и независимо проверены по страницам указателя. Печатный снимок используется для сравнения формы. В другом тираже похожие упражнения могут иметь другие номера; физический экземпляр 2025 и тираж 2026 не подтверждены.'}};};
const continuation=[
 'Занятия в школе закончились, но выставка ещё работала.',
 'Жучка дремлет в конуре, а щенок возится рядом.',
 'Подул сильный ветер, и ветки закачались.',
 'Шёл дождь, в лужах прыгали капли.'
];
export const pageRuWorkbookPart1_2025_17={...base,page:17,title:'Простое и сложное предложения',section:'Предложение',first:36,tasks:[
 {number:36,title:'Два предложения в слитной записи',prompt:'Раздели слитную запись по К. Паустовскому на слова и два предложения. Запиши с заглавными буквами, точками и запятой между частями второго предложения. Проверьте записи в паре.',
 items:['Опорные фрагменты: «СПАСМУРНОГОНЕБА…», «…СНЕЖИНКИМЫ…», «…НАНИХИОНИ…».'],
 illustration:e=>lines(e,4),
 work:['Первое предложение начинается со слов «С пасмурного неба» и заканчивается словом «снежинки».','Второе начинается «Мы осторожно…». Перед «и они» нужна запятая; последнее слово — «воды».'],
 steps:['В первом только одна основа: «снежинки падали». Во втором две: «мы дышали» и «они превращались». Между этими частями ставится запятая, перед «и».']},
 {number:37,title:'Четыре сложных предложения',prompt:'К каждому началу допиши часть с собственной основой. Затем охарактеризуй любое предложение по плану на стр. 142 учебника.',
 items:['1. Занятия в школе закончились, но _____.','2. Жучка дремлет в конуре, а _____.','3. Подул сильный ветер, и _____.','4. Шёл дождь, _____.'],
 illustration:e=>lines(e,4),work:continuation,
 steps:['Каждая придуманная часть должна иметь свою грамматическую основу. Например, в №3 основа первой части «ветер подул», второй — «ветки закачались». Это повествовательное, невосклицательное сложное предложение. Части соединены союзом «и» и отделены запятой. В четвёртом примере допустимо продолжение без союза.'],
 workedIllustration:e=>e('div',{},...continuation.map(t=>ruled(e,t)))}
]};
