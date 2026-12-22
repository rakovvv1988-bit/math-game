const first=[
 {rows:10,cols:8,axis:{kind:'v',value:4},kind:'circles',left:[[3,3]],right:[[5,7]],radius:2,letters:[['О'],['О₁']]},
 {rows:10,cols:8,axis:{kind:'h',value:5},kind:'triangle',left:[[2,4],[4,1],[7,1]],right:[[2,9],[4,6],[7,6]],letters:[['A','C','B'],['A₁','C₁','B₁']]},
 {rows:10,cols:8,axis:{kind:'d',value:9},kind:'segment',left:[[1,3],[6,2]],right:[[6,8],[7,3]],letters:[['D','E'],['D₁','E₁']]}
];
const second=[
 {rows:10,cols:12,axis:{kind:'h',value:5},kind:'triangle',left:[[2,1],[4,4],[10,2]],radius:0,letters:[['K','D','M'],['K₁','D₁','M₁']]},
 {rows:10,cols:12,axis:{kind:'v',value:6},kind:'circles',left:[[4,5]],radius:3,letters:[['O'],['O₁']]}
];
const reflected=({kind,value},[x,y])=>kind==='v'?[2*value-x,y]:kind==='h'?[x,2*value-y]:[value-y,value-x];
const equals=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function art(e,W,H,body,alt){
 const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf8ef"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(source),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
function canvasDiagram(e,spec,{worked=false,reveal=false}={}){
 const {rows,cols,axis,kind,left,radius,letters}=spec;
 const right=spec.right|| (reveal?left.map(p=>reflected(axis,p)):null);
 const pad=7,gap=15,w=2*pad+cols*gap,h=2*pad+rows*gap;
 const X=x=>pad+gap*x,Y=y=>pad+gap*y, pt=([x,y])=>X(x)+','+Y(y);
 const grid='<path d="'+Array.from({length:cols+1},(_,i)=>'M'+X(i)+' '+Y(0)+'V'+Y(rows)).join('')+
  Array.from({length:rows+1},(_,i)=>'M'+X(0)+' '+Y(i)+'H'+X(cols)).join('')+'" fill="none" stroke="#a9d8e3" stroke-width=".75"/>';
 const values=axis.kind==='h'?[[.18,axis.value],[cols-.18,axis.value],[.7,axis.value+.75]]:
  axis.kind==='v'?[[axis.value,.15],[axis.value,rows-.15],[axis.value+.36,.8]]:[[.38,axis.value-.38],[cols-.45,axis.value-cols+.45],[.55,axis.value-1.08]];
 const axisSvg='<polyline points="'+values.slice(0,2).map(pt).join(' ')+'" fill="none" stroke="#9e5989" stroke-width="2"/>'+
  '<text x="'+X(values[2][0])+'" y="'+Y(values[2][1])+'" font-size="12" font-family="serif" font-style="italic" fill="#81516f">l</text>';
 const labelOffsets=kind==='circles'?[[-.4,.75]]:kind==='segment'?[[-.85,.9],[-.7,-.15]]:[[-.75,.65],[-.85,-.25],[.18,-.25]];
 const shape=(points,marks,color,solution=false)=>{
  const rendering=kind==='circles'?'<circle cx="'+X(points[0][0])+'" cy="'+Y(points[0][1])+'" r="'+(radius*gap)+'" fill="none" stroke="'+color+'" stroke-width="1.5"/>':
    '<'+(kind==='triangle'?'polygon':'polyline')+' points="'+points.map(pt).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="1.6"/>';
  const labels=points.map(([x,y],i)=>{
   const [dx,dy]=labelOffsets[i];const fx=solution&&axis.kind==='v'?+.2:dx,fy=solution&&axis.kind==='h'?-dy:dy;
   return '<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="2" fill="'+color+'"/><text x="'+X(x+fx)+'" y="'+Y(y+fy)+'" fill="'+color+'" font-family="sans-serif" font-size="11">'+marks[i]+'</text>';
  }).join('');
  return rendering+labels;
 };
 const joins=worked&&right?left.map((p,i)=>'<polyline points="'+pt(p)+' '+pt(right[i])+'" fill="none" stroke="#647da4" stroke-width="1" stroke-dasharray="3 3"/>').join(''):'';
 const rhs=right?shape(right,letters[1],reveal?'#3e749c':'#38505d',reveal):'';
 const alt=[
  axis.kind==='h'?'Ось горизонтальная.':axis.kind==='v'?'Ось вертикальная.':'Ось наклонная.',
  kind==='circles'?(right?'Показаны две равные окружности с отмеченными центрами.':'Показана окружность с центром O.'):kind==='triangle'?(right?'Показаны два треугольника.':'Показан треугольник KDM.'):'Показаны два отрезка.',
  worked&&right?(reveal?'Между соответствующими точками проведены перпендикуляры к оси.':'Между соответствующими точками проведены вспомогательные отрезки.'):''
 ].filter(Boolean).join(' ');
 return art(e,w,h,grid+axisSvg+joins+shape(left,letters[0],'#38505d')+rhs,alt);
}
const live=(e,list,flags)=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:.45rem;margin:.5rem 0;'},...list.map((s,i)=>e('figure',{style:'margin:0;'},e('figcaption',{},['а','б','в'][i]+')'),canvasDiagram(e,s,flags))));
function rulePanel(e){
 const original=[[63,37],[38,57],[71,89]],axis=85;
 const mirrors=original.map(([x,y])=>[2*axis-x,y]);
 const poly=(ps,fill)=>'<polygon points="'+ps.map(x=>x.join(',')).join(' ')+'" fill="'+fill+'" stroke="#547b83" stroke-width="1.5"/>';
 const marks=(ps,labels)=>ps.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="2.4" fill="#93466d"/><text x="'+(x+(i===1?-12:5))+'" y="'+(y-5)+'" font-size="11" fill="#365568" font-family="sans-serif">'+labels[i]+'</text>').join('');
 const joins=original.map(([x,y],i)=>'<path d="M'+x+' '+y+'H'+mirrors[i][0]+'m'+(axis-mirrors[i][0])+' 0v6h6" fill="none" stroke="#7692aa" stroke-width=".9" stroke-dasharray="3 2"/>').join('');
 const panes=['Выбор опорных точек','Отражение точек','Построение фигуры'];
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;'},...panes.map((label,i)=>{
  const source='<path d="M85 20v84" stroke="#426179" stroke-width="1.5"/><text x="90" y="23" font-size="11" font-style="italic" fill="#426179">l</text>'+
   poly(original,'#b3dcc1')+(i>0?joins:'')+(i===2?poly(mirrors,'#e6bad5'):'')+marks(original,['A','B','C'])+(i>0?marks(mirrors,['A₁','B₁','C₁']):'');
  return e('figure',{style:'margin:0;'},art(e,173,113,source,label+'.'),e('figcaption',{},(i+1)+') '+label));
 }));
}
const guide=e=>art(e,81,138,'<g transform="translate(40 14)" stroke="#6b8496" stroke-width="1.4"><circle cy="25" r="13" fill="#efc49a"/><path d="M-13 24q-2-14 10-17 13 0 18 13l6 1-3 5z" fill="#e1a56d"/><rect x="-12" y="37" width="25" height="38" rx="8" fill="#edce74"/><path d="M-6 75v20m12-20v20m-16-48-11 20m32-20 8-14" fill="none" stroke-width="4" stroke-linecap="round"/><path d="M22 44v56m-8 0h19" fill="none" stroke="#bc9b61" stroke-width="3"/><circle cx="-4" cy="24" r="1.1" fill="#445968"/><circle cx="4" cy="24" r="1.1" fill="#445968"/></g>',
 'Персонаж с опорой рядом с чертежами.');
export const verificationPart2_43={first:first.map(s=>s.left.every((p,i)=>equals(reflected(s.axis,p),s.right[i]))),
 second:second.map(s=>s.left.map(p=>reflected(s.axis,p))),secondDistances:[4,1,3,2],radius:3};
export const pagePart2_43={title:'Построение симметричных фигур',lesson:17,first:1,ruleAfter:1,
 rule:'Выбери опорные точки, например вершины фигуры или центр окружности. Для каждой точки проведи перпендикуляр к оси и отложи на другой стороне то же расстояние до неё. Построй отражённую фигуру по новым точкам; точки на оси остаются на месте.',
 ruleIllustration:rulePanel,
 tasks:[
 {prompt:'Выясни, какие пары фигур являются отражениями друг друга относительно прямой l. Объясни, как ты это проверил.',items:[],
  illustration:e=>e('div',{},live(e,first,{}),e('p',{},'Как построить отражение данной фигуры?')),workedIllustration:e=>live(e,first,{worked:true}),
  work:['а) Нет. Центры окружностей по разные стороны и на одинаковом расстоянии от вертикальной оси, но один центр ниже другого. Их соединяющий отрезок наклонный, не горизонтальный.','б) Нет. Например, точка A находится на одну клетку выше оси, а A₁ — на четыре клетки ниже. При отражении расстояния должны совпадать.','в) Да. Отрезки DD₁ и EE₁ пересекают ось под прямым углом, а ось делит каждый из них пополам.'],
  steps:['Проверь соответствующие точки: соединяющий отрезок должен быть перпендикулярен прямой l, а пересечение с осью должно приходиться на его середину.','Чтобы получить отражение фигуры, выполни это для её опорных точек и восстанови рисунок по ним.']},
 {prompt:'Построй отражения двух данных фигур относительно прямой l. Проверь построения, используя кальку.',items:[],
  illustration:e=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.4rem;'},live(e,second,{}),guide(e)),
  workedIllustration:e=>live(e,second,{worked:true,reveal:true}),
  work:['а) K находится на 4 клетки выше оси, D — на 1, M — на 3. Отложи под осью столько же клеток прямо под каждой вершиной. Соедини K₁, D₁ и M₁.','б) Центр O расположен на 2 клетки левее оси. Пометь O₁ на 2 клетки правее, на той же горизонтали, и построй окружность с тем же радиусом — 3 клетки.'],
  steps:['Радиус при отражении не изменяется. Отражать каждую точку окружности по отдельности не нужно: достаточно построить отражение центра.','На кальке перенеси ось и исходную фигуру. Переверни её относительно оси: контур должен лечь на построенную фигуру.']}
 ]};
