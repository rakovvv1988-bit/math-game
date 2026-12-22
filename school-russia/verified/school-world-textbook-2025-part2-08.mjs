// Плешаков · Окружающий мир, учебник, ч. 2 · с. 8. Современная пагинация, не сверка печатного экземпляра 2025.
function risks(e){
 const art=[
  ['Опасно стоять у самого бордюра','<path d="M0 83h155v39H0z" fill="#abb5ba"/><path d="M0 85h155" stroke="#667285" stroke-width="4"/><path d="M103 18v65" stroke="#627382" stroke-width="4"/><rect x="94" y="12" width="21" height="43" rx="6" fill="#526273"/><circle cx="104.5" cy="21" r="4" fill="#df755f"/><circle cx="104.5" cy="32" r="4" fill="#8d8c6f"/><circle cx="104.5" cy="43" r="4" fill="#688272"/><g stroke="#506b7e" stroke-width="4" stroke-linecap="round"><circle cx="53" cy="45" r="8" fill="#d6a181" stroke="none"/><path d="M53 54v15m-9-9 9 2 9-5m-9 12-6 13m6-13 7 12"/><circle cx="73" cy="51" r="7" fill="#c49a78" stroke="none"/><path d="M73 59v12m-5-7 11 1m-6 6-4 12m4-12 5 11"/></g>'],
  ['Опасно перебегать перед транспортом','<path d="M0 91h155v31H0z" fill="#abb5ba"/><rect x="14" y="36" width="72" height="52" rx="11" fill="#7fa7ab" stroke="#4f7381" stroke-width="3"/><rect x="23" y="43" width="53" height="19" rx="4" fill="#cce4ea"/><path d="M48 43v18m-26 13h8m38 0h8M32 36l15-14h14l10 14" stroke="#486c72" stroke-width="3" fill="none"/><circle cx="29" cy="87" r="6" fill="#526273"/><circle cx="74" cy="87" r="6" fill="#526273"/><g stroke="#8e645d" stroke-width="4" stroke-linecap="round"><circle cx="109" cy="59" r="8" fill="#d6a181" stroke="none"/><path d="M108 68l-3 15m-8-7 12-2 9 5m-13 4-9 10m9-10 10 8"/></g>']
 ];
 return e('div',{'aria-label':'Две опасные ситуации на дороге',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.6rem;margin:.75rem 0'},
   ...art.map(([title,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="155" height="122" viewBox="0 0 155 122"><rect width="155" height="122" rx="13" fill="#f3f0e2"/>'+shape+'</svg>'),alt:'',width:155,height:122}),e('figcaption',{},title))));
}
export const worldTextbook2025Part2Page08={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:8,volume:'world-textbook-2',
 title:'Чтобы путь был счастливым',section:'Наша безопасность',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[
  {title:'Продолжение правил пешехода',paragraphs:['Три правила с прошлого листа полезно соблюдать и на знакомой дороге, даже если ты каждый день идёшь этим маршрутом.']},
  {kind:'rule',title:'Три дополнительных правила',paragraphs:[
   'Держись дальше от проезжей части. Не иди по краю тротуара, не стой у бордюра, когда ждёшь зелёного, и не подходи к самому краю остановки.',
   'Когда загорится зелёный, не спеши. Посмотри, остановились ли машины и мотоциклы, и только после этого спокойно переходи.',
   'По возможности переходи со взрослым или вместе с другими пешеходами, но сам убедись в безопасности и не шагай за толпой на красный.'
  ],illustration:risks}
 ]
};
