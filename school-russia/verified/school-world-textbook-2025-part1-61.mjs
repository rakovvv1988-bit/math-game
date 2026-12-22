// Плешаков · Окружающий мир, учебник, ч. 1 · с. 61. Современная пагинация, не сверка печатного экземпляра 2025.
function mountains(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="510" height="156" viewBox="0 0 510 156"><rect width="510" height="156" rx="18" fill="#dbeaf0"/><path d="M0 94l83-56 53 37 59-42 61 38 57-30 70 42 46-29 81 39v50H0z" fill="#98b9c9"/><path d="M35 69l48-31 45 32-37-15-9 10-13-7zm110 2 50-38 49 32-32-12-17 11-15-10zm124 2 44-32 58 34-41-17-15 12-13-10zm126 8 34-27 53 27-43-13-19 10-8-7z" fill="#f3f5ef"/><path d="M0 96q77-8 150-3t134-1q108-12 226 3v61H0z" fill="#84b4c9"/><path d="M0 107q70 12 137 2t148-1 225 6M16 130q81 11 158-2t180 2 137 1" fill="none" stroke="#bfdce3" stroke-width="2"/><path d="M57 110l41 2m25 21 51 3m126-20h35m65 27h53" stroke="#e0edf0" stroke-width="2" stroke-linecap="round"/></svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Горный пейзаж со снегом и водоёмом',width:510,height:156,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
}
const discussion='Вспомни и подумай';
export const worldTextbook2025Part1Page61={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:61,volume:'world-textbook-1',
 title:'Берегите воду!',section:'Эта удивительная природа',lesson:null,partial:true,first:1,
 introParagraphs:['Тема урока — зачем экономить воду, как защищают её от загрязнения и как изобразить источники загрязнения на модели.'],
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1,2],unnumbered:true}],
 tasks:[
  {number:1,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Как люди используют воду? Откуда она приходит в наш дом и куда уходит после использования?',
   work:['Воду используют для питья, приготовления пищи, мытья и разных работ. В городе вода обычно поступает из источника через водопровод после подготовки, а использованная уходит по канализации на очистку.'],
   steps:['У разных домов бывают разные системы. Для ответа нарисуй общий путь: источник → подготовка → дом → отвод и очистка.']},
  {number:2,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Объясни, почему нужно беречь воду.',
   work:['Много воды на Земле солёная, а доступной чистой пресной воды меньше. Она нужна живым существам, в быту и для производства.'],
   steps:['Беречь воду значит использовать её без лишнего расхода и не допускать попадания загрязнений в водоёмы.']}
 ],
 afterTasks:[{after:2,kind:'reading',title:'Почему воду нужно беречь',illustration:mountains,illustrationBeforeText:true,
  text:'Большая часть воды на Земле солёная. В учебнике приведены ориентиры, чтобы показать расход: 20–50 л на человека для разных бытовых нужд за день, около 1500 т воды для получения 1 т пшеницы. Это не норма питья и не универсальный расход. Водоёмы загрязняют неочищенные стоки предприятий, ферм и домов.'}]
};
