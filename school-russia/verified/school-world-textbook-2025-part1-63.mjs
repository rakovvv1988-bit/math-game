// Плешаков · Окружающий мир, учебник, ч. 1 · с. 63. Галерея разворота, не сверка печатного экземпляра 2025.
function scenes(e,kind){
 const info=kind==='pond'?['Водоём и лес на берегу','<path d="M0 78q55-23 117-11t100-7 125 15v55H0z" fill="#9abcc3"/><path d="M0 72q49-39 97-25 43-28 92-10 45-18 83 11 32-16 70 11v17q-69 1-133-1T0 87z" fill="#91ab89"/><path d="M0 102q40-22 98 3t97 25H0zM342 99q-39-22-99 4t-68 27h167z" fill="#95ad8a"/><path d="M33 87l-7-13m14 11 1-18m10 24 6-14m251 13 3-16m6 22 7-16m2 18 12-10" stroke="#718f74" stroke-width="2"/><path d="M106 84q31 5 54 1m11 19 32 0m-65 13h49m41-32 19 2" fill="none" stroke="#c7dce0" stroke-width="2"/>']:
 ['Правая часть схемы: дома, предприятие, ферма и мусор рядом с рекой','<path d="M0 97q81-58 155-28 81 31 123-28 25-35 64-27v56q-54-12-85 29-34 34-109 13-65-21-148 6z" fill="#88b4c6"/><path d="M19 54V24h61v30zm6-35h50l-5 5H30z" fill="#c6a889" stroke="#a58271" stroke-width="1.7"/><path d="M30 33h11m7 0h11m8 0h8M30 44h11m7 0h11m8 0h8" stroke="#f0ead4" stroke-width="4"/><path d="M141 66V40h41v26h-41zm4-29V15h8v23m17 0V10h7v29" fill="#ad9d90" stroke="#847f7e" stroke-width="1.8"/><path d="M180 64q7 2 17 10" fill="none" stroke="#777e74" stroke-width="3"/><path d="M221 101l20-29 20 29z" fill="#d0aa72" stroke="#9e8976" stroke-width="2"/><path d="M43 112l22-13 25 12v15H43z" fill="#c6a887" stroke="#9e8976" stroke-width="2"/><g fill="#9f947e"><rect x="260" y="106" width="10" height="6" rx="1"/><rect x="270" y="112" width="8" height="5" rx="1"/><rect x="250" y="117" width="6" height="4" rx="1"/></g>'];
 const [label,shape]=info;
 return e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:.75rem 0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="342" height="130" viewBox="0 0 342 130"><rect width="342" height="130" rx="12" fill="#edf2e8"/>'+shape+'</svg>'),alt:label,width:342,height:130,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'}),e('figcaption',{},label));
}
export const worldTextbook2025Part1Page63={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:63,volume:'world-textbook-1',
 title:'Берегите воду!',section:'Эта удивительная природа',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[
  {title:'Водоём и берег',paragraphs:[],illustration:e=>scenes(e,'pond')},
  {title:'Продолжение схемы «Источники загрязнения воды»',paragraphs:[],illustration:e=>scenes(e,'model')}
 ]
};
