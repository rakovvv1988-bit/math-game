const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const starts=['Друзья познаются _____ (в дружбе, в беде).','У страха глаза _____ (широки, велики).'];
const samples=['Тропинка привела нас к озеру.','Кто построил этот мост?','Как красиво в лесу!'];
const signs=(e)=>e('div',{role:'img','aria-label':'Три знака у дороги: точка, вопросительный знак и восклицательный знак',style:'display:flex;justify-content:center;gap:clamp(.65rem,6vw,2.25rem);max-width:30rem;border-bottom:2px solid var(--sheet-line,currentColor);margin:.65rem 0 1rem;'},
 ...['.','?','!'].map((m,i)=>e('span',{style:'display:grid;place-items:center;padding-bottom:.25rem;'},e('span',{style:'display:grid;place-items:center;border:2px solid var(--sheet-line,currentColor);width:2.5rem;height:2.5rem;font-size:1.55rem;font-weight:700;border-radius:'+(i===1?'50%':'20%')},m),e('span',{style:'height:1.2rem;border-left:2px solid var(--sheet-line,currentColor);'},' '))));
export const pageRuWorkbookPart1_2025_09={...base,page:9,title:'Предложение',section:'Текст. Предложение. Словосочетание',first:15,tasks:[
 {number:15,title:'Пословицы о дружбе и страхе',prompt:'В каждом предложении выбери подходящее слово или словосочетание. Объясни одну пословицу.',items:starts,work:['Друзья познаются в беде.','У страха глаза велики.'],steps:['В трудной ситуации видно, кто останется рядом и поможет. А когда страшно, опасность кажется больше, чем на самом деле.'],workedIllustration:e=>e('div',{},ruled(e,'Друзья познаются в беде.'),ruled(e,'У страха глаза велики.'))},
 {number:16,title:'Куда поставить точки в шутке А. Арсирия',prompt:'Прочитай стихотворение-шутку в тетради. Обсуди в паре места для точек, чтобы сочетания стали осмысленными, и запиши одно получившееся предложение.',
 items:['Ориентир по строкам: варят кисель из резины / делают шины из глины / обжигают кирпич из молока / готовят творог из песка / плавят стекло из бетона / строят плотины… из толокна…'],
 illustration:e=>lines(e,1),
 work:['Точки после слов «варят», «делают», «жгут», «готовят» и «плавят». После «строят» в записи уже есть многоточие, которое отделяет окончание фрагмента.',
 'Восстановленные пары: резина → шины; глина → кирпич; молоко → творог; песок → стекло; бетон → плотины. Начало и конец можно соединить по смыслу: кисель варят из толокна.','Пример записи: «Из глины кирпич там жгут».'],
 steps:['Не считай каждую строку отдельным предложением. Сочетание с «из» начинает следующую мысль: резина подходит шинам, а не киселю.'],
 workedIllustration:e=>ruled(e,'Из глины кирпич там жгут.')},
 {number:17,title:'Три знака на дороге',prompt:'Рассмотрите в паре рисунок. Объясните, когда используют каждый знак, и придумайте вслух три предложения: по одному на каждый знак.',items:[],illustration:signs,
 work:['Точка завершает спокойное сообщение или просьбу. Вопросительный знак показывает вопрос. Восклицательный знак передаёт сильное чувство или восклицание.',...samples],
 steps:['Сначала реши, сообщаешь ли ты, спрашиваешь или говоришь с сильным чувством. Потом выбери знак и прочитай предложение с нужной интонацией.']}
]};
