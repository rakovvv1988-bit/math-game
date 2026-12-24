const phase=(page,title,lesson,first,tasks)=>({subject:'world',kind:'workbook',year:2025,editionYear:2025,part:1,page,title,lesson,lessonLabel:'§ '+lesson+'. '+title,section:'Мы и наше здоровье',first,tasks});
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

const art={
 hands:'<path d="M25 42h20V23h28q13 0 13 13v6H72v-4h-13v16H25z M72 52l-2 12m12-12 2 12 M32 75q16-10 34-1l10 3 19-4q7 1 4 7L78 91H35z"/>',
 washFruit:'<path d="M21 63h82q-6 28-42 28T21 63Z M34 60q-6-21 7-22l4 4 5-4q13 2 11 22m-16-18 2-9 M70 59q-8-16 5-20t16 19m-13-15 3-8 M40 24h18v-9h29v11H70m7 4v6m8-6v8"/>',
 cough:'<circle cx="61" cy="33" r="15"/><path d="M41 88l8-29 17-11 20 12 9 25m-56-6 19-25 16 6m-15-9 10-10 16 7-8 12z M90 36h9m-4-10 8-4"/>',
 vacuum:'<circle cx="73" cy="24" r="9"/><path d="M72 34l-7 24 11 21m-11-21-9 21m13-36-16 3-18 26m-3 2 12 4m30-30q19 0 21 21H78"/><rect x="76" y="69" width="31" height="13" rx="6"/><path d="M14 78h28 M89 57v6"/>',
 football:'<circle cx="57" cy="23" r="9"/><path d="M54 33l-8 23 14 12 19 1m-33-13-13 25m17-38 17 2 16-9m-36 7-14-2-9 7 M82 15v20m0-20h25v28"/><circle cx="93" cy="78" r="9"/>',
 pc:'<rect x="20" y="19" width="63" height="39" rx="4"/><path d="M50 58v10m-13 0h27m-45 8h64l6 10H16z"/><rect x="91" y="17" width="20" height="58" rx="3"/><circle cx="101" cy="62" r="2"/>',
 racket:'<ellipse cx="70" cy="35" rx="25" ry="15" transform="rotate(-32 70 35)"/><path d="M55 46 27 82m32-36L34 87 M53 27l28 24 M62 18l30 25 M49 40l39-24 m-33 34 39-24"/><circle cx="105" cy="47" r="8"/>',
 bath:'<rect x="28" y="63" width="44" height="17" rx="8"/><path d="M79 34h25l4 13v31H76V47z M85 34V22h14v12 m-18 21h22"/><circle cx="48" cy="45" r="12"/><path d="M38 43q12 11 18-2"/>',
 veg:'<circle cx="39" cy="61" r="16"/><path d="M34 47l3-9m-8 5 10 5 9-5 M72 45l24 33-38-16q-8-5-3-15t17-2z M71 43q0-12 11-16m-7 19q8-11 16-7 M91 28q4-11 12-8t7 10q8 6 1 13H97l-6 13-7-4 5-12q-10-2-5-11z"/>',
 ski:'<path d="M34 18l40 65q3 8-5 5L27 24q-6-8 1-10z M61 14l39 65q3 8-5 5L54 20q-6-8 1-10z M82 24l21 49m-6-5 12-5 M21 33l18 42m-5-4 10-5"/>',
 tv:'<rect x="22" y="17" width="80" height="55" rx="8"/><path d="M56 72v9m-11 0h33m-49-33 16-13 16 16 13-10 15 11 M78 87l10-6 20 8-6 7z"/>',
 burger:'<path d="M25 49q0-24 39-24t39 24z M26 55q11 6 22 0t22 0 22 0l11 1 M27 64h76m-77 6q0 12 15 12h48q14 0 14-12z M47 37h3m12-4h3m15 6h3"/>',
 fruit:'<path d="M43 40q16-2 14 17-3 18-16 21-14-1-18-17-2-18 11-20l7 2 M39 43l3-11 8-4 M88 43q16-3 19 14-2 19-17 22-13-1-17-16-4-17 8-20l7 2 M86 45l1-12 10-3"/><circle cx="62" cy="74" r="14"/><path d="M49 73h26m-13-12v25"/>',
 teeth:'<path d="M25 62h72l8 9-11 7H25z M27 62V50m6 12V49m6 13V49m6 13V50 M29 24h69l6 20H34l-5-20z M104 28h13v13h-13 M46 34h29"/>',
 ball:'<circle cx="64" cy="54" r="31"/><path d="M54 42l18-1 8 15-12 13-16-6-4-12z M55 42l-12-19 M72 41l10-13 M80 56l15 5 M67 69l3 15 M52 63l-15 9"/>',
 sweets:'<path d="M24 37q18-17 36 0v34H24z M24 44h36m-36 8q18 5 36 0 M74 32h35v38H74z M85 35v32m12-32v32 M77 44h29 M77 55h29 M20 75h47"/>',
 garden:'<path d="M23 51h42v27H23z M27 51V40q0-14 16-14t16 14v11 M65 57l23-18 8 5-31 24 M95 39l7 10 M99 17 87 70m-16 3 33 8m-29-8-4 10m12-7-3 11m12-9-3 12m11-10-3 11"/>',
 recipe:'<path d="M28 22h46q12 0 15 10v52q-9-8-18-8H28z M37 34h33m-33 11h34m-34 12h24 M96 20q9-8 15 1 5 8-4 14l-11 8-2 18 M83 30v48"/>'
};
function icon(e,key,i,alt){
 const bg=['#e6ecdc','#fae8d4','#e7e7fa','#e3edf2'][i%4];
 return svg(e,'<rect x="2" y="2" width="124" height="94" rx="18" fill="'+bg+'"/><g stroke="#3b5570" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+art[key]+'</g>',alt,128,98);
}
const preventionArt=[['hands','Руки у крана','Мой руки с мылом'],['washFruit','Фрукты под водой','Промой фрукты и овощи водой'],['cough','Человек прикрывает нос салфеткой','Прикрой рот и нос при кашле']];
const healthyImages=[['vacuum','Ребёнок убирает пылесосом','Поддерживай чистоту'],['football','Ребёнок играет с мячом','Больше двигайся']];
const tileSet=(e,entries,solved,mark=false)=>e('div',{style:grid},...entries.map(([key,alt,meaning],i)=>e('figure',{style:box+';margin:0'},icon(e,key,i,alt),e('figcaption',{},solved?meaning:mark?'○ Моя привычка':'Правило: __________'))));
const starts=['Сочетай','Правильно','Соблюдай','Больше','Не заводи'];
const shuffled=['двигайся','работу и отдых','питайся','вредных привычек','чистоту'];
const res=[1,2,4,0,3];
const traffic=[
 ['pc','Компьютер',false],['racket','Ракетка и волан',true],['bath','Мыло, мочалка и шампунь',true],
 ['veg','Овощи',true],['ski','Лыжи и палки',true],['tv','Телевизор',false],
 ['burger','Бургер',false],['fruit','Фрукты и ягоды',true],['teeth','Зубная щётка и паста',true],
 ['ball','Футбольный мяч',true],['sweets','Торт и конфеты',false],['garden','Лейка и грабли',true]
];
function trafficArt(e,solved){
 return e('div',{style:grid,'aria-label':'Двенадцать рисунков для светофора здоровья'},...traffic.map(([key,alt,green],i)=>e('figure',{style:box+';margin:0'},icon(e,key,i,alt),e('figcaption',{},alt),e('span',{style:'display:inline-flex;align-items:center;justify-content:center;min-height:1.75rem;padding:.13rem .5rem;border-radius:1em;border:1px solid currentColor;'+(solved?(green?'background:#e2f4dc;color:#1b6026':'background:#f9e1d7;color:#9f2447'):'')},solved?(green?'Зелёный':'Красный'):'○'))));
}
const projectPlan=['Цель проекта','Форма работы','Этапы','Мои обязанности','Сроки','Форма результата','План книги'];
const projectExample=['Собрать несложные рецепты для семейной книги','В паре, если учитель разрешит','Найти → проверить с взрослым → записать → представить','Проверить продукты, оформить карточки','Неделя — пример, срок согласовать с учителем','Книга здорового питания','Завтрак, овощное блюдо, фруктовый десерт'];
export const worldWorkbook2025Part1Page69={...phase(69,'Умей предупреждать болезни',29,2,[
 {number:2,prompt:'Отметь галочкой, что приводит к инфекционной болезни.',items:['Сбой привычного режима дня','Неправильная осанка','Заражение болезнетворными вирусами или бактериями'],work:'Верный вариант — заражение болезнетворными вирусами или бактериями.',steps:['Осанка и режим могут влиять на самочувствие, но не вызывают инфекцию сами по себе.','В общем случае инфекции вызывают возбудители. В упражнении названы вирусы и бактерии.']},
 {number:3,prompt:'Объясни по трём картинкам, как защитить от инфекций себя и других. Закрась кружок у того, что ты действительно всегда делаешь.',work:'Мой руки с мылом, промывай фрукты и овощи, прикрывай рот и нос при кашле или чихании.',steps:['Мой руки с мылом после улицы и перед едой.','Фрукты и овощи промывай проточной водой, без мыла.','Для кашля или чихания возьми салфетку, а если её нет, прикройся сгибом локтя.','Не отмечай привычки за другого человека.'],illustration:e=>tileSet(e,preventionArt,false,true),workedIllustration:e=>tileSet(e,preventionArt,true)},
 {number:4,prompt:'Дополни определение аллергии с помощью учебника.',work:'Аллергия — особая реакция иммунной системы на вещество, обычно безвредное для большинства людей.',steps:['Такое вещество называется аллергеном.','Аллергия не передаётся от человека к человеку.'],illustration:e=>fields(e,1,'Место для определения аллергии')}
]),coverageNote:'Три сюжета сверены по датированному разбору; рисунки и подписи сделаны заново.'};
export const worldWorkbook2025Part1Page70={...phase(70,'Здоровый образ жизни',30,1,[
 {number:1,prompt:'Соедини пять начал и концов фраз так, чтобы получились правила здорового образа жизни.',work:'Чередуй работу и отдых, питайся разнообразно, поддерживай чистоту, больше двигайся, избегай вредных привычек.',steps:['Смотри, какую фразу можно прочитать целиком.','Проверь, что у каждого начала один конец и ни один конец не остался без пары.'],illustration:e=>table(e,['Начало','Окончание: проведи линии'],starts.map((s,i)=>[s,shuffled[i]]),'Два столбца для соединения'),workedIllustration:e=>table(e,['Начало','Подходящее окончание'],starts.map((s,i)=>[s,shuffled[res[i]]]),'Пять соответствий')},
 {number:2,prompt:'Определи, какие два правила выполняют дети на рисунках, и подпиши их.',work:'1 — поддерживай чистоту. 2 — больше двигайся.',steps:['На первой сцене ребёнок убирает комнату пылесосом.','На второй — играет в футбол, это один из способов активно двигаться.'],illustration:e=>tileSet(e,healthyImages,false),workedIllustration:e=>tileSet(e,healthyImages,true)},
 {number:3,prompt:'На следующей странице раскрась «светофор здоровья»: зелёным отметь то, что помогает здоровым привычкам, красным — то, с чем нужна умеренность.',work:'Сами 12 картинок и разбор находятся на странице 71.',steps:['Зелёный — то, что помогает заботиться о здоровье.','Красный здесь не всегда означает «нельзя»: экрану и сладостям важно отводить разумное место.']}
]),coverage:'source-verified',coverageNote:'В варианте 2025 проверены пять пар, две сцены и начало №3. На листе 70 инструкция прямо отсылает к полю рисунков на листе 71. Изображения собственные; конкретный печатный экземпляр не сверялся.'};
export const worldWorkbook2025Part1Page71={...phase(71,'Здоровый образ жизни',30,3,[
 {number:3,prompt:'Продолжи светофор со страницы 70: выбери зелёный или красный для каждого из 12 рисунков.',work:'Зелёный: спорт, гигиена, овощи, фрукты и работа в саду. Красный: компьютер, телевизор, бургер, торт и конфеты.',steps:['Зелёных кружков восемь: ракетка, средства для мытья, овощи, лыжи, фрукты и ягоды, зубная щётка и паста, мяч, садовые инструменты.','Красных кружков четыре: компьютер, телевизор, бургер, торт и конфеты (последние нарисованы в одной группе).','Это не запрет на еду или экраны: задача о разнообразном питании, паузах и умеренности.'],illustration:e=>trafficArt(e,false),workedIllustration:e=>trafficArt(e,true)}
]),continuationOf:{page:70,label:'К условию №3 на стр. 70'}};
export const worldWorkbook2025Part1Page72={...phase(72,'Школа кулинаров',null,1,[
 {number:1,unnumbered:true,displayNumber:'',sectionId:'project',prompt:'Начни проект «Школа кулинаров». Выберите, как будете работать, наметьте этапы, распределите обязанности и сроки. Подготовьте план будущей книги рецептов.',work:'Пример: в паре собрать простые рецепты, составить «Книгу здорового питания» и показать классу. Рецепт и самооценка — на продолжении проекта, стр. 73.',steps:['Определи цель работы и задания для каждого участника.','Придумай разделы книги, например завтраки, овощные блюда, десерты.','Перед приготовлением вымой руки и продукты. Нож, плиту и духовку используй только с разрешения и помощью взрослого. Укажи продукты, которые могут вызвать аллергию.','Запиши понятный срок и подготовь отдельные страницы с ингредиентами и ходом приготовления.'],illustration:e=>e('div',{},icon(e,'recipe',2,'Детская книга рецептов'),table(e,['Пункт плана','Моя запись'],projectPlan.map(n=>[n,'']),'План кулинарного проекта')),workedIllustration:e=>table(e,['Пункт плана','Пример'],projectPlan.map((n,i)=>[n,projectExample[i]]),'Пример плана, не обязательный вариант')}
]),lessonLabel:'Проект «Школа кулинаров»',sections:[{id:'project',title:'Проект',technicalNumbers:[1]}],...partial('В датированном разборе проект собран на стр. 72; сопоставимый указатель задаёт разворот 72–73. Здесь начальный план, без дублирования рецептов и самооценки со стр. 73.')};
export const worldWorkbook2025Part1Pages69to72={69:worldWorkbook2025Part1Page69,70:worldWorkbook2025Part1Page70,71:worldWorkbook2025Part1Page71,72:worldWorkbook2025Part1Page72};
