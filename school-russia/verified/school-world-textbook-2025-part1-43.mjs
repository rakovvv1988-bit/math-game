// Плешаков · Окружающий мир, учебник, ч. 1 · с. 43. Современная пагинация, не сверка печатного экземпляра 2025.
function dissolution(e){
 const art=[
  ['В начале опыта','<rect x="38" y="52" width="17" height="13" rx="2" fill="#faf7e9" stroke="#bfd3d5"/>'],
  ['Во время перемешивания','<rect x="42" y="57" width="11" height="8" rx="2" fill="#f3f5e8" stroke="#bfd3d5"/><path d="M56 21L42 57" stroke="#7296a5" stroke-width="2.5"/><path d="M27 44q13-8 30 1m-15 4q10-2 17 2" fill="none" stroke="#e1eff0" stroke-width="2"/>'],
  ['После растворения','<path d="M27 44q13-3 31 0" fill="none" stroke="#e1eff0" stroke-width="2"/>']
 ];
 return e('div',{'aria-label':'Три этапа растворения сахара в воде',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([title,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="94" height="80" viewBox="0 0 94 80"><rect width="94" height="80" rx="12" fill="#f0f3e8"/><path d="M18 19h58l-7 45q-22 8-44 0z" fill="#f5fbfb" stroke="#6d8d9e" stroke-width="2"/><path d="M22 39q25-4 50 0l-4 25q-21 7-42 0z" fill="#a9ccd6"/>'+shape+'</svg>'),alt:'',width:94,height:80}),e('figcaption',{},title))));
}
const practice='Опыт с сахаром';
export const worldTextbook2025Part1Page43={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:43,volume:'world-textbook-1',
 title:'Тела, вещества, частицы',section:'Эта удивительная природа',lesson:null,partial:true,first:1,
 introParagraphs:['Тела состоят из веществ. Кусочек сахара и проволока — твёрдые тела. Вода — жидкость, а воздух — смесь газов, в том числе кислорода.',
  'Твёрдое тело сохраняет форму и объём при обычных условиях. Жидкость течёт и принимает форму сосуда, сохраняя свой объём. Газ заполняет доступное пространство.'],
 sections:[{id:'practice',title:practice,technicalNumbers:[1],unnumbered:true}],
 tasks:[{number:1,displayNumber:'',unnumbered:true,section:practice,sectionId:'practice',
  prompt:'Проследи, что происходит, когда кусочек сахара размешивают в воде. Через некоторое время кусочек уже не виден. Предложи объяснение и сверь его с текстом.',
  illustration:dissolution,
  work:['Сахар не исчез: он растворился. Его частицы разошлись в воде по всему стакану, хотя по отдельности мы их не видим. В учебном примере раствор остаётся сладким.'],
  steps:['Сравни воду в начале и в конце опыта. Сначала виден отдельный кусочек, потом его не видно. Это согласуется с предположением, что сахар распределился в воде. В школьных опытах растворы на вкус не пробуют.']}
 ],
 afterTasks:[{after:1,kind:'reading',text:'Отдельные частицы сахара настолько малы, что их не видит глаз. Растворение и перемешивание объясняются моделью вещества, состоящего из очень маленьких частиц. У разных веществ частицы могут отличаться.'}]
};
