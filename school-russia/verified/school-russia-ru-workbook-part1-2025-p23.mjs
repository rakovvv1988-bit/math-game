const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const bank=['бураны','вьюги','метели','канитель','шум','толкотня','угрюмый'];
export const pageRuWorkbookPart1_2025_23={...base,page:23,title:'Синонимы и антонимы',section:'Слово в языке и речи',first:50,tasks:[
 {number:50,title:'Близкие и противоположные значения',prompt:'Вставь названия двух групп слов. Скажи, в каких словарях их искать, и выпиши по одной паре из каждого словаря.',
 items:['_____ — слова, близкие по значению.','_____ — слова, противоположные по значению.'],illustration:e=>lines(e,1),
 work:['Синонимы — близкие по значению: смелый — храбрый. Антонимы — противоположные: смелый — трусливый.'],
 steps:['Для первой пары используй словарь синонимов, для второй — словарь антонимов. Можно выбрать другие подходящие пары.'],
 workedIllustration:e=>ruled(e,'Синонимы: смелый — храбрый. Антонимы: смелый — трусливый.')},
 {number:51,title:'Слова из стихотворения В. Берестова',prompt:'Прочитай стихотворение о недовольном Морозе в тетради. Подчеркни многозначное слово со значением «долгое хлопотное дело». Найди в стихотворении синонимы к четырём словам.',
 items:['Слова из стихотворения: '+bank.join(', ')+'.','Хмурый — _____; гул — _____; морока — _____; пурга — _____.'],
 work:['Подчеркни «канители» (начальная форма — «канитель»).','Хмурый — угрюмый; гул — шум; морока — канитель; пурга — вьюга (подойдут также «буран» и «метель»).'],
 steps:['В стихотворении Морозу надоели долгие хлопоты. У слова «канитель» есть и другое значение: тонкая металлическая нить для вышивки.'],
 workedIllustration:e=>e('p',{},'В тексте: ',e('u',{},'канители'),'.')},
 {number:52,title:'Один из четырёх лишний',prompt:'Подчеркни лишнее слово и объясни свой выбор.',items:['Сильный, мощный, слабый, могучий.'],
 work:['«Слабый» лишнее: оно противоположно по значению остальным. «Сильный», «мощный» и «могучий» — синонимы.'],
 steps:['У остальных слов общий смысл: много силы. У лишнего — наоборот, силы мало.'],
 workedIllustration:e=>e('p',{},'Сильный, мощный, ',e('u',{},'слабый'),', могучий.')}
]};
