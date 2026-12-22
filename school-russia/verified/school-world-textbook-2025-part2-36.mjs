function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
function sign(e,type,mark,label){let frame=type==='warn'?'<path d="M50 8 88 76H12z" fill="#faf8ef" stroke="#b75e49" stroke-width="5" stroke-linejoin="round"/>':type==='red'?'<circle cx="50" cy="45" r="34" fill="#faf8ef" stroke="#b75e49" stroke-width="5"/>':type==='blue'?'<circle cx="50" cy="45" r="35" fill="#4d87a8"/>':type==='green'?'<rect x="17" y="12" width="66" height="66" rx="4" fill="#608b70"/>':type==='panel'?'<rect x="17" y="12" width="66" height="66" rx="4" fill="#4d87a8"/>':type==='service'?'<rect x="20" y="8" width="60" height="72" rx="4" fill="#4d87a8"/><rect x="26" y="14" width="48" height="44" rx="3" fill="#f3f4e3"/>':'';
return img(e,frame+mark,label,100,86);}
function signs(e,type,set){return e('div',{style:figureGrid},...set.map(([label,mark,override])=>e('figure',{style:'margin:0;text-align:center'},sign(e,override||type,mark,label),e('figcaption',{},label))));}
const ink='#4c5752',white='#eff5eb',red='#b75e49';
function char(x,color=ink,y=59,sz=29){return '<text x="50" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="system-ui,sans-serif" font-weight="700" font-size="'+sz+'">'+x+'</text>';}
const bike='<g fill="none" stroke="#344653" stroke-width="2"><circle cx="36" cy="57" r="9"/><circle cx="65" cy="57" r="9"/><path d="m36 57 10-17 9 17H36m19 0 7-21h7m-23 4h11m-14-4h8"/></g>';
const walk='<circle cx="50" cy="38" r="4" fill="#344653"/><path d="M50 44l-5 12m3-8-10 7m10-7 10 5m-13 3-8 12m8-12 8 11" fill="none" stroke="#344653" stroke-width="4" stroke-linecap="round"/>';
const car='<path d="M37 52l5-11h16l5 11v9H37z" fill="#344653"/><path d="M42 49h16l-2-5H44z" fill="#eeefdc"/><path d="M39 62v5m22-5v5" stroke="#344653" stroke-width="3"/>';
const olya=[
 ['АЗС','<path d="M42 24h18v27H42zM37 51q-5-14 4-18" fill="#52615d" stroke="#52615d" stroke-width="3"/><path d="M46 28h10v8H46z" fill="#eff3e7"/>'],
 ['Место отдыха','<path d="M52 22 41 36h5l-8 11h29l-9-11h6z" fill="#52615d"/><path d="M32 46h13m-11 0v5m8-5v5" stroke="#52615d" stroke-width="2"/>'],
 ['Пункт питания','<path d="M43 24v24m-4-24v9h8v-9m10 24V24q7 1 7 14h-7" fill="none" stroke="#52615d" stroke-width="3"/>'],
 ['Пункт медицинской помощи','<path d="M46 23h8v9h9v8h-9v9h-8v-9h-9v-8h9z" fill="#b96654"/>']];
 const denis=[['Въезд запрещён','<circle cx="50" cy="45" r="31" fill="#bb6250"/><path d="M25 42h50v7H25z" fill="#f3f4e3"/>'],
 ['Движение запрещено',''],
 ['Обгон запрещён','<g transform="translate(9 9) scale(.55)">'+car+'</g><g transform="translate(39 9) scale(.55)">'+car.replace('#344653','#b96654')+'</g>'],
 ['Подача звукового сигнала запрещена','<path d="M32 40h15l19-9v28l-19-9H32zm13 11 5 10 5-2-5-8" fill="#52615d"/><path d="m27 22 46 46" stroke="#b75e49" stroke-width="4"/>']];
 const cross='<g transform="translate(0 10) scale(1 .83)">'+walk+'</g><path d="M36 67h5l-2 5h-6zm11 0h5v5h-5zm11 0h4l4 5h-6z" fill="#425352"/>';
 function puzzle(e){return signs(e,'warn',[['Место, которое выбрала Зоя',cross],['Место, которое выбрала Ира','<path d="M50 20 80 74H20z" fill="#f7f6e9"/>'+cross,'panel']]);}
 const ex={"number":6,"section":"Самопроверка","sectionId":"check","displayNumber":"6","prompt":"Зоя и Ира идут в музей. Зоя хочет перейти дорогу у треугольного знака с пешеходом, Ира выбирает место у синего квадратного знака. Кто права?","items":["А) Зоя.","Б) Ира."],"work":["Б) Ира. Треугольный знак предупреждает водителей, что впереди переход. Синий квадратный знак обозначает место перехода."],"steps":["Даже на обозначенном переходе сначала дождись разрешающего сигнала или убедись, что машины остановились."]};ex.illustration=puzzle;
 export const worldTextbook2025Part2Page36={subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:36,volume:'world-textbook-2',title:"Проверим себя и оценим свои достижения",section:'Наша безопасность',lesson:null,partial:true,first:6,
 companionOf:{page:35,label:'К заданию №5 на стр. 35'},
 reading:[{title:'Окончание задания №5. Карточки Оли',paragraphs:['Оля принесла четыре знака, показанные ниже.'],illustration:e=>signs(e,'service',olya)},
 {title:'Окончание задания №5. Карточки Дениса',paragraphs:['Денис принёс ещё четыре знака. Кто из ребят выполнил поручение? Варианты: А) Руслан; Б) Оля; В) Денис.'],illustration:e=>signs(e,'red',denis),illustrationBeforeText:true}],
 sections:[{"id":"check","title":"Самопроверка","technicalNumbers":[6],"unnumbered":false}],tasks:[ex]};
