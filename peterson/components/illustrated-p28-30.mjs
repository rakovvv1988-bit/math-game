/* Independent explanatory artwork for the verified part-two task records.
   The exercise/working paper remains owned by the reader. No source image, answer key or inferred printed geometry. */
const prefix='peterson-ref2025-workbook-2-';
const labels={
'028-2-1a':'Деление уголком','028-2-1b':'Деление уголком','028-2-2':'В цветочной лавке','028-2-3a':'От километров к метрам','028-2-3b':'Лента длины','028-3-star':'Меню кролика',
'029-1':'Перенос треугольника','029-2':'Перенос ромба','029-3':'Перенос пятиугольника','029-4':'Буквенный шифр','029-5':'В одних единицах','029-6-star':'Четыре опорные точки',
'030-1':'Зеркальная ось','030-2a':'Отрезок AB','030-2b':'Отрезок CD','030-2v':'Отрезок EF','030-3':'Буквенный шифр'};
export function paper2830(card){
 if(typeof card?.id!=='string'||!card.id.startsWith(prefix))return null;
 const k=card.id.slice(prefix.length),title=labels[k];if(!Object.hasOwn(labels,k))return null;
 const host=document.createElement('span');host.className='vw-paper2830';host.style.cssText='display:block;width:100%;max-width:28rem;margin:.5rem 0;color:#25364a';
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');host.append(svg);
 const at=(el,obj)=>{for(const [a,b] of Object.entries(obj))el.setAttribute(a,String(b));return el};
 at(svg,{viewBox:'0 0 280 100',width:'100%',role:'img','aria-label':title});
 const add=(tag,attrs,t)=>{const el=at(document.createElementNS(ns,tag),attrs);if(t!=null)el.textContent=t;svg.append(el);return el};
 const ink='#294862',blue='#087495',orange='#d77b32';
 const line=(x1,y1,x2,y2,c=ink,w=2)=>add('line',{x1,y1,x2,y2,stroke:c,'stroke-width':w});
 const dot=(cx,cy,r=3,fill=blue)=>add('circle',{cx,cy,r,fill});
 const rect=(x,y,width,height,fill,stroke='none',rx=0)=>add('rect',{x,y,width,height,fill,stroke,rx});
 const text=(x,y,t,size=13,c=ink)=>add('text',{x,y,fill:c,'font-family':'system-ui,sans-serif','font-size':size,'font-weight':600},t);
 const mesh=(x,y,w,h,step=12)=>{for(let i=0;i<=w;i+=step)line(x+i,y,x+i,y+h,'#d3e2e8',.8);for(let i=0;i<=h;i+=step)line(x,y+i,x+w,y+i,'#d3e2e8',.8)};
 rect(0,0,280,100,'#fcfaf3','#d8d6c9',8);
 if(k.startsWith('029-')&&['1','2','3'].includes(k.slice(4))){
 const pts=card.visualization?.rows;if(!Array.isArray(pts)||pts.some(r=>!Array.isArray(r)||!Number.isFinite(r[1])||!Number.isFinite(r[2])))return null;
 mesh(18,9,240,72);const s=pts.map(r=>[18+12*r[1],81-12*r[2]]);add('polygon',{points:s.map(p=>p.join(',')).join(' '),fill:'#d3eaf0',stroke:blue,'stroke-width':2});s.forEach(p=>dot(...p));text(18,96,'Исходная фигура',10);
 }else if(k.startsWith('030-2')){
 const v=card.visualization?.vertices;if(!Array.isArray(v)||v.length!==2||v.some(p=>!Array.isArray(p)||p.length!==2||p.some(x=>!Number.isFinite(x))))return null;
 mesh(20,9,240,72);line(140,9,140,81,orange);text(145,20,'m',12,orange);const p=v.map(([x,y])=>[140+12*x,81-12*y]);line(...p[0],...p[1],blue,3);const names={'a':'AB','b':'CD','v':'EF'}[k.slice(-1)];p.forEach(([x,y],i)=>{dot(x,y);text(x+5,y-3,names[i],10)});text(18,96,'Построй отражение отрезка',10);
 }else if(k.startsWith('028-2-1')){
 const v=card.visualization;if(!v||!Number.isFinite(v.dividend*v.scale)||!Number.isFinite(v.divisor*v.scale))return null;
 mesh(14,9,252,72);text(20,34,String(v.dividend*v.scale).replace(/\B(?=(\d{3})+(?!\d))/g,' '),18);text(160,34,String(v.divisor*v.scale),18);line(150,15,150,71);line(150,40,246,40);text(15,95,'Сократи одинаковое число нулей',11);
 }else if(k==='028-2-2'){
 line(46,45,46,80,'#537952',3);add('ellipse',{cx:54,cy:64,rx:10,ry:4,fill:'#78aa6c',transform:'rotate(-28 54 64)'});for(let i=0;i<5;i++){const a=i*Math.PI*.4;dot(46+9*Math.sin(a),40+9*Math.cos(a),7,'#eb9474')}dot(46,40,6,'#efca55');text(85,42,'1 цветок · 30 ₽',17);text(85,68,'Есть 160 ₽',16,blue);
 }else if(k==='028-3-star'){
 text(12,21,'Три варианта на день',12);['9 морковок','2 кочана','4 морковки','+ 1 кочан'].forEach((t,i)=>text([12,99,180,180][i],[53,53,48,66][i],t,12));line(92,30,92,72,'#d8d6c9');line(173,30,173,72,'#d8d6c9');text(12,90,'7 дней  ·  30 морковок за неделю',12,blue);
 }else if(k.startsWith('028-2-3')||k==='029-5'){
 rect(14,28,250,27,'#f3d37e',ink,2);for(let i=0;i<31;i++)line(20+i*7.8,29,20+i*7.8,i%5?35:43,ink,1);text(16,81,k==='028-2-3a'?'1 км = 1 000 м':k==='028-2-3b'?'1 м = 10 дм = 100 см':'Сначала приведи к одной единице',13);
 }else if(k==='029-6-star'){
 mesh(20,8,120,72);rect(56,20,48,48,'#d7eaf0',blue);[[56,20],[104,20],[56,68],[104,68]].forEach(p=>dot(...p,3,orange));text(149,39,'4 точки',14);text(149,59,'на границе',13);text(149,78,'новой фигуры',13);
 }else if(k==='030-1'){
 line(123,10,123,82,orange);line(75,47,171,47,ink);dot(75,47);dot(171,47);line(123,54,130,54);line(130,54,130,47);text(18,94,'Схема признака: ось посередине и под прямым углом',9);
 }else{
 const eq=card.visualization?.problems;if(!Array.isArray(eq)||eq.length!==4)return null;
 text(16,24,'Ключ: от большего ответа к меньшему',12);eq.forEach((s,i)=>{const l=String(s).match(/^[А-ЯЁ]:/u);if(l){rect(20+i*63,38,44,32,'#e1eff0',blue,4);text(35+i*63,60,l[0][0],18)}});text(18,89,'Реши примеры, затем расставь буквы',12);
 }
 return host;
}

export function renderWorkbookIllustration(card,{E,revealed=false}={}){return revealed?null:paper2830(card)}
