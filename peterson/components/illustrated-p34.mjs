/* Independent p34 explanatory diagrams and measured answer fields, aligned to user-provided photo.
   No scan, physical-page reconstruction, or answer-key changes. Year/ISBN not inferred. */
const prefix='peterson-ref2025-workbook-2-034-';
const spec={
 '2-2':{answer:28050,cols:31,rows:6,write:['x × 80 = 2 244 000','x = 2 244 000 : 80','x = 28 050','Проверка: 28 050 × 80 =','2 244 000']},
 '2-3':{answer:2,cols:30,rows:1,write:['30 : 3 − 5 × 2 + 18 : 9 = 2']},
 '3':{answer:100,cols:31,rows:5,write:['3 м = 30 дм; 1 м = 10 дм','30 × 10 × 4 = 1200 дм³','1200 дм³ = 1200 л','1200 : 12 = 100 (в.)','Ответ: 100 вёдер.']},
 '4a':{answer:40,cols:31,rows:1,write:['30 : 6 × 8 = 40 (дн.)']},
 '4b':{answer:23,cols:31,rows:1,write:['92 : (36 : 9) = 23 (арб.)']},
 '5-star':{answer:'=',write:['75 × 56 = 56 × 75']}
};
const key=card=>typeof card?.id==='string'&&card.id.startsWith(prefix)&&Number(card.page)===34&&Number(card.part)===2?card.id.slice(prefix.length):'';
const own=card=>{const k=key(card);return Object.hasOwn(spec,k)&&card.answer===spec[k].answer?spec[k]:null};
export function renderWorkbookIllustration(card,{E,revealed=false}={}){
 if(!own(card)||revealed||typeof E!=='function')return null;
 const k=key(card);
 if(k==='2-2'||k==='2-3'||k==='5-star'){
  const values=card.visualization?.problems;
  if(!Array.isArray(values)||values.length!==(k==='5-star'?2:1)||values.some(v=>!/^([x\d\s×+:()−=]+)$/u.test(v)))return null;
  return E('span',{class:'vw-p34-expression',style:'display:block;min-width:0;font:600 clamp(.85rem,2.2vw,1.1rem)/1.5 system-ui;overflow-wrap:anywhere;'},...values.map(v=>E('span',{style:'display:block;'},v)));
 }
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 const set=(el,attr)=>{for(const[n,v]of Object.entries(attr))el.setAttribute(n,String(v));return el};
 set(svg,{viewBox:'0 0 300 110',width:'100%',role:'img','aria-label':k==='3'?'Вместимость резервуара':k==='4a'?'Домики и дни':'Арбузы и люди'});
 const a=(tag,attr,txt)=>{const el=set(document.createElementNS(ns,tag),attr);if(txt!=null)el.textContent=txt;svg.append(el);return el};
 const line=(x1,y1,x2,y2)=>a('line',{x1,y1,x2,y2,stroke:'#355369','stroke-width':1.7});
 const poly=(points,fill)=>a('polygon',{points,fill,stroke:'#355369','stroke-width':1.5});
 const txt=(x,y,t,size=13)=>a('text',{x,y,fill:'#253648','font-family':'system-ui,sans-serif','font-size':size,'font-weight':600},t);
 a('rect',{x:0,y:0,width:300,height:110,rx:9,fill:'#fcfaf3',stroke:'#c8d6db'});
 if(k==='3'){
  poly('34,36 162,36 191,16 64,16','#ccebf3');poly('34,36 162,36 162,75 34,75','#a1cee0');poly('162,36 191,16 191,55 162,75','#8bb7cf');
  txt(81,92,'3 м');txt(171,13,'1 м',11);txt(3,60,'4 дм',11);
  poly('221,46 267,46 259,87 229,87','#c1dcdf');a('ellipse',{cx:244,cy:46,rx:23,ry:7,fill:'#f0fafc',stroke:'#355369'});a('path',{d:'M224 48 Q242 13 264 48',fill:'none',stroke:'#355369','stroke-width':2});txt(228,75,'12 л',11);
 }else if(k==='4a'){
  const house=(x,y)=>{poly((x)+','+(y+11)+' '+(x+17)+','+y+' '+(x+34)+','+(y+11),'#e9b46b');a('rect',{x:x+4,y:y+11,width:26,height:23,fill:'#d5e7ee',stroke:'#355369'});a('rect',{x:x+14,y:y+23,width:6,height:11,fill:'#9d7b61'});};
  Array.from({length:6},(_,i)=>house(10+i*41,8));txt(12,65,'6 домов  →  30 дней');txt(12,91,'8 домов  →  ? дней');
 }else{
  const melon=(x,y)=>{a('ellipse',{cx:x,cy:y,rx:13,ry:9,fill:'#80b577',stroke:'#477851'});for(let dx of [-5,0,5])a('path',{d:'M'+(x+dx)+' '+(y-8)+' Q'+(x+dx+5)+' '+y+' '+(x+dx)+' '+(y+8),stroke:'#477851',fill:'none'})};
  for(let i=0;i<9;i++)melon(22+i*31,24);txt(12,62,'9 арбузов  →  36 человек');txt(12,89,'? арбузов  →  92 человека');
 }
 return svg;
}
export function renderWorkbookAnswerField(card,{E,revealed=false}={}){
 const x=own(card);if(!x||typeof E!=='function')return null;
 if(!x.cols)return E('span',{class:'vw-p34-ruled',style:'display:block;min-height:1.55rem;border-bottom:1px solid #879fae;color:#255997;font:italic .9rem/1.3 system-ui;'},revealed?x.write[0]:'\u00a0');
 const {cols:c,rows:r,write}=x;
 return E('span',{class:'vw-original-work-area','aria-label':'Поле для записи по фото: '+c+' × '+r+' клеток',style:'display:grid;container-type:inline-size;width:100%;max-width:calc('+c+' * 1.25rem);aspect-ratio:'+c+'/'+r+';box-sizing:border-box;grid-template-rows:repeat('+r+',minmax(0,1fr));align-items:center;border:1px solid #879fae;background-image:linear-gradient(to right,#a8bcc8 1px,transparent 1px),linear-gradient(to bottom,#a8bcc8 1px,transparent 1px);background-size:calc(100% / '+c+') calc(100% / '+r+');'},...(revealed?write.map((l,i)=>E('span',{style:'grid-row:'+(i+1)+';font:italic min(.95rem,'+(85/c).toFixed(2)+'cqi)/1 system-ui;padding-inline:.35em;color:#255997;white-space:nowrap;'},l)):[]));
}
