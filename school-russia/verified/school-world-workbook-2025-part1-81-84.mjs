const phase=(page,title,lesson,first,tasks)=>({subject:'world',kind:'workbook',year:2025,editionYear:2025,part:1,page,title,lesson,lessonLabel:'§ '+lesson+'. '+title,section:'Справочные страницы',first,tasks});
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

const referenceNote='Структура подтверждена физическим экземпляром 2023 года. Точный лист тиража 2025 года отдельно не подтверждён.';
const draw={
 fry:'<defs><g id="f"><path d="M1 9q13-9 24-1l10-6v15l-10-6Q12 18 1 9Z" fill="#96b9b6"/><circle cx="7" cy="8" r="1" fill="#35525b"/></g></defs><use href="#f" x="14" y="24"/><use href="#f" x="65" y="25"/><use href="#f" x="35" y="46"/><use href="#f" x="77" y="62"/><use href="#f" x="13" y="68"/>',
 cubs:'<path d="M20 53l1-17 13 9q17-2 28 8l17 10-19 8-7 12H43l3-14H31l-4 13H18l3-15-8-10z M105 47l-2-12-10 7q-14 3-17 8l-24 10 20 9 5 12h8l-1-12h13l6 13h8l-2-20 8-11z" fill="#c47a50"/><path d="M45 55q12 4 17 10m21-12-14 10"/>',
 tadpoles:'<ellipse cx="35" cy="35" rx="9" ry="5" fill="#93a36a"/><path d="M42 35l23-9-6 10-17 3 M53 53q12-7 21-1 6 8-4 10-11 0-17-9l-17-1-13 9 m62 5q11-10 18-3 5 8-6 9L86 67l-11 12m14-4 5 10 9 2"/>',
 lizards:'<path d="M17 76l9-35 42-10 33 31-4 16z" fill="#bc9b91"/><path d="M22 72q17 7 28-4l14-17 8-4 9 6-5 8-17 10q-11 12 3 19m0-31 16 7m-22-3-7-8 M76 79q11-17 18-12l10 10-3 7 15 1m-21-9 4-8"/>',
 ducklings:'<defs><g id="d"><path d="M2 14q11-13 21-7l2-9q4-6 9-2 4 3 1 8l6 4-8 3-4 8H12z" fill="#e1ae6f"/><path d="M16 19l-1 9m7-9 2 9"/></g></defs><use href="#d" x="12" y="41"/><use href="#d" x="47" y="59"/><use href="#d" x="77" y="37"/>',
 caterpillar:'<path d="M16 75q18-40 92-47-10 43-92 47z" fill="#b9c488"/><path d="M37 68q26-7 51-24"/><g fill="#e1b863"><circle cx="33" cy="58" r="6"/><circle cx="44" cy="52" r="6"/><circle cx="55" cy="49" r="6"/><circle cx="66" cy="42" r="6"/><circle cx="77" cy="37" r="6"/><circle cx="88" cy="32" r="6"/></g>',
 beetle:'<ellipse cx="70" cy="59" rx="22" ry="25" fill="#a96c78"/><ellipse cx="66" cy="35" rx="12" ry="9" fill="#668c92"/><path d="M67 43l5 39 M57 30 47 20m23 10 9-12 M54 47l-17-7m13 15-17 4m18 4-13 15m48-31 17-11m-13 20 17 1m-17 9 14 12"/>',
 eagle:'<path d="M54 78Q40 51 53 33q11-12 23-5 10 5 12 13l-15 6-4 14q8 11 13 19L57 85z" fill="#8f7465"/><path d="M52 56q-6 13 9 24m1-39h6m12 0 9 4-6 6 M54 84l-9 6m25-10 6 9"/>',
 flamingo:'<path d="M74 56q-7-17-20-26-10-9-5-17 5-7 14 0l11 9-12 4 2-7-7-2q2 9 17 16l12 16q15-3 26 7-14 15-37 12l-8-5z" fill="#e7a5a9"/><path d="M85 67v24m10-25-10 13 11 12m-18 1h16"/>',
 tiger:'<path d="M20 56q-2-13 10-17 10-3 17 5l34-1q17 5 19 14l-2 20H90l-4-16-13 3-15-2-4 19h-8l-1-19-9 2-4 13h-8l3-15z" fill="#dd9c65"/><path d="M98 54q15 0 16-14l-5-9m-70 15 4 10m13-11 5 11m6-11 4 10m6-8 4 10m11-6 4 7m-72-9h8"/>',
 walrus:'<path d="M15 73q7-23 42-23l10-18q8-11 22-4 8 4 8 14l14 9-6 12-15 7-2 13H65l-10-6-21 8v-9l-13 3z" fill="#a78270"/><path d="M91 59l-1 22-8 6 2-24m15-3 3 18-8 7 0-22" fill="#f3deb0"/><circle cx="87" cy="42" r="2" fill="#353849"/>'
};
const tags48=['Мальки рыб','Лисята','Головастики','Молодые ящерицы','Утята','Гусеница'];
const tags49=['Жук-красотел','Беркут','Фламинго','Тигр','Морж'];
const tile=(e,keys,names)=>e('div',{style:grid,'aria-label':'Справочные карточки приложения'},...keys.map((key,i)=>e('figure',{style:box+';margin:0;border-style:dashed'},svg(e,'<rect x="2" y="2" width="124" height="96" rx="14" fill="#e9edd9"/><g stroke="#52605f" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+draw[key]+'</g>',names[i],128,100),e('figcaption',{},names[i]))));
const w=(p,title,pageRole,reading,extra={})=>({...phase(p,title,null,0,[]),first:null,lessonLabel:title,pageRole,readingOnly:true,reading,...extra,...partial(referenceNote)});
const topics83=[
 ['Первые страницы: природа, человек, общество, страна и экология','3–11'],['Проект о людях и самопроверка','12–14'],
 ['Звёзды, вещества, воздух, вода, почва','15–30'],['Растения и их охрана','31–39'],['Животные: группы, питание, развитие и охрана','40–51'],
 ['Грибы, проект о родном крае и самопроверка','52–56'],['Тело человека, чувства, кожа, скелет и мышцы','57–63']
];
const topics84=[
 ['Питание человека','64'],['Дыхание и движение крови','66'],['Профилактика заболеваний','68'],['Привычки для здоровья','70'],
 ['Кулинарный проект','72'],['Самопроверка','74'],['Словарик','75'],['Приложение','77'],['Научный дневник','Отдельный вкладыш']
];
export const worldWorkbook2025Part1Page81=w(81,'Приложение · карточки к стр. 48 и 49','appendix',[
 {title:'К странице 48',paragraphs:['Шесть карточек с примерами детёнышей и стадий развития животных.'],illustration:e=>tile(e,['fry','cubs','tadpoles','lizards','ducklings','caterpillar'],tags48)},
 {title:'К странице 49',paragraphs:['Пять карточек для задания о редких животных. Это вспомогательные рисунки, а не новый вопрос.'],illustration:e=>tile(e,['beetle','eagle','flamingo','tiger','walrus'],tags49)}
],{section:'Приложение',relatedPages:[48,49]});
export const worldWorkbook2025Part1Page82=w(82,'Приложение · оборот','appendix-reverse',[
 {title:'Оборот листа приложения',paragraphs:['Самостоятельного задания и новых карточек здесь нет.'] }
],{section:'Приложение',continuationOf:{page:81,label:'К карточкам на стр. 81'}});
export const worldWorkbook2025Part1Page83=w(83,'Содержание','contents',[
 {title:'Содержание · начало',paragraphs:['Справочный указатель по темам рабочей тетради. Номеров заданий на листе нет.'],illustration:e=>table(e,['Темы и материалы','Страницы'],topics83,'Краткое оглавление первой части')}
],{relatedPages:[3,12,15,31,40,52,57]});
export const worldWorkbook2025Part1Page84=w(84,'Содержание и сведения об издании','contents-colophon',[
 {title:'Конец оглавления',paragraphs:['У «Научного дневника» отдельная нумерация: это вкладыш, а не продолжение страниц тетради.'],illustration:e=>table(e,['Тема или раздел','Где найти'],topics84,'Заключительная часть оглавления')},
 {title:'Об издании',paragraphs:['А. А. Плешаков, «Окружающий мир». Рабочая тетрадь для 3 класса, часть 1. Серия «Школа России», издательство «Просвещение».','Для издания 2025 года в каталоге указан ISBN 978-5-09-120065-2 и объём 84 страницы. Выходные сведения экземпляра 2023 года здесь не выдаются за сведения тиража 2025.']}
],{continuationOf:{page:83,label:'К началу содержания на стр. 83'},relatedPages:[64,66,68,70,72,74,75,77]});
export const worldWorkbook2025Part1Pages81to84={81:worldWorkbook2025Part1Page81,82:worldWorkbook2025Part1Page82,83:worldWorkbook2025Part1Page83,84:worldWorkbook2025Part1Page84};
const ref=(p,t,n,c)=>({...checked(p,[],[mdk,book(p),book(84)],n,true),locators:[mdk,book(p),book(84)],sourceYears:[2023],sourceYearNotExact:true,referenceType:t,...(c?{continuationFromPage:c}:{})});
