// Плешаков · Окружающий мир, учебник, ч. 1 · с. 20. Современная пагинация, не сверка печатного экземпляра 2025.
function symbols(e){
 function figure(title,alt,shape){
   const svg='<svg xmlns="http://www.w3.org/2000/svg" width="160" height="112" viewBox="0 0 160 112"><rect width="160" height="112" rx="14" fill="#faf2dc"/>'+shape+'</svg>';
   return e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
     e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt,width:160,height:112}),e('figcaption',{},title));
 }
 return e('div',{'aria-label':'Детали гербов двух регионов',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.8rem;margin:.75rem 0'},
   figure('Татарстан: крылатый барс','Самостоятельная иллюстрация к гербу Татарстана: белый крылатый барс на фоне красного солнца','<circle cx="80" cy="56" r="37" fill="#bc4f49"/><path d="M56 69q7-22 19-16 7 3 19-1 4 0 5 4l8 4 9-10q4-6-2-9m-19 18-3 15 11 7m-24-19-3 17h-10m-9-11-8 9h-10m21-17-7-8-10 4 8 8m26-8q0-24 13-27-4 12 3 16-6 10-16 11z" fill="#fffdf3" stroke="#fffdf3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),
   figure('Краснодарский край: крепость','Самостоятельная иллюстрация к гербу Краснодарского края: детали золотой крепости на зелёном поле','<rect x="36" y="23" width="88" height="66" rx="11" fill="#487c61"/><path d="M51 79V54h5v-8h8v8h8v10h16V54h8v-8h8v8h5v25H51zm24 0V70a5 5 0 0110 0v9" fill="#f3cb69" fill-rule="evenodd"/>'));
}
export const worldTextbook2025Part1Page20={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:20,volume:'world-textbook-1',
 title:'Наша страна — Российская Федерация',section:'Как устроен мир',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[
  {title:'Республика Татарстан',paragraphs:['В российском перечне, которым пользуется учебник, приведены 24 республики. Одна из них — Татарстан в европейской части России. Его столица Казань стоит на Волге; городу больше тысячи лет. В учебнике приведены данные по сборнику Росстата 2021 года: татары составляли больше половины населения республики, следом по численности шли русские и чуваши.','На гербе Татарстана изображён белый крылатый барс на красном солнечном диске, вокруг него орнамент. В пояснении к гербу барса называют защитником детей и покровителем жителей. На гербе Краснодарского края изображена золотая крепость.'],illustration:symbols},
  {title:'Краснодарский край',paragraphs:['Край — ещё один вид региона. В учебнике названы девять краёв. Краснодарский край расположен на юге, его берега выходят к Азовскому и Чёрному морям. На севере больше равнин, на юге есть Кавказские горы. Административный центр — Краснодар на реке Кубани.']}
 ]
};
