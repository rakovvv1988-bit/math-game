const projectFields=['Материалы к проекту','Как я оцениваю свою работу','Кому я благодарен за помощь'];
function table(e,headers,rows,aria){
 return e('table',{style:'border-collapse:collapse;width:100%;max-width:760px;table-layout:fixed','aria-label':aria},
  e('thead',{},e('tr',{},...headers.map(h=>e('th',{scope:'col',style:'text-align:left;padding:0.38rem;border:1px solid currentColor;font-size:0.91em;overflow-wrap:anywhere'},h)))),
  e('tbody',{},...rows.map(row=>e('tr',{},...row.map(cell=>e('td',{style:'height:1.55rem;padding:0.28rem;border:1px solid currentColor;overflow-wrap:anywhere'},cell||' '))))));
}
const checkFields=['Номер','Мой ответ','Ответ для сверки','Совпало?'];
function checkGrid(e,example=false) { return table(e,checkFields,Array.from({length:example?2:10},(_,i)=>
  [String(i+1),example?'Б':'',example?(i===0?'Б':'А'):'',example?(i===0?'+':'−'):'']),example?'Условный пример двух заполненных строк, не ключ к учебнику':'Таблица самопроверки'); }
function projectFollow(e){return table(e,['Что добавить после работы','Твои записи'],projectFields.map(x=>[x,'']),'Продолжение проекта, не отдельное задание');}
const skyData=[
 {title:'Малая Медведица',label:'Полярная звезда',target:0,stars:[[175,23,4.0],[144,32,1.8],[116,43,2.1],[88,58,2.0],[82,79,1.8],[53,82,2.5],[54,59,3.1]],edges:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]],labelAt:[112,15]},
 {title:'Большой Пёс',label:'Сириус',target:0,stars:[[112,38,5.1],[162,46,3.3],[76,31,2.2],[78,18,1.8],[95,21,2.0],[77,78,2.5],[70,97,3.5],[48,119,2.7],[95,120,3.8],[160,128,2.1]],edges:[[1,0],[0,2],[2,3],[3,4],[4,0],[0,5],[5,6],[6,7],[6,8],[8,9]],labelAt:[125,33]}
];
function starArt(e,data,solved) {
 const h='<rect width="210" height="144" rx="10" fill="#17263d"/>';
 const edges=solved?data.edges.map(([a,b])=>'<line x1="'+data.stars[a][0]+'" y1="'+data.stars[a][1]+'" x2="'+data.stars[b][0]+'" y2="'+data.stars[b][1]+'" stroke="#8dc0ed" stroke-width="1.55"/>').join(''):'';
 const pts=data.stars.map(([x,y,r],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(solved&&i===data.target?'#ffd36b':'#f3f6ff')+'"/>').join('');
 const text=solved?'<text x="'+data.labelAt[0]+'" y="'+data.labelAt[1]+'" fill="#ffdd8f" font-size="9.5" font-family="sans-serif">'+data.label+'</text>':'';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="210" height="144" viewBox="0 0 210 144">'+h+edges+pts+text+'</svg>';
 return e('figure',{style:'margin:0;text-align:center'},
  e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:'210',height:'144',alt:data.title+(solved?', звёзды соединены линиями, отмечена звезда '+data.label:', точки звёзд без линий'),style:'max-width:100%;height:auto'}),
  e('figcaption',{},data.title));
}
const skyArt=(e,solved)=>e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:0.55rem;max-width:525px'},...skyData.map(d=>starArt(e,d,solved)));
const candidateCounts=[10,55,77,88,93,100,150];
function counts(e,solved){
 return e('div',{style:'display:flex;flex-wrap:wrap;gap:0.5rem'},...candidateCounts.map(n=>e('span',{
 style:'width:2.1rem;height:2.1rem;display:inline-grid;place-items:center;'+(solved&&n===88?'border:2px solid #3777bb;border-radius:50%':'border:2px solid transparent'),
 'aria-label':String(n)+(solved&&n===88?', обведено синим':'')
 },String(n))));
}
const visHeaders=['Созвездие','Лучшее время года','Почему хочу его увидеть'];
const choices=[
 ['Орион','Зима','Хочу найти три звезды его пояса.'],
 ['Большой Пёс','Зима','Хочу отыскать яркий Сириус.'],
 ['Лебедь','Лето','Хочу увидеть фигуру, похожую на крест.'],
 ['Лира','Лето','Хочу найти Вегу в Летнем треугольнике.'],
 ['Малая Медведица','Круглый год в северных широтах','Хочу найти Полярную звезду.']
];
const basic=(page,title,lesson,first,tasks)=>({subject:'world',kind:'workbook',year:2025,editionYear:2025,part:1,page,title,lesson,lessonLabel:lesson==null?'':'§ '+lesson+'. '+title,section:page<=14?'Как устроен мир':'Эта удивительная природа',first,tasks});
export const worldWorkbook2025Part1Page13={
 ...basic(13,'Богатства, отданные людям',null,null,[]),readingOnly:true,continuationOf:{page:12,label:'К началу проекта на стр. 12'},
 reading:[{title:'Продолжение одного проекта на страницах 12–13',paragraphs:['Начни работу с плана на странице 12. После выполнения собери рисунки, записи или фотографии, кратко оцени свою работу и поблагодари тех, кто помог.','Это подсказка к продолжению разворота, а не новый проект и не копия второй страницы.'],illustration:projectFollow}],
 partial:true,coverage:'partial-reference',coverageNote:'В источнике 2025 проект дан одним разворотом 12–13; точная граница полей на стр. 13 отдельно не подтверждена.'
};
export const worldWorkbook2025Part1Page14={
 ...basic(14,'Проверим себя и оценим свои достижения',null,1,[{
  number:1,unnumbered:true,displayNumber:'',sectionId:'self-check',prompt:'Выполни самопроверку из учебника по разделу «Как устроен мир». Внеси свой ответ, затем ответ из ключа и отметь совпадение.',items:[],
  illustration:e=>checkGrid(e),workedIllustration:e=>checkGrid(e,true),
  work:['Пример заполнения, не ключ к учебнику: Б и Б — ставим «+»; Б и А — ставим «−».','Подсчитай все плюсы: это число твоих верных ответов.'],steps:['Сначала не открывай ключ. После решения перепиши правильные буквы с «Страничек для самопроверки», затем сравни и поставь знаки.']
 }]),sections:[{id:'self-check',title:'Самопроверка',technicalNumbers:[1]}],partial:true,coverage:'partial-reference',
 coverageNote:'Тип страницы подтверждается каталогами; по выбранной ветке 2025 точный ключ и ссылочные страницы учебника не подтверждены. Таблица показана без ключа.'
};
export const worldWorkbook2025Part1Page15=basic(15,'Звёздное небо — Великая книга Природы',6,1,[
 {number:1,prompt:'Петя называет созвездием фигуру из звёзд, а Инна — участок неба вместе со звёздами внутри его границ. Кто передал древнее представление, а кто современное? Объясни устно.',items:[],
  work:['Петя передал древнее представление, Инна — современное.'],
  steps:['По ярким звёздам и сейчас легко узнавать знакомую фигуру. В астрономии созвездие — весь участок неба, а не только звёзды, которые образуют рисунок.']},
 {number:2,prompt:'Сверяясь с рисунками учебника, соедини звёзды Малой Медведицы и Большого Пса. Подпиши Полярную звезду и Сириус.',items:[],
  illustration:e=>skyArt(e,false),workedIllustration:e=>skyArt(e,true),
  work:['Полярная звезда — на самом конце ручки малого ковша. Сириус — яркая звезда в созвездии Большого Пса.'],
  steps:['Начни с самых узнаваемых элементов: у Малой Медведицы это ковш и ручка. В Большом Псе найди очень яркую точку Сириуса. Линии показывают узнаваемый контур, а не границы созвездий.']}
]);
export const worldWorkbook2025Part1Page16=basic(16,'Звёздное небо — Великая книга Природы',6,3,[
 {number:3,prompt:'Понаблюдай за звёздным небом по заданию на стр. 41 учебника, пользуясь памяткой на стр. 38. Запиши только то, что удалось узнать на небе.',items:['Созвездия: …','Звёзды: …'],
  work:['Условный пример записи: «Зимой я узнал Орион по трём звёздам его пояса, а рядом нашёл Сириус». Подставь свои наблюдения.'],
  steps:['Выбери ясный вечер, безопасное место и взрослого спутника. Не надо записывать звезду или созвездие, которого ты не видел.']},
 {number:4,prompt:'Сколько созвездий выделяют на всём небе? Выбери число и обведи его синим.',items:[],
  illustration:e=>counts(e,false),workedIllustration:e=>counts(e,true),work:['88 созвездий.'],
  steps:['В счёт входят северная и южная части неба. Из одного города увидеть все 88 нельзя.']},
 {number:5,prompt:'По атласу «От земли до неба» выбери пять созвездий. Запиши, в какое время года их лучше наблюдать и почему тебе хочется их увидеть.',items:[],
  illustration:e=>table(e,visHeaders,Array.from({length:5},()=>['','','']),'Пять созвездий для наблюдения'),
  workedIllustration:e=>table(e,visHeaders,choices,'Пример для северных широт'),
  work:choices.map(([name,season,why])=>name+' — '+season.toLowerCase()+'. '+why),
  steps:['Этот список подходит как пример для северных широт. Сверься со своим атласом и попробуй увидеть выбранные созвездия в течение года или летом.']}
]);
