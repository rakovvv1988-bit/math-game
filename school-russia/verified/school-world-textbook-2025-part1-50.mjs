// Плешаков · Окружающий мир, учебник, ч. 1 · с. 50. Современная пагинация, не сверка печатного экземпляра 2025.
function airComposition(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="510" height="152" viewBox="0 0 510 152"><rect width="510" height="152" rx="17" fill="#eef5f2"/><circle cx="145" cy="76" r="58" fill="#81aebf"/><path d="M145 76V18A58 58 0 0 1 201.65 63.53Z" fill="#93b9a2"/><path d="M145 76L201.65 63.53A58 58 0 0 1 202 67Z" fill="#d2a57a"/><path d="M145 76V18m0 58 56.65-12.47m-56.65 12.47L202 67" stroke="#eef5f2" stroke-width="1"/><g font-family="system-ui,sans-serif" font-size="15" fill="#354a5b"><circle cx="246" cy="44" r="6" fill="#81aebf"/><text x="260" y="49">Азот — около 78%</text><circle cx="246" cy="76" r="6" fill="#93b9a2"/><text x="260" y="81">Кислород — около 21%</text><circle cx="246" cy="108" r="6" fill="#d2a57a"/><text x="260" y="113">Другие газы — около 1%</text><text x="260" y="132" font-size="12">В том числе аргон и немного углекислого газа</text></g></svg>';
 return e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:.75rem 0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Состав сухого воздуха: азот около 78 процентов, кислород около 21, прочие газы около 1, в том числе аргон и малая доля углекислого газа',width:510,height:152,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'}),
   e('figcaption',{},'Приблизительный состав сухого воздуха.'));
}
const discussion='Вспомни и подумай';
const practice='Свойства воздуха';
export const worldTextbook2025Part1Page50={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:50,volume:'world-textbook-1',
 title:'Воздух и его охрана',section:'Эта удивительная природа',lesson:null,partial:true,first:1,
 introParagraphs:['Тема урока — состав и свойства воздуха, причины его загрязнения и способы защиты. Свойства узнаём по наблюдениям и опытам.'],
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1,2],unnumbered:true},{id:'practice',title:practice,technicalNumbers:[3,4]}],
 tasks:[
  {number:1,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Как показать, что вокруг есть воздух? Для чего он нужен людям, животным и растениям?',
   work:['Чувствуется движение воздуха, когда машешь бумажным веером. Если надуть шарик, он увеличится, потому что внутри появился воздух.'],
   steps:['Люди, животные и растения используют кислород для дыхания. Растения также поглощают углекислый газ из воздуха для образования питательных веществ на свету.']},
  {number:2,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Прочитай схему состава воздуха. Какие газы на ней показаны? Какого больше всего?',
   illustration:airComposition,
   work:['Больше всего азота. На схеме также отмечены кислород и небольшая доля других газов, включая углекислый газ.'],
   steps:['Азот и кислород занимают почти весь круг. Тонкий сектор объединяет несколько газов, а не только углекислый.']},
  {number:3,displayNumber:'1',section:practice,sectionId:'practice',
   prompt:'Воздух прозрачный или непрозрачный? Сравни, видишь ли ты предметы через воздух и через книгу.',
   work:['Воздух в обычных условиях прозрачен: через него предметы видны. Книга непрозрачна и закрывает то, что за ней.'],
   steps:['Запиши наблюдение, а затем вывод о прозрачности.']},
  {number:4,displayNumber:'2',section:practice,sectionId:'practice',
   prompt:'Есть ли у воздуха цвет? Сравни его с окружающими цветными предметами.',
   work:['Воздух в комнате кажется бесцветным. У предметов видны разные цвета, но сами эти цвета не принадлежат воздуху.'],
   steps:['Запиши в тетрадь простой вывод: в обычных условиях воздух бесцветен.']}
 ],
 afterTasks:[
  {after:1,kind:'reading',title:'Состав воздуха',text:'Воздух — смесь нескольких газов. Их доли можно сравнить по схеме ниже.'},
  {after:2,kind:'reading',text:'При дыхании люди и животные используют кислород и выделяют углекислый газ. Дальше проверь свойства воздуха и запиши наблюдения в рабочую тетрадь.'}
 ]
};
