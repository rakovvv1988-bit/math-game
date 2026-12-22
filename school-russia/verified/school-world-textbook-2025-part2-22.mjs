// Плешаков · Окружающий мир, учебник, ч. 2 · с. 22. Современная пагинация, не сверка печатного экземпляра 2025.
function fungi(e){
 const art=[
  ['Мухомор красный','#c47768','#ece5cd','single-dots'],
  ['Ложнодождевик','#bba484','#dbc8a7','balls'],
  ['Ложноопёнок кирпично-красный','#ba7c68','#e6ceaa','cluster'],
  ['Бледная поганка','#a5ab82','#eee9d6','single-skirt'],
  ['Ложноопёнок серно-жёлтый','#c0a463','#e1c994','cluster'],
  ['Мухомор пантерный','#9c795f','#eee9d6','single-dots']
 ];
 function drawings(cap,stem,shape){
   if(shape==='balls')return '<g fill="'+cap+'" stroke="#957f6c" stroke-width="2"><circle cx="33" cy="52" r="13"/><circle cx="54" cy="47" r="18"/><circle cx="68" cy="61" r="11"/></g><path d="M37 46q15-24 32 1-13 12-32-1z" fill="#655c59"/>';
   if(shape==='cluster')return '<path d="M30 72l-5-27m20 27-9-42m19 39 5-33m-6 28 16-14" stroke="'+stem+'" stroke-width="5" stroke-linecap="round"/><g fill="'+cap+'" stroke="#9c7d61" stroke-width="1.5"><ellipse cx="22" cy="42" rx="12" ry="7"/><ellipse cx="35" cy="28" rx="13" ry="8"/><ellipse cx="62" cy="35" rx="14" ry="8"/><ellipse cx="71" cy="47" rx="10" ry="7"/></g>';
   return '<path d="M40 69l3-36h10l4 36z" fill="'+stem+'" stroke="#aeac96" stroke-width="1.5"/><path d="M20 38q6-23 27-23 20 1 27 23z" fill="'+cap+'" stroke="#9c7d61" stroke-width="2"/><path d="M36 69q11-8 23 0" fill="#e1ddc2"/>'+(shape==='single-dots'?'<g fill="#f3ecd9"><circle cx="35" cy="27" r="2"/><circle cx="45" cy="22" r="2"/><circle cx="55" cy="29" r="2.6"/><circle cx="63" cy="34" r="1.7"/></g>':'<path d="M38 52l9-4 12 4-5 5H42z" fill="#f3ecd9"/>');
 }
 return e('div',{'aria-label':'Шесть схематичных грибов из учебника; не определитель съедобности',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([title,cap,stem,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="93" height="85" viewBox="0 0 93 85"><rect width="93" height="85" rx="12" fill="#eef2e7"/><path d="M11 70q38-8 71 0v7H11z" fill="#bacba8"/>'+drawings(cap,stem,shape)+'</svg>'),alt:'',width:93,height:85}),e('figcaption',{},title))));
}
export const worldTextbook2025Part2Page22={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:22,volume:'world-textbook-2',
 title:'Природа и наша безопасность',section:'Наша безопасность',lesson:null,partial:true,readingOnly:true,tasks:[],
 introIllustration:fungi,introIllustrationBeforeText:true,
 reading:[
  {title:'Продолжение рисунков со страницы 21',paragraphs:['На этом листе показаны грибы, которые сравнивают по атласу в задании со страницы 21. Рисунки учебные и не помогают надёжно определить, что можно есть.']},
  {kind:'rule',title:'Безопасность в лесу и на прогулке',paragraphs:[
   'Не бери в рот незнакомые ягоды, плоды или другие части растений.',
   'Незнакомые и сомнительные грибы не собирай и не пробуй. Съедобные и ядовитые грибы могут выглядеть похоже.'
  ]}
 ]
};
