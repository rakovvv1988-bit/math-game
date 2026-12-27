/* Independent explanatory diagrams for verified mathematical facts on three submitted leaves.
   The reader owns navigation, controls and solutions. No photo assets or answer controls here. */
const NS='http://www.w3.org/2000/svg', ink='#23374a', grid='#bdced9', blue='#246397', coral='#ae4c43', mint='#267766';
const K={31:['1','2a','2b','3','4-star'],32:['1','2a','2b','2v','3','4-star'],33:['1-1-a','1-1-b','1-2','1-3','2-1-a','2-1-b']};
const shapes={31:{'1':'reference_axis_choices','2a':'line_reflection','2b':'line_reflection','3':'division','4-star':'equations'},32:{'1':'table','2a':'line_reflection','2b':'line_reflection','2v':'line_reflection','3':'number_line','4-star':'equations'},33:{'1-1-a':'line_reflection','1-1-b':'line_reflection','1-2':'equations','1-3':'equations','2-1-a':'line_reflection','2-1-b':'line_reflection'}};
export function reflected([x,y],a){return a.orientation==='vertical'?[2*a.at-x,y]:[x,2*a.at-y]}
export function illustrationKey(c){const m=/^peterson-ref2025-workbook-2-(031|032|033)-(.+)$/.exec(c?.id||'');if(!m||c.book!=='workbook'||c.part!==2||c.page!==Number(m[1])||c.mode!=='reference-2025'||c.reference_year!==2025||!K[c.page].includes(m[2])||c.visualization?.kind!==shapes[c.page][m[2]])return null;return m[2]}
// Measured from the user's unedited photo pixels, counting spaces between blue lines.
// Order is columns, rows; these are writing areas, not full-page geometry.
const paperFields={
 '31/3':[23,10,['243 кг = 243 000 г','243 000 : 700 =','347 (ост. 100)','347 · 700 = 242 900','242 900 + 100 = 243 000','Ответ: 347 караваев,','останется 100 г.']],
 '31/4-star':[31,5,['7 235 = 72 · 100 + 3 · 10 + 5','72 + 3 + 5 = 80','7 235 = 71 · 100 + 13 · 10 + 5','71 + 13 + 5 = 89','Однозначного ответа нет.']],
 '32/3':[22,5,['3 м 2 дм = 320 см','320 : 40 = 8','8 + 1 = 9','Ответ: 9 колец.']],
 '32/4-star':[31,1,['Т О П О Т']],
 '33/1-2':[31,6,['3 068 100 : x = 90','x = 3 068 100 : 90','x = 34 090','34 090 · 90 = 3 068 100']],
 '33/1-3':[30,1,['28 + 4 − 0 = 32']]
};
const validPt=p=>Array.isArray(p)&&p.length===2&&p.every(n=>Number.isSafeInteger(n)&&Math.abs(n)<=32);
export function renderWorkbookIllustration(card,{E,revealed=false}={}){
 const key=illustrationKey(card);if(!key)return null;
 const doc=(typeof document!=='undefined'?document:null)??E?.('span')?.ownerDocument;if(!doc?.createElementNS)return null;
 const mk=(tag,attrs={},str)=>{const n=doc.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(str!==undefined)n.textContent=str;return n};
 let root;const canvas=(w,h,alt)=>{root=mk('svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':alt,class:'vw-lesson-plate',style:'display:block;width:100%;height:auto;max-height:19rem;margin:.5rem auto;overflow:visible','data-leaf-illustration':card.id});return root};
 const add=(tag,attrs,str)=>{const n=mk(tag,attrs,str);root.append(n);return n};
 const line=(x1,y1,x2,y2,stroke=ink,sw=1,dash='')=>add('line',{x1,y1,x2,y2,stroke,'stroke-width':sw,'stroke-dasharray':dash});
 const txt=(x,y,s,size=14,color=ink,anchor='middle')=>add('text',{x,y,fill:color,'font-size':size,'font-weight':600,'font-family':'system-ui,sans-serif','text-anchor':anchor},s);
 const path=(d,fill='none',stroke=ink,sw=2.2)=>add('path',{d,fill,stroke,'stroke-width':sw,'stroke-linecap':'round','stroke-linejoin':'round'});
 const rect=(x,y,width,height,fill,stroke='none',rx=0)=>add('rect',{x,y,width,height,fill,stroke,rx});
 const poly=(ps,close,color=ink,fill='none',dash='')=>add(close?'polygon':'polyline',{points:ps.map(p=>p.join(',')).join(' '),fill,stroke:color,'stroke-width':2.5,'stroke-linejoin':'round','stroke-linecap':'round','stroke-dasharray':dash});
 const lattice=(x,y,cols,rows,step)=>{for(let i=0;i<=cols;i++)line(x+i*step,y,x+i*step,y+rows*step,grid,.7);for(let i=0;i<=rows;i++)line(x,y+i*step,x+cols*step,y+i*step,grid,.7)};
 const finish=()=>{
  const info=paperFields[card.page+'/'+key];if(!info)return root;
  const [cols,rows,answers]=info,original=root,[,,w,h]=original.getAttribute('viewBox').split(' ').map(Number);
  const W=368,gap=8,step=(W-12)/cols,fy=h+gap,H=fy+rows*step+7;
  const desc=original.getAttribute('aria-label')+' Поле тетради: '+cols+' на '+rows+' клеток.'+(revealed?' '+answers.join(' '):'');
  canvas(W,H,desc);original.removeAttribute('style');original.removeAttribute('class');original.removeAttribute('role');original.removeAttribute('aria-label');original.removeAttribute('data-leaf-illustration');
  original.setAttribute('x',String((W-Math.min(w,W))/2));original.setAttribute('y','0');original.setAttribute('width',String(Math.min(w,W)));original.setAttribute('height',String(h));root.append(original);
  const paper=rect(6,fy,step*cols,step*rows,'#fffefa');paper.setAttribute('data-workbook-grid',cols+'x'+rows);
  lattice(6,fy,cols,rows,step);
  if(revealed){answers.forEach((row,j)=>{[...row].forEach((ch,i)=>{if(ch===' ')return;txt(6+(i+.5)*step,fy+(j+.76)*step,ch,step*.82,blue)});});}
  return root;
 }; const v=card.visualization,p=card.page;
 if(v.kind==='line_reflection'){
  if(!['vertical','horizontal'].includes(v.axis?.orientation)||!Number.isSafeInteger(v.axis.at)||!Array.isArray(v.vertices)||v.vertices.length<2||v.vertices.length>24||!v.vertices.every(validPt))return null;
  const vertical=v.axis.orientation==='vertical', coords=v.vertices.map(q=>reflected(q,v.axis));
  const [x0,x1,y0,y1]=p===33?[0,12,0,8]:p===32?[-5,5,0,8]:[-8,8,0,8];
  if([...v.vertices,...coords].some(([x,y])=>x<x0||x>x1||y<y0||y>y1))return null;
  const s=15,X=x=>9+s*(x-x0),Y=y=>9+s*(y1-y),point=([x,y])=>[X(x),Y(y)];
  canvas(18+(x1-x0)*s,18+(y1-y0)*s,'Клетчатое поле. '+(vertical?'Вертикальная':'Горизонтальная')+' ось и исходная фигура'+(revealed?'; отражение показано синим пунктиром.':'.'));
  lattice(X(x0),Y(y1),x1-x0,y1-y0,s);if(vertical)line(X(v.axis.at),Y(y0),X(v.axis.at),Y(y1),coral,1.8);else line(X(x0),Y(v.axis.at),X(x1),Y(v.axis.at),coral,1.8);
  poly(v.vertices.map(point),v.closed);if(revealed){poly(coords.map(point),v.closed,blue,'none','4 3');for(const q of coords){const [cx,cy]=point(q);add('circle',{cx,cy,r:2.1,fill:blue})}}return finish();
 }
 if(p===31&&key==='1'){
  if(!Array.isArray(v.pairs)||v.pairs.length!==3||!v.pairs.every(q=>[q.left,q.right].every(a=>Array.isArray(a)&&a.length===3&&a.every(validPt))))return null;
  canvas(342,92,'Три пары треугольников по сторонам вертикальной оси'+(revealed?'; подходящая пара выделена.':'.'));
  v.pairs.forEach((g,i)=>{const ox=3+i*114;rect(ox,2,109,88,revealed&&i===2?'#e1f3ea':'#fcfbf5','none',7);lattice(ox+5,9,10,7,9.5);line(ox+52.5,9,ox+52.5,75.5,coral,1.3);const f=q=>q.map(([x,y])=>[ox+52.5+x*9.5,75.5-y*9.5]);poly(f(g.left),true,ink);poly(f(g.right),true,ink);txt(ox+55,86,g.label,10)});return finish();
 }
 if(p===32&&key==='1'){
  if(String(card.answer)!=='1,2,2,4,2,1')return null;
  canvas(320,130,'Трапеция, ромб, овал; квадрат, прямоугольник и треугольник'+(revealed?'. Пунктир показывает оси симметрии.':'.'));
  const cs=[[52,32],[160,32],[268,32],[52,98],[160,98],[268,98]];
  cs.forEach(([x,y],i)=>{if(i===2)add('ellipse',{cx:x,cy:y,rx:35,ry:19,fill:'#fff8e6',stroke:ink,'stroke-width':2});else{const ps=[[[-32,18],[-13,-18],[13,-18],[32,18]],[[-36,0],[0,-19],[36,0],[0,19]],[],[[-20,-20],[20,-20],[20,20],[-20,20]],[[-32,-18],[32,-18],[32,18],[-32,18]],[[-32,18],[0,-18],[32,18]]][i];poly(ps.map(([a,b])=>[a+x,b+y]),true,ink,'#fff8e6')}
   if(revealed){line(x,y-25,x,y+25,blue,1.8,'4 3');if([1,2,3,4].includes(i))line(x-40,y,x+40,y,blue,1.8,'4 3');if(i===3){line(x-22,y-22,x+22,y+22,blue,1.8,'4 3');line(x-22,y+22,x+22,y-22,blue,1.8,'4 3')}}});return finish();
 }
 if(p===32&&key==='3'){
  if(String(v.points)!=='0,40,80,120,160,200,240,280,320'||card.answer!==9)return null;
  canvas(355,102,'Карниз шириной 3 м 2 дм. Между соседними кольцами 40 см.'+(revealed?' Восемь промежутков и девять колец.':''));
  line(17,19,338,19,ink,4);path('M18 37 Q28 31 38 37 T58 37 T78 37 T98 37 T118 37 T138 37 T158 37 T178 37 T198 37 T218 37 T238 37 T258 37 T278 37 T298 37 T318 37 L338 37 L338 62 Q178 87 18 62 Z','#e0eee2',mint,1.4);
  const pts=revealed?v.points.map(q=>17+q):[17,57];pts.forEach(x=>add('ellipse',{cx:x,cy:27,rx:4,ry:9,stroke:'#965521','stroke-width':2.2,fill:'none'}));
  line(17,82,57,82,coral,1.4);txt(37,98,'40 см',11);txt(187,97,revealed?'8 промежутков  ·  9 колец':'Ширина: 3 м 2 дм',13);return finish();
 }
 if(p===31&&key==='3'){
  if(v.dividend!==2430||v.divisor!==7)return null;
  canvas(300,78,'Мука и один каравай: запас 243 кг, на один каравай 700 г.');
  path('M17 56 Q12 34 28 31 L25 13 L54 13 L51 31 Q66 39 61 57 Q42 65 17 56Z','#edd9af','#886e47',1.8);line(28,29,52,29,ink,1.4);
  path('M186 49 Q185 24 217 23 Q248 21 257 48 Q232 58 186 49Z','#e7af60','#965521',2);for(let j=0;j<3;j++)path('M'+(198+j*13)+' 37 q4 -8 8 -8','none','#97652c',1.6);
  txt(40,74,'243 кг',13);txt(218,74,'700 г',13);line(85,39,161,39,grid,2);return finish();
 }
 if(p===31&&key==='4-star'){
  canvas(310,73,'Банкноты по 100 и 10 рублей и монеты по рублю.');rect(14,12,98,47,'#d9eee8',mint,7);txt(63,43,'100 ₽',20);rect(120,19,86,40,'#e1ebf4',blue,6);txt(163,46,'10 ₽',18);add('circle',{cx:252,cy:38,r:23,fill:'#f7dd93',stroke:'#927130'});txt(252,44,'1 ₽',16);return finish();
 }
 if(p===32&&key==='4-star'){
  canvas(315,56,'Посмотри, как слово читается в двух направлениях.'+(revealed?' Пример: АННА.':''));
  txt(157,27,revealed?'А Н Н А':'Слово',20);path('M57 34 H101 l-6 -4 M101 34 l-6 4');path('M257 34 H213 l6 -4 M213 34 l6 4');if(revealed)line(157,2,157,36,coral,1.7,'4 3');return finish();
 }
 if(p===33&&key==='1-2'){
  if(card.answer!==34090)return null;
  canvas(360,62,'Делимое три миллиона шестьдесят восемь тысяч сто; делитель неизвестен, частное девяносто.');
  txt(72,20,'Делимое',11);txt(180,20,'Делитель',11);txt(292,20,'Частное',11);txt(72,46,'3 068 100',20);txt(180,46,revealed?'34 090':'?',20,blue);txt(292,46,'90',20);return finish();
 }
 if(p===33&&key==='1-3'){
  if(card.answer!==32)return null;canvas(340,48,'Порядок действий: скобки, умножение и деление, сложение и вычитание.');for(const [i,t] of ['(  )','×   :','+   −'].entries()){const x=8+i*113;rect(x,6,92,34,['#f8ead1','#dce9ec','#e5e9f4'][i],'none',7);txt(x+46,30,t,19);if(i<2)txt(x+102,29,'›',19)}return finish();
 }
 return null;
}
