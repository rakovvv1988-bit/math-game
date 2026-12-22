const d=Math.SQRT2;
const squareTiles=[
 [[0,0],[2,0],[1,1]],[[2,0],[4,0],[3,1]],[[2,0],[3,1],[2,2],[1,1]],
 [[0,0],[2,2],[0,2]],[[0,2],[2,2],[2,4],[0,4]],[[2,2],[4,0],[4,2],[2,4]],[[2,4],[4,2],[4,4]]
];
const boatTiles=[
 [[2,2],[4,0],[4,2]],[[4,0],[6,2],[4,2]],[[6,2],[6-d,2-d],[6,2-2*d],[6+d,2-d]],
 [[0,0],[4,0],[2,2]],[[6,2],[8,0],[10,2],[8,4]],[[2,2],[6,2],[8,4],[4,4]],[[8,0],[12,0],[10,2]]
];
const boatBoundary=[[0,0],[4,0],[6-d,2-d],[6,2-2*d],[6+d,2-d],[8,0],[12,0],[8,4],[4,4]];
const tilesColors=['#e3b4cf','#90b3ec','#bca4dc','#93c7ad','#edcc7b','#bfdc79','#e7a092'];
const selected=[0,1,5,7,9];
const countDigit=digit=>Array.from({length:100},(_,i)=>i+1).flatMap(n=>[...String(n)]).filter(x=>x===String(digit)).length;
function art(e,w,h,body,alt){
 const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#f3f5ef"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(source),width:String(w),height:String(h),alt,style:'display:block;max-width:100%;height:auto;margin:.45rem auto;'});
}
const hiker=e=>art(e,180,118,'<g fill="none" stroke="#afbd93" stroke-width="2"><path d="M5 98q20-14 40 0t45 0t55 0t30 0"/><path d="M27 89V50h38v20H27m11-15 17 10"/></g><circle cx="142" cy="23" r="13" fill="#eed280"/><g stroke="#66849a" stroke-width="2" transform="translate(97 10)"><rect x="-20" y="33" width="25" height="32" rx="8" fill="#a0c37f"/><path d="M-1 67-10 92m15-23 13 23m-14-48 21 9m-29-6-10 20" fill="none" stroke-width="5" stroke-linecap="round"/><rect x="-11" y="39" width="24" height="32" rx="7" fill="#ecd47c"/><circle cx="1" cy="27" r="13" fill="#edc79d"/><path d="M-11 24q-2-14 10-16 12-1 15 13l8 3Z" fill="#d28b8e"/></g>',
 'Путник с рюкзаком рядом с дорожным указателем.');
function trains(e,worked=false){
 const loco=(x,flip,fill)=>'<g transform="translate('+x+' 0) scale('+flip+' 1)" stroke="#49738b" stroke-width="1.5"><rect x="1" y="35" width="32" height="22" rx="3" fill="'+fill+'"/><rect x="0" y="25" width="14" height="27" rx="2" fill="#dba08e"/><rect x="3" y="29" width="8" height="9" fill="#ebf4f3"/><path d="M28 34V27h5m2 28h7l-4-7h-3" fill="none"/><circle cx="8" cy="59" r="4" fill="#7c99a9"/><circle cx="26" cy="59" r="4" fill="#7c99a9"/></g>';
 return art(e,509,93,loco(12,1,'#a5c8a9')+loco(497,-1,'#9cc8df')+
  '<path d="M72 51H437m-272 0V23h22v12h-22" fill="none" stroke="#37637c" stroke-width="2"/><path d="M166 23h21v12h-21z" fill="#d291ab"/>'+
  '<g fill="#31556e" font-family="sans-serif" font-size="13" text-anchor="middle"><circle cx="72" cy="51" r="3"/><circle cx="437" cy="51" r="3"/><text x="72" y="72">A</text><text x="437" y="72">B</text>'+(worked?'<text x="119" y="70">78 км</text><text x="299" y="70">234 км</text><text x="254" y="86">весь путь — 312 км</text>':'')+'</g>',
 worked?'Поезд из A прошёл 78 км, поезд из B — 234 км; между городами 312 км.':'Два поезда идут навстречу из городов A и B. Флажок отмечает место встречи.');
}
function fish(e){
 const fishOne=(x,y,n,col)=>'<g transform="translate('+x+' '+y+') scale('+n+')" stroke="#a57c43"><path d="M-8 0-19-9v18z" fill="#e0b16c"/><ellipse cx="0" cy="0" rx="13" ry="9" fill="'+col+'"/><circle cx="6" cy="-2" r="1.2" fill="#405368"/></g>';
 return art(e,125,75,'<path d="M5 17q20-5 40 0t35 0t35 0M5 64q20-5 40 0t35 0t35 0" fill="none" stroke="#8ac4d6" stroke-width="2"/>'+
  fishOne(38,34,.95,'#edc477')+fishOne(68,44,.68,'#edb68d')+fishOne(100,31,.6,'#e1cd84'),'Три рыбы рядом с рисунком кораблика.');
}
function polygons(list,x,y,s,filled=false){
 return list.map((poly,i)=>'<polygon points="'+poly.map(([a,b])=>(x+s*a).toFixed(3)+','+(y+s*b).toFixed(3)).join(' ')+'" fill="'+(filled?tilesColors[i]:'none')+'" stroke="#45677c" stroke-width="1.6" stroke-linejoin="round"/>').join('');
}
function shapeGame(e,worked=false){
 const square=art(e,167,164,polygons(squareTiles,17,13,33,worked)+'<text x="83" y="158" text-anchor="middle" fill="#2c536d" font-family="sans-serif" font-size="12">5 см</text>',
  worked?'Сторона 5 см. Семь частей исходного квадрата окрашены в разные цвета.':'Квадрат со стороной 5 см, линии делят его на семь частей, включая два квадрата и параллелограмм.');
 const boat=art(e,423,191,polygons(worked?boatTiles:[boatBoundary],16,53,32.5,worked)+'<text x="354" y="183" text-anchor="middle" fill="#2c536d" font-family="sans-serif" font-size="13">Кораблик</text>',
  worked?'Кораблик из всех семи фигур: четыре треугольника, два квадрата и параллелограмм. Цвета соответствуют деталям квадрата.':'Контур кораблика без линий между деталями.');
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem;'},square,boat,...(worked?[]:[fish(e)]));
}
export const verificationPart2_20={distances:[346,8000,34,312,156],digitCounts:selected.map(countDigit),squareTiles,boatTiles,boatBoundary,boatScale:1/Math.sqrt(2)};
export const pagePart2_20={title:'Деление на однозначное число углом: 312 : 3',lesson:8,first:6,tasks:[
 {prompt:'Реши две задачи о пройденном пути.',items:[
  'а) Петру Ивановичу нужно пройти 1 км. Он уже прошёл 654 м. Сколько метров осталось пройти?',
  'б) За первый час Варя прошла 3 км 520 м, за второй — 4 км 480 м. Сколько метров всего она прошла за два часа?'],illustration:hiker,
  work:['а) 1 км = 1 000 м.','1 000 − 654 = 346 (м)','Ответ: осталось 346 м.',
   'б) 3 км 520 м = 3 520 м, 4 км 480 м = 4 480 м.','3 520 + 4 480 = 8 000 (м)','Ответ: 8 000 м.'],
  steps:['Для а) из всего пути вычти пройденный. Для б) сложи путь за первый и второй часы. Перед вычислениями переведи все расстояния в метры.']},
 {prompt:'Найди расстояния в задачах о туристе и поездах.',items:[
  'а) В первый день турист прошёл 16 км. Во второй он прошёл на 2 000 м больше. Сколько километров составил его путь за два дня?',
  'б) Из двух городов навстречу друг другу отправились поезда. К моменту встречи первый проехал 78 км, а второй — втрое больше. Как далеко друг от друга города? На сколько километров меньше проехал первый поезд?'],illustration:e=>trains(e),workedIllustration:e=>trains(e,true),
  work:['а) 2 000 м = 2 км.','16 + 2 = 18 (км)','Столько турист прошёл во второй день.','16 + 18 = 34 (км)','Ответ: 34 км за оба дня.',
   'б) 78 × 3 = 234 (км)','Путь второго поезда.','78 + 234 = 312 (км)','234 − 78 = 156 (км)','Ответ: между городами 312 км; первый поезд прошёл на 156 км меньше.'],
  steps:['В а) сначала найди путь второго дня, потом сложи два дневных пути.','В б) пути поездов до встречи вместе образуют всё расстояние между городами. Чтобы узнать, на сколько километров один поезд прошёл меньше, вычти меньший путь из большего.']},
 {prompt:'Представь, что числа от 1 до 100 написаны подряд. Сколько раз в записи встречается каждая из цифр 0, 1, 5, 7 и 9?',items:[],
  work:selected.map(n=>n+' — '+countDigit(n)+' раз.'),
  steps:['Ноль появляется в конце 10, 20, …, 90 девять раз и дважды в 100: всего 11. Ведущие нули не записываем.','Для любой ненулевой цифры от 1 до 9: десять вхождений в разряде единиц от 1 до 99 и десять — в разряде десятков. В 100 появляется ещё одна единица, а цифр 5, 7 и 9 больше нет.']},
 {prompt:'Игра «Пифагор». Собери кораблик из деталей квадрата.',items:['1. Начерти квадрат со стороной 5 см.','2. Проведи линии, как на схеме.','3. Раскрась детали разными цветами.','4. Вырежи детали.','5. Сложи из всех деталей кораблик и наклей его в тетрадь.'],illustration:e=>shapeGame(e),workedIllustration:e=>shapeGame(e,true),
  work:['На рисунке показан один способ собрать кораблик из всех семи деталей. Цвет каждой детали слева и справа одинаковый.'],
  steps:['Начни с двух крупных треугольников по краям и параллелограмма внизу. Сверь остальные детали с очертанием кораблика.','Выкладывай детали вплотную: они не должны перекрываться. При необходимости поворачивай детали.'] }
]};
