// Плешаков · Окружающий мир, учебник, ч. 1 · с. 27. Современная пагинация, не сверка печатного экземпляра 2025.
function imageOf(e,alt,shape,w=510,h=144){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="15" fill="#eef5ea"/>'+shape+'</svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
}
function landscape(e){return imageOf(e,'Пейзаж к заданию со страницы 26: лес, поляна, солнце, птица, заяц, человек и дерево.',
 '<rect x="0" y="0" width="510" height="144" rx="15" fill="#deedf3"/><circle cx="337" cy="33" r="20" fill="#f3cf86"/><path d="M0 94L57 61 118 88 168 65 235 96 320 65 411 100 510 69V144H0z" fill="#9eb89d"/><path d="M0 114q94-20 174 1t157-4 179 3v30H0z" fill="#bcce8c"/><path d="M82 42q11-10 22 0 11-10 22 0" fill="none" stroke="#54647a" stroke-width="3"/><path d="M423 69v56" stroke="#7b684d" stroke-width="6"/><path d="M400 80q-13-25 16-28 19-16 31 8 15 18-3 31-31 13-44-11z" fill="#739462"/><circle cx="309" cy="89" r="7" fill="#815e55"/><path d="M309 97v17m-11-9 11-5 10 5m-10 9-9 13m9-13 9 13" fill="none" stroke="#425b67" stroke-width="4" stroke-linecap="round"/><path d="M163 129q-9-13-1-18l-3-12q5-7 9 10 6-10 10-6l-4 10q5 5 1 11 12-1 16 6z" fill="#e1dfca" stroke="#887b65" stroke-width="2"/>');}
function environments(e){return imageOf(e,'Схема: слева дерево, справа заяц. Вокруг каждого два контура; внешние контуры частично пересекаются.',
 '<ellipse cx="187" cy="72" rx="153" ry="53" fill="#cfe4c8" fill-opacity=".54" stroke="#638c69" stroke-width="2"/><ellipse cx="323" cy="72" rx="153" ry="53" fill="#e5d7a5" fill-opacity=".48" stroke="#638c69" stroke-width="2"/><ellipse cx="164" cy="72" rx="66" ry="38" fill="none" stroke="#638c69" stroke-width="2"/><ellipse cx="346" cy="72" rx="66" ry="38" fill="none" stroke="#638c69" stroke-width="2"/><path d="M164 64v37" stroke="#7e6a51" stroke-width="5"/><path d="M146 68q-10-12 0-23 4-12 19-12 19 1 21 18 10 16-7 24-19 8-33-7z" fill="#78a16e"/><path d="M333 90q-7-13 2-23l-5-16q2-9 9 11 8-16 12-12 2 4-5 16 12 4 9 15 15-1 22 11z" fill="#c7c7c1" stroke="#747779" stroke-width="2"/><circle cx="350" cy="71" r="1.7" fill="#625b62"/>');}
const review='Проверь себя';
const homework='Задания для домашней работы (на выбор)';
export const worldTextbook2025Part1Page27={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:27,volume:'world-textbook-1',
 title:'Что такое экология',section:'Как устроен мир',lesson:null,partial:true,first:1,
 introParagraphs:['Продолжение №2 со страницы 26: сравните в классе модели, которые показывают связь живых существ со средой, и выберите самые понятные.'],
 introIllustration:landscape,
 sections:[{id:'review',title:review,technicalNumbers:[1,2,3,4]},{id:'homework',title:homework,choice:true,technicalNumbers:[5,6]}],
 afterTasks:[{after:4,kind:'summary',illustration:environments,illustrationBeforeText:true,text:'Окружающая среда включает то, с чем живое существо связано. Экологи изучают, как живые существа и их среда влияют друг на друга.'}],
 tasks:[
  {number:1,section:review,sectionId:'review',prompt:'Объясни, что такое окружающая среда, и опиши её для дерева и зайца на схеме.',
   work:['Окружающая среда — всё вокруг, с чем связано живое существо. Для дерева это, например, свет, почва, вода и насекомые. Для зайца — воздух, вода, растения для питания и укрытия, другие животные.'],
   steps:['У дерева и зайца есть общие условия, например воздух и вода, но не все связи одинаковы. Это показывает пересечение внешних контуров.']},
  {number:2,section:review,sectionId:'review',prompt:'Какие связи исследует экология?',
   work:['Экология изучает связи живых существ между собой и с окружающей средой.'],
   steps:['Пример: эколог выясняет, как изменение количества воды сказывается на растениях и животных в конкретной местности.']},
  {number:3,section:review,sectionId:'review',prompt:'Как экология помогает людям?',
   work:['Она помогает понимать последствия наших действий, беречь виды и места их жизни.'],
   steps:['Если известно, какие животные зависят от водоёма, легче выбрать способ его очистки, который им меньше навредит.']},
  {number:4,section:review,sectionId:'review',prompt:'Как представить экологические связи в виде модели?',
   work:['Нарисуй объекты или напиши их названия и соедини стрелками. У каждой стрелки должен быть понятный смысл.'],
   steps:['Например, можно показать, что гусеница ест листья, а птица — гусеницу. Договорись, что в твоей схеме стрелка направлена от пищи к тому, кто ею питается.']},
  {number:5,displayNumber:'1',section:homework,sectionId:'homework',prompt:'Добавь в словарик термин «окружающая среда».',
   work:['Окружающая среда — совокупность условий и объектов вокруг организма, с которыми он связан.'],
   steps:['Например, для рыбы важны вода, температура и другие обитатели водоёма.']},
  {number:6,displayNumber:'2',section:homework,sectionId:'homework',prompt:'Найди в библиотеке книгу по экологии, прочитай выбранную книгу и подготовь по ней короткое дополнение к уроку.',
   work:['Для выбора подойдёт «Великан на поляне, или Первые уроки экологической этики». После чтения назови книгу и автора, выбери пример из прочитанного и объясни, как он связан с экологией.'],
   steps:['План: что произошло в книге, кого это затронуло и что человек мог бы сделать, чтобы не навредить природе. Не пересказывай всю книгу.']}
 ]
};
