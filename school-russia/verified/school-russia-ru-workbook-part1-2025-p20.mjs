const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const copy='Человек нашёл слова для всего, что обнаружено им во Вселенной.';
const defs=['Неб_льшой сочный плод куста или травы.','Тот, кто учится в школе.','Первый мес_ц зимы.','Инструмент для к_пания земли.','Хлебный злак.','Сторона горизонта, где восходит солнце.'];
const answers=['ягода','школьник','декабрь','лопата','пшеница','восток'];
export const pageRuWorkbookPart1_2025_20={...base,page:20,title:'Лексическое значение слова',section:'Слово в языке и речи',first:42,tasks:[
 {number:42,title:'Сколько слов нужно человеку',prompt:'Спиши предложение С. Маршака. Найди значение слова «Вселенная» в толковом словаре учебника на стр. 149 и объясни своими словами, как понял высказывание.',
 items:[copy],illustration:e=>lines(e,2),work:['Вселенная — весь мир, всё пространство и всё, что в нём находится.','Люди придумывают названия тому, что узнают и открывают. Поэтому с помощью слов можно рассказать другим о своих открытиях.'],
 steps:['Проверь заглавную букву в слове «Вселенная» и запятую перед «что».'],workedIllustration:e=>ruled(e,copy)},
 {number:43,title:'Слова по их значениям',prompt:'Вставь пропущенные буквы и подбери слова к шести определениям. Сверь их написание по орфографическому словарю.',
 items:defs.map((d,i)=>(i+1)+'. '+d+' (_____.)'),
 work:answers.map((a,i)=>(i+1)+'. '+a+'.').concat(['Пропущенные буквы: небольшой (о), месяц (я), копания (о).']),
 steps:['Определение подсказывает, что обозначает слово; словарь помогает проверить уже выбранное слово. Для «небольшой» сравни «больше», для «копания» — «ко́пка», «месяц» проверь по словарю. Пшеница — подходящий пример хлебного злака; определение относится и к другим хлебным культурам.'],
 workedIllustration:e=>e('div',{},...answers.map((a,i)=>ruled(e,(i+1)+'. '+a+'.')))}
]};
