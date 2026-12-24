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

const booklet=p=>top+'page-1-'+p;
const shortEditionNote='Справочные листы 2023 года показывают структуру, но лист этого тиража 2025 года отдельно не подтверждён.';
const pb=(page,title,extra)=>({...phase(page,title,null,0,[]),first:null,lessonLabel:title,readingOnly:true,...extra});
const rows10=Array.from({length:10},(_,i)=>[String(i+1),'','','']);
const reviewKey=Array.from('АГВВАВГБДВ');
function score(e,example=false){return e('div',{},table(e,['№ задания','Мой ответ','Ключ учебника','Верно?'],example?reviewKey.map((letter,i)=>[String(i+1),'',letter,'']):rows10,example?'Ключ к заданиям 1–10. Ответ ученика и результат сравнения остаются личными.':'Лист для десяти собственных ответов'),e('p',{},'Всего правильных: ______ .'),e('div',{style:'display:flex;gap:.45rem;flex-wrap:wrap','aria-label':'Самооценка'},...['Всё получается','Немного повторю','Нужна помощь'].map(a=>e('span',{style:box},'○ '+a))));}
const glossaryLines=(e,n)=>e('div',{'aria-label':'Линованный лист словарика','data-non-exercise':'glossary'},fields(e,n,'Строки словарика'));
function salad(e){
 return svg(e,'<rect x="2" y="2" width="172" height="100" rx="18" fill="#ecf1da"/><ellipse cx="88" cy="59" rx="62" ry="28" fill="#d2e8de" stroke="#54796d" stroke-width="2"/><g stroke="#80614b" stroke-width="2"><circle cx="65" cy="55" r="13" fill="#ef9268"/><circle cx="102" cy="53" r="12" fill="#e29e5f"/><circle cx="78" cy="70" r="8" fill="#cfa56b"/><circle cx="117" cy="65" r="9" fill="#cf894f"/><path d="M75 41q15-24 30-7-6 14-30 7z M42 62q0-19 18-21-3 17-18 21z M104 68q15 15 27 3-10-11-27-3z" fill="#8fbc6f" stroke="#5b7a4d"/></g>', 'Пример блюда для конкурса: салат из яблока и моркови',176,104);
}
export const worldWorkbook2025Part1Page73={...phase(73,'Школа кулинаров · продолжение',null,1,[
 {number:1,unnumbered:true,displayNumber:'',sectionId:'project',prompt:'Продолжи проект со страницы 72. Запиши рецепт блюда для выступления на конкурсе. Оцени, что ты сделал сам и что давалось трудно. Поблагодари тех, кто помог.',work:'Пример рецепта: салат «Яблоко и морковь». Для одной или двух порций: яблоко, морковь и две ложки натурального йогурта, если он подходит всем, кто будет пробовать.',steps:['Вымой руки, морковь и яблоко. Вместе со взрослым натри морковь, убери семечки яблока и нарежь его.','Смешай и добавь йогурт. В карточке укажи, что в блюде есть молочный продукт.','Пример самооценки: я сам составил список продуктов и оформил рецепт; натереть морковь помог взрослый.','Пример благодарности: спасибо за помощь с продуктами и за совет, как лучше показать рецепт одноклассникам.'],illustration:e=>e('div',{},e('h4',{},'Рецепт для «Конкурса кулинаров»'),fields(e,6,'Название, продукты и приготовление'),e('h4',{},'Оценка моей работы'),fields(e,4,'Что удалось и кто помог'),e('h4',{},'Благодарность'),fields(e,2,'Кому и за что спасибо')),workedIllustration:salad}
]),lessonLabel:'Проект «Школа кулинаров»',sections:[{id:'project',title:'Продолжение проекта',technicalNumbers:[1]}],continuationOf:{page:72,label:'К плану проекта на стр. 72'}};
export const worldWorkbook2025Part1Page74={...phase(74,'Проверим себя и оценим свои достижения',null,1,[
 {number:1,unnumbered:true,displayNumber:'',sectionId:'review',prompt:'Открой учебник, часть 1, на страницах 150–153 и выполни десять заданий самопроверки. Запиши буквы, сверь их со страницами ответов и поставь «+» или «−». Подсчитай верные и выбери знак оценки.',work:'Для заданий со стр. 150–153: 1 — А, 2 — Г, 3 — В, 4 — В, 5 — А, 6 — В, 7 — Г, 8 — Б, 9 — Д, 10 — В. Если твой ответ совпал, поставь «+», иначе «−».',steps:['Сначала реши сам и заполни столбец «Мой ответ».','Затем перенеси правильные варианты со страниц самопроверки в своём издании учебника.','Посчитай знаки «+». Для выбора знака оценки пользуйся шкалой в своём учебнике.'],illustration:e=>score(e,false),workedIllustration:e=>score(e,true)}
]),lessonLabel:'Самопроверка раздела',sections:[{id:'review',title:'Самопроверка',technicalNumbers:[1]}],...partial('Ключ из десяти букв совпадает с решениями по учебнику на стр. 150–153 и таблицей редакции 2023–2026. В указателе рабочей тетради за 2025 отдельного листа 74 нет; оформление знаков в конкретном экземпляре не проверено.')};
export const worldWorkbook2025Part1Page75={...pb(75,'Словарик',{section:'Справочные страницы',pageRole:'glossary',reading:[{title:'Словарик',paragraphs:['Это место для записей к указанию «Запиши в словарик» из учебника. Номеров заданий на листе нет.'],illustration:e=>glossaryLines(e,20)}]}),...partial(shortEditionNote)};
export const worldWorkbook2025Part1Page76={...pb(76,'Словарик · продолжение',{section:'Справочные страницы',pageRole:'glossary',continuationOf:{page:75,label:'К началу словарика на стр. 75'},reading:[{title:'Продолжение словарика',paragraphs:['Линованный лист для дальнейших записей. Новых заданий нет.'],illustration:e=>glossaryLines(e,24)}]}),...partial(shortEditionNote)};
export const worldWorkbook2025Part1Pages73to76={73:worldWorkbook2025Part1Page73,74:worldWorkbook2025Part1Page74,75:worldWorkbook2025Part1Page75,76:worldWorkbook2025Part1Page76};
