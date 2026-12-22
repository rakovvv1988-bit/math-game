const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const sourceGaps=['пал_цев','пал_чика','б_льшой','ук_зательный','х_р_шо','ск_зать','пал_цев'];
const idioms=['Бабушкины сказки','Стреляный воробей','Садиться не в свои сани'];
const definitions=['Выдумки, небылицы, которым не стоит верить.','Опытный человек, которого трудно обмануть.','Браться за дело, для которого не хватает знаний или умения.'];
const corrected=['Делать из мухи слона.','Мастер на все руки.'];
export const pageRuWorkbookPart1_2025_30={...base,page:30,title:'Что такое фразеологизмы?',section:'Слово и словосочетание',first:70,tasks:[
 {number:70,title:'Как свои пять пальцев',prompt:'Вставь в тексте Г. Ставской пропущенные буквы. Подчеркни фразеологизм и определи тип текста: повествование или рассуждение.',
 items:['Краткий ориентир: автор связывает знакомое выражение с пальцами руки, а затем объясняет, почему для глубокого знания другого предмета нужно потрудиться.','Пропуски в порядке текста: '+sourceGaps.join(', ')+'.'],
 work:['пальцев, пальчика, большой, указательный, хорошо, сказать, пальцев.','Буквы: ь, ь, о, а, о, о, а, ь.','Подчеркни «как свои пять пальцев». Это значит «очень хорошо знать». Тип текста — рассуждение.'],
 steps:['Здесь не просто рассказывают, что случилось. Сначала задают вопрос о значении, а дальше объясняют его и делают вывод.'],
 workedIllustration:e=>e('p',{},e('u',{},'как свои пять пальцев'))},
 {number:71,title:'Что значат три фразеологизма',prompt:'Сначала объясни выражения своими словами, затем сверься со словарём учебника и запиши толкования.',
 items:idioms.map(t=>t+'.'),illustration:e=>lines(e,4),
 work:idioms.map((t,i)=>t+' — '+definitions[i]),
 steps:['«Стреляный воробей» здесь не птица, а человек с большим опытом. В остальных выражениях тоже ищи общий смысл, а не отдельные предметы.'],
 workedIllustration:e=>e('div',{},...idioms.map((t,i)=>ruled(e,t+' — '+definitions[i])))},
 {number:72,title:'Исправь два перепутанных выражения',prompt:'Замени ровно по одному слову в каждой строке. Запиши устойчивые выражения правильно и объясни их значения.',
 items:['Делать из мухи тигра.','Мастер на все ноги.'],illustration:e=>lines(e,2),
 work:[corrected[0]+' Это значит преувеличивать, превращать небольшой повод в большую проблему.',corrected[1]+' Так называют умелого человека, который справляется с разной работой.'],
 steps:['В первом выражении «тигра» замени на «слона», во втором «ноги» — на «руки». Остальные слова оставь как были.'],
 workedIllustration:e=>e('div',{},...corrected.map(t=>ruled(e,t)))}
]};
