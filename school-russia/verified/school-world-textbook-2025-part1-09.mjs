// Плешаков · Окружающий мир, учебник, ч. 1 · с. 9.
// Модель по указателю изданий, включающему 2025; печатный экземпляр 2025 не подтверждён.
const verifySelf='Проверь себя';
const homework='Задания для домашней работы (на выбор)';
const definitions=[
 ['Организм','Отдельное живое существо: например, берёза, щука или бактерия.'],
 ['Биология','Наука о живых существах.'],
 ['Царство','Одна из больших групп, на которые учёные делят живые организмы.'],
 ['Бактерии','Очень маленькие одноклеточные организмы. Отдельную бактерию обычно можно рассмотреть только под микроскопом.'],
 ['Природное сообщество','Разные организмы, которые живут в одном месте и связаны друг с другом.']
];
const instruments=[
 ['Весы','масса','<path d="M37 9v35m-23-27h46m-23 27h-13 26m-32-26L8 38h20zm38 0L46 38h20z" fill="#e1c699" stroke="#674d36" stroke-width="2.4"/>'],
 ['Термометр','температура','<rect x="30" y="6" width="13" height="37" rx="6" fill="#fffdf7" stroke="#69899b" stroke-width="2"/><circle cx="36.5" cy="47" r="8" fill="#d55b5b"/><path d="M36.5 18V46m10-30h5m-5 8h5m-5 8h5" stroke="#a34546" stroke-width="2.4" stroke-linecap="round"/>'],
 ['Секундомер','длительность','<path d="M37 8v8m-7-8h14m10 11 5-6" fill="none" stroke="#436b80" stroke-width="3"/><circle cx="37" cy="35" r="18" fill="#f3fbff" stroke="#436b80" stroke-width="2.7"/><path d="M37 35l8-10m-8-4v3m14 11h-3m-11 13v-3m-13-10h3" stroke="#70969b" stroke-width="2" stroke-linecap="round"/>'],
 ['Часы','время','<circle cx="37" cy="31" r="23" fill="#e6c997" stroke="#9e6841" stroke-width="2.7"/><circle cx="37" cy="31" r="17" fill="#fffaf0"/><path d="M37 19v12l10 5m-10-19v1m14 13h-2m-12 14v-2m-14-12h2" stroke="#506980" stroke-width="2.4" stroke-linecap="round"/>'],
 ['Линейка','длина','<g transform="rotate(-19 37 31)"><rect x="9" y="21" width="57" height="17" rx="3" fill="#f1ca7c" stroke="#9c653b" stroke-width="2"/><path d="M17 22v8m8-8v5m8-5v8m8-8v5m8-5v8m8-8v5" stroke="#805537" stroke-width="1.6"/></g>'],
 ['Рулетка','длина','<path d="M43 32H20l-8 9h39" fill="none" stroke="#edb34e" stroke-width="7" stroke-linejoin="round"/><rect x="39" y="13" width="23" height="30" rx="7" fill="#6a8292" stroke="#3b5f70" stroke-width="2"/><circle cx="51" cy="27" r="6" fill="#bed4d5"/>']
];
function instrumentCards(e){
 return e('div',{'aria-label':'Шесть измерительных приборов',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.5rem 0'},
   ...instruments.map(([name,quantity,shape])=>e('figure',{style:'display:grid;justify-items:center;margin:0;padding:.3rem .4rem;border:1px solid currentColor;border-radius:.65rem'},
    e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="74" height="60" viewBox="0 0 74 60"><rect x="0" y="0" width="74" height="60" rx="10" fill="#f2f7f6"/>'+shape+'</svg>'),alt:'',width:'74',height:'60'}),
    e('figcaption',{'aria-label':name+': '+quantity,style:'text-align:center'},name))));
}
export const worldTextbook2025Part1Page09={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:9,volume:'world-textbook-1',
 title:'Природа',lesson:1,lessonLabel:'§ 1. Природа',section:'Как устроен мир',first:1,
 partial:true,
 introParagraphs:['В опыте с магнитом можно проверить, какие материалы к нему притягиваются.','Во время наблюдений и опытов часто нужно измерять. Для этого используют разные приборы и инструменты.'],
 introIllustration:instrumentCards,
 sections:[{id:'review',title:verifySelf,technicalNumbers:[1,2,3,4,5]},
           {id:'homework',title:homework,choice:true,technicalNumbers:[6,7]}],
 afterTasks:[{after:5,kind:'summary',text:'Природа разнообразна и необходима людям. В этом уроке выделены царства растений, животных, грибов и бактерий. Для изучения природы применяют наблюдения, опыты и измерения.'}],
 tasks:[
  {number:1,section:verifySelf,sectionId:'review',prompt:'Объясни, что значит разделить природные объекты на группы и зачем это делают.',
   work:['Классифицировать — значит распределить объекты по группам с учётом общих признаков. Это помогает сравнивать их и замечать сходства и различия.'],
   steps:['Например, воробей и сосна относятся к живой природе, камень — к неживой. Среди живых сосну и воробья можно разделить ещё раз: на растения и животных.']},
  {number:2,section:verifySelf,sectionId:'review',prompt:'Назови царства живой природы, о которых говорится в уроке.',
   work:['В этом уроке названы растения, животные, грибы и бактерии.'],
   steps:['Берёза относится к растениям, воробей — к животным, подберёзовик — к грибам. Бактерии намного мельче этих организмов. Вирусы в перечень этого урока не входят.']},
  {number:3,section:verifySelf,sectionId:'review',prompt:'Приведи примеры природных сообществ своего края.',
   work:['Для Новосибирской области подойдут лес, степной луг и сообщество Чановских озёр.'],
   steps:['Например, в озёрном сообществе есть водные растения, рыбы и птицы. Для другого региона можешь назвать свой лес, луг, озеро или болото.']},
  {number:4,section:verifySelf,sectionId:'review',prompt:'Объясни, в чём ценность природы для человека.',
   work:['Природа даёт нам воду, воздух, пищу и материалы для жизни. Она также даёт место для отдыха и возможность узнавать новое.'],
   steps:['Для дыхания нужен кислород из воздуха. Древесину используют для изготовления мебели, а на прогулке по лесу можно отдохнуть и заметить много интересного.']},
  {number:5,section:verifySelf,sectionId:'review',prompt:'Перечисли основные способы изучения природы в этом уроке.',
   work:['Наблюдение, опыт, измерение.'],
   steps:['Наблюдение: смотри, как утром меняется тень, не вмешиваясь. Опыт: передвинь фонарик и сравни тени. Измерение: найди длину тени линейкой и запиши её в сантиметрах.']},
  {number:6,displayNumber:'1',section:homework,sectionId:'homework',prompt:'Запиши пять слов из списка в словарик и объясни их устно.',
   items:['Организмы, биология, царства, бактерии, природные сообщества.'],
   work:definitions.map(([a,b])=>a+': '+b),
   steps:['Можешь не заучивать определения дословно. Объясни своими словами, а к одному определению добавь знакомый пример.']},
  {number:7,displayNumber:'2',section:homework,sectionId:'homework',prompt:'В книге «Зелёные страницы» найди главу о грибах. Прочитай рассказ «Не растения и не животные» и объясни, почему грибы выделили в отдельное царство.',
   work:['Грибы не создают питательные вещества из воды и углекислого газа с помощью света, как зелёные растения. Они поглощают готовые вещества из среды. У них также другое строение, поэтому грибы выделяют в самостоятельное царство.'],
   steps:['Похожее место обитания ещё не делает гриб растением. Сравни способы питания: зелёное растение использует свет, гриб получает готовую пищу из окружающей среды.']}
 ]};
