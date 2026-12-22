// Плешаков · Окружающий мир, учебник, ч. 2 · с. 18. Современная пагинация, не сверка печатного экземпляра 2025.
function hazards(e){
 const tri='<path d="M43 7L78 72H8z" fill="#edcf72" stroke="#424850" stroke-width="5" stroke-linejoin="round"/>';
 const art=[
  ['Внимание: опасность','<path d="M43 29v23" stroke="#424850" stroke-width="6" stroke-linecap="round"/><circle cx="43" cy="61" r="3.5" fill="#424850"/>'],
  ['Опасность поражения электрическим током','<path d="M45 25L35 48h11l-2 17 10-25H44z" fill="#424850"/>'],
  ['Пожароопасно: легковоспламеняющиеся вещества','<path d="M43 26q9 9 5 17 6-1 8-7 12 23-8 28-22 5-23-15-1-8 8-14-2 9 4 11 5-8 6-20z" fill="#424850"/>'],
  ['Осторожно: скользко','<circle cx="38" cy="34" r="4" fill="#424850"/><path d="M37 40l12 9 5 12m-5-12-9 12m4-16-11-3-7 7m22 13q6 0 16 4" fill="none" stroke="#424850" stroke-width="3" stroke-linecap="round"/>']
 ];
 return e('div',{'aria-label':'Четыре предупреждающих знака безопасности',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([title,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="86" height="82" viewBox="0 0 86 82">'+tri+shape+'</svg>'),alt:'',width:86,height:82}),e('figcaption',{},title))));
}
function barriers(e){
 const art=[
  ['Участок с ремонтными работами','<path d="M0 74q60-22 135-3t75 4v33H0z" fill="#b9af91"/><path d="M25 92l45-17 63 17z" fill="#a99b83"/><path d="M113 47h57v33h-57z" fill="#a9b9ba" stroke="#789097" stroke-width="2"/>'],
  ['Участок, где могут падать сосульки','<path d="M0 81h210v27H0z" fill="#dbe8e9"/><rect x="76" y="12" width="102" height="70" fill="#bbc9c5" stroke="#819995" stroke-width="2"/><path d="M72 18h110m-104 0 5 20 7-20m13 0 5 17 7-17m28 0 5 21 5-21" fill="none" stroke="#789dad" stroke-width="2.5"/><path d="M25 80V22m28 58V31" stroke="#8b9b97" stroke-width="3"/>']
 ];
 return e('div',{'aria-label':'Два места, за сигнальную ленту заходить нельзя',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(8rem,1fr));gap:.6rem;margin:.75rem 0'},
   ...art.map(([label,back])=>{
    const dashed=Array.from({length:10},(_,i)=>'<path d="M'+(15+i*19)+' 74l7-7" stroke="#c96352" stroke-width="4"/>').join('');
    return e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
     e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="210" height="108" viewBox="0 0 210 108"><rect width="210" height="108" rx="12" fill="#eaf0e6"/>'+back+'<path d="M13 70h186" stroke="#fbf8ed" stroke-width="8"/>'+dashed+'</svg>'),alt:'',width:210,height:108}),e('figcaption',{},label));
   }));
}
export const worldTextbook2025Part2Page18={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:18,volume:'world-textbook-2',
 title:'Опасные места',section:'Наша безопасность',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[
  {kind:'rule',title:'Площадка и оборудование во дворе',paragraphs:[
   'Не становись рядом с движущимися качелями. Дождись, пока они остановятся, прежде чем подойти или слезть.',
   'Держись в стороне от подстанций и технических сооружений. Не открывай их двери, не играй рядом. Не наступай на люки и не пытайся их открывать. Замечай предупреждающие знаки.'
  ],illustration:hazards},
  {kind:'rule',title:'Сигнальная лента',paragraphs:['Полосатая лента ограждает опасные участки: например, места ремонта или участок под крышей, откуда может упасть лёд. Никогда не заходи за ленту и держись дальше от ограждения.'],illustration:barriers}
 ]
};
