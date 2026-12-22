function fourPlaces(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const cards=[
 ['В Подмосковье','<rect width="180" height="96" fill="#d4e5e3"/><path d="M0 50q28-28 68-14 40-30 112 18v42H0z" fill="#7fa57d"/><path d="M70 53q50 3 110 43H0q15-24 70-43" fill="#99c6d1"/>'],
 ['В Крыму','<rect width="180" height="96" fill="#d2e7ec"/><path d="M14 68l24-32 19 4 25-32 21 24 31 12 23 25z" fill="#b0bba9"/><path d="M0 68q78-9 180 0v28H0z" fill="#8fbfcf"/><path d="M65 39l17-28 25 24-16-10-12 8z" fill="#e1dfce"/>'],
 ['В Приэльбрусье','<rect width="180" height="96" fill="#dae9e6"/><path d="M0 89 46 26l39 58L131 21l49 63v12H0z" fill="#81978c"/><path d="M97 66l34-45 19 24-19-6-15 12zM28 52l18-26 20 29-19-7z" fill="#eee9dc"/><path d="M37 96 87 76l50 20z" fill="#c6bdab"/>'],
 ['На Камчатке','<rect width="180" height="96" fill="#d6e5e3"/><path d="M0 82l38-39 21 18 42-49 57 43 22 17v24H0z" fill="#96a28b"/><path d="M63 95q40-57 83-47l-28 48z" fill="#c1b899"/><path d="M93 75q-8-13 9-22 8-7 0-22m33 31q9-10-2-22-7-8 4-18" fill="none" stroke="#f1efdf" stroke-width="8" stroke-linecap="round"/>']
 ];
 return e('div',{'aria-label':'Четыре природных пейзажа',style:'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;margin:.75rem 0'},...cards.map(([name,art])=>e('figure',{style:'text-align:center;margin:0'},picture(name,180,96,art),e('figcaption',{},name))));
}
const project='Проект';
export const worldTextbook2025Part1Page113={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:113,volume:'world-textbook-1',section:'Проектные задания',lesson:null,partial:true,first:1,title:'Проект «Разнообразие природы родного края»',companionPage:112,
introParagraphs:['Изучите природу своего края. Для определения видов поможет атлас «От земли до неба» и другие книги или проверенные краеведческие источники.'],
introIllustration:fourPlaces,
sections:[{id:'project',title:project,unnumbered:true,technicalNumbers:[1,2,3,4]}],
tasks:[
{number:1,displayNumber:'',unnumbered:true,section:project,sectionId:'project',prompt:'Сформулируйте цель, выберите индивидуальную или совместную работу, распределите обязанности, определите этапы и сроки.',work:['Пример цели: узнать, какие растения, грибы и животные встречаются на двух безопасных участках рядом со школой. Команда может разделить наблюдения, проверку названий и оформление.'],steps:['После согласования участков и сопровождающих запишите сроки наблюдения, подготовки книги и представления результата.']},
{number:2,displayNumber:'',unnumbered:true,section:project,sectionId:'project',prompt:'Проведите со взрослыми наблюдения. Ведите дневник объектов, делайте фото или рисунки и проверяйте сведения по источникам.',work:['Шаблон записи: дата, тип места, замеченные признаки, предполагаемое название и источник проверки. Если вид не определён, укажите, что название предварительное.'],steps:['Не тревожь животных, не срывай и не пробуй неизвестные растения и грибы. Если предполагается публикация, не раскрывай частные адреса и точные места нахождения редких видов.']},
{number:3,displayNumber:'',unnumbered:true,section:project,sectionId:'project',prompt:'Подготовьте «Книгу природы родного края». Общий план продумайте заранее, за основу можно взять строение атласа.',work:['Пример плана: место исследования; растения; грибы; животные; короткие выводы. Внутри — собственный рисунок или фото, наблюдение и источник названия.'],steps:['Отличай, что видел сам, от того, что узнал в книге. Дай каждому объекту краткую карточку.']},
{number:4,displayNumber:'',unnumbered:true,section:project,sectionId:'project',prompt:'Представьте материал на классной конференции. Обсудите результат с помощниками и гостями.',work:['План выступления: вопрос → что и где наблюдали → два примера → что удивило → чему ещё надо научиться.'],steps:['Оцените работу вместе с учителем: понятна ли цель, можно ли проверить подписи, чего не хватало для уверенного вывода.']}]
};
