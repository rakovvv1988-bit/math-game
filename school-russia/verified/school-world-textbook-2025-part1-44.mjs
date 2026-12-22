// Плешаков · Окружающий мир, учебник, ч. 1 · с. 44. Современная пагинация, не сверка печатного экземпляра 2025.
function states(e){
 const data=[
  ['Вещество в твёрдом теле','Например, металл кастрюли',Array.from({length:35},(_,i)=>[21+(i%7)*11,22+Math.floor(i/7)*11]),'<path d="M37 99h60l-6 28H43zM32 100h70m-46-5h22m-44 12h-9m73 0h9" fill="#aab9bc" stroke="#68828f" stroke-width="2.7" stroke-linecap="round"/>'],
  ['Жидкость','Например, вода в стакане',[[21,34],[34,26],[47,34],[61,25],[75,30],[87,25],[99,36],[23,47],[36,42],[48,46],[60,39],[71,43],[85,40],[100,50],[23,61],[36,54],[47,59],[61,52],[72,56],[84,53],[97,63],[17,72],[29,68],[41,75],[56,67],[68,70],[80,68],[91,74],[102,76]],'<path d="M43 96h48l-4 30H47z" fill="#eaf4f5" stroke="#68828f" stroke-width="2.5"/><path d="M45 109h44l-2 17H47z" fill="#a0c8d3"/>'],
  ['Газ','Например, воздух в шарике',[[22,26],[43,46],[66,22],[94,40],[25,71],[72,66],[105,76]],'<path d="M67 129q-4 5 0 9m2-21-5 8h7z" fill="none" stroke="#be7a70" stroke-width="2"/><ellipse cx="67" cy="106" rx="18" ry="20" fill="#d89c92"/>']
 ];
 return e('div',{'aria-label':'Три модели расположения частиц',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...data.map(([title,subtitle,coords,object])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="130" height="140" viewBox="0 0 130 140"><rect width="130" height="140" rx="12" fill="#eaf2eb"/><rect x="11" y="12" width="107" height="70" rx="5" fill="#f3f5ef" stroke="#88a4a4"/>'+coords.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#83a6a6" stroke="#618584" stroke-width=".8"/>').join('')+object+'</svg>'),alt:'',width:130,height:140}),e('figcaption',{},e('strong',{},title),e('br',{}),subtitle))));
}
function molecules(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="340" height="104" viewBox="0 0 340 104"><rect width="340" height="104" rx="14" fill="#e9f2ee"/><g stroke="#75a0a9" stroke-width="2"><circle cx="80" cy="50" r="13" fill="#a9cacf"/><circle cx="65" cy="65" r="10" fill="#c1d9db"/><circle cx="96" cy="66" r="10" fill="#c1d9db"/><circle cx="219" cy="54" r="17" fill="#a9cacf"/><circle cx="201" cy="74" r="12" fill="#c1d9db"/><circle cx="238" cy="73" r="12" fill="#c1d9db"/><path d="M271 37l-38 10" fill="none"/></g><g fill="#4a687c" font-family="system-ui,sans-serif" font-size="12"><text x="169" y="20">Молекула</text><text x="271" y="35">Атом</text></g></svg>';
 return e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:.75rem 0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Модель молекулы из трёх соединённых атомов, один атом отмечен выноской',width:340,height:104,style:'width:min(100%,26rem);height:auto;display:block;margin:auto;border-radius:1rem'}),
   e('figcaption',{},'Условная модель молекулы'));
}
const discussion='Читаем и рассказываем';
export const worldTextbook2025Part1Page44={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:44,volume:'world-textbook-1',
 title:'Тела, вещества, частицы',section:'Эта удивительная природа',lesson:null,partial:true,first:1,
 introParagraphs:['Между частицами есть промежутки, а сами частицы постоянно движутся. В твёрдом веществе и жидкости они обычно близки друг к другу, но в жидкости легче перемещаются. В газе расстояния между частицами намного больше.',
  'Модель из точек или шариков помогает представить то, что глазом увидеть невозможно. Она условная, не показывает реальные размеры частиц.'],
 introIllustration:states,
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1],unnumbered:true}],
 tasks:[{number:1,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
  prompt:'Прочитай материал о Михаиле Ломоносове и используй его в небольшом рассказе о достижениях российской науки.',
  work:['Михаил Ломоносов (1711–1765) развивал представление о том, что вещества состоят из очень маленьких частиц. Он различал простые частицы и более сложные, которые образуются из них. Такие идеи помогали объяснять свойства веществ.'],
  steps:['Короткий рассказ можно начать с примера мокрой одежды. Вода постепенно испаряется, хотя глаз не видит отдельных частиц водяного пара. Затем скажи, как учёные пытались объяснить подобные наблюдения.']}
 ],
 afterTasks:[{after:1,kind:'reading',title:'Михаил Васильевич Ломоносов',
  text:'Ещё в древности учёные предполагали, что тела состоят из невидимых глазу частиц. Ломоносов развивал эту идею и различал более простые и сложные частицы. Современная модель показывает, что молекулы состоят из соединённых атомов. На следующей странице рассказ о таких частицах продолжается.',
  illustration:molecules}]
};
