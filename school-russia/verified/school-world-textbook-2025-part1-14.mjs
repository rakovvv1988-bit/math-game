// Плешаков · Окружающий мир, учебник, ч. 1 · с. 14. Современная пагинация, не сверка печатного экземпляра 2025.
function people(e){
 const backgrounds=['#dae0c9','#efe2b9','#dce9ec','#f2d9cb','#e2dfed','#efd8bf'];
 const hues=['#a66e51','#da9a71','#e8b183','#83553c','#bf8159','#d79d6d'];
 const outfits=['#715c89','#538087','#a55159','#567ba2','#597e64','#b96b4a'];
 const heads=['M18 45q0-34 25-32 19 3 19 29-8-7-11-18-11 12-33 21z','M16 43q3-28 25-28 22 0 23 23-22-12-48 5z','M18 45q-4-26 15-30 30-10 33 26-9-17-20-17-12 15-28 21z','M18 40q4-26 24-25 16 1 22 23-13-15-46 2z'];
 const cards=backgrounds.map((c,i)=>'<g transform="translate('+((i%3)*93+8)+' '+(Math.floor(i/3)*86+8)+')"><rect width="83" height="77" rx="10" fill="'+c+'"/><path d="M7 72q4-22 34-22t35 22" fill="'+outfits[i]+'"/><circle cx="42" cy="38" r="20" fill="'+hues[i]+'"/><path d="'+heads[i%4]+'" fill="'+(i===2?'#563d35':'#343949')+'"/><path d="M35 42h1m11 0h1m-10 6q4 4 8 0" stroke="#483222" stroke-width="1.7" fill="none" stroke-linecap="round"/></g>').join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="290" height="180" viewBox="0 0 290 180"><rect width="290" height="180" rx="14" fill="#faf6ea"/>'+cards+'</svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Оригинальная мозаика разных людей, без привязки внешности к происхождению',style:'display:block;width:min(100%,32rem);margin:auto;height:auto;border-radius:1rem',width:290,height:180});
}
export const worldTextbook2025Part1Page14={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:14,volume:'world-textbook-1',
 title:'Общество',section:'Как устроен мир',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[
  {title:'Семья и народы',paragraphs:['В семье близкие люди помогают друг другу и делят повседневные заботы. Это одна из первых групп, с которыми связан человек.','В учебнике приводятся ориентиры: на Земле до четырёх тысяч народов, в России — представители более 190. У народов могут быть свои языки, сказки, песни, танцы и другие традиции. Внешность сама по себе не определяет, к какому народу относится человек.'],illustration:people},
  {title:'Государства на карте',paragraphs:['Политическая карта показывает страны и их границы. В учебнике говорится, что в мире около двухсот государств.']}
 ]
};
