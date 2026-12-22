// Плешаков · Окружающий мир, учебник, ч. 1 · с. 55. Галерея, не сверка печатного экземпляра 2025.
function cards(e,entries){
 return e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...entries.map(([title,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="93" height="85" viewBox="0 0 93 85"><rect width="93" height="85" rx="12" fill="#eaf3ef"/><path d="M5 71q31-10 53-4t30 2v12H5z" fill="#c1d9d4"/>'+shape+'</svg>'),alt:'',width:93,height:85}),e('figcaption',{},title))));
}
function sea(e){return cards(e,[
 ['Медуза','<path d="M19 48q4-28 27-27 21 3 28 27z" fill="#a8bfce" stroke="#718fa9" stroke-width="2"/><path d="M28 48q8 11 0 20m11-20q7 13 0 24m11-24q8 12 1 21m11-21q5 9 2 17" stroke="#819db2" stroke-width="2" fill="none"/>'],
 ['Дельфин','<path d="M16 53q12-25 43-19l7-9 5 11 12 7-11 5q-15 17-44 12l-13 9 2-9-10-5z" fill="#869dac" stroke="#6b8797" stroke-width="2"/><path d="M54 51l10 11-2-12" fill="#7893a5"/><circle cx="68" cy="42" r="1.7" fill="#3c4448"/>'],
 ['Морская звезда','<path d="M46 14l8 24 24 1-19 15 7 22-20-13-20 13 7-22-19-15 24-1z" fill="#c89d77" stroke="#a27e69" stroke-width="2"/><circle cx="46" cy="48" r="4" fill="#e0b996"/>'],
 ['Морской окунь','<path d="M20 50l-9-11 1 21 10-7q33 28 57-3-7-13-19-17l-15-9-1 8q-13 1-24 18z" fill="#cc9375" stroke="#a47265" stroke-width="2"/><circle cx="66" cy="48" r="2" fill="#58616d"/>'],
 ['Краб','<ellipse cx="46" cy="52" rx="16" ry="12" fill="#bc8c73" stroke="#9e7564" stroke-width="2"/><path d="M34 48L19 37m38 11 16-11m-38 17-18 6m42-6 15 7m-39-1-12 11m34-11 11 12" stroke="#9e7564" stroke-width="3" fill="none"/><path d="M15 31q-8 9 6 10m58-10q7 9-6 10" stroke="#bc8c73" stroke-width="4" fill="none"/>'],
 ['Рапана','<path d="M18 60l21-33 10-7q9 3 5 12 14-1 12 12 12 2 8 15 3 14-16 17-28 4-40-16z" fill="#ceb184" stroke="#a88a6d" stroke-width="2"/><path d="M58 67q-20-3-15-16 5-9 17-3 9 10-2 19z" fill="#9d7c6a"/>'],
 ['Морские ежи','<g stroke="#7d7697" stroke-width="2"><circle cx="39" cy="49" r="16" fill="#aaa0b7"/><path d="M39 28v43m-22-22h44M23 33l33 32m-32 0 32-32"/><circle cx="66" cy="59" r="11" fill="#aca4ba"/><path d="M66 43v32m-16-16h32M54 47l24 24m-24 0 24-24"/></g>']
]);}
function fresh(e){return cards(e,[
 ['Щука','<path d="M19 49L9 39l1 20 9-8q30 10 54-3l11-3-13-6q-37-15-52 10z" fill="#9eac89" stroke="#7e8f74" stroke-width="2"/><circle cx="69" cy="43" r="2" fill="#58616d"/>'],
 ['Лягушка прудовая','<ellipse cx="49" cy="49" rx="21" ry="14" fill="#97ad7d" stroke="#76906f" stroke-width="2"/><circle cx="63" cy="38" r="6" fill="#a7b989"/><path d="M34 53L20 66l12 3 14-10m11-1 12 11m-7-21h7" fill="none" stroke="#76906f" stroke-width="3"/><circle cx="64" cy="37" r="2" fill="#58616d"/>'],
 ['Речной рак','<ellipse cx="47" cy="50" rx="19" ry="9" fill="#a99585" stroke="#877a72" stroke-width="2"/><path d="M31 49l-14-12m12 16-15 10m43-13 21-7m-35 14-11 9m18-9 1 11m6-11 12 8" stroke="#877a72" stroke-width="2.6" fill="none"/><path d="M15 34q-6-3-7 4 3 5 9 1m-4 23q-9-3-7 5 6 3 9-3" stroke="#877a72" stroke-width="3" fill="none"/>'],
 ['Прудовик','<path d="M22 64q10-11 21-13l9-27 7-1 6 24q13 13 4 21-16 9-47-4z" fill="#c8b095" stroke="#a18b77" stroke-width="2"/><path d="M48 51q14-7 18 2m-16-9 12-4m-10-5 8-3" fill="none" stroke="#a18b77" stroke-width="2"/>'],
 ['Утка','<path d="M20 57l-7-8q12 4 26 2 5-15 14-17 1-15 15-15 12 2 13 13l9 5-13 6q-7 19-28 22-14 3-29-8z" fill="#95a191" stroke="#7a8b7f" stroke-width="2"/><path d="M34 52q24-9 34 3-13 13-34 7z" fill="#d2c8a9"/><circle cx="74" cy="29" r="2" fill="#566266"/>'],
 ['Жук-плавунец','<g transform="rotate(-20 48 48)"><ellipse cx="48" cy="51" rx="16" ry="23" fill="#7f8e71" stroke="#65755f" stroke-width="2"/><path d="M48 31v41m-15-29-13-7m12 13-14 1m17 9-13 11m40-27 13-8m-11 15 13 1m-16 9 11 10" fill="none" stroke="#667b68" stroke-width="2"/><circle cx="48" cy="29" r="7" fill="#7b866a"/></g>'],
 ['Бобр','<path d="M32 63q-11-27 11-34 16-9 29 5 12 10 4 24-8 14-39 12z" fill="#a28d7e" stroke="#84766f" stroke-width="2"/><path d="M40 62Q19 50 10 64q7 13 25 7z" fill="#837d77" stroke="#6e6968" stroke-width="2"/><circle cx="71" cy="42" r="2" fill="#52616a"/><path d="M74 53h6v5h-6" fill="#e6dfc7"/>']
]);}
export const worldTextbook2025Part1Page55={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:55,volume:'world-textbook-1',
 title:'Вода',section:'Эта удивительная природа',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[
  {title:'Животные — обитатели солёных вод',paragraphs:[],illustration:sea},
  {title:'Животные — обитатели пресных вод',paragraphs:[],illustration:fresh}
 ]
};
