const phase=(page,title,lesson,first,tasks)=>({subject:'world',kind:'workbook',year:2025,editionYear:2025,part:1,page,title,lesson,lessonLabel:'§ '+lesson+'. '+title,section:'Эта удивительная природа',first,tasks});
const partial=coverageNote=>({partial:true,coverage:'partial-reference',coverageNote});
const br='1px solid currentColor', box='border:'+br+';border-radius:.7rem;padding:.42rem;text-align:center;min-width:0;overflow-wrap:anywhere';
const grid='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8.6rem),1fr));gap:.5rem;max-width:680px';
const grid3='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.4rem;max-width:680px';
function svg(e,body,alt,w=140,h=106){
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:100%;height:auto;max-width:'+w+'px;display:block;margin:.25rem auto'});
}
function table(e,headers,rows,aria){
 return e('table',{style:'border-collapse:collapse;width:100%;max-width:730px;table-layout:fixed','aria-label':aria},
  e('thead',{},e('tr',{},...headers.map(h=>e('th',{scope:'col',style:'text-align:left;padding:.38rem;border:'+br+';overflow-wrap:anywhere'},h)))),
  e('tbody',{},...rows.map(row=>e('tr',{},...row.map((cell,i)=>e(i===0?'th':'td',{...(i===0?{scope:'row'}:{}),style:'padding:.35rem;text-align:left;border:'+br+';overflow-wrap:anywhere;font-weight:'+(i===0?600:400)},cell||' '))))));
}
const fields=(e,n,label)=>e('div',{'aria-label':label,style:'max-width:630px'},...Array.from({length:n},()=>e('div',{style:'border-bottom:'+br+';min-height:1.55rem;opacity:.62'},' ')));
const animalTitle='Разнообразие животных', foodTitle='Кто что ест';
const exclude=[
 [['Морская звезда','морской ёж','морская лилия','морской огурец','осьминог'],4,'Осьминог — моллюск, остальные — иглокожие.'],
 [['Жук','бабочка','паук','стрекоза','пчела','муха'],2,'Паук — паукообразное, остальные — насекомые.'],
 [['Лягушка','ящерица','змея','черепаха','крокодил'],0,'Лягушка — земноводное, остальные — пресмыкающиеся.'],
 [['Речной рак','краб','креветка','пиявка'],3,'Пиявка — кольчатый червь, остальные — ракообразные.']
];
function odd(e,solved){return e('div',{style:'display:grid;gap:.45rem;max-width:680px'},...exclude.map(([list,ix,answer],i)=>e('div',{style:'border:'+br+';border-radius:.7rem;padding:.45rem'},
 e('p',{style:'margin:0'},e('strong',{},'абвг'[i]+') '),...list.map((word,j)=>e('span',{},j>0?', ':null,solved&&ix===j?e('s',{'aria-label':'Лишнее: '+word},word):word))),solved?e('p',{style:'margin:.25rem 0 0'},answer):null)));}
const birdCounts=[['Синица большая','3'],['Поползень обыкновенный','2'],['Воробей домовый','4'],['Всего птиц','9'],['Всего видов','3']];
const groupCounts=[['Насекомые','более 1 000 000'],['Рыбы','более 25 000'],['Земноводные','более 7 000'],['Пресмыкающиеся','более 10 000'],['Птицы','около 11 000'],['Звери','более 5 000']];
const menu=[['Рыбы','Щука, окунь'],['Земноводные','Лягушка, тритон'],['Пресмыкающиеся','Уж, черепаха'],['Птицы','Воробей, синица'],['Звери','Белка, лисица']];
const countResult=(e,solved)=>e('div',{},
 e('strong',{},'2) Подсчёт птиц на рисунке учебника'),
 table(e,['Кого считаем','Сколько'],birdCounts.map(([a,b])=>[a,solved?b:'']),'Птицы на рисунке учебника'),
 e('p',{},e('strong',{},'3) Разнообразие животных')),
 table(e,['Группа','Число видов по учебным данным'],groupCounts.map(([a,b])=>[a,solved?b:'']),'Шесть групп животных'),
 e('p',{},e('strong',{},'4) Животные, которых удалось определить')),
 table(e,['Группа','Названия'],menu.map(([a,b])=>[a,solved?b:'']),'Результат определения животных'));
const tits=[
 ['Московка','Белые щёки, маленькое белое пятно на затылке, серо-бежевое брюшко.',{head:'#373d46',wing:'#7f8e98',body:'#ddd0b6',cheek:'#fffdf3',nape:true}],
 ['Длиннохвостая синица','Очень длинный тонкий хвост, светлая голова и грудь.',{head:'#fbf6ed',wing:'#4e4c57',body:'#e6c6bd',cheek:'#fffdf3',long:true}],
 ['Буроголовая гаичка','Буровато-тёмная шапочка, светлые щёки, серовато-светлое брюшко.',{head:'#5c4c43',wing:'#96968b',body:'#e5dcca',cheek:'#fffdf3'}],
 ['Лазоревка','Голубая шапочка, светлая щека, жёлтое брюшко.',{head:'#609ccb',wing:'#528ec5',body:'#eacb65',cheek:'#fffdf3',eyeStripe:true}],
 ['Хохлатая синица','Высокий пёстрый хохолок, светлая щека.',{head:'#a6a297',wing:'#988a78',body:'#e3d3bd',cheek:'#fffdf3',crest:true}],
 ['Большая синица','Чёрная голова с белыми щеками, жёлтое брюшко с тёмной продольной полосой.',{head:'#363b40',wing:'#748568',body:'#e1bc53',cheek:'#fffdf3',bib:true}]
];
function titArt(e,opts,description){
 const {head,wing,body,cheek,nape,long,crest,eyeStripe,bib}=opts;
 return svg(e,'<rect width="146" height="106" rx="13" fill="#eaf3ef"/><path d="M10 93q58-13 128-7" fill="none" stroke="#84705c" stroke-width="4"/><path d="M67 71Q44 84 '+(long?'9 89L56 61':'28 87L53 64')+'Z" fill="'+wing+'" stroke="#576262" stroke-width="1"/><ellipse cx="76" cy="65" rx="30" ry="19" fill="'+body+'"/><ellipse cx="68" cy="60" rx="23" ry="12" transform="rotate(-13 68 60)" fill="'+wing+'"/><circle cx="96" cy="43" r="19" fill="'+head+'"/><ellipse cx="102" cy="48" rx="11" ry="8" fill="'+cheek+'"/><path d="M111 41 129 44 112 48Z" fill="#67615a"/><circle cx="106" cy="39" r="2.6" fill="#2c3435"/><path d="M72 81l-3 9m15-9 2 7" stroke="#796b5a" stroke-width="2"/>'+
 (nape?'<ellipse cx="83" cy="33" rx="5" ry="6" fill="#fffdf3"/>':'')+
 (crest?'<path d="M79 37 83 11 91 22 97 8 103 29 107 34Z" fill="#68675c"/><path d="m84 25 5 3 8-8 4 11" fill="none" stroke="#fbf8e9" stroke-width="2"/>':'')+
 (eyeStripe?'<path d="M92 39q6 7 15 1" fill="none" stroke="#435981" stroke-width="2"/>':'')+
 (bib?'<path d="M106 54q-1 16-18 25" fill="none" stroke="#414641" stroke-width="5"/>':''),description,146,106);
}
const titOrder=[5,3,1,0,4,2];
const birds=(e,solved)=>e('div',{style:grid3},...titOrder.map(i=>{
 const [name,desc,features]=tits[i];return e('div',{style:box},titArt(e,features,desc),e('strong',{style:'font-size:.86em'},solved?name:'________'));
}));
const diet=[
 ['Ласточка, ёж, ящерица','Насекомые','Насекомоядные','#387bbe'],
 ['Сова, лиса, рысь','Мыши, полёвки, зайцы, птицы','Хищные','#bd4759'],
 ['Ворона, кабан','Растительная и животная пища','Всеядные','#cf9d24'],
 ['Лесная мышь, заяц, лось','Плоды, семена, веточки, листья, кора','Растительноядные','#4c9965']
];
const feeding=(e,solved)=>table(e,['Животные','Их пища','Группа'],diet.map(([a,b,g,c])=>[a,b,e('div',{},e('span',{style:'display:inline-block;width:1em;height:1em;border:'+br+';border-radius:50%;background:'+(solved?c:'transparent'),'aria-label':solved?g:'Кружок для цвета'}),solved?e('div',{},g):null)]),'Питание разных животных');
export const worldWorkbook2025Part1Page41=phase(41,animalTitle,18,2,[
 {number:2,prompt:'В каждом из четырёх рядов Муравей Вопросик ошибся: зачеркни одного лишнего и объясни выбор.',
  items:['Сначала определи, какая группа объединяет остальных животных в ряду.'],
  work:'а) Осьминог. б) Паук. в) Лягушка. г) Пиявка.',
  steps:exclude.map(x=>x[2]),
  illustration:e=>odd(e,false),workedIllustration:e=>odd(e,true)}
]);
export const worldWorkbook2025Part1Page42={
 ...phase(42,animalTitle,18,3,[
 {number:3,prompt:'Выполните вместе задания о разнообразии животных, используя учебник.',
  items:['1) Запишите для одноклассников вопрос о классификации животных.','2) Посчитайте птиц каждого вида на рисунке в учебнике и запишите общее число птиц и число видов.','3) Дополните таблицу по тексту учебника. Найдите наиболее и наименее многочисленную по видам группы; перечислите группы по возрастанию и убыванию числа видов.','4) Запишите животных, которых определили. Если в вашем задании есть просьба о книге «Зелёные страницы», добавьте не менее трёх новых названий.'],
  work:'По учебному рисунку: 3 большие синицы, 2 поползня, 4 домовых воробья; всего 9 птиц и 3 вида. Из шести групп в таблице больше всего видов у насекомых, меньше всего — у зверей.',
  steps:['Пример вопроса: «К каким группам относятся щука, тритон, уж, синица, белка и стрекоза?» Это рыбы, земноводные, пресмыкающиеся, птицы, звери и насекомые соответственно.','Проверь арифметику подсчёта птиц: 3 + 2 + 4 = 9. Три разных названия — это три вида.','В порядке увеличения по значениям из справочной ветки 2025 года: звери → земноводные → пресмыкающиеся → птицы → рыбы → насекомые; убывание — наоборот. Это округлённые учебные значения, не новые оценки биологов.','В наблюдениях вместо примеров запиши найденных вами животных. Если нужна книга «Зелёные страницы», варианты из оглавления: божья коровка, бобр, летучая мышь; выбери и уточни названия по прочитанному.'],
  illustration:e=>e('div',{},e('strong',{},'1) Вопрос одноклассникам'),fields(e,2,'Место для вопроса'),countResult(e,false)),
  workedIllustration:e=>countResult(e,true),
  ...partial('Подсчёт птиц подтверждён по параллельному источнику. Таблицы старых редакций отличаются; для записи сверь группы и цифры со своим учебником.')}
 ]),
 ...partial('Лист №3 содержит командную работу. Использованы шесть групп маркированного разбора 2025 года, не 11 групп старой версии.')
};
export const worldWorkbook2025Part1Page43={
 ...phase(43,animalTitle,18,4,[
 {number:4,prompt:'Определи синиц по атласу «От земли до неба» и соедини названия с рисунками.',
  items:['Сравни птиц. Что у них похоже, чем они отличаются и по каким приметам их можно узнать в природе?','Названия для стрелок: '+tits.map(x=>x[0].toLowerCase()).join(', ')+'.'],
  work:'В верхнем ряду на наших рисунках: большая синица, лазоревка, длиннохвостая синица. В нижнем: московка, хохлатая синица, буроголовая гаичка.',
  steps:['Все птицы небольшие, с коротким клювом и похожей формой туловища. Сравнивай не только цвет, но и хвост, форму головы и рисунок грудки.','Голубая шапочка — лазоревка. Высокий хохолок — хохлатая синица. Длинный тонкий хвост — ополовник, или длиннохвостая синица.','У большой синицы тёмная полоса по жёлтому брюху, у московки белое пятно на затылке, а у буроголовой гаички тёмная буроватая шапочка и светлые щёки.'],
  illustration:e=>birds(e,false),workedIllustration:e=>birds(e,true),
  ...partial('Пять видов названы в описании ветки 2025 года; шестой есть в современной параллельной карточке и атласе. Точный комплект и исходное расположение картинок 2025 не подтверждены.')}
 ]),
 ...partial('Вариант с шестью самостоятельными рисунками; точный состав и расположение исходных изображений не подтверждены.')
};
export const worldWorkbook2025Part1Page44=phase(44,foodTitle,19,1,[
 {number:1,prompt:'По таблице определи, к какой группе по питанию относится каждый ряд животных. Закрась соответствующий кружок.',
  items:['Зелёный — растительноядные; синий — насекомоядные; красный — хищные; жёлтый — всеядные.'],
  work:'Сверху вниз: синий, красный, жёлтый, зелёный.',
  steps:['Насекомые → насекомоядные; добыча из других позвоночных животных → хищные; и растительная, и животная пища → всеядные; растительная пища → растительноядные.','Кружки показывают группы по рациону, приведённому в учебной таблице. В природе рацион некоторых животных, например ежа, лисицы или лесной мыши, бывает шире.'],
  illustration:e=>feeding(e,false),workedIllustration:e=>feeding(e,true)},
 {number:2,prompt:'Приведи минимум по три примера растительноядных и хищных животных. Можно пользоваться атласом «От земли до неба».',
  items:['Один список для растительноядных, второй — для хищников.'],
  work:'Растительноядные: заяц, олень, корова. Хищные: волк, сова, рысь.',
  steps:['Заяц, олень и корова питаются растениями. Волк, сова и рысь ловят других животных.','Это примеры: можно записать другие верные названия.'],
  illustration:e=>table(e,['Растительноядные','Хищные'],[['',''],['',''],['','']],'Не менее трёх животных из каждой группы')}
]);
export const worldWorkbook2025Part1Pages41to44={41:worldWorkbook2025Part1Page41,42:worldWorkbook2025Part1Page42,43:worldWorkbook2025Part1Page43,44:worldWorkbook2025Part1Page44};
