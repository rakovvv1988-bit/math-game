/* Passive, independently drawn plates from the submitted 2026 workbook tasks.
 * Grid dimensions are image-measured for selected, separable fields only.
 * Existing written division and interactive solve components remain authoritative. */
const NS='http://www.w3.org/2000/svg', ink='#23374a', grid='#bdced9', blue='#246397', coral='#ae4c43', mint='#267766';
const K={14:['1-3a','1-3b','1-4-star'],16:['2a','2b'],17:['5','6-star'],18:['1a','1b'],19:['5-star']};
const fields={'14/1-3a':[31,3,['246 + 308 − 30 = 524 см','524 см = 5 м 24 см']],'14/1-3b':[31,3,['31 020 − 7 204 + 864','= 24 680 кг = 24 т 680 кг']],'16/2b':[12,7,['3с : 3 = 1с','','1д:3=0д(1д)','','12е : 3 = 4е','','312 : 3=104']],'17/5':[31,1,['(16 + 8) : 2 = 12']],'18/1b':[12,7,['4с : 2 = 2с','','6д : 2 = 3д','','0е : 2 = 0е','','460 : 2=230']],'19/5-star':[22,4,['240 + 80 = 320 (кг)','','Ответ: 320 кг.']]};
export function illustrationKey(c){const m=/^peterson-workbook-2-(014|016|017|018|019)-(.+)$/.exec(c?.id||'');if(!m||c.book!=='workbook'||c.part!==2||c.page!==Number(m[1])||c.edition_target!==2026||c.edition_verified!==true||c.source_verified!==true||c.edition?.isbn!=='978-5-09-128688-5'||!K[c.page].includes(m[2]))return null;return m[2]}
export function renderWorkbookIllustration(card,{E,revealed=false}={}){
 const key=illustrationKey(card);if(!key)return null;
 const doc=(typeof document!=='undefined'?document:null)??E?.('span')?.ownerDocument;if(!doc?.createElementNS)return null;
 const mk=(tag,attrs={},str)=>{const n=doc.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(str!==undefined)n.textContent=str;return n};
 let root;const canvas=(w,h,alt)=>{root=mk('svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':alt,class:'vw-lesson-plate',style:'display:block;width:100%;height:auto;max-height:18rem;margin:.5rem auto','data-leaf-illustration':card.id});return root};
 const add=(tag,attrs,str)=>{const n=mk(tag,attrs,str);root.append(n);return n};
 const line=(x1,y1,x2,y2,stroke=ink,sw=1,dash='')=>add('line',{x1,y1,x2,y2,stroke,'stroke-width':sw,'stroke-dasharray':dash});
 const txt=(x,y,s,size=14,color=ink,anchor='middle')=>add('text',{x,y,fill:color,'font-size':size,'font-weight':600,'font-family':'system-ui,sans-serif','text-anchor':anchor},s);
 const rect=(x,y,width,height,fill,stroke='none',rx=0)=>add('rect',{x,y,width,height,fill,stroke,rx});
 const lattice=(x,y,cols,rows,step)=>{for(let i=0;i<=cols;i++)line(x+i*step,y,x+i*step,y+rows*step,grid,.7);for(let i=0;i<=rows;i++)line(x,y+i*step,x+cols*step,y+i*step,grid,.7)};
 const path=(d,fill='none',stroke=ink,sw=2.2)=>add('path',{d,fill,stroke,'stroke-width':sw,'stroke-linecap':'round','stroke-linejoin':'round'});
 const finish=()=>{
  const info=fields[card.page+'/'+key];if(!info)return root;
  const [cols,rows,answers]=info,original=root,[,,w,h]=original.getAttribute('viewBox').split(' ').map(Number);
  const W=cols===12?Math.max(w,210):368,gap=8,step=cols===12?14:(W-12)/cols,fy=h+gap,H=fy+rows*step+7,X=(W-cols*step)/2;
  const desc=original.getAttribute('aria-label')+' Поле тетради: '+cols+' на '+rows+' клеток.'+(revealed?' '+answers.join(' '):'');
  canvas(W,H,desc);for(const attr of ['style','class','role','aria-label','data-leaf-illustration'])original.removeAttribute(attr);
  original.setAttribute('x',String((W-Math.min(w,W))/2));original.setAttribute('y','0');original.setAttribute('width',String(Math.min(w,W)));original.setAttribute('height',String(h));root.append(original);
  const paper=rect(X,fy,step*cols,step*rows,'#fffefa');paper.setAttribute('data-workbook-grid',cols+'x'+rows);
  lattice(X,fy,cols,rows,step);
  if(revealed){answers.forEach((row,j)=>{[...row].forEach((ch,i)=>{if(ch===' ')return;txt(X+(i+.5)*step,fy+(j+.76)*step,ch,step*.82,blue)});});}
  return root;
 };
 const p=card.page,v=card.visualization,a=card.answer;
 if(p===14&&/1-3/.test(key)){
  const len=key.endsWith('a');
  if(String(a)!==(len?'5,24':'24,680')||v?.kind!=='equations')return null;
  canvas(340,76,len?'Единицы длины: переводи в сантиметры.':'Единицы массы: переводи в килограммы.');
  const units=len?['м','дм','см','мм']:['т','кг','г'], n=units.length;
  units.forEach((u,i)=>{const x=8+i*320/n;rect(x,16,48,33,'#f8ead1',mint,6);txt(x+24,38,u,18);if(i+1<n)txt(x+64,38,len?'×10':'×1000',len?11:10,blue)});
  txt(170,69,len?'100 см = 1 м':'1000 кг = 1 т',13,blue);return finish();
 }
 if(p===14&&key==='1-4-star'){
  if(v?.kind!=='equations'||String(v.problems)!=='x : 12 = 0,0 : x = 5,x + 0 = x')return null;
  canvas(340,68,'Проверь, в какой записи ноль стоит на месте делимого, а в какой — делителя.');
  const phrases=revealed?['x = 0','Нет решений','Любое x']:['?','?','?'];
  for(let i=0;i<3;i++){rect(8+i*111,4,103,34,['#dce9ec','#f8ead1','#e1efdf'][i],'none',7);txt(60+i*111,27,phrases[i],12,blue);line(14+i*111,61,103+i*111,61,grid,1.3)}return root;
 }
 if((p===16||p===18)&&['1a','1b','2a','2b'].includes(key)){
  const is312=p===16;if(v?.kind!=='division'||v.dividend!==(is312?312:460)||v.divisor!==(is312?3:2)||a!==(is312?104:230))return null;
  canvas(340,97,is312?'Три сотни, один десяток, две единицы.':'Четыре сотни, шесть десятков.');
  const tri=(x,y,big)=>{const w=big?17:8,h=big?25:13;path('M'+x+' '+(y-h)+' l'+w+' '+h+' h-'+(2*w)+' Z',big?'#a0c8e5':'#f6d582',ink,1.1)};
  const dot=(x,y)=>add('circle',{cx:x,cy:y,r:3,fill:ink});
  if(!revealed){for(let i=0;i<(is312?3:4);i++)tri(30+i*40,40,true);for(let i=0;i<(is312?1:6);i++)tri(196+(i%3)*26,27+Math.floor(i/3)*19,false);if(is312){dot(249,25);dot(263,36)}txt(170,84,'Разложи на равные группы',14)}
  else{const cnt=is312?3:2;for(let i=0;i<cnt;i++){const x=7+i*330/cnt,w=324/cnt;rect(x,7,w,71,'#eaf4ef',mint,7);for(let j=0;j<(is312?1:2);j++)tri(x+23+j*38,36,true);if(is312){for(let j=0;j<4;j++)dot(x+56+(j%2)*12,22+Math.floor(j/2)*14)}else{for(let j=0;j<3;j++)tri(x+94+j*21,30,false)}txt(x+w/2,67,is312?'100 + 4':'200 + 30',13,blue)}txt(170,93,is312?'В десятках — 0':'В единицах — 0',13,blue)}
  return finish();
 }
 if(p===17&&key==='5'){
  if(v?.kind!=='bar_model'||String(v.values)!=='4,12'||a!==12)return null;
  canvas(340,85,'Две полосы: общая сумма 16, разница 8.');
  const x=86,w=70,extra=140;txt(42,28,'Меньше',11);rect(x,12,w,22,'#d7e9ef',blue,3);txt(42,55,'Больше',11);rect(x,39,w,22,'#d7e9ef',blue,3);rect(x+w,39,extra,22,'#f9d99c',coral,3);txt(x+w+extra/2,54,'+8',14);txt(x+w/2,26,revealed?'4':'?',15,blue);txt(x+w/2,54,revealed?'4':'?',15,blue);txt(170,81,'Вместе: 16',14,blue);return finish();
 }
 if(p===17&&key==='6-star'){
  if(v?.kind!=='bar_model'||String(a)!=='4,7,6,9')return null;
  canvas(340,126,'Суммы возрастов: братья 11, сёстры 15, Сергей и Лена 13. Сергей старше Лены на год.');
  const children=[['Андрей','Сергей',11,4,7],['Лена','Вера',15,6,9],['Лена','Сергей',13,6,7]];
  children.forEach(([l,r,t,la,ra],i)=>{const y=9+i*37;rect(6,y,105,31,'#eef5ef',mint,5);rect(119,y,105,31,'#e5f0f8',blue,5);txt(58,y+20,l+(revealed?' '+la:''),12);txt(171,y+20,r+(revealed?' '+ra:''),12);txt(250,y+20,'=',14);txt(294,y+20,String(t),17)});
  txt(170,123,'Сергей = Лена + 1',12,blue);return root;
 }
 if(p===19&&key==='5-star'){
  if(v?.kind!=='sequence'||a!==320)return null;
  canvas(350,112,'Три тигра, прибавь 240 кг — три медведя, прибавь 80 кг — четыре тигра.');
  const animal=(x,y,t)=>{const f=t?'#f7bd78':'#c69b6b';for(let j of [-1,1])add('circle',{cx:x+j*11,cy:y-10,r:6,fill:f,stroke:ink});rect(x-15,y-13,30,27,f,ink,11);for(let j of [-1,1])add('circle',{cx:x+j*6,cy:y-2,r:1.6,fill:ink});rect(x-7,y+3,14,7,'#f5e4c9',ink,4);if(t){for(let j of [-1,1])line(x+j*12,y-7,x+j*7,y-4,ink,2)}line(x,y-12,x,y-7,ink,1.7)};
  [3,3,4].forEach((n,i)=>{const y=17+i*36;for(let j=0;j<n;j++)animal(26+j*36,y,i!==1);if(i<2)txt(226,y+5,i===0?'+ 240 кг':'+ 80 кг',15,blue);else txt(226,y+5,revealed?'1 тигр = 320 кг':'1 тигр = ?',14,blue)});return finish();
 }
 return null;
}
