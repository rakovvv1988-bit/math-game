// Плешаков · Окружающий мир, учебник, ч. 1 · с. 21. Современная пагинация, не сверка печатного экземпляра 2025.
function symbols(e){
 const art=[
  ['Сахалинская область','Парусник между вулканами', '<path d="M22 92l19-36 19 36m42 0 16-37 18 37" fill="#535868"/><path d="M78 48v32m-1-29 17 24H65zM63 83h33l-4 7H69z" fill="#f3bf64" stroke="#996f4c" stroke-width="2"/><path d="M31 96q10-6 20 0t20 0 20 0 20 0 20 0" fill="none" stroke="#679aad" stroke-width="3"/>'],
  ['Севастополь','Мемориальная колонна и звезда как мотивы городского герба','<path d="M37 89h47l-7-8H44zM50 82h20V46H53zM47 48h29l-10-9H54z" fill="#8895a4"/><path d="M101 34l5 13 14 1-11 9 4 14-12-8-12 8 4-14-11-9 14-1z" fill="#f1bc54"/><path d="M31 98q11-6 22 0t22 0 22 0 22 0" fill="none" stroke="#679aad" stroke-width="3"/>']
 ];
 return e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.8rem;margin:.75rem 0'},...art.map(([title,alt,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="112" viewBox="0 0 160 112"><rect width="160" height="112" rx="14" fill="#edf5ed"/>'+shape+'</svg>'),alt,width:160,height:112}),e('figcaption',{},title+' · детали герба'))));
}
export const worldTextbook2025Part1Page21={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:21,volume:'world-textbook-1',
 title:'Наша страна — Российская Федерация',section:'Как устроен мир',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[
  {title:'Краснодарский край и Сахалинская область',paragraphs:['На краснодарском гербе крепостная стена напоминает об истории края. На берегу Чёрного моря находятся Сочи, известный курорт, и Новороссийск, крупный морской порт. В учебнике отмечено, что среди жителей края много русских, а также армян.','Сахалинская область находится на Дальнем Востоке и целиком расположена на островах. Её административный центр — Южно-Сахалинск. Парусник и вулканы на областном гербе напоминают о географии и истории региона.'],illustration:symbols},
  {title:'Продолжение к следующей странице',paragraphs:['На Сахалине живут люди разных народов, среди них русские, корейцы и татары. Дальше учебник переходит от областей к городам федерального значения. Он приводит российскую классификацию и рассказывает о Севастополе.']}
 ]
};
