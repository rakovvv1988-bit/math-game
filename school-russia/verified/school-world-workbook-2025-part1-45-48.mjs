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
const food='Кто что ест', growing='Размножение и развитие животных';
const chains=[
 [['Орехи','🌰'],['Мышь','🐁'],['Куница',''],],
 [['Капуста','🥬'],['Слизень',''],['Жаба','🐸'],],
 [['Зёрна пшеницы','🌾'],['Мышь','🐁'],['Змея','🐍'],['Коршун',''],]
];
const animalArt={
 'Куница':'<path d="M47 57q1-16 20-20 23-5 41 13l16-6-4 10-13 6H69l-10 14-8-4 7-14-13 7Zm20 1-3 15 9 2 5-15" fill="#986849"/><circle cx="107" cy="47" r="13" fill="#986849"/><circle cx="105" cy="37" r="6" fill="#b68b62"/><circle cx="115" cy="46" r="2" fill="#3c302e"/><path d="M46 57Q31 54 18 42q-10 16 28 24" fill="#9e684e"/>',
 'Слизень':'<path d="M23 74q23-19 38-15 17-34 34-28 11 4 14 17l3 13 14 7-4 12H26Z" fill="#a09660" stroke="#766b49" stroke-width="2"/><path d="M99 35l-1-18m9 20 11-17" stroke="#766b49" stroke-width="2"/><circle cx="98" cy="17" r="3" fill="#66543c"/><circle cx="118" cy="20" r="3" fill="#66543c"/>',
 'Коршун':'<path d="M16 43q22-20 42-7l10 9 20-11q22-9 37 7L97 51 84 70l-3 14-12-10-10 10-1-16-16-15Z" fill="#987354" stroke="#6b4c39" stroke-width="2"/><path d="M61 49l17 1 11-3-7 8-11-3" fill="#caa37c"/>'
};
function icon(e,[label,s]){
 return s?e('span',{role:'img','aria-label':label,style:'font-size:clamp(1.05rem,4vw,1.8rem);min-height:1em'},s):
 svg(e,'<rect width="140" height="106" rx="13" fill="#eff3ea"/>'+animalArt[label],label,140,106);
}
const arrow=e=>e('span',{'aria-hidden':'true',style:'text-align:center;align-self:center;font-weight:700'},'→');
function strips(e,arr,solved,render,gaps=null,drawArrow=()=>true){
 return e('div',{style:'display:grid;gap:.45rem;max-width:680px'},...arr.map((row,i)=>e('div',{style:'display:grid;grid-template-columns:'+row.map(()=> 'minmax(0,1fr)').join(' .8rem ')+';gap:.17rem'},
 ...row.flatMap((cell,j)=>[...(j?[solved||drawArrow(i)?arrow(e):e('span',{'aria-hidden':'true'},'')]:[]),e('div',{style:box+';font-size:.87em;min-height:1.55rem'},solved||(gaps&&!gaps(i,j))?render(cell):'______')]))));
}
const missingChain=[2,1,1];
const tokens=[chains[1][1],chains[2][1],chains[0][2]];
function chainApp(e,solved){
 return e('div',{},!solved?e('div',{style:grid3},...tokens.map(row=>e('div',{style:box},icon(e,row),e('small',{},row[0])))):null,
 strips(e,chains,solved,cell=>e('div',{},icon(e,cell),e('div',{},cell[0])),(i,j)=>j===missingChain[i]));
}
const chainExamples=[['Дуб (жёлуди)','Кабан','Волк'],['Сосна','Жук-короед','Дятел'],['Зерно','Мышь','Лиса']];
const protectedPlants=[
 ['Крапива',2,'Жгучие волоски','<path d="M70 90V23m0 47Q32 61 24 43q31 0 46 27m0-14q15-24 47-24-11 20-47 24m0-15q-15-16-31-15 13 17 31 15" fill="#77ab70" stroke="#4c875d" stroke-width="3"/><path d="m31 48-6-8m19 17-8-8m65-10 10-8m-23 16 9-10" stroke="#4d9467" stroke-width="1.5"/>'],
 ['Шиповник',1,'Острые шипы','<path d="M37 89q13-34 37-54m-17 19-17 4 7-12m17-3 11 16 4-9" fill="none" stroke="#4f8555" stroke-width="3.5"/><path d="M48 75q-23-23 3-27 4 15-3 27m8-15q22-15 37-3-11 12-37 3" fill="#76a86c"/><g fill="#e279a4"><circle cx="73" cy="21" r="11"/><circle cx="87" cy="21" r="11"/><circle cx="94" cy="34" r="10"/><circle cx="69" cy="35" r="11"/><circle cx="80" cy="42" r="10"/></g><circle cx="81" cy="31" r="7" fill="#ecc361"/>'],
 ['Полынь',3,'Горький вкус','<path d="M68 92V22m0 52Q40 67 31 49q23-3 37 25m0-12q12-22 43-27-8 21-43 27m0-19q-17-24-32-14 8 15 32 14" fill="#a0ad7a" stroke="#637b59" stroke-width="2.5"/><path d="M66 24q-13-7-8-13m10 11q12-13 14-6m-15 9q20-9 21 3" stroke="#829561" stroke-width="4" fill="none" stroke-linecap="round"/>']
];
const defended=[
 ['Пчёлы и осы','🐝','Жало защищает; яркий полосатый рисунок предупреждает.'],
 ['Улитка','🐌','Прячется в раковину.'],
 ['Жаворонок','🐦','Буроватая окраска помогает не выделяться среди травы и почвы.'],
 ['Бабочка','🦋','У некоторых видов окраска скрывает их на листьях или коре; у других «глазки» отпугивают.'],
 ['Черепаха','🐢','Панцирь защищает тело; многие черепахи втягивают в него голову и лапы.']
];
function defense(e,solved){
 return e('div',{},e('strong',{},'Растения'),e('div',{style:grid3},...protectedPlants.map(([name,n,outcome,art])=>e('div',{style:box},
 svg(e,'<rect width="140" height="106" rx="13" fill="#eaf4e9"/>'+art,name),e('p',{style:'margin:.25rem'},name),e('strong',{},solved?n+' · '+outcome:'□')))),
 e('p',{},e('strong',{},'Животные')),e('div',{style:grid},...defended.map(([name,s,outcome])=>e('div',{style:box},icon(e,[name,s]),e('div',{},name),
 solved?e('p',{style:'margin:.2rem 0'},outcome):null))));
}
const birthday=[
 ['Курица','🐔','Цыплёнок'],['Бабочка','🦋','Гусеница'],['Лягушка','🐸','Головастик'],['Кошка','🐈','Котёнок']
];
const memories=e=>e('div',{style:grid3},...[2,0,3,1].map(j=>e('div',{style:box},'В детстве — '+birthday[j][2].toLowerCase())));
function friends(e,solved){return e('div',{},!solved?memories(e):null,table(e,['Друг Рыжика','Кем был в детстве'],birthday.map(([name,s,child])=>[e('div',{},icon(e,[name,s]),e('strong',{},name)),solved?'→ '+child:'']),'Кто о чём вспомнил'));}
const reproduction=[['Насекомые',0],['Рыбы',1],['Земноводные',1],['Пресмыкающиеся',0],['Птицы',0],['Звери',2]];
function offspring(e,solved){
 const w=solved?['личинки','птенцы','мальки','головастики','детёнышей','молоком']:Array(6).fill('______');
 return e('div',{},table(e,['Группа','Откладывают яйца','Откладывают икру','Рождают детёнышей'],reproduction.map(([g,u])=>[g,...[0,1,2].map(i=>solved&&i===u?'+':'')]),'Размножение животных'),
 e('p',{},'Из яиц у насекомых появляются '+w[0]+', а у птиц — '+w[1]+'.'),
 e('p',{},'Из икринок у рыб появляются '+w[2]+', а у лягушек и жаб — '+w[3]+'.'),
 e('p',{},'Звери рождают '+w[4]+' и кормят их '+w[5]+'.'));
}
const art={
 'яйца бабочки':'<path d="M20 70Q48 20 119 27q-22 48-99 43Z" fill="#78af77"/><path d="M25 67q39-27 86-37" fill="none" stroke="#538c59" stroke-width="2"/><g fill="#f3dc90" stroke="#927a48"><circle cx="61" cy="49" r="4"/><circle cx="68" cy="46" r="4"/><circle cx="75" cy="44" r="4"/><circle cx="82" cy="40" r="4"/><circle cx="64" cy="55" r="4"/><circle cx="73" cy="51" r="4"/></g>',
 'куколка':'<path d="M39 18q29 8 75 2m-43 5v13" stroke="#77654f" stroke-width="4"/><path d="M59 38q12-10 24 2l6 19-11 22-13-4-10-24Z" fill="#9ea86a" stroke="#64714d" stroke-width="2"/><path d="m58 49 23 10m-21 1 18 9" stroke="#758053" stroke-width="2"/>',
 'икринки':'<path d="M9 35q16 5 31 0t31 0t31 0t30 0v58H9Z" fill="#c4e7ef"/><g fill="#e9e9c4" stroke="#969870"><circle cx="40" cy="62" r="9"/><circle cx="59" cy="61" r="9"/><circle cx="78" cy="61" r="9"/><circle cx="97" cy="63" r="9"/><circle cx="58" cy="78" r="9"/><circle cx="77" cy="79" r="9"/></g><g fill="#6c7253"><circle cx="40" cy="62" r="3"/><circle cx="59" cy="61" r="3"/><circle cx="78" cy="61" r="3"/><circle cx="97" cy="63" r="3"/><circle cx="58" cy="78" r="3"/><circle cx="77" cy="79" r="3"/></g>',
 'головастики':'<path d="M22 51q16-10 27 3-3 16-21 14-9-5-6-17m28 7q28-27 39-2-12-11-26 8l-17 3Zm26 16q17-12 30 1-5 15-20 15-10-2-10-16m28 8q18-20 32-1-12-6-25 7l-12-2Z" fill="#668e73"/><circle cx="29" cy="54" r="1.7" fill="#324734"/><circle cx="84" cy="78" r="1.7" fill="#324734"/>'
};
const stages=[
 ['Бабочка',[['яйца бабочки',''],['гусеница','🐛'],['куколка',''],['бабочка','🦋']]],
 ['Рыба',[['икринки',''],['мальки','🐟'],['взрослая рыба','🐟']]],
 ['Лягушка',[['икринки',''],['головастики',''],['лягушка','🐸']]],
 ['Ящерица',[['яйца','🥚'],['маленькие ящерки','🦎'],['взрослая ящерица','🦎']]],
 ['Утка',[['яйца','🥚'],['утята','🐤'],['взрослая утка','🦆']]],
 ['Лисица',[['новорождённые лисята','🦊'],['подросшие лисята','🦊'],['взрослая лисица','🦊']]]
];
function stageIcon(e,[label,s]){
 if(!s)return svg(e,'<rect width="140" height="106" rx="13" fill="#edf5eb"/>'+art[label],label,140,106);
 const juveniles={'мальки':3,'маленькие ящерки':2,'утята':2,'новорождённые лисята':2,'подросшие лисята':2};
 const count=juveniles[label]||1;
 return e('span',{role:'img','aria-label':label,style:'display:inline-flex;flex-wrap:wrap;justify-content:center;line-height:1.2;font-size:'+(count===1?'1.55rem':label.startsWith('новорождённые')?'.8rem':'1rem')},...Array.from({length:count},()=>e('span',{'aria-hidden':'true'},s)));
}
function biologyStages(e,solved){
 const card=slot=>e('div',{},stageIcon(e,slot),e('div',{},slot[0]));
 const cutouts=[4,2,5,0,3,1].map(i=>stages[i][1][1]);
 return e('div',{style:'display:grid;gap:.56rem;max-width:680px'},!solved?e('div',{},e('strong',{},'Карточки для пустых мест'),e('div',{style:grid3},...cutouts.map(slot=>e('div',{style:box},card(slot))))):null,...stages.map(([label,seq])=>e('div',{},
  e('strong',{},label),
  strips(e,[seq],solved,card,(_row,j)=>j===1))));
}
export const worldWorkbook2025Part1Page45={
 ...phase(45,food,19,3,[
 {number:3,prompt:'Закончите три аппликации с цепями питания.',
  items:['Вырежи рисунки из приложения и разложи по стрелкам. Попроси соседа проверить и только после проверки наклей.','По каждой готовой цепи расскажи, кто кому служит пищей.'],
  work:'Орехи → мышь → куница; капуста → слизень → жаба; зёрна пшеницы → мышь → змея → коршун.',
  steps:['Стрелка идёт от того, что съели, к тому, кто это съел. Например, мышь ест орехи, а куница может съесть мышь.','На каждой полосе сначала найди растение или его часть, затем животное, которое этим питается, и следующих хищников.','Для своей бумажной тетради проверь нарисованных животных: соседние издания могут показывать другие примеры.'],
  illustration:e=>chainApp(e,false),workedIllustration:e=>chainApp(e,true),
  coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'},
 {number:4,prompt:'Составь три схемы цепей питания.',
  items:['а) Расставь: волк, дуб, кабан.','б) Расставь: сосна, дятел, жук-короед. Проведи стрелки.','в) Придумай и запиши собственную цепь питания.'],
  work:'а) Дуб → кабан → волк. б) Сосна → жук-короед → дятел. в) Например, зерно → мышь → лиса.',
  steps:['Кабан может питаться желудями дуба, а волк может добывать кабана. Короед использует ткани дерева, дятел питается насекомыми и их личинками.','Для собственного примера выбери связи, которые бывают в природе, и направь стрелки от пищи к едоку.'],
  illustration:e=>strips(e,chainExamples,false,x=>x,null,i=>i===0),workedIllustration:e=>strips(e,chainExamples,true,x=>x)}
 ]),
 coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'
};
export const worldWorkbook2025Part1Page46=phase(46,food,19,5,[
 {number:5,prompt:'Рассмотри рисунки папы Серёжи и Нади: как растения и животные защищаются?',
  items:['Пронумеруй три растения по способу защиты: 1 — острые шипы, 2 — жгучие волоски, 3 — горький вкус.','По рисункам животных объясни, что спасает каждого из них.'],
  work:'Крапива — 2; шиповник — 1; полынь — 3. Пчёлы и осы защищаются жалом, улитка — раковиной, черепаха — панцирем; жаворонку и некоторым бабочкам помогает маскировка.',
  steps:['Жгучие волоски крапивы и шипы шиповника — разные признаки. Горький вкус полыни не проверяй: никаких неизвестных растений на вкус не пробуем.','Твёрдые покровы защищают тело, а незаметная окраска снижает шанс встречи с хищником. Яркие «глазки» на крыльях некоторых бабочек могут отпугнуть.'],
  illustration:e=>defense(e,false),workedIllustration:e=>defense(e,true)}
]);
export const worldWorkbook2025Part1Page47=phase(47,growing,20,1,[
 {number:1,prompt:'На дне рождения пса Рыжика друзья вспоминали, какими были маленькими. Соедини линиями, кто что вспомнил.',
  items:['Прочитай четыре воспоминания и свяжи каждое с подходящим животным.'],
  work:'Курица → цыплёнок; бабочка → гусеница; лягушка → головастик; кошка → котёнок.',
  steps:['У кошки котёнок похож на взрослое животное. У гусеницы и бабочки, а также у головастика и лягушки внешность заметно меняется.'],
  illustration:e=>friends(e,false),workedIllustration:e=>friends(e,true)},
 {number:2,prompt:'Обобщи сведения о способах размножения животных.',
  items:['а) Поставь «+» в нужном столбце таблицы.','б) Заполни пропуски в трёх предложениях.'],
  work:'Яйца — насекомые, пресмыкающиеся и птицы; икра — рыбы и земноводные; детёнышей рождают звери. Пропуски: личинки, птенцы, мальки, головастики, детёнышей, молоком.',
  steps:['Так размножаются типичные представители, о которых говорится в уроке. В природе есть исключения: некоторые рыбы и пресмыкающиеся рождают живых детёнышей, а утконос откладывает яйца, но кормит потомство молоком.','Икринка — тоже яйцо, здесь «икрой» называют характерные яйца рыб и многих земноводных.'],
  illustration:e=>offspring(e,false),workedIllustration:e=>offspring(e,true)}
]);
export const worldWorkbook2025Part1Page48={
 ...phase(48,growing,20,3,[
 {number:3,prompt:'Дострой аппликацию «Развитие животных»: вырежи иллюстрации и расположи стадии по порядку.',
  items:['Для каждого животного покажи путь от яйца, икры или рождения до взрослого животного. Заполни пропущенную стадию в каждом ряду. На бумаге вырежи рисунки из приложения и наклей на подходящие места.'],
  work:'Бабочка: яйца → гусеница → куколка → бабочка. Рыба: икринки → мальки → рыба. Лягушка: икринки → головастики → лягушка. Ящерица: яйца → ящерки → ящерица. Утка: яйца → утята → утка. Лисица: новорождённые лисята → подросшие лисята → лисица.',
  steps:['Первая стадия у лисицы — родившиеся лисята, не яйцо в гнезде.','У лягушки головастик меняется при росте: появляются ноги, хвост укорачивается. У бабочки между стадией гусеницы и взрослой особью обязательно есть куколка.','Для ящерицы и утки маленькие детёныши уже похожи на взрослых.'],
  illustration:e=>biologyStages(e,false),workedIllustration:e=>biologyStages(e,true),
  ...partial('Шесть последовательностей сверены по параллельному описанию. Точные вырезки и указание о моменте наклеивания у тиража 2025 года не подтверждены.')}
 ]),
 ...partial('В №3 сверены шесть рядов развития и пропуски в них. В некоторых печатных версиях вверху листа также заканчивается №2б. В этой версии его можно найти на предыдущей странице.')
};
export const worldWorkbook2025Part1Pages45to48={45:worldWorkbook2025Part1Page45,46:worldWorkbook2025Part1Page46,47:worldWorkbook2025Part1Page47,48:worldWorkbook2025Part1Page48};
