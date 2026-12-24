const soil='Что такое почва', plants='Разнообразие растений';
const phase=(page,title,lesson,first,tasks)=>({subject:'world',kind:'workbook',year:2025,editionYear:2025,part:1,page,title,lesson,lessonLabel:'§ '+lesson+'. '+title,section:'Эта удивительная природа',first,tasks});
const partial=coverageNote=>({partial:true,coverage:'partial-reference',coverageNote});
const br='1px solid currentColor', box='border:'+br+';border-radius:.7rem;padding:.44rem;text-align:center;min-width:0;overflow-wrap:anywhere';
const grid='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8.6rem),1fr));gap:.5rem;max-width:680px';
const grid3='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.4rem;max-width:660px';
function svg(e,body,alt,w=140,h=106){
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:100%;height:auto;max-width:'+w+'px;display:block;margin:.25rem auto'});
}
function table(e,headers,rows,aria){
 return e('table',{style:'border-collapse:collapse;width:100%;max-width:730px;table-layout:fixed','aria-label':aria},
  e('thead',{},e('tr',{},...headers.map(h=>e('th',{scope:'col',style:'text-align:left;padding:.38rem;border:'+br+';overflow-wrap:anywhere'},h)))),
  e('tbody',{},...rows.map(row=>e('tr',{},...row.map((cell,i)=>e(i===0?'th':'td',{...(i===0?{scope:'row'}:{}),style:'padding:.35rem;text-align:left;border:'+br+';overflow-wrap:anywhere;font-weight:'+(i===0?600:400)},cell||' '))))));
}
const fields=(e,n,label)=>e('div',{'aria-label':label,style:'max-width:630px'},...Array.from({length:n},()=>e('div',{style:'border-bottom:'+br+';min-height:1.55rem;opacity:.62'},' ')));
const soilNames=['Воздух','Вода','Перегной','Песок и глина','Минеральные соли'];
const flask='<path d="M37 24h66l-5 60q-1 6-7 6H49q-6 0-7-6Z" fill="#dcf3fa" stroke="#468ba3" stroke-width="2"/><path d="M42 54q15 4 28 0t29 0" fill="none" stroke="#62aed2" stroke-width="2"/>';
const trials=[
 ['Отрезок опыта: из свежего образца виден дым','Перегной','<ellipse cx="70" cy="71" rx="33" ry="12" fill="#906753"/><path d="M51 67q10-14 20 0m-5-8q5-11 13-1m-15-36q-11 9 2 14t-1 16m17-35q-7 9 3 19" fill="none" stroke="#7b7b7b" stroke-width="4" stroke-linecap="round"/>'],
 ['Отрезок опыта: комок в стакане, выходят пузырьки','Воздух',flask+'<path d="M54 77q15-24 32 0v9H54Z" fill="#97704f"/><g fill="#f3feff" stroke="#56a4c3" stroke-width="1.5"><circle cx="64" cy="61" r="4"/><circle cx="80" cy="50" r="5"/><circle cx="71" cy="38" r="3"/></g>'],
 ['Отрезок опыта: на стекле остался светлый налёт','Минеральные соли','<ellipse cx="70" cy="64" rx="48" ry="22" fill="#86c4de"/><ellipse cx="70" cy="61" rx="37" ry="15" fill="#d1eef8"/><path d="m51 60 7-5 5 7-6 4zm16 4 5-10 6 8-7 6zm17-7 7-5 4 6-5 5z" fill="#fffdf7" stroke="#8aa7b0"/>'],
 ['Отрезок опыта: капли на холодном стекле','Вода','<path d="m33 30 74 9-10 12-73-9z" fill="#b3dfec" stroke="#5d9bb5" stroke-width="2"/><path d="M48 53q-10 14 0 15 10-1 0-15zm21 4q-9 12 0 13 9-1 0-13zm22-1q-8 12 0 13 8 0 0-13z" fill="#3792bc"/><ellipse cx="70" cy="86" rx="28" ry="8" fill="#926849"/>'],
 ['Отрезок опыта: на дне стакана видны слои осадка','Песок и глина',flask+'<path d="M44 76h52l-1 10H45z" fill="#cb9665"/><path d="M45 84h50l-5 5H50z" fill="#edc58b"/><path d="M44 76h52" stroke="#9d6555" stroke-width="2"/>']
];
function soilTrials(e,solved){
 return e('div',{},
  !solved?e('p',{},'Карточки для стрелок: '+soilNames.join(' · ')):null,
  e('div',{style:grid},...trials.map(([description,answer,art],i)=>e('div',{style:box},svg(e,'<rect width="140" height="106" rx="13" fill="#eaf4f5"/>'+art,description),e('p',{style:'margin:.25rem 0'},(i+1)+'. '+description.replace('Отрезок опыта: ','')),e('strong',{},solved?'→ '+answer:'→ ________')))));
}
const rootArt='<rect width="260" height="165" rx="15" fill="#e2f2ef"/><path d="M0 74q65-12 130 0t130 0v91H0Z" fill="#b1835b"/><path d="M130 50v58m0-14q-18 29-34 34m34-26q17 22 36 25m-35-20 1 32" stroke="#83593d" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M129 75V31m1 18Q94 45 93 23q32-2 37 26Zm0-10q6-23 37-22-9 24-37 22Z" fill="#73af70" stroke="#3b7856" stroke-width="3"/>';
const rootLabels=['Кислород воздуха','Вода','Перегной','Соли','Растворённые соли'];
function rootModel(e,solved){
 const slot=(i)=> e('span',{'aria-label':'Место '+(i+1),style:'min-width:0;text-align:center;padding:.3em .1em;background:#faf6ec;color:#363128;border:1px dashed #7b776d;overflow-wrap:anywhere;border-radius:.35em'},solved?rootLabels[i]:'□');
 const flow=(arrow)=>e('span',{'aria-hidden':'true',style:'text-align:center;align-self:center'},arrow);
 return e('div',{style:'max-width:38rem;padding:.45em;background:#eee3ce;color:#39332b;border-radius:.7em'},
  e('div',{style:'display:grid;grid-template-columns:1fr auto minmax(0,1.3fr) auto 1fr;align-items:center'}, slot(0),flow('→'),svg(e,rootArt,'Корни растения',260,165),flow('←'),slot(1)),
  e('div',{style:'display:grid;grid-template-columns:1fr auto 1fr auto 1fr;align-items:center;gap:.12em'},slot(2),flow('→'),slot(3),flow('→'),slot(4)),
  solved?e('p',{},'Корни используют кислород для дыхания и впитывают воду с растворёнными минеральными солями.'):null);
}
const signs=[
 [['🚜','Земляные работы'],['🧴','Пустые бутылки и банки']],
 [['🌳 🪓','Дерево и топор'],['🏗','Строительство']],
 [['◩','Мешок с рассыпанным веществом'],['🚜 ≋','Вспаханное поле']]
];
const signOutcomes=['Загрязнение почвы','Разрушение почвы и образование оврагов','Уничтожение почвы'];
const consequences=e=>e('div',{},
 e('div',{style:'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;max-width:680px'},
 ...signs.flatMap(pair=>pair.map(([symbol,description])=>e('div',{style:box},e('span',{role:'img','aria-label':description,style:'font-size:1.7rem'},symbol),e('p',{style:'margin:.22rem 0'},description))))),
 e('div',{style:'display:flex;flex-wrap:wrap;gap:.45rem;margin-top:.6rem'},...signOutcomes.map(result=>e('strong',{style:box},result))));
const groups=['Водоросли','Мхи','Папоротники','Хвойные','Цветковые'];
const gallery=[
 [2,'Низкие зелёные побеги, над ними коробочки на ножках','<path d="M20 86q24-37 51-15 32-19 49 15Z" fill="#7db36a"/><path d="M41 78V33m19 39V24m23 49V32m17 47V44" stroke="#567646" stroke-width="3"/><g fill="#a16e3e"><ellipse cx="41" cy="31" rx="7" ry="4"/><ellipse cx="60" cy="23" rx="7" ry="4"/><ellipse cx="83" cy="30" rx="7" ry="4"/><ellipse cx="100" cy="43" rx="7" ry="4"/></g>'],
 [4,'Ветви с иголками и овальными шишками','<path d="M28 80q43-43 86-47M51 62l-11-32m19 28-3-35m13 29 5-34m5 30 9-34m2 32 16-28M51 62l26 15m-4-25 34 8m-23-15 31 5" stroke="#387755" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="64" cy="72" rx="11" ry="17" transform="rotate(-32 64 72)" fill="#a27046"/><ellipse cx="99" cy="63" rx="8" ry="13" transform="rotate(-29 99 63)" fill="#a27046"/>'],
 [1,'Подводные ленты и ветвящиеся пучки','<path d="M17 29q18 5 36 0t36 0t36 0" fill="none" stroke="#80c2d8" stroke-width="3"/><path d="M39 92q-22-43 13-56-14 26 1 54m14 1q-20-26 8-66-8 39 5 66m5-2q3-24 21-40-8 22-4 42m11-2 9-20m-29 12-8-13" fill="#4a997d" stroke="#428c73" stroke-width="3"/>'],
 [5,'Разные цветки на зелёных стеблях','<path d="M46 88V52m22 36V34m25 54V57" stroke="#498858" stroke-width="3"/><g fill="#dc7ba5"><circle cx="40" cy="48" r="8"/><circle cx="51" cy="48" r="8"/><circle cx="46" cy="54" r="8"/></g><g fill="#f0b848"><circle cx="61" cy="31" r="8"/><circle cx="74" cy="31" r="8"/><circle cx="68" cy="38" r="8"/></g><g fill="#9c90d2"><circle cx="87" cy="53" r="8"/><circle cx="99" cy="53" r="8"/><circle cx="93" cy="60" r="8"/></g>'],
 [3,'Крупные перистые листья, без цветков','<path d="M65 93Q73 61 95 25M65 93Q57 65 34 41m31 52Q63 52 69 20" fill="none" stroke="#438c63" stroke-width="3"/><path d="M68 73q26-7 39-27-23 5-35 22 11-27 21-27-18 2-23 14M65 78Q42 70 27 52q24 6 31 17-11-15-13-24 16 6 18 18m4-19q21-12 14-22-7 1-13 22m-4 18q-19-14-12-27 11 8 14 22" fill="#70ac72"/>']
];
function plantGallery(e,solved){return e('div',{style:grid3.replace('repeat(3','repeat(5')},...[2,4,5,1,3].map(n=>gallery.find(([id])=>id===n)).map(([number,desc,art])=>e('div',{style:box},svg(e,'<rect width="140" height="106" rx="13" fill="#e7f3e7"/>'+art,desc), e('strong',{},solved?number+' · '+groups[number-1]:'□'))));}
const counts=[['Одуванчик лекарственный','2'],['Подорожник большой','2'],['Клевер красный','3'],['Всего растений','7'],['Всего видов','3']];
const countsTable=(e,solved)=>table(e,['Что считаем','Сколько'],counts.map(([name,value])=>[name,solved?value:'']),'Посчитай растения на рисунке учебника');
const species=[['Водоросли','около 100 000'],['Мхи','около 20 000'],['Папоротники','более 10 000'],['Хвойные','около 600'],['Цветковые','более 250 000']];
const population=(e,solved)=>table(e,['Группа','Число видов по учебным данным'],species.map(([name,value],i)=>[name,solved||i===0?value:'']),'Приблизительные числа видов');
const observations=[['В классе','Хлорофитум, фикус Бенджамина'],['В других помещениях','Сансевиерия, гибискус'],['У школы','Клевер красный, подорожник большой']];
const observing=(e,solved)=>table(e,['Где искали','Какие растения определили'],observations.map(([name,value])=>[name,solved?value:'']),'Растения в школе и рядом');
export const worldWorkbook2025Part1Page29={
 ...phase(29,soil,13,4,[
 {number:4,prompt:'Соедини стрелками рисунки опытов и названия частей почвы, которые удалось обнаружить.',
  items:['Посмотри, что видно на каждом рисунке: пузырьки, капли, налёт, осадок или дым. Это подсказки для выбора.'],
  work:'По порядку рисунков: 1 — перегной (дым); 2 — воздух (пузырьки); 3 — минеральные соли (налёт); 4 — вода (капли); 5 — песок и глина (осадок).',
  steps:['Пузырьки — это воздух, который был между частицами почвы. Капли на холодной поверхности показывают, что из свежей почвы выделилась вода.','Песок и глина остаются в осадке. Растворённые минеральные соли могут остаться светлым налётом после испарения воды.','Здесь нужно соотнести рисунки, а не проводить опыты самостоятельно.'],
  illustration:e=>soilTrials(e,false),workedIllustration:e=>soilTrials(e,true)}
 ])
};
export const worldWorkbook2025Part1Page30={
 ...phase(30,soil,13,5,[
 {number:5,prompt:'Дострой аппликацию о том, что растения получают из почвы.',
  items:['Посмотри схему в учебнике. Вырежи таблички приложения, разложи по стрелкам, затем правильно наклей.'],
  work:'К корням поступает вода с растворёнными минеральными солями. Для дыхания корням нужен кислород из почвенного воздуха.',
  steps:['Разложи таблички про воду и почвенный воздух рядом с подходящими стрелками к корням.','Цепочка нижних подписей: перегной → минеральные соли → соли, растворённые в воде. При разложении перегноя часть веществ пополняет запас минеральных солей.','Проверь расположение каждой таблички по исходной схеме до приклеивания.'],
  illustration:e=>rootModel(e,false),workedIllustration:e=>rootModel(e,true),
  coverageNote:'В заполненной схеме проверены расположение пяти табличек и направления стрелок.'},
 {number:6,prompt:'По заданию учебника узнай и запиши основные сведения о почвах своего края.',
  items:['Назови край или область, приведи примеры местных почв и уточни, где они встречаются.'],
  work:'Пример для Новосибирской области: на юге, в степной зоне, встречаются южные и обыкновенные чернозёмы. На высоких террасах Оби под сосновыми борами есть подзолистые почвы, а в низкой пойме — луговые и местами болотные.',
  steps:['Не приписывай всему краю один тип почвы: условия меняются от места к месту.','Сверь названия с картой почв или краеведческим источником.'],
  illustration:e=>fields(e,4,'Где встречаются почвы моего края')},
 {number:7,prompt:'Устно объясни условные знаки. Стрелками свяжи каждое действие человека с его последствием для почвы.',
  items:['Различай загрязнение, разрушение с образованием оврагов и уничтожение почвенного слоя.'],
  work:'Различай три последствия: попадание вредных веществ в почву, размыв и образование оврагов, полная утрата почвенного слоя. Мешок с рассыпанным веществом и выброшенные банки с бутылками могут загрязнить почву. Стройка может уничтожить почвенный слой, а вспашка вдоль склона усиливает размыв.',
  steps:['Мусор меняет состав и качество почвы. Вода легче размывает почву, если её не удерживают корни.','Для двух оставшихся знаков объясни причинную связь: когда при земляных работах снимают почву, почвенный слой исчезает; когда убирают деревья, незащищённую землю легче размывает. В зависимости от ситуации у каждого из этих действий возможны и другие последствия.'],
  illustration:consequences,
  ...partial('Шесть условных знаков и три последствия сверены по справочному рисунку. Знаки показаны собственными пиктограммами; ключ стрелок пока не подтверждён.')}
 ]),
 ...partial('Номера 5–7 подтверждены. В №5 сверены пять позиций схемы. В №7 подтверждены шесть знаков; источники не согласны по двум соответствиям.')
};
export const worldWorkbook2025Part1Page31={
 ...phase(31,plants,14,1,[
 {number:1,prompt:'Пронумеруй пять рисунков папы Серёжи и Нади по списку групп.',
  items:['1 — водоросли; 2 — мхи; 3 — папоротники; 4 — хвойные; 5 — цветковые.','По рисункам расскажи, чем эти группы отличаются.'],
  work:'Слева направо: 2 — мхи, 4 — хвойные, 5 — цветковые, 1 — водоросли, 3 — папоротники.',
  steps:['Мхи узнаются по низким побегам и коробочкам спор. Хвойные — по иголкам и шишкам. Под водой на рисунке показаны водоросли.','Цветковые узнаются по цветкам, папоротники — по крупным рассечённым листьям. Не все водоросли в современной классификации относятся к растениям; в задании используй школьный список.'],
  illustration:e=>plantGallery(e,false),workedIllustration:e=>plantGallery(e,true),
  coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'},
 {number:2,displayNumber:'2',prompt:'Начните командную работу по учебнику и рабочей тетради.',
  items:['1) Запишите для одноклассников вопрос или задание на распределение растений по группам.','2) Посчитайте растения разных видов на соответствующем рисунке своего учебника и запишите числа.'],
  work:'По рисунку: одуванчик лекарственный — 2; подорожник большой — 2; клевер красный — 3. Всего 7 растений и 3 вида.',
  steps:['Пример задания команде: «К каким группам относятся ель, сфагнум и орляк?» Ответ: ель — хвойные, сфагнум — мхи, орляк — папоротники.','Считай каждое растение, а не каждый лист. Два одуванчика — это два растения одного вида. Сумма 2 + 2 + 3 = 7.'],
  illustration:e=>e('div',{},fields(e,2,'Место для вопроса команде'),countsTable(e,false)),
  workedIllustration:e=>countsTable(e,true)}
 ]),
 coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'
};
export const worldWorkbook2025Part1Page32={
 ...phase(32,plants,14,2,[
 {number:2,displayNumber:'2',prompt:'Продолжите командную работу: подсчёт видов и наблюдения за растениями.',
  items:['3) По тексту учебника дополни таблицу. Назови самую многочисленную и самую малочисленную группы. Расставь группы по возрастанию и убыванию числа видов.','4) Запиши, какие растения вы определили в классе, в других помещениях школы и около неё.','По книге «Зелёные страницы» добавь не менее трёх других растений.'],
  work:'По учебным значениям больше всего цветковых, меньше всего хвойных. Возрастание: хвойные → папоротники → мхи → водоросли → цветковые. Убывание — в обратном порядке.',
  steps:['Пример чисел из справочной ветки 2025 года: около 600, более 10 000, около 20 000, около 100 000, более 250 000. Это не современная перепись видов. Здесь для мхов принято учебное значение выбранного издания: около 20 000 видов.','В таблице школьных наблюдений показан пример. Замени его тем, что действительно нашёл.','Пример дополнения по «Зелёным страницам»: купальница, медуница и гусиный лук. Выбирай растения, которых ещё нет в твоём списке.'],
  illustration:e=>e('div',{},population(e,false),fields(e,3,'Сравнение и порядок групп'),observing(e,false),fields(e,3,'Три растения из книги')),
  workedIllustration:e=>e('div',{},population(e,true),observing(e,true)),
  coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'}
 ]),
 continuationOf:{page:31,label:'К началу № 2 на стр. 31'},
 coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'
};
export const worldWorkbook2025Part1Pages29to32={29:worldWorkbook2025Part1Page29,30:worldWorkbook2025Part1Page30,31:worldWorkbook2025Part1Page31,32:worldWorkbook2025Part1Page32};
