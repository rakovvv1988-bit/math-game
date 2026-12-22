const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const opening=['И днём и ночью кот учёный','Всё ходит по цепи кругом.'];
const anti=['холод','ночь','добрый','кричать','синоним','сырой','громкий','редкий','хвалить','большой'];
const answers=['тепло','день','злой','молчать','антоним','сухой','тихий','частый','ругать','маленький'];
export const pageRuWorkbookPart1_2025_25={...base,page:25,title:'Синонимы и антонимы',section:'Слово в языке и речи',first:56,tasks:[
 {number:56,title:'Антонимы у А. Пушкина',prompt:'Спиши две строки и подчеркни в них слова с противоположными значениями.',items:opening,illustration:e=>lines(e,2),
 work:['«Днём» и «ночью» — антонимы: это противоположные части суток.'],
 steps:['Оба слова отвечают на вопрос «когда?». Подчёркивать нужно оба, а не только одно.'],
 workedIllustration:e=>e('div',{},e('p',{},'И ',e('u',{},'днём'),' и ',e('u',{},'ночью'),' кот учёный'),ruled(e,opening[1]))},
 {number:57,title:'Вставь слова наоборот',prompt:'Заполни пять пропусков антонимами к данным словам. Найди пословицу и своими словами объясни её смысл.',
 items:['В книге есть вопросы и _____.','Кто хочет много знать, тому надо _____ спать.','Настал вечер, и шум сменился _____.','Живут в соседстве грусть и _____.','Лучше горькая _____, чем красивая ложь.'],
 work:['Ответы, мало, тишиной, радость, правда.','Пословица: «Лучше горькая правда, чем красивая ложь». Смысл: неприятную правду знать лучше, чем верить обману.'],
 steps:['Иногда антоним надо изменить по падежу. Например, шум сменился чем? Тишиной. Во второй строке тоже звучит народная мудрость об усердии, а для разбора здесь взяли последнюю пословицу.']},
 {number:58,title:'Десять пар антонимов',prompt:'К каждому слову запиши противоположное по значению.',items:[],
 illustration:e=>e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));column-gap:1rem;'},...anti.map(w=>e('p',{},w+' — _____.'))),
 work:anti.map((w,i)=>w+' — '+answers[i]+'.'),
 steps:['«Редкий» в смысле «нечастый» противоположен слову «частый». Если речь о волосах, лесу или ряде предметов, может подойти «густой». Вместо «тепло» допустимо «жара», если речь о сильном тепле. «Кричать — шептать» тоже возможно, когда сравнивают громкость голоса.'],
 workedIllustration:e=>e('div',{},...anti.map((w,i)=>ruled(e,w+' — '+answers[i]+'.')))}
]};
