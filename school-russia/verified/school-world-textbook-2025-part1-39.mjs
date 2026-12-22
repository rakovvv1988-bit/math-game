// Плешаков · Окружающий мир, учебник, ч. 1 · с. 39. Современная пагинация, не сверка печатного экземпляра 2025.
function skyPair(e){
 const art=[
  ['Малая Медведица','Полярная звезда на конце ручки малого ковша','<path d="M56 93L77 102 91 80 70 66 64 48 73 32 85 15M56 93L70 66" fill="none" stroke="#d6e5f1" stroke-width="1.5"/><g fill="#f3e7bc"><circle cx="56" cy="93" r="2.6"/><circle cx="77" cy="102" r="2.8"/><circle cx="91" cy="80" r="2.5"/><circle cx="70" cy="66" r="2.6"/><circle cx="64" cy="48" r="2.4"/><circle cx="73" cy="32" r="2.3"/><circle cx="85" cy="15" r="3.9"/></g><text x="95" y="20" fill="#ffefb6" font-size="9" font-family="system-ui,sans-serif">Полярная</text>'],
  ['Большой Пёс','Сириус на условной схеме Большого Пса','<path d="M44 97L74 79 87 53 99 30 134 52M74 79L66 104M87 53L111 82" fill="none" stroke="#d6e5f1" stroke-width="1.5"/><g fill="#f3e7bc"><circle cx="44" cy="97" r="2.8"/><circle cx="74" cy="79" r="2.5"/><circle cx="87" cy="53" r="2.3"/><circle cx="99" cy="30" r="5"/><circle cx="134" cy="52" r="2.7"/><circle cx="66" cy="104" r="3"/><circle cx="111" cy="82" r="3"/></g><text x="110" y="33" fill="#ffefb6" font-size="10" font-family="system-ui,sans-serif">Сириус</text>']
 ];
 return e('div',{'aria-label':'Две условные схемы созвездий',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.6rem;margin:.75rem 0'},
   ...art.map(([title,alt,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="172" height="118" viewBox="0 0 172 118"><rect width="172" height="118" rx="14" fill="#385679"/><g fill="#aebdcb"><circle cx="25" cy="30" r="1"/><circle cx="34" cy="62" r="1.3"/><circle cx="143" cy="79" r="1"/><circle cx="138" cy="29" r="1.2"/><circle cx="117" cy="94" r="1"/></g>'+shape+'</svg>'),alt,width:172,height:118}),e('figcaption',{},title))));
}
const practice='Работа с атласом';
export const worldTextbook2025Part1Page39={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:39,volume:'world-textbook-1',
 title:'Звёздное небо — Великая книга Природы',section:'Эта удивительная природа',lesson:null,partial:true,first:2,
 sections:[{id:'practice',title:practice,technicalNumbers:[2]}],
 tasks:[{number:2,section:practice,sectionId:'practice',
  prompt:'Открой в атласе-определителе раздел «Звёзды». Найди знакомые созвездия и скажи, какие видел сам. По атласу назови яркие звёзды в некоторых созвездиях и отметь, какие из них уже наблюдал.',
  work:['Примеры для сверки с атласом: Большой Пёс — Сириус, Телец — Альдебаран, Орион — Ригель и Бетельгейзе. В Малой Медведице удобно найти Полярную звезду.'],
  steps:['Сначала найди название созвездия, затем подпись звезды. После этого отдельно отметь, видел ли ты её сам или пока только узнал по атласу.']}
 ],
 afterTasks:[{after:2,kind:'reading',title:'Сокровища звёздного неба',
  text:'Астрономы делят небо на 88 участков — созвездий. Участок можно узнать по заметному рисунку из звёзд. В Малой Медведице семь звёзд образуют небольшой ковш; на конце его ручки находится Полярная звезда. Она расположена близко к северному полюсу неба и помогает найти север.',
  illustration:skyPair}]
};
