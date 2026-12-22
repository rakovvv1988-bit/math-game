// Part 2, paper page 37, lesson 15. Source's HTML says "left" in 1a A→B;
// coordinates below follow the checked page image, where B is to the right.
const teal='#225f68', amber='#955324', mint='#236247', dark='#294e62', blind='#a64934', base='#f8fcfb';
const outline1=[[0,0],[1,1],[2,0],[2,3],[1,2],[0,3]];
const outline2=[[0,0],[3,0],[3,1],[2,1],[2,3],[1,3],[1,1],[0,1]];
const sourcePositions=[[[1,1],[8,1],[1,5]],[[7,6],[1,6],[7,1]]];
export const p2p37Offsets=sourcePositions.map(([a,b,c])=>[[b[0]-a[0],b[1]-a[1]],[c[0]-a[0],c[1]-a[1]],[c[0]-b[0],c[1]-b[1]]]);
const figures=[
 {name:'а)',x:4,y:4,pts:[[1,1],[2,1],[2,2],[3,2],[3,3],[1,3]]},
 {name:'б)',x:6,y:4,pts:[[2,1],[4,1],[5,2],[4,3],[2,3],[1,2]]},
 {name:'в)',x:6,y:4,pts:[[1,1],[5,1],[5,2],[4,2],[4,3],[2,3],[2,2],[1,2]]},
 {name:'г)',x:6,y:4,pts:[[1,2],[2,2],[2,1],[3,2],[4,1],[4,2],[5,2],[5,3],[1,3]]}
];
const sq=n=>[[0,0],[n,0],[n,n],[0,n]];
const offset=(pts,[dx,dy])=>pts.map(([x,y])=>[x+dx,y+dy]);
const txt=(x,y,n,s=13,fill=dark)=>'<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+fill+'" font-family="system-ui,sans-serif">'+n+'</text>';
const svg=(w,h,alt,child)=>({width:w,height:h,alt,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="8" fill="'+base+'"/>'+child+'</svg>')});
const geometry=(sx,sy,color='#afd1d4',cell=14,pad=12)=>{
 const px=n=>pad+n*cell,py=n=>pad+n*cell;
 const lattice=Array.from({length:sx+1},(_,x)=>'M'+px(x)+' '+py(0)+'v'+sy*cell).join(' ')+Array.from({length:sy+1},(_,y)=>'M'+px(0)+' '+py(y)+'h'+sx*cell).join(' ');
 const grid='<path d="'+lattice+'" fill="none" stroke="'+color+'" stroke-width=".7"/>';
 const polygon=(points,{stroke=dark,fill='none',dashes='',dots=false}={})=>{
  const z='<polygon points="'+points.map(([x,y])=>px(x)+','+py(y)).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" '+(dashes?'stroke-dasharray="'+dashes+'"':'')+'/>';
  return z+(dots?points.map(([x,y])=>'<circle cx="'+px(x)+'" cy="'+py(y)+'" r="1.7" fill="'+stroke+'"/>').join(''):'');
 };
 const arrow=(start,end,stroke=blind)=>{
  const [a,b]=start,[c,d]=end,x0=px(a),y0=py(b),x1=px(c),y1=py(d),dist=Math.hypot(x1-x0,y1-y0);if(!dist)return '';
  const ux=(x1-x0)/dist,uy=(y1-y0)/dist,p=6,q=3,xx=x1-p*ux,yy=y1-p*uy;
  return '<path d="M'+x0+' '+y0+'L'+x1+' '+y1+' M'+(xx-q*uy)+' '+(yy+q*ux)+'L'+x1+' '+y1+'L'+(xx+q*uy)+' '+(yy-q*ux)+'" fill="none" stroke="'+stroke+'" stroke-width="1.7" stroke-linejoin="round"/>';
 };
 return {px,py,grid,polygon,arrow,w:sx*cell+pad*2,h:sy*cell+pad*2};
};
const book1=(idx,answer=false)=>{
 const g=geometry(12,10),pts=idx?outline2:outline1;
 const labels=['A','B','C'],labeled=sourcePositions[idx].map(([x,y],j)=>{
  const shade=answer?[teal,amber,mint][j]:dark;
  const [dx,dy]=idx?(j===2?[2.1,2]:[2.15,3.05]):[2.15,.85];
  return g.polygon(offset(pts,[x,y]),{stroke:shade,dots:true})+txt(g.px(x+dx),g.py(y+dy),labels[j],13,shade);
 }).join('');
 const arrows=!answer?'':idx?g.arrow([7,6],[1,6])+g.arrow([7,6],[7,1]):g.arrow([1,1],[8,1])+g.arrow([1,1],[1,5]);
 return svg(g.w,g.h,idx?'Три Т-образные фигуры A, B и C на клетчатой сетке.':'Три многоугольника с двумя V-образными выемками, обозначенные A, B и C.',g.grid+arrows+labeled);
};
const ruleDiagram=(()=>{
 const g=geometry(10,6,'#eff9f7',18);
 const aa=[[1,4],[4,3],[4,5]],bb=offset(aa,[4,-2]);
 const arrows=aa.map((p,i)=>g.arrow(p,bb[i],i===0?teal:dark)).join('');
 return svg(g.w,g.h,'Соответствующие вершины треугольников A и B соединены одинаковыми параллельными стрелками. f обозначает правило переноса.',arrows+
 g.polygon(aa,{stroke:amber,fill:'#f3d9aa',dots:true})+g.polygon(bb,{stroke:mint,fill:'#c0e0cb',dots:true})+
 txt(g.px(3.1),g.py(4.5),'A',14,amber)+txt(g.px(7.1),g.py(2.5),'B',14,mint)+txt(g.px(5.5),g.py(5.1),'f',14,teal));
})();
const book2=figures.map(f=>{
 const g=geometry(f.x,f.y);
 return svg(g.w,g.h,f.name+' Исходный многоугольник на сетке.',g.grid+g.polygon(f.pts));
});
const sol2=figures.map(f=>{
 const g=geometry(14,7);
 return svg(g.w,g.h,f.name+' Исходная фигура, промежуточный перенос на 7 клеток вправо и окончательный перенос ещё на 3 клетки вниз.',
  g.grid+g.polygon(f.pts,{stroke:teal})+g.polygon(offset(f.pts,[7,0]),{stroke:amber,dashes:'4 2'})+
  g.polygon(offset(f.pts,[7,3]),{stroke:mint})+
  g.arrow([4,0],[11,0],amber)+g.arrow([13,.25],[13,3.25],mint));
});
const plot3=(()=>{
 const g=geometry(22,10,'#afd1d4',13),a=offset(sq(5),[1,3]),b=offset(sq(5),[16,3]),c=offset(sq(5),[8,3]);
 return svg(g.w,g.h,'Квадрат на 15 клеток правее исходного изображён пунктиром, итоговый на 7 клеток правее изображён зелёным. Стрелка от первой к последней показывает итог: 7 клеток вправо.',g.grid+
  g.polygon(a,{stroke:teal})+g.polygon(b,{stroke:amber,dashes:'4 2'})+g.polygon(c,{stroke:mint})+
  g.arrow([1,1],[16,1],amber)+g.arrow([16,2],[8,2],amber)+g.arrow([1,9],[8,9],mint)+
  txt(g.px(6),g.py(.78),'15 клеток',12,amber)+txt(g.px(10),g.py(1.82),'8 клеток',12,amber)+txt(g.px(2),g.py(8.82),'7 клеток',12,mint));
})();
const plot4=(()=>{
 const g=geometry(14,11,'#afd1d4',15),a=offset(sq(4),[1,1]),b=offset(sq(4),[8,1]),c=offset(sq(4),[8,6]);
 return svg(g.w,g.h,'Исходный квадрат вверху слева; промежуточный вверху справа; итоговый внизу справа. Обратные стрелки ведут от итогового квадрата на 5 клеток вверх и затем на 7 клеток влево.',g.grid+
  g.polygon(a,{stroke:teal})+g.polygon(b,{stroke:amber,dashes:'4 2'})+g.polygon(c,{stroke:mint})+
  g.arrow([12.7,6],[12.7,1],blind)+g.arrow([8,.5],[1,.5],blind)+txt(g.px(12.9),g.py(3.4),'5',12,blind)+txt(g.px(4),g.py(.4),'7',12,blind));
})();
const panel=(e,...items)=>e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(8rem,100%),1fr));gap:.55rem;align-items:start'},...items.map(([label,art])=>e('figure',{style:'margin:0;min-width:0'},...(label?[e('figcaption',{},label)]:[]),e('img',{...art,style:'display:block;max-width:100%;height:auto;margin:.2rem 0'}))));
export const part2Page37={
 title:'Перемещение фигур на плоскости',lesson:15,first:1,ruleAfter:1,
 rule:'Отметь несколько опорных точек. Перенеси каждую по одному и тому же правилу. Соедини новые точки так же, как они были соединены на исходной фигуре. На рисунке f обозначает правило, по которому фигура A переходит в B.',
 ruleIllustration:e=>panel(e,['',ruleDiagram]),
 tasks:[
  {prompt:'Для рисунков а) и б) опиши три переноса: A → B, A → C и B → C. Какие опорные точки удобнее выбрать, чтобы перенести фигуру без ошибок? Объясни свой вывод.',items:[],
   illustration:e=>panel(e,['а)',book1(0)],['б)',book1(1)]),workedIllustration:e=>panel(e,['а)',book1(0,true)],['б)',book1(1,true)]),
   work:['а) A → B: 7 клеток вправо. A → C: 4 клетки вниз. B → C: 7 клеток влево и 4 вниз.','б) A → B: 6 клеток влево. A → C: 5 клеток вверх. B → C: 6 клеток вправо и 5 вверх.','Вывод: у многоугольника удобно брать вершины; их легко соединить в том же порядке.'],
   steps:['Чтобы найти сдвиг, выбери одинаковую вершину на обеих фигурах. Например, бери верхний левый угол. Сосчитай, сколько клеток между этими вершинами по горизонтали и по вертикали.','К каждой другой вершине примени тот же сдвиг.']},
  {prompt:'Перерисуй фигуры по клеткам. Каждую сначала сдвинь на 7 клеток вправо, затем на 3 вниз. Обведи результаты разными цветами.',items:[],
   illustration:e=>panel(e,...figures.map((f,i)=>[f.name,book2[i]])),
   workedIllustration:e=>panel(e,...figures.map((f,i)=>[f.name,sol2[i]])),
   work:['На каждом рисунке синяя фигура — исходная. Оранжевый пунктир — после переноса на 7 клеток вправо. Зелёная фигура — после следующего переноса на 3 клетки вниз.'],
   steps:['Перемещай каждую вершину на одинаковое число клеток. Не переворачивай и не поворачивай фигуру.','По одному сдвигу вправо и вниз можно сразу построить итог, но в этой задаче нужно показать оба шага разными цветами.']},
  {prompt:'Начерти квадрат со стороной 5 клеток. Перенеси на 15 клеток вправо, потом на 8 влево. Покажи стрелкой, какой один перенос даст тот же результат.',items:[],
   solutionArt:plot3,
   work:['15 − 8 = 7.','Один перенос на 7 клеток вправо даёт тот же результат.'],
   steps:['Движения идут по одной линии, но в разные стороны. Поэтому вычитаем 8 из 15 и оставляем направление более длинного движения — вправо.']},
  {prompt:'Начерти квадрат со стороной 4 клетки. Сдвинь его на 7 клеток вправо, затем на 5 вниз. Как вернуть его на начальное место?',items:[],
   solutionArt:plot4,
   work:['Сначала сдвинь итоговый квадрат на 5 клеток вверх, затем на 7 влево. Так получится исходный квадрат.'],
   steps:['Чтобы отменить перенос, используй то же число клеток, но обратное направление.','Если нужна точная обратная траектория, отменяй шаги в обратном порядке: сначала последний, потом первый.']},
 ]
};
