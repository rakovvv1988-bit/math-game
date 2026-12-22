// Part 2 / 2022 page-numbered edition, lesson 12. Commands transcribed by columns from the source image, not guessed from its solutions.
export const robotPrograms30=[
 [
  "2→ 2↓ 3→ 5↓ 1← 4↑ 1← 7↓ 1→ 1↓ 2← 4↑",
  "2← 4↓ 2← 1↑ 1→ 7↑ 1← 4↓ 1← 5↑ 3→ 2↑"
 ],
 [
  "1→ 1↑ 2→ 4↓ 2→ 1↑ 2→ 1↓ 2→ 1↑ 2→ 1↓",
  "2→ 9↓ 1← 6↑ 1← 6↓ 1← 6↑ 5← 6↓ 1← 6↑",
  "1← 6↓ 1← 11↑ 2← 1↑"
 ],
 [
  "5→ 1↑ 3→ 1↓ 11→ 1↓ 4→ 1↓ 5→ 1↓ 5← 1↓",
  "1← 1↑ 1← 1↓ 1← 1↑ 9← 1↓ 1← 1↑ 1← 1↓",
  "1← 1↑ 8← 1↑ 5→ 1↑ 5← 1↑"
 ]
].map(p=>p.map(c=>c.split(' ')));
const ownProgram=['3→','3↓','3←','3↑'];
const pictureNames=['I','II','III'];
const move={'↑':[0,-1],'↓':[0,1],'←':[-1,0],'→':[1,0]};
export const robotTrace30=cmds=>{
 let x=0,y=0;
 const pts=[[x,y]];
 for(const c of cmds.flat()){
  const [dx,dy]=move[c.at(-1)],n=Number(c.slice(0,-1));
  x+=dx*n;y+=dy*n;pts.push([x,y]);
 }
 return pts;
};
const clr=['#296e76','#45628a','#93553b','#69649a'];
const gridPlot=(program,caption,alt,idx)=>{
 const pts=robotTrace30(program);
 const minX=Math.min(...pts.map(p=>p[0]))-1,minY=Math.min(...pts.map(p=>p[1]))-1;
 const maxX=Math.max(...pts.map(p=>p[0]))+1,maxY=Math.max(...pts.map(p=>p[1]))+1;
 const cell=14,w=(maxX-minX)*cell,h=(maxY-minY)*cell;
 const px=x=>(x-minX)*cell,py=y=>(y-minY)*cell;
 const line=(x,y,n,isX)=>'<path d="M'+x+' '+y+(isX?'v':'h')+n+'" stroke="#b8d5d9" stroke-width=".65"/>';
 const lattice=Array.from({length:maxX-minX+1},(_,i)=>line(i*cell,0,h,true)).join('')+Array.from({length:maxY-minY+1},(_,i)=>line(0,i*cell,w,false)).join('');
 const poly='<polyline points="'+pts.map(([x,y])=>px(x)+','+py(y)).join(' ')+'" fill="none" stroke="'+clr[idx]+'" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>';
 const start='<circle cx="'+px(0)+'" cy="'+py(0)+'" r="3.1" fill="#ffffff" stroke="#b65321" stroke-width="1.5"/>';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="2" fill="#f3f9f8"/>'+lattice+poly+start+'</svg>';
 return {caption,alt,width:w,height:h,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)};
};
const numberTables=[
 ['а',[[214,215,'?'],[318,'?',320]],[[214,215,216],[318,319,320]]],
 ['б',[[29,32,'?'],['?',126,129]],[[29,32,35],[123,126,129]]],
 ['в',[['?',14,28],[5,'?',20]],[[7,14,28],[5,10,20]]]
];
const tabStyle='width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums';
const cellStyle='border:1px solid currentColor;text-align:center;padding:.34rem .5rem;line-height:1.15';
const groupStyle='display:grid;grid-template-columns:repeat(auto-fit,minmax(8rem,1fr));gap:.6rem;align-items:start';
const commandStyle='display:grid;grid-template-columns:repeat(auto-fit,minmax(7.5rem,1fr));gap:.55rem;align-items:start';
const numbers=(e,solved)=>{
 const tables=numberTables.map(([name,task,result])=>{
  const rows=(solved?result:task).map((row,iy)=>{
   const cells=row.map((v,ix)=>{
    const val=String(v);
    return e('td',{style:cellStyle},solved&&task[iy][ix]==='?'?e('strong',{},val):val);
   });
   return e('tr',{},...cells);
  });
  return e('table',{style:tabStyle},e('caption',{},name+')'),e('tbody',{},...rows));
 });
 return e('div',{style:groupStyle},...tables);
};
const commands=e=>{
 const tables=robotPrograms30.map((cols,i)=>{
  const head=e('thead',{},e('tr',{},...cols.map((_,n)=>e('th',{scope:'col',style:cellStyle},String(n+1)))));
  const rows=Array.from({length:Math.max(...cols.map(c=>c.length))},(_,j)=>e('tr',{},...cols.map(c=>e('td',{style:cellStyle},c[j]??''))));
  return e('table',{style:tabStyle,'aria-label':'Программа '+pictureNames[i]+', команды читаются по столбцам'},e('caption',{},'Программа '+pictureNames[i]),head,e('tbody',{},...rows));
 });
 return e('div',{style:commandStyle},...tables);
};
const plots=[
 gridPlot(robotPrograms30[0],'Программа I','Замкнутый ступенчатый силуэт шириной 8 и высотой 11 клеток.',0),
 gridPlot(robotPrograms30[1],'Программа II','Замкнутый ступенчатый силуэт шириной и высотой 13 клеток.',1),
 gridPlot(robotPrograms30[2],'Программа III','Широкий замкнутый силуэт шириной 28 и высотой 5 клеток.',2),
 gridPlot(ownProgram,'Пример своей программы','Квадрат со стороной 3 клетки.',3)
];
const robotsSolved=e=>e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(12rem,100%),1fr));gap:.75rem;align-items:start'},...plots.map(({caption,...data})=>e('figure',{style:'margin:0;min-width:0'},e('figcaption',{},caption),e('img',{...data,style:'display:block;max-width:100%;height:auto;margin:.35rem 0'}))));
const expressions=['x + y','y − x','3 · x','5 · y','3 · x + 5 · y','5 · y − 3 · x'];
export const part2Page30={
 title:'Решение задач',lesson:12,first:12,tasks:[
  {prompt:'В каждом букете пионов по 3 цветка, а гвоздик — по 5. Взяли x букетов пионов и y букетов гвоздик. Что означает каждое выражение? Вычисли его значение при x = 4, y = 5.',items:expressions,
   work:['x + y: сколько всего букетов; 4 + 5 = 9 букетов.','y − x: на сколько букетов гвоздик больше; 5 − 4 = 1 букет.','3 · x: сколько пионов; 3 · 4 = 12 пионов.','5 · y: сколько гвоздик; 5 · 5 = 25 гвоздик.','3 · x + 5 · y: сколько всего цветков.','12 + 25 = 37.','5 · y − 3 · x: на сколько гвоздик больше, чем пионов.','25 − 12 = 13.'],
   steps:['Не путай букеты с цветками. Сложи число букетов, чтобы найти общее число букетов.','Чтобы узнать число цветков одного вида, умножь число букетов на количество цветков в одном букете.','Если просят сравнить число цветков, сравнивай 25 и 12, а не 5 и 4.']},
  {prompt:'Некоторые цифры заменены звёздочками. Можно ли определить знак сравнения без этих цифр?',items:['*1*** □ *6*','** □ ****','24**9 □ 25***'],
   work:['*1*** > *6*','** < ****','24**9 < 25***'],
   steps:['Звёздочка означает одну цифру. В начале обычной записи числа нуль не ставят.','Пятизначное число больше трёхзначного, а двузначное меньше четырёхзначного.','В третьей паре число цифр одинаково. Слева обе записи начинаются с 2, а в следующем разряде 4 меньше 5. Остальные цифры уже не влияют.']},
  {prompt:'Задание со звёздочкой. Найди, по какой общей закономерности заполняются обе строки каждой таблицы. Вставь числа вместо вопросов.',items:[],
   illustration:e=>numbers(e,false),
   work:['а) При переходе вправо прибавляем 1: пропущены 216 и 319.','б) При переходе вправо прибавляем 3: пропущены 35 и 123.','в) При переходе вправо удваиваем: пропущены 7 и 10.'],
   workedIllustration:e=>numbers(e,true),
   steps:['Верхняя и нижняя строки в каждой таблице подчиняются одному правилу.','Если пропуск слева от известного числа, сделай обратное действие: 126 − 3 = 123; 14 : 2 = 7.']},
  {prompt:'Игра «Роботы» (со звёздочкой). Число у стрелки показывает, на сколько клеток нужно передвинуться. Нарисуй три фигуры по программам I, II и III. Затем придумай свои фигуры и запиши для них команды.',items:['a ↑ — на a клеток вверх; b ↓ — на b клеток вниз; c → — на c клеток вправо; d ← — на d клеток влево.','Каждый столбец читают сверху вниз, затем переходят к следующему столбцу справа.'],
   illustration:commands,
   work:['На рисунках ниже точка начала и конца отмечена кружком. Все три маршрута замыкаются.','Пример своей фигуры: 3 →, 3 ↓, 3 ←, 3 ↑ — квадрат со стороной 3 клетки.'],
   workedIllustration:robotsSolved,
   steps:['Читай первую колонку целиком до перехода к следующей. Например, в I после 2 → сделай 2 ↓, затем 3 →.','Каждую новую команду начинай там, где закончилась предыдущая. Не возвращайся к старту между колонками.']}
 ]
};
