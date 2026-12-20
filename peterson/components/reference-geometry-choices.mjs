// Authored schematic geometry for explicit reference cards. No publisher raster assets.
const NS='http://www.w3.org/2000/svg';
const labelsAxis=['а','б','в'],labelsGraph=['A','B','C','D'];
const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
const point=(p,lo,hi,ylo,yhi)=>Array.isArray(p)&&p.length===2&&integer(p[0],lo,hi)&&integer(p[1],ylo,yhi);
export function normalizeReferenceGeometry(raw){
 if(raw?.kind==='reference_axis_choices'){
  const pairs=raw.pairs;
  if(!Array.isArray(pairs)||pairs.length!==3)return null;
  if(!pairs.every((q,i)=>q?.label===labelsAxis[i]&&Array.isArray(q.left)&&q.left.length===3&&q.left.every(p=>point(p,-5,-1,0,6))&&Array.isArray(q.right)&&q.right.length===3&&q.right.every(p=>point(p,1,5,0,6))))return null;
  return {kind:raw.kind,choices:pairs};
 }
 if(raw?.kind==='reference_path_choices'){
  const graphs=raw.graphs;
  if(!Array.isArray(graphs)||graphs.length!==4)return null;
  if(!graphs.every((g,i)=>g?.label===labelsGraph[i]&&Array.isArray(g.points)&&g.points.length>=4&&g.points.length<=8&&g.points.every(p=>point(p,0,160,0,120))&&Array.isArray(g.edges)&&g.edges.length>=4&&g.edges.length<=16&&g.edges.every(e=>Array.isArray(e)&&e.length===2&&e[0]!==e[1]&&e.every(n=>integer(n,0,g.points.length-1)))))return null;
  return {kind:raw.kind,choices:graphs};
 }
 return null;
}
export function renderReferenceGeometry(raw,doc){
 const model=normalizeReferenceGeometry(raw);
 if(!model||typeof doc?.createElement!=='function'||typeof doc?.createElementNS!=='function')return null;
 const make=(svg,tag,attrs={},str='')=>{const el=svg?doc.createElementNS(NS,tag):doc.createElement(tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));if(str)el.textContent=str;return el;};
 const h=(...args)=>make(false,...args),s=(...args)=>make(true,...args);
 const axis=model.kind==='reference_axis_choices';
 const group=h('section',{'aria-label':axis?'Три пары треугольников':'Четыре контура','style':'display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px'});
 for(const q of model.choices){
  const fig=h('figure',{style:'margin:0;text-align:center;min-width:0'});
  const aria=axis?'Рисунок '+q.label+'. Отступы точек A, B, C по горизонтали: слева '+q.left.map(p=>-p[0]).join(', ')+'; справа '+q.right.map(p=>p[0]).join(', ')+'. Высоты слева '+q.left.map(p=>p[1]).join(', ')+'; справа '+q.right.map(p=>p[1]).join(', ')+'.':'Контур '+q.label+'. Соединения отмеченных точек: '+q.edges.map(([a,b])=>(a+1)+' и '+(b+1)).join('; ')+'.';
  const svg=s('svg',{viewBox:'0 0 160 120',role:'img','aria-label':aria,width:160,height:120,style:'width:100%;height:auto;max-width:180px'});
  const line=(x1,y1,x2,y2,attrs={})=>s('line',{x1,y1,x2,y2,stroke:'currentColor','stroke-width':2.2,'stroke-linecap':'round',...attrs});
  const number=(x,y,n)=>s('text',{x,y,fill:'currentColor','text-anchor':'middle','font-size':9},n);
  if(axis){
   const pixel=([x,y])=>[80+12*x,19+14*y];
   for(let j=0;j<=6;j++)svg.append(line(17,19+14*j,143,19+14*j,{'stroke-width':.45,opacity:.35}));
   for(let j=-5;j<=5;j++)svg.append(line(80+12*j,19,80+12*j,103,{'stroke-width':.45,opacity:.35}));
   svg.append(line(80,13,80,108,{'stroke-width':0.9,'stroke-dasharray':'4 3'}),number(86,12,'l'));
   for(const [side,xyz] of [[1,q.left],[2,q.right]]){
    const ps=xyz.map(pixel);
    svg.append(s('polygon',{points:ps.map(p=>p.join(',')).join(' '),fill:'none',stroke:'currentColor','stroke-width':2.1}));
    for(const [i,[x,y]] of ps.entries()){
     svg.append(s('circle',{cx:x,cy:y,r:2.2,fill:'currentColor'}),number(x+(side===1?-6:6),y+9,['A','B','C'][i]+(side===1?'₁':'₂')));
    }
   }
  }else{
   for(const [a,b] of q.edges){const [x1,y1]=q.points[a],[x2,y2]=q.points[b];svg.append(line(x1,y1,x2,y2));}
   for(const [i,[x,y]] of q.points.entries()){
    svg.append(s('circle',{cx:x,cy:y,r:2.4,fill:'currentColor'}),
     number(x,y+(y>=89?13:-7),String(i+1)));
   }
  }
  fig.append(svg,h('figcaption',{},q.label));group.append(fig);
 }
 return group;
}
