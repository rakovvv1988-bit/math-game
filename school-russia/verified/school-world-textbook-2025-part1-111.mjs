function tenFungi(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const sets=[
 ['#c5c6ac','#e4dfc9',0],['#7c739d','#b6a8c0',1],['#9b9873','#dedbc3',2],['#a77b54','#c9a17c',3],['#c8a05a','#e3c272',4],['#a8755a','#cd9b85',5],['#c3ab84','#d0baa0',6],['#926d4e','#d7c6a9',7],['#c8b99a','#92758c',8],['#786454','#c9baa1',9]
 ];
 return e('div',{'aria-label':'Десять учебных рисунков для названий, не для проверки съедобности',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(5.5rem,1fr));gap:.4rem;margin:.75rem 0'},...sets.map(([cap,under,i])=>{
 const shape=i===6?'<circle cx="60" cy="50" r="26" fill="'+cap+'"/><path d="M52 73h17l2 13H49z" fill="'+under+'"/>':'<path d="M54 46q1 23-11 38h34q-3-15-5-38z" fill="#ddcbb1"/><ellipse cx="60" cy="49" rx="37" ry="11" fill="'+under+'"/><path d="'+(i===4?'M25 42q25 4 36-8 15 10 34 7-5 20-35 22-24 0-35-21Z':'M23 45q7-26 37-30 27 3 38 28-29 14-75 2z')+'" fill="'+cap+'"/>'+(i===2?'<g fill="#e1dcc4"><circle cx="43" cy="33" r="3"/><circle cx="65" cy="24" r="3"/><circle cx="72" cy="33" r="3"/><circle cx="82" cy="40" r="3"/></g>':'')+(i===1?'<ellipse cx="61" cy="35" rx="15" ry="6" fill="#665982"/>':'');
 return e('figure',{style:'margin:0;text-align:center'},picture('Учебный образец '+(i+1),120,92,'<rect width="120" height="92" rx="12" fill="#e8ead9"/>'+shape),e('figcaption',{},String(i+1)));
 }));
}
const home='Домашняя работа на выбор';
export const worldTextbook2025Part1Page111={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:111,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Грибы: домашняя работа',
sections:[{id:'home',title:home,technicalNumbers:[1,2,3,4],choice:true}],
tasks:[
{number:1,section:home,sectionId:'home',prompt:'Добавь в словарик понятия: грибница, съедобные и несъедобные грибы.',work:['Грибница — сеть грибных нитей. Съедобным называют вид, который при правильном определении и подготовке пригоден в пищу. Несъедобные грибы в пищу не употребляют. Часть из них ядовита.'],steps:['Не применяй словарное определение для проверки реальной находки.']},
{number:2,section:home,sectionId:'home',prompt:'Назови грибы на десяти учебных рисунках. Если сомневаешься, сверь с атласом.',work:['1 — бледная поганка; 2 — в тематическом разборе сыроежка, в другом источнике паутинник фиолетовый: по одному схематичному цвету точный ответ не подтверждён; 3 — мухомор пантерный; 4 — кирпично-красный ложноопёнок; 5 — лисичка; 6 — желчный гриб.','7 — дождевик; 8 — белый гриб; 9 — шампиньон; 10 — подберёзовик.'],steps:['Проговаривай номера по порядку. Если № 2 спорный, покажи сравнение учителю, не делая выводов о найденных грибах.','Эти рисунки не годятся для определения съедобности. Не пробуй и не собирай дикие грибы самостоятельно.'],illustration:tenFungi},
{number:3,section:home,sectionId:'home',prompt:'Сделай из пластилина несколько моделей грибов из атласа. Передай различия их внешнего вида.',work:['Пример плана: выбери две иллюстрации; слепи общую форму, затем отличия шляпки и ножки. Подпиши модели по атласу; домашняя работа не требует реальных грибов.'],steps:['Сравни размеры только как пропорции модели. Не собирай грибы для образца.']},
{number:4,section:home,sectionId:'home',prompt:'Прочитай «Кому нужен мухомор» в книге «Великан на поляне». Оцени, хорошо ли хотел поступить Серёжа.',work:['Не стоит разрушать гриб только потому, что он не подходит человеку в пищу. У грибов есть роль в лесной экосистеме.'],steps:['Назови поступок героя и объясни, как можно было бы поступить бережно.']}]
};
