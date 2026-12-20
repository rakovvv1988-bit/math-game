// Authored analog clock diagrams. No publisher assets and no page-content assertions.
const SVG='http://www.w3.org/2000/svg';
const pad=n=>String(n).padStart(2,'0');
const subsequent=h=>h===12?1:h+1;
function endpoint(degrees,radius){
 const rad=degrees*Math.PI/180;
 const round=n=>Math.round(n*1000)/1000;
 return [round(80+radius*Math.sin(rad)),round(80-radius*Math.cos(rad))];
}
function mark(index){return index===0?12:index}
function dialText(h,m){
 const nearest=mark(Math.floor(m/5));
 const offset=m%5;
 const minute=offset===0?'длинная стрелка на отметке '+nearest:'длинная стрелка после отметки '+nearest+', через '+offset+(offset===1?' малое деление':' малых деления');
 const hour=m===0?'короткая стрелка на отметке '+h:'короткая стрелка между отметками '+h+' и '+subsequent(h);
 return hour+'; '+minute;
}
export function normalizeClockDials(raw){
 if(raw?.kind!=='clock_dials'||!Array.isArray(raw.dials)||raw.dials.length<1||raw.dials.length>4)return null;
 const dials=[];
 for(const d of raw.dials){
  const h=d?.hour,m=d?.minute;
  if(!Number.isInteger(h)||h<1||h>12||!Number.isInteger(m)||m<0||m>59)return null;
  const fromMidnight=h%12;
  dials.push({hour:h,minute:m,hourDegrees:30*h+0.5*m,minuteDegrees:6*m,
   accessibleDescription:dialText(h,m),times:[pad(fromMidnight)+':'+pad(m),pad(fromMidnight+12)+':'+pad(m)]});
 }
 return dials;
}
export function renderClockDials(raw,doc,showAnswers=false){
 const dials=normalizeClockDials(raw);
 if(!dials||typeof doc?.createElement!=='function'||typeof doc?.createElementNS!=='function'||typeof showAnswers!=='boolean')return null;
 const html=(tag,attrs={},label='')=>{const el=doc.createElement(tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));if(label)el.textContent=label;return el;};
 const svg=(tag,attrs={},label='')=>{const el=doc.createElementNS(SVG,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));if(label)el.textContent=label;return el;};
 const group=html('figure',{class:'clock-dial-group'});
 group.append(html('figcaption',{},'Авторская схема аналоговых часов'));
 const offset=Number.isInteger(raw.ordinal_offset)&&raw.ordinal_offset>=0&&raw.ordinal_offset<=3?raw.ordinal_offset:0;
 const list=html('ol',{class:'clock-dial-list',start:offset+1});
 for(const [i,d] of dials.entries()){
  const li=html('li',{class:'clock-dial-item'});
  const el=svg('svg',{viewBox:'0 0 160 160',width:160,height:160,role:'img','aria-label':'Часы '+(i+1+offset)+': '+d.accessibleDescription});
  el.append(svg('circle',{cx:80,cy:80,r:70,fill:'none',stroke:'currentColor','stroke-width':2}));
  for(let k=0;k<60;k++){
   let large=k%5===0;
   const [x,y]=endpoint(k*6,large?62:66),[x2,y2]=endpoint(k*6,69);
   el.append(svg('line',{x1:x,y1:y,x2,y2,stroke:'currentColor','stroke-width':large?2:0.6}));
  }
  for(let k=1;k<=12;k++){
   const [x,y]=endpoint(k*30,51);
   el.append(svg('text',{x,y:y+4,fill:'currentColor','font-size':11,'text-anchor':'middle'},String(k)));
  }
  for(const [kind,degrees,radius,width] of [['hour',d.hourDegrees,30,4],['minute',d.minuteDegrees,45,2]]){
   const [x2,y2]=endpoint(degrees,radius);
   el.append(svg('line',{x1:80,y1:80,x2,y2,'data-hand':kind,stroke:'currentColor','stroke-width':width,'stroke-linecap':'round'}));
  }
  el.append(svg('circle',{cx:80,cy:80,r:3,fill:'currentColor'}));
  li.append(el);
  if(showAnswers)li.append(html('p',{},d.times.join(' или ')));
  list.append(li);
 }
 group.append(list);
 return group;
}
