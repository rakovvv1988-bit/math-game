function waterTiles(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const bg=['#bda780','#d4e4e6','#c8bc95','#cededc','#e4dfc8','#dfbd97'];
 const arts=[
 '<circle cx="164" cy="39" r="22" fill="#8fb0a4"/><g fill="#cfe2d7"><circle cx="154" cy="31" r="4"/><circle cx="172" cy="37" r="4"/><circle cx="164" cy="49" r="4"/></g><path d="M33 21q44 79 126 36" fill="none" stroke="#eaece1" stroke-width="5"/>',
 '<path d="M28 66q17-57 96-45 47 7 72 39" fill="none" stroke="#7399a0" stroke-width="5"/><path d="M91 38q12-23 27-9 10-17 28-2 23 0 34 15H89z" fill="#a5bec7"/><g stroke="#7296a5" stroke-width="3"><path d="M45 79V61m13 14V54m9 15V58"/></g>',
 '<path d="M0 68q40-43 92-17 67-26 128 11v28H0z" fill="#6c8c75"/><g font-size="29"><text x="34" y="59">🌲</text><text x="92" y="56">🦌</text><text x="164" y="58">🍄</text></g><path d="M34 70h139m-10-5 10 5-10 5" fill="none" stroke="#e5e8d8" stroke-width="4"/>',
 '<path d="M0 66q54-9 88 1 43-6 69-49l63 42v30H0z" fill="#8da590"/><path d="M0 67q40-4 82 2 43-6 66-39-21 45-66 49H0z" fill="#91bdc9"/><g stroke="#7498a9" stroke-width="3"><path d="M74 16v31m16-33v27m21-26v31"/></g>',
 '<circle cx="26" cy="35" r="12" fill="#e6c77e"/><path d="M46 66q47-81 120-30l30 25" fill="none" stroke="#80a1a0" stroke-width="4"/><text x="100" y="60" font-size="38">🫎</text>',
 '<path d="M0 34h70v30H0z" fill="#95bac7"/><path d="M32 36q80 83 145 29l24-27m-9 6 9-6-2 10" fill="none" stroke="#eef0de" stroke-width="5"/>'];
 return e('div',{'aria-label':'Шесть деталей к заданию №6',style:'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.45rem;margin:.75rem 0'},...[1,4,2,5,3,6].map(n=>e('figure',{style:'margin:0;text-align:center'},picture('Деталь '+n,220,90,'<rect width="220" height="90" rx="10" fill="'+bg[n-1]+'"/>'+arts[n-1]),e('figcaption',{},String(n)))));
}
function animalCards(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const icons=['🦆','','🐸','','🦔','🐿'];
 const outline=['','<path d="M30 61q22-10 24-23-3-16 12-19l22 4-15 4q-3 21-26 36m2-4-10 18m23-17-1 16" fill="none" stroke="#778f95" stroke-width="5"/>','','<path d="M27 67q3-25 30-29l22 4 15 13-21 17-28 1z" fill="#96966d"/><circle cx="73" cy="44" r="4" fill="#5b654d"/><path d="M45 66 29 82m38-16 10 12" stroke="#89886b" stroke-width="7"/>','',''];
 return e('div',{'aria-label':'Шесть карточек с животными',style:'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.45rem;margin:.75rem 0'},...[1,3,5,2,4,6].map(n=>e('figure',{style:'margin:0;text-align:center'},picture('Карточка '+n,120,88,'<rect width="120" height="88" rx="11" fill="#e4ecdc"/>'+(icons[n-1]?'<text x="60" y="56" text-anchor="middle" font-size="37">'+icons[n-1]+'</text>':outline[n-1])),e('figcaption',{},String(n)))));
}
const review='Проверим себя';
export const worldTextbook2025Part1Page118={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:118,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,title:'Проверим себя: схемы и группы',first:7,
introParagraphs:['Продолжение №6 со с. 117. Рассмотри шесть деталей; разбор №6 находится на с. 117.'],
introIllustration:waterTiles,
reading:[{kind:'reading',paragraphs:['Варианты для №6: А) 1, 3, 5; Б) 1, 4, 6; В) 2, 3, 5; Г) 2, 4, 6.']}],
sections:[{id:'review',title:review,technicalNumbers:[7]}],
tasks:[{number:7,section:review,sectionId:'review',prompt:'Раздели изображённых животных на группы. Варианты, предложенные ребятами, на с. 119.',continuedOn:119,work:['В) Руслан: 1–2 птицы, 3–4 земноводные, 5–6 млекопитающие (звери).'],steps:['Утка и цапля имеют перья; лягушка и жаба — земноводные; ёж и белка — млекопитающие. «Животные» не подходит как третья отдельная группа: все шесть показанных организмов являются животными.'],illustration:animalCards}]
};
