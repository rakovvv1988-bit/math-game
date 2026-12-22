const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const songs=[['Иголка-иголка,','Ты остра и колка,','Не коли мне пальчик,','Шей сарафанчик.'],['Пчёлка-пчёлка,','Золотая хо́лка,','Полети на лужок,','Принеси мне медок.']];
const pair=(e)=>e('table',{style:'max-width:100%;border-spacing:.5rem .3rem;','aria-label':'Перемешанные строки двух потешек'},e('tbody',{},
 ...[[songs[0][0],songs[1][2]],[songs[1][0],songs[0][2]],[songs[0][1],songs[1][3]],[songs[1][1],songs[0][3]]].map(row=>e('tr',{},...row.map(t=>e('td',{},t))))));
const options=['описание','повествование','рассуждение'];
export const pageRuWorkbookPart1_2025_07={...base,page:7,title:'Текст',section:'Текст. Предложение. Словосочетание',first:10,tasks:[
 {number:10,title:'Две потешки',prompt:'Собери две потешки из перемешанных строк. Прочитай обе, строки одной подчеркни, другую запиши.',items:[],
 illustration:e=>e('div',{},pair(e),lines(e,4)),
 work:songs.map(s=>s.join(' / ')),
 steps:['Собери вместе строки про один предмет или героя: у иголки острый кончик и она нужна для шитья, а пчёлка летает за мёдом. Подчеркнуть можно любую из двух, а записать нужно другую.'],
 workedIllustration:e=>e('div',{},e('p',{},...songs[0].flatMap((t,i)=>[e('u',{},t),...(i<3?[e('br',{})]:[])])),e('div',{},...songs[1].map(t=>ruled(e,t))))},
 {number:11,title:'Отрывок С. Махотина о тюленях',prompt:'Объясни слово «ластоногие», определи тип текста и обоснуй выбор. Отметь тип, раздели исходный отрывок двумя знаками Z и придумай заголовок, передающий главную мысль.',
 items:[],illustration:e=>e('div',{},lines(e,1),e('p',{},'Краткий ориентир: игривых тюленей берут в артисты за ловкость и трюки с мячом. Морские львы и морские котики тоже умеют выступать.'),checks(e,options)),
 work:['Ластоногие — группа морских млекопитающих, у которых конечности в форме ласт. Сюда относятся тюлени, морские львы, морские котики и моржи.',
 'Вариант для отметки: повествование, потому что говорится, что тюлени делают на выступлениях. Возможна аргументация в пользу рассуждения: умения тюленей объясняют, почему их берут в артисты.',
 'Знак Z ставим после первого и после третьего предложений. Получатся: 1) тюлени игривые; 2) они артисты и показывают трюки; 3) морские львы и котики тоже способны выступать.','Пример заголовка: «Ластоногие артисты».'],
 steps:['Разделяй отрывок там, где меняется небольшая тема. В заголовке упомяни, что речь идёт не просто о тюленях, а об их выступлениях.'],
 workedIllustration:e=>e('div',{},ruled(e,'Ластоногие артисты'),checks(e,options,'повествование'),e('p',{},'Первое предложение Z второе и третье предложения Z четвёртое предложение.'))}
]};
