// Плешаков · Окружающий мир, учебник, ч. 1 · с. 64. Современная пагинация, не сверка печатного экземпляра 2025.
function meters(e){
 return e('div',{'aria-label':'Два примера водосчётчиков: холодный и горячий',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...[['Счётчик холодной воды','#699fbb','00002'],['Счётчик горячей воды','#bd7e69','00005']].map(([label,ink,digits])=>{
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="172" height="120" viewBox="0 0 172 120"><rect width="172" height="120" rx="14" fill="#eef2ea"/><path d="M12 52h148v17H12z" fill="#c1c5ba" stroke="#969e97" stroke-width="2"/><circle cx="87" cy="61" r="44" fill="#f3f5ec" stroke="'+ink+'" stroke-width="6"/><rect x="51" y="46" width="58" height="18" rx="3" fill="#e1e9e3" stroke="#96a5a4"/><text x="74" y="59" font-family="monospace" font-size="12" text-anchor="middle" fill="#4a5764">'+digits+'</text><text x="116" y="54" font-family="system-ui,sans-serif" font-size="8" fill="#657685">м³</text><circle cx="97" cy="79" r="10" fill="#dbe7e2" stroke="#8ca1a9"/><path d="M97 79l1-8" stroke="'+ink+'" stroke-width="2.5" stroke-linecap="round"/></svg>';
    return e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
     e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'',width:172,height:120}),e('figcaption',{},label));
   }));
}
const discussion='Подумай';
export const worldTextbook2025Part1Page64={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:64,volume:'world-textbook-1',
 title:'Берегите воду!',section:'Эта удивительная природа',lesson:null,partial:true,first:1,
 introParagraphs:['Не расходуйте воду напрасно!'],
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1],unnumbered:true}],
 tasks:[{number:1,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
  prompt:'Предположи, сколько воды за сутки вытечет из неплотно закрытого крана, если струйка примерно со спичку. Сверь ответ со страницами самопроверки.',
  work:['В этом примере учебника — около 500 л за сутки. У конкретного крана потери могут отличаться: они зависят от того, сколько воды вытекает в минуту.'],
  steps:['Даже небольшая струйка за много часов даёт большой суммарный объём. Можно сравнить учебную оценку с 500 литровыми бутылками, не оставляя кран открытым для проверки.']}
 ],
 afterTasks:[{after:1,kind:'reading',text:'Закрывай кран, если вода больше не нужна, и не делай струю сильнее, чем необходимо. Если кран подтекает, скажи взрослому.'},
  {after:1,kind:'reading',text:'Водосчётчик показывает, сколько воды использовано. На рисунке учебника у счётчика холодной воды есть синяя маркировка, у горячей — красная. Расход узнают по разнице показаний. Эти данные используют для учёта и расчёта оплаты.',illustration:meters}]
};
