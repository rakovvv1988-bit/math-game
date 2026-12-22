const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const values=[602524,7478925,25800348],divisors=[10,100,1000,10000];
const arithmetic=[[800,'×',2530],[90200,'×',70],[270000,':',500],[336360,':',40],[490,'×',6000],[6372000,':',90]];
const operate=([a,o,b])=>o===':'?a/b:a*b;
const tags=['а','б','в','г','д','е'];
const equations=[[824,90,734],[36,5,180],[915,3,305],[258,1,258],[436,0,436],[732,732,1]];
const flags=['−','×',':','× :','+ −',':'];
const steps=[
 ['1→','1↓','1→','1↑','1→','1↓'],['1→','1↑','1→','2↓','2←','1↓'],
 ['1→','1↓','1→','2↓','2←','4↓'],['1←','5↓','1←','2↑','1←','2↑'],
 ['3←','2↓','1←','2↓','1←','6↑'],['1←','2↓','1←','3↑','7→','1↑'],
 ['1→','4↑','1→','1↑','4←','2↑'],['1→','1↓','1→','1↑']
];
const directions={'→':[1,0],'←':[-1,0],'↑':[0,-1],'↓':[0,1]};
const path=[[8,0]];
for(const token of steps.flat()){
 const current=path.at(-1),delta=directions[token[1]],n=Number(token[0]);
 path.push([current[0]+delta[0]*n,current[1]+delta[1]*n]);
}
const shifted=path.map(([x,y])=>[x+12,y]);
const remaining=(a,b)=>[Math.floor(a/b),a%b];
function art(e,W,H,body,alt){
 const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf8ef"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(source),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const wall=e=>art(e,148,88,'<g fill="#e0aa92" stroke="#a27c6d">'+Array.from({length:12},(_,i)=>'<rect x="'+(10+i%4*15+(i>=4&&i<8?4:0))+'" y="'+(35+Math.floor(i/4)*11)+'" width="14" height="10" rx="1"/>').join('')+
 '<path d="M66 70h56" stroke="#9cb68a"/></g><g transform="translate(103 18)" stroke="#648291" stroke-width="1.5"><rect x="-13" y="25" width="23" height="25" rx="6" fill="#a2cbb3"/><circle cy="17" r="11" fill="#edc598"/><path d="M-11 15q-2-12 8-14 11 0 15 11l8 3z" fill="#dca06d"/><path d="M-7 49v16m13-16v16m-16-30-10 5m27-5 9 10" fill="none" stroke-width="3"/><rect x="-23" y="33" width="14" height="9" rx="1" fill="#d59d85"/></g>',
 'Персонаж с кирпичом рядом с построенной стеной.');
const mind=e=>art(e,154,91,'<g stroke="#6b8496" stroke-width="1.35"><rect x="14" y="62" width="65" height="18" rx="4" fill="#f3d9a1"/><circle cx="45" cy="38" r="14" fill="#efc49a"/><path d="M32 36q-2-14 9-17 13 0 18 13l4 4z" fill="#d9935e"/><rect x="33" y="50" width="25" height="16" rx="6" fill="#d4abb7"/><path d="M53 51l17 11" fill="none" stroke-width="3"/><rect x="82" y="10" width="63" height="34" rx="12" fill="#f3e7d0"/><path d="M86 34l-7 15 16-10" fill="#f3e7d0"/></g><text x="114" y="32" text-anchor="middle" fill="#506c82" font-family="sans-serif" font-size="12">? → 500</text>',
 'Серёжа думает о задуманном числе и записывает результат 500.');
function geometry(e){
 const info=[
  ['а) Квадрат',66,66,'4 см','4 см',[[0,0,66,66],[66,0,0,66],[33,0,33,66],[0,33,66,33]],false],
  ['б) Прямоугольник',90,30,'6 см','2 см',[[45,0,45,30],[0,15,90,15]],false],
  ['в) Окружность',68,68,'r = 3 см','',Array.from({length:5},(_,i)=>{
   const a=Math.PI*i/5;return [34-34*Math.cos(a),34-34*Math.sin(a),34+34*Math.cos(a),34+34*Math.sin(a)];}),true]
 ];
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;'},...info.map(([title,w,h,top,side,lines,circle])=>{
  const shell=circle?'<circle cx="'+w/2+'" cy="'+h/2+'" r="'+w/2+'" fill="#dfeada" stroke="#52787b"/>':'<rect width="'+w+'" height="'+h+'" fill="#dfeada" stroke="#52787b"/>';
  const axis=lines.map(([x,y,x2,y2])=>'<path d="M'+x+' '+y+'L'+x2+' '+y2+'" stroke="#8f6085" stroke-dasharray="3 2" stroke-width="1.35"/>').join('');
  return e('figure',{style:'margin:0;text-align:center;'},e('figcaption',{},title),art(e,w+35,h+43,
   '<g transform="translate(12 23)">'+shell+axis+'<circle cx="'+w/2+'" cy="'+h/2+'" r="2" fill="#547d89"/></g>'+
   '<g fill="#49647c" font-family="sans-serif" font-size="11"><text x="'+(12+w/2)+'" y="15" text-anchor="middle">'+top+'</text><text x="'+(w+16)+'" y="'+(26+h/2)+'">'+side+'</text></g>',
   title+': на схеме проведено осей '+lines.length+'.'));
 }));
}
function program(e){
 return e('table',{'aria-label':'Программа, читать столбцы сверху вниз, слева направо',style:'border-collapse:collapse;font-variant-numeric:tabular-nums;margin:.45rem auto;'},
  e('tbody',{},...Array.from({length:6},(_,r)=>e('tr',{},...steps.map(col=>{
   const token=col[r]||'';
   return e('td',{style:'padding:.2em .25em;border:1px solid #819eab;text-align:center;white-space:nowrap;'},token?token[0]+' '+token[1]:'');
  })))));
}
function both(e){
 const W=445,H=278,h=16,baseX=10,baseY=12,X=x=>baseX+x*h,Y=y=>baseY+y*h;
 const grid='<path d="'+Array.from({length:27},(_,i)=>'M'+X(i)+' '+Y(0)+'V'+Y(16)).join('')+
  Array.from({length:17},(_,j)=>'M'+X(0)+' '+Y(j)+'H'+X(26)).join('')+'" fill="none" stroke="#b4d7df" stroke-width=".65"/>';
 const animal=(poly,fill,stroke)=>'<polygon points="'+poly.map(([x,y])=>X(x)+','+Y(y)).join(' ')+'" fill="'+fill+'" fill-opacity=".72" stroke="'+stroke+'" stroke-width="1.9" stroke-linejoin="round"/>';
 return art(e,W,H,grid+animal(path,'#89c6a9','#3a816d')+animal(shifted,'#e3a9bc','#9d627d')+
  '<circle cx="'+X(8)+'" cy="'+Y(0)+'" r="3" fill="#3a816d"/><circle cx="'+X(20)+'" cy="'+Y(0)+'" r="3" fill="#9d627d"/>',
  'Две одинаковые фигуры, похожие на оленя. Правая на 12 клеток правее левой, они закрашены по-разному.');
}
export const verificationPart2_68={flags,remaining:values.map(a=>divisors.map(b=>remaining(a,b))),ops:arithmetic.map(operate),hidden:50,steps,path,shifted};
export const pagePart2_68={title:'Решение задач',lesson:28,first:10,tasks:[
 {prompt:'Подставь пропущенные знаки действий. Объясни, почему они подходят, и найди все возможные варианты.',items:equations.map(([a,b,c])=>a+' □ '+b+' = '+c),illustration:wall,
  work:['824 − 90 = 734','36 × 5 = 180','915 : 3 = 305','258 × 1 = 258','258 : 1 = 258','436 + 0 = 436','436 − 0 = 436','732 : 732 = 1'],
  steps:['Для первых трёх и последнего равенства среди четырёх основных действий подходит только одно. Число не меняется при умножении или делении на единицу, прибавлении или вычитании нуля. На ноль делить нельзя.']},
 {prompt:'Построй фигуры на бумаге линейкой и циркулем.',items:['а) Квадрат со стороной 4 см. Найди число осей симметрии и проведи их.','б) Прямоугольник со сторонами 6 см и 2 см. Проведи все оси симметрии и посчитай их.','в) Окружность радиусом 3 см. Сколько у неё осей симметрии? Проведи пять таких осей.'],workedIllustration:geometry,
  work:['а) У квадрата 4 оси: две диагонали и две прямые через середины противоположных сторон.','б) У этого прямоугольника 2 оси: прямые через середины противоположных сторон. Его диагонали не являются осями симметрии.','в) У окружности бесконечно много осей: любая прямая через центр. На рисунке показаны пять.'],
  steps:['При отражении относительно оси фигура должна совместиться сама с собой. У окружности для этого достаточно, чтобы прямая проходила через центр.']},
 {prompt:'Объясни быстрый способ деления с остатком на 10, 100, 1 000 и 10 000. Раздели на каждый из этих делителей каждое данное число.',items:values.map(fmt),
  work:values.flatMap(a=>divisors.map(b=>{const [q,r]=remaining(a,b);return fmt(a)+' : '+fmt(b)+' = '+fmt(q)+' (ост. '+fmt(r)+')';})),
  steps:['Отдели справа столько цифр, сколько нулей в делителе. Левая часть — частное, правая — остаток.','Например, для 25 800 348 : 10 000 получаем 2 580 | 0348. Остаток записываем без начального нуля: 348.']},
 {prompt:'Найди значения шести выражений.',items:arithmetic.map(([a,o,b],i)=>tags[i]+') '+fmt(a)+' '+o+' '+fmt(b)),illustration:mind,
  work:arithmetic.map((t,i)=>tags[i]+') '+fmt(t[0])+' '+t[1]+' '+fmt(t[2])+' = '+fmt(operate(t))),
  steps:['При умножении круглых чисел сначала посчитай без конечных нулей, затем допиши общее количество отброшенных нулей. При делении сокращай только одинаковое число нулей у делимого и делителя.']},
 {prompt:'Серёжа разделил задуманное число на 5, умножил результат на 100, вычел 300, разделил на 2 и прибавил 150. Получилось 500. Какое число он задумал?',items:[],
  work:['Идём от 500 обратными действиями:','500 − 150 = 350','350 × 2 = 700','700 + 300 = 1 000','1 000 : 100 = 10','10 × 5 = 50','Проверка: 50 : 5 → 10, × 100 → 1 000, − 300 → 700, : 2 → 350, + 150 → 500.','Ответ: 50.'],
  steps:['Возвращайся от последнего действия к первому. Сложение меняй на вычитание, вычитание — на сложение, умножение на деление, а деление — на умножение. Не пропусти обратное действие к «вычел 300»: нужно прибавить 300.']},
 {prompt:'Игра «Роботы». Отступи на восемь клеток вправо от края листа и поставь точку. Начерти фигуру по программе: читай каждый столбец сверху вниз, затем переходи к следующему.',items:[],
  illustration:e=>e('div',{},program(e),e('p',{},'Перенеси всю фигуру на 12 клеток вправо. Раскрась её и копию разными цветами.')),workedIllustration:both,
  work:['После всех 46 команд линия замыкается и получается фигура, похожая на оленя.','Для второй фигуры перенеси каждую вершину на 12 клеток вправо. Соедини их в прежнем порядке и используй другой цвет.'],
  steps:['В клетках вправо и влево меняется только горизонтальное положение, вверх и вниз — только вертикальное.','Для переноса не переворачивай рисунок: сдвиг одинаков для каждой точки.']}
 ]};
