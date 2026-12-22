const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const events=['Мама ловит звучащие капли.','Слышен необычный звон дождевых капель.','Щеглята пробуют петь.','Раздаётся звон серебряных колокольчиков.'];
const eventOrder=[3,2,1,4];
const types=['описание','повествование','рассуждение'];
const gaps=['получ_лось','гр_зы','д_ждевые','в_твей','учит_льница','н_сить','гн_здо','ш_роко','к_локольчики'];
const solved=['получалось','грозы','дождевые','ветвей','учительница','носить','гнездо','широко','колокольчики'];
export const pageRuWorkbookPart1_2025_06={...base,page:6,title:'Текст',section:'Текст. Предложение. Словосочетание',first:9,tasks:[
 {number:9,title:'Отрывок В. Степанова о щеглятах',prompt:'Вставь пропущенные буквы в отрывке В. Степанова. Расставь номера четырёх событий, запиши заголовок перед текстом и отметь его тип.',
 items:[],illustration:e=>e('div',{},lines(e,1),
 e('p',{},'Краткий ориентир: щеглята пробуют петь; звенят капли после грозы, мать приносит их птенцам, и вскоре в гнезде слышится звон.'),
 e('p',{},'Слова с пропусками: '+gaps.join(', ')+'.'),circles(e,events),checks(e,types)),
 work:['Буквы в порядке пропусков: а, о, о, е, е, о, е, и, о.',solved.join(', ')+'.','В кружках сверху вниз: 3, 2, 1, 4.','Пример заголовка: «Как щеглята петь учились». Отметь «повествование».'],
 steps:['Получи́лось и получа́лось — разные формы: здесь нужно «получа́лось». Для «грозы», «дождевые», «ветвей», «носить», «гнездо» и «колокольчики» помогают гро́зы, дождь, ветвь, но́сит, гнёзда и ко́локол. В слове «учительница» узнаём часть -тель-, а ши пишем с и.',
 'Сначала не удавалось петь, затем зазвенели капли. Мама поймала их, и только после этого зазвенели голоса щеглят. Одно событие сменяет другое: это повествование.'],
 workedIllustration:e=>e('div',{},ruled(e,'Как щеглята петь учились'),e('p',{},solved.join(', ')+'.'),circles(e,events,eventOrder),checks(e,types,'повествование'))}
]};
