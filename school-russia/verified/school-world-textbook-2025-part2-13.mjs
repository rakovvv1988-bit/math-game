// Плешаков · Окружающий мир, учебник, ч. 2 · с. 13. Современная пагинация, не сверка печатного экземпляра 2025.
function signs(e,cards){
 return e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...cards.map(([label,mark])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="86" height="82" viewBox="0 0 86 82">'+mark+'</svg>'),alt:'',width:86,height:82}),e('figcaption',{},label))));
}
const blue='<circle cx="43" cy="41" r="34" fill="#528eb6"/>';
const sq='<rect x="11" y="8" width="64" height="65" rx="4" fill="#528eb6"/>';
function walker(c){return '<circle cx="44" cy="24" r="4" fill="'+c+'"/><path d="M43 32l-2 14m-1-12-8 9m11-8 8 8m-10 3-9 13m9-13 9 13" fill="none" stroke="'+c+'" stroke-width="4" stroke-linecap="round"/>';}
const bike='<g fill="none" stroke="#f8fbf2" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="27" cy="53" r="10"/><circle cx="58" cy="53" r="10"/><path d="M27 53l10-17 10 17H27l15-11h11m5 11-7-22h-5m-8 5h-5"/></g>';
const bus='<rect x="22" y="18" width="42" height="38" rx="3" fill="#faf8ef"/><rect x="25" y="25" width="36" height="18" rx="3" fill="#344959"/><path d="M29 30h5m5 0h6m5 0h6" stroke="#faf8ef" stroke-width="3"/><circle cx="32" cy="45" r="3" fill="#344959"/><circle cx="54" cy="45" r="3" fill="#344959"/>';
function mandatory(e){return signs(e,[
 ['Движение прямо',blue+'<path d="M43 17L31 34h7v29h10V34h7z" fill="#f8fbf2"/>'],
 ['Движение направо',blue+'<path d="M25 64V41q0-12 12-12h14V21l17 14-17 14v-8H39q-3 0-3 5v18z" fill="#f8fbf2"/>'],
 ['Движение налево',blue+'<path d="M25 64V41q0-12 12-12h14V21l17 14-17 14v-8H39q-3 0-3 5v18z" fill="#f8fbf2" transform="translate(86 0) scale(-1 1)"/>'],
 ['Велосипедная дорожка',blue+bike],
 ['Велопешеходная дорожка с совмещённым движением',blue+'<g transform="translate(19 3) scale(.55)">'+walker('#f8fbf2')+'</g><g transform="translate(12 23) scale(.72)">'+bike+'</g>'],
 ['Пешеходная дорожка',blue+walker('#f8fbf2')]
]);}
function special(e){return signs(e,[
 ['Пешеходный переход',sq+'<path d="M43 13L69 65H17z" fill="#faf8ef"/><path d="M22 64h42m-35-6h28" stroke="#344959" stroke-width="2"/>'+walker('#344959')],
 ['Место остановки автобуса и (или) троллейбуса',sq+bus],
 ['Место остановки трамвая',sq+bus+'<path d="M43 25l-7-5 7-5 7 5z" fill="none" stroke="#344959" stroke-width="1.5"/>'],
 ['Пешеходная зона','<rect x="13" y="7" width="60" height="67" rx="2" fill="#faf8ef" stroke="#344959" stroke-width="2"/><text x="43" y="22" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#344959">ЗОНА</text><g transform="translate(19 17) scale(.56)">'+blue+walker('#f8fbf2')+'</g><text x="43" y="69" text-anchor="middle" font-family="system-ui,sans-serif" font-size="15" fill="#c95850">✱</text>']
]);}
export const worldTextbook2025Part2Page13={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:13,volume:'world-textbook-2',
 title:'Дорожные знаки',section:'Наша безопасность',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[
  {title:'Запрещающие знаки: продолжение',paragraphs:['Знак может запрещать въезд, обгон, остановку или другое действие. Многие запрещающие знаки имеют круглую форму и красную кайму, а на некоторых есть перечёркивающая линия.']},
  {title:'Предписывающие знаки',paragraphs:['Они указывают, в какую сторону разрешено двигаться и где отведено место пешеходам и велосипедистам.'],illustration:mandatory,illustrationBeforeText:true},
  {title:'Знаки особых предписаний',paragraphs:['С их помощью обозначают, например, пешеходный переход, пешеходную зону, автобусную или трамвайную остановку. Многие из этих знаков имеют синий фон.'],illustration:special,illustrationBeforeText:true}
 ]
};
