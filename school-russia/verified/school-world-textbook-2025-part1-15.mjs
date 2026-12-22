// Плешаков · Окружающий мир, учебник, ч. 1 · с. 15. Современная пагинация, не сверка печатного экземпляра 2025.
function symbols(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="270" height="180" viewBox="0 0 270 180"><rect width="270" height="60" fill="#ffffff"/><rect y="60" width="270" height="60" fill="#1559aa"/><rect y="120" width="270" height="60" fill="#cb313b"/></svg>';
 return e('div',{'aria-label':'Флаг и герб России',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.8rem;margin:.75rem 0'},
   e('figure',{style:'display:grid;align-content:center;justify-items:center;margin:0;padding:.6rem;border:1px solid currentColor;border-radius:.75rem'},
     e('span',{style:'max-width:22em;text-align:center'},'Золотой двуглавый орёл на красном щите. На груди орла — малый щит с изображением всадника.'),
     e('figcaption',{},'Государственный герб России')),
   e('figure',{style:'display:grid;align-content:center;justify-items:center;margin:0;padding:.6rem;border:1px solid currentColor;border-radius:.75rem'},
     e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Горизонтальные полосы сверху вниз: белая, синяя, красная',width:135,height:90}),
     e('figcaption',{},'Государственный флаг России')));
}
export const worldTextbook2025Part1Page15={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:15,volume:'world-textbook-1',
 title:'Общество',section:'Как устроен мир',lesson:null,partial:true,readingOnly:true,tasks:[],
 introIllustration:symbols,introIllustrationBeforeText:true,
 reading:[
  {title:'Россия и её символы',paragraphs:[
   'У стран есть территория и границы. На карте можно найти их столицы. В России столица — Москва, государственный язык — русский. Глава государства — Президент Российской Федерации.',
   'Флаг, герб и гимн — государственные символы России. Гимн звучит на торжественных событиях. В словах Сергея Михалкова говорится о любви к Родине и единстве народов.',
   'Жить в обществе — значит уважать близких, традиции разных народов и государственные символы страны.'
  ]}
 ]
};
