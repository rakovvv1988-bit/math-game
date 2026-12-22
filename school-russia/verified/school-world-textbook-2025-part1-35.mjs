// Плешаков · Окружающий мир, учебник, ч. 1 · с. 35. Современная пагинация, не сверка печатного экземпляра 2025.
function choices(e,entries){
 return e('ol',{'aria-label':'Три предложенные схемы','style':'display:grid;gap:.45rem;padding:0;list-style:none;margin:.75rem 0'},
   ...entries.map(([letter,name,from,to])=>e('li',{style:'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.3rem;align-items:center;text-align:center'},
    e('strong',{style:'grid-column:1 / -1;text-align:left'},letter+') '+name),
    e('span',{style:'display:flex;justify-content:center;align-items:center;min-height:2em;border:1px solid currentColor;border-radius:.45rem;padding:.2em'},from+' →'),
    e('span',{style:'display:flex;justify-content:center;align-items:center;min-height:2em;border:1px solid currentColor;border-radius:.45rem;padding:.2em'},to))));
}
function previousChoices(e){return choices(e,[['А','Оля','неживое','живое'],['Б','Даша','растения','животные'],['В','Денис','природа','человек']]);}
function squirrel(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="510" height="170" viewBox="0 0 510 170"><rect width="510" height="170" rx="18" fill="#e1eadc"/><path d="M92 170Q158 112 146 0h35q15 114 66 137Q321 112 357 0h39q-53 122-72 170z" fill="#a58671"/><path d="M113 170Q167 111 157 6m168 164Q340 97 370 10" fill="none" stroke="#88735e" stroke-width="5"/><path d="M226 130q-46-10-47-51 1-27 21-45 21-11 38 6 13 14 2 40-9 22 12 38z" fill="#c38662" stroke="#986e57" stroke-width="3"/><path d="M214 135q-10-24 13-38l5-25 8-29 12 16 15-12 2 24q28 12 19 39-2 12-14 17l-2 21h-49z" fill="#d79c72" stroke="#9d7059" stroke-width="3"/><path d="M249 112q7-17 18-11m-14-2q3-12 13-13" fill="none" stroke="#9d7059" stroke-width="3" stroke-linecap="round"/><circle cx="266" cy="82" r="3" fill="#4a4244"/><circle cx="283" cy="96" r="3" fill="#4a4244"/><path d="M219 143q29 8 62-4" stroke="#865f4e" stroke-width="4" stroke-linecap="round"/></svg>';
 return e('div',{style:'display:grid;gap:.6rem;justify-items:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Белка сидит в развилке ствола дерева',width:510,height:170,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'}),
   choices(e,[['А','Витя','природа','человек'],['Б','Ира','растения','животные'],['В','Серёжа','неживое','живое']]));
}
const review='Проверим себя';
export const worldTextbook2025Part1Page35={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:35,volume:'world-textbook-1',
 title:'Проверим себя и оценим свои достижения',section:'Как устроен мир',lesson:null,partial:true,first:7,
 introParagraphs:['Продолжение №6 со страницы 34. Ниже три схемы к рисунку оленя. Выбери верную; разбор №6 находится на странице 34.'],
 introIllustration:previousChoices,
 sections:[{id:'review',title:review,technicalNumbers:[7]}],
 tasks:[{number:7,section:review,sectionId:'review',
  prompt:'Ребята показали схемами связь на картинке с белкой. Какая из схем подходит?',
  illustration:squirrel,
  work:['Б) Ира. Здесь показана связь растения и животного.'],
  steps:['Дерево — растение, а белка — животное. Дерево даёт белке место, где она может сидеть и прятаться; значит, подходит направление «растения → животные».']}
 ]
};
