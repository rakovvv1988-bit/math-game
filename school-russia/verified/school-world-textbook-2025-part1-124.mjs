function pavlov(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 return picture('Оригинальный условный портрет Ивана Петровича Павлова, 1849–1936.',600,180,'<rect width="600" height="180" rx="20" fill="#e8e9d8"/><path d="M157 175q13-49 61-52 60-7 89 52z" fill="#66706b"/><ellipse cx="227" cy="66" rx="42" ry="49" fill="#d4ae8f"/><path d="M183 64q-3-22 8-36 4-15 31-15 33 0 43 23l1 28-13-15-4-19-27 4-19 9-8 12z" fill="#9d9c90"/><path d="M184 80l12 28 31 39 25-32 19-36-20 11-11-8-13 9-11-9-13 9z" fill="#a9a69a"/><path d="M196 68q10-8 21-4m14 2q17-7 24 4" fill="none" stroke="#5b5349" stroke-width="3"/><g fill="#45574e" font-family="system-ui,sans-serif"><text x="322" y="77" font-size="21">И. П. Павлов</text><text x="322" y="107" font-size="17">1849–1936</text></g>');
}
const review='Проверь себя', home='Домашняя работа на выбор';
export const worldTextbook2025Part1Page124={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:124,volume:'world-textbook-1',section:'Мы и наше здоровье',lesson:null,partial:true,first:1,title:'Павлов и системы органов',
introParagraphs:['Иван Петрович Павлов (1849–1936) — российский физиолог. Нобелевскую премию 1904 года он получил за исследования физиологии пищеварения. В Санкт-Петербурге работает Институт физиологии имени И. П. Павлова.'],
introIllustration:pavlov,
sections:[{id:'review',title:review,technicalNumbers:[1,2,3,4]},{id:'home',title:home,technicalNumbers:[5,6],choice:true}],
tasks:[
{number:1,section:review,sectionId:'review',prompt:'Назови несколько органов человека.',work:['Сердце, лёгкие, желудок, печень, головной мозг.'],steps:['Для одного органа объясни, что он делает.']},
{number:2,section:review,sectionId:'review',prompt:'Объясни, что такое система органов, и приведи примеры.',work:['Это несколько органов, согласованно выполняющих общую работу. Примеры: пищеварительная, кровеносная и нервная системы.'],steps:['Назови органы хотя бы в одной системе: например, сердце и сосуды составляют основную часть кровеносной.']},
{number:3,section:review,sectionId:'review',prompt:'Какая система координирует работу организма?',work:['Нервная система.'],steps:['Головной мозг, спинной мозг и нервы участвуют в передаче и обработке сигналов.']},
{number:4,section:review,sectionId:'review',prompt:'Какие системы обеспечивают переваривание пищи и движение крови?',work:['Пищеварительная система — переваривание; кровеносная — движение крови.'],steps:['Не путай функцию пищеварения с дыханием или переносом веществ кровью.']},
{number:5,displayNumber:'1',section:home,sectionId:'home',prompt:'Запиши в словарик выражение «система органов».',work:['Система органов — группа органов, связанных общей работой.'],steps:['Добавь короткий пример из урока.']},
{number:6,displayNumber:'2',section:home,sectionId:'home',prompt:'По схеме или модели покажи головной и спинной мозг, сердце, лёгкие, желудок и другие внутренние органы. Попроси взрослого сверить.',work:['Головной мозг — в черепе, спинной — в позвоночном канале, лёгкие и сердце — в грудной клетке, желудок — в верхней части живота, преимущественно слева.'],steps:['Помни, что правая сторона на рисунке перед тобой может быть левой стороной изображённого человека.']}],
afterTasks:[{after:4,kind:'summary',text:'Органы человека согласованно работают в системах. Например, пищеварительная, кровеносная и нервная системы выполняют разную общую работу.'}]
};
