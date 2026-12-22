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
const projectTitle='Разнообразие природы родного края', selfTitle='Проверим себя и оценим свои достижения';
const shrooms=[
 ['Белый гриб','Учебный рисунок: коричневая шляпка и толстая светлая ножка.','<path d="M56 52q-9 22-4 38h36q4-22-8-38Z" fill="#eadaca" stroke="#998470" stroke-width="2"/><path d="M23 51q14-35 47-34 34 1 46 32-48 18-93 2Z" fill="#9d6949" stroke="#805139" stroke-width="2"/>'],
 ['Подосиновик','Учебный рисунок: рыжая шляпка и высокая ножка.','<path d="m60 44-4 46q14 6 27 0l-5-46Z" fill="#e2d4be" stroke="#988672" stroke-width="2"/><path d="M32 46q7-28 37-30 30 0 42 30-40 16-79 0Z" fill="#c77748" stroke="#a66041" stroke-width="2"/><path d="m64 61 6 3m6 11 5 2m-17 1 5 3" stroke="#8f7568" stroke-width="2"/>'],
 ['Сыроежка','Учебный рисунок: широкая шляпка и относительно ровная ножка.','<path d="M61 51 58 86q12 6 24 0l-4-36Z" fill="#e8dccb" stroke="#95816c" stroke-width="2"/><path d="M23 50q11-20 29-20l18 3 19-4q22 0 27 21-43 13-93 0Z" fill="#bd7379" stroke="#9c5e65" stroke-width="2"/>'],
 ['Подберёзовик','Учебный рисунок: бурая шляпка и удлинённая светлая ножка с тёмными штрихами.','<path d="M61 41 56 88q17 7 28-1l-6-48Z" fill="#efe2d0" stroke="#97816e" stroke-width="2"/><path d="M36 47q8-30 33-30 25 0 36 29-39 17-69 1Z" fill="#a17a5b" stroke="#826347" stroke-width="2"/><path d="m64 62 4 2m7 4 4 2m-14 3 5 3m5 5 4 2" stroke="#746052" stroke-width="2"/>']
];
function identifyFungi(e,solved){return e('div',{style:grid},...shrooms.map(([name,desc,art])=>e('div',{style:box},svg(e,'<rect width="140" height="106" rx="13" fill="#edf3e8"/>'+art,desc), e('strong',{},solved?name:'________'))));}
const categories=[['Съедобные',['Белый гриб','Опёнок осенний','Шампиньон обыкновенный']],['Несъедобные или ядовитые',['Бледная поганка','Ложноопёнок кирпично-красный','Желчный гриб']]];
const mushroomList=(e,solved)=>table(e,['Съедобные','Несъедобные или ядовитые'],Array.from({length:3},(_,i)=>[solved?categories[0][1][i]:'',solved?categories[1][1][i]:'']),'Не менее трёх примеров из каждой группы');
const region='https://ekosystems.cfuv.ru/wp-content/uploads/2025/06/12-138-146.pdf#page=2';
const planning=[
 ['Что изучаем','Лес «Лисьи горки» в новосибирском Академгородке.'],
 ['Форма работы','В группе, как договорились с учителем.'],
 ['Этапы','Выбрать место → свериться с источником → собрать материалы → сделать страницы книги.'],
 ['Мои обязанности','Подготовить рисунок хвойного и лиственного дерева и подписи к ним.'],
 ['Срок','По договорённости с классом, например неделя.'],
 ['Как оформим','Небольшая «Книга природы родного края».'],
 ['План книги','Карта или схема места, деревья и другие организмы, правила охраны, источники.'],
 ['План выступления','Показать место, сравнить сосну и берёзу, объяснить, что важно для сохранения леса.']
];
function plan(e,solved){return table(e,['Пункт плана','Запись'],planning.map(([x,v])=>[x,solved?v:'']),'План проекта');}
const forestArt='<rect width="285" height="148" rx="15" fill="#dcf0f3"/><circle cx="221" cy="33" r="15" fill="#f3ce77"/><path d="M0 114q66-44 133-13t152-6v53H0Z" fill="#a5c082"/><path d="M41 122V65m41 50V54m46 57V64" stroke="#765c48" stroke-width="4"/><path d="m23 88 18-45 19 45Zm40-4 19-50 19 50Zm48 8 17-45 18 45Z" fill="#6d9d7d"/><path d="M184 126V51m45 74V66" stroke="#f8f2de" stroke-width="8"/><path d="m183 77 5-2m-7 12 4 1m-4 14 6 1m39-17 7 2m-7 14 6-1" stroke="#6b6d59" stroke-width="2"/><path d="M179 67q-20-4-16-16-12-10 5-18 18-15 33 4 15 18-2 26Z" fill="#98bb75"/><path d="M222 79q-18-8-12-19-2-12 15-15 16-8 22 9 10 16-10 25Z" fill="#9abc79"/>';
const flowerPage=(e)=>svg(e,forestArt,'Авторская схема новосибирского леса: сосны и берёзы.',285,148);
const materialFields=(e)=>e('div',{},flowerPage(e),table(e,['Что подготовить','Пример или место для записи'],[
 ['Материалы','Краткий текст о лесе, схема или свои фотографии, подписи к рисункам.'],
 ['Источники',e('a',{href:region,target:'_blank',rel:'noopener noreferrer'},'Публикация о «Лисьих горках»')],
 ['Самооценка','Что я сделал сам? Что оказалось сложным? Какая помощь понадобилась?'],
 ['Благодарность','Запиши, кому и за что хочешь сказать спасибо.']
 ],'Материалы проекта и самооценка'));
function score(e,example=false){
 const rows=Array.from({length:example?2:10},(_,i)=>[String(i+1),example?(i===0?'Б':'А'):'○',example?'Б':'○',example?(i===0?'+':'−'):'']);
 return table(e,['№','Мой ответ','По ключу','Итог'],rows,example?'Условный пример сравнения, не ключ':'Пустая таблица для самопроверки');
}
export const worldWorkbook2025Part1Page53={
 ...phase(53,'В царстве грибов',22,3,[
 {number:3,prompt:'Приведи минимум по три названия съедобных и несъедобных грибов. Можно пользоваться атласом «От земли до неба».',
  items:['Заполняй учебные категории по названиям; не проверяй их на найденных грибах.'],
  work:'Съедобные примеры: белый гриб, опёнок осенний, шампиньон обыкновенный. Несъедобные или ядовитые: бледная поганка, ложноопёнок кирпично-красный, желчный гриб.',
  steps:['«Несъедобный» не означает всегда «смертельно ядовитый». Например, бледная поганка опасно ядовита, а желчный гриб относят к несъедобным.','Учебный список не помогает решить, можно ли съесть найденный гриб. Незнакомые грибы не пробуют.'],
  illustration:e=>mushroomList(e,false),workedIllustration:e=>mushroomList(e,true)},
 {number:4,prompt:'Узнай грибы на четырёх изображениях и подпиши их названия.',
  items:['В бумажной тетради даны фотографии. На этом листе — иллюстрации для учебного сравнения, не для определения съедобности в лесу.'],
  work:'Слева направо, сверху вниз на этих карточках: белый гриб (боровик), подосиновик, сыроежка, подберёзовик.',
  steps:['Вспомни, как на учебных примерах меняются форма шляпки и вид ножки. Сравни рисунки с фотографиями своего пособия.','Один цвет шляпки не определяет вид и тем более съедобность. Не используй эти картинки для отбора грибов в пищу.'],
  illustration:e=>identifyFungi(e,false),workedIllustration:e=>identifyFungi(e,true),
  ...partial('Подтверждены четыре названия и порядок в параллельной версии. Точные исходные фотографии 2025 года не подтверждены.')}
 ]),
 ...partial('Номера 3–4 есть, четыре фотографии №4 заменены собственными рисунками.')
};
export const worldWorkbook2025Part1Page54={
 ...phase(54,projectTitle,null,1,[
 {number:1,unnumbered:true,displayNumber:'',sectionId:'project',prompt:'Спланируй проект о природе своего края.',
  items:['Определи цель, форму и этапы работы; запиши свои обязанности и договорённый срок.','Продумай, как оформить «Книгу природы родного края», что включить в книгу и о чём рассказать на её презентации.','Материалы и самооценка относятся к тому же проекту на развороте.'],
  work:'Пример для Новосибирска: создать небольшую книгу о лесе «Лисьи горки» в Академгородке. Показать сосну, берёзу и осину, добавить рисунки и объяснить, как сохранить лес во время прогулок.',
  steps:['Выберите одно место, чтобы задача была выполнимой. В научном описании «Лисьих горок» названы сосна обыкновенная, берёза повислая и пушистая, осина.','В группе договоритесь, кто ищет сведения, кто рисует, кто собирает книгу и кто представляет результат.','После выполнения покажите один интересный факт со ссылкой, назовите, что сделали сами, и поблагодарите помогавших. Это образец плана, не утверждение, что экскурсия состоялась.'],
  illustration:e=>plan(e,false),workedIllustration:e=>e('div',{},flowerPage(e),plan(e,true))}
 ]),
 lessonLabel:'Проект',sections:[{id:'project',title:'Проект',technicalNumbers:[1]}],
 ...partial('Проект подтверждён для разворота 54–55. Здесь план; точная печатная граница отдельных полей не подтверждена.')
};
export const worldWorkbook2025Part1Page55={
 ...phase(55,projectTitle,null,undefined,[]),
 lessonLabel:'Продолжение проекта',readingOnly:true,continuationOf:{page:54,label:'К плану проекта на стр. 54'},
 reading:[{title:'Материалы и итоги проекта',
 paragraphs:['Это продолжение разворота, а не новое задание. Добавь к «Книге природы родного края» записи, рисунки или свои фотографии и подпиши источники.',
 'После презентации оцени свой вклад: что удалось сделать самому, что было трудным, как помогли одноклассники или взрослые. Напиши, кого благодаришь.',
 'Пример ниже показывает структуру записи. Свои наблюдения не заменяй предположениями: если вы не ходили на экскурсию, так и укажи.'],
 illustration:materialFields}],
 ...partial('Разворот подтверждён; материалы и итоги выделены отдельно для удобства. Расположение каждого поля в печатной версии не сверено.')
};
export const worldWorkbook2025Part1Page56={
 ...phase(56,selfTitle,null,1,[
 {number:1,unnumbered:true,displayNumber:'',sectionId:'self',prompt:'Выполни самопроверку по разделу «Эта удивительная природа».',
  items:['Открой одноимённый блок своего учебника и отметь выбранные ответы в колонке «Мой ответ».','Затем сравни их с разделом для самопроверки. Поставь «+» там, где совпало, и «−» там, где не совпало. Посчитай число верных ответов.'],
  work:'Если в первой строке выбран ответ Б и в ключе стоит Б, запиши «+». Если во второй строке твой ответ А, а в ключе Б, запиши «−». В этом условном примере верен один ответ.',
  steps:['Сначала реши сам, только потом открывай ключ.','Сверяй количество вопросов и цвета кружков со своим учебником. Здесь пустой образец таблицы, а не ключ и не точная копия печатного листа.'],
  illustration:e=>e('div',{},score(e,false),e('p',{},'Верных ответов: ______')),
  workedIllustration:e=>score(e,true),
  ...partial('Тема подтверждена; номера и цвета из связанного печатного учебника 2025 не подтверждены.')}
 ]),
 lessonLabel:'Самопроверка',sections:[{id:'self',title:'Самопроверка',technicalNumbers:[1]}],
 ...partial('Точный разворот учебника и ключ не сверены. Таблица из 10 строк служит образцом, а не ответами.')
};
export const worldWorkbook2025Part1Pages53to56={53:worldWorkbook2025Part1Page53,54:worldWorkbook2025Part1Page54,55:worldWorkbook2025Part1Page55,56:worldWorkbook2025Part1Page56};
