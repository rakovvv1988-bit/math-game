import {renderWorkbookIllustration as drawSteps} from './independent-plates-p2-steps.mjs?v=20261228-steps1';
import {renderWorkbookIllustration as drawVolume} from './independent-plates-p2-extra.mjs?v=20261228-volume1';
// Independent time-teaching diagrams. These are not measurements of a printed sheet.
const prefix='peterson-ref2025-workbook-2-';
const clocks={
 '043-1-2a':['read',[[10,40],[1,25],[6,15]]],
 '044-2-2a':['read',[[9,10],[6,45],[7,30]]],
 '043-1-2b':['draw',['08:00','23:20','10:35']],
 '044-2-2b':['draw',['16:00','02:40','17:05']]
};
const intervals={
 '041-3':[['08:30','15:50'],['21:00','08:00',true]],
 '043-1-3':[['11:25','19:40']],
 '049-5':[['08:35','18:25']],
 '050-4':[['10:25','14:10']],
 '056-1-3':[['04:46','22:12']]
};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const pad=n=>String(n).padStart(2,'0');
const fmt=(h,m)=>pad(h)+':'+pad(m);
const minutes=s=>Number(s.slice(0,2))*60+Number(s.slice(3));
const duration=n=>Math.floor(n/60)+' ч '+n%60+' мин';
const dark='#263751',blue='#315e98',orange='#9c5815',faint='#b6cadd';
function svg(tag,attrs={},...children){const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));for(const child of children.flat(Infinity))if(child!=null)el.append(child);return el}
const line=(x1,y1,x2,y2,stroke,w=2,more={})=>svg('line',{x1,y1,x2,y2,stroke,'stroke-width':w,'stroke-linecap':'round',...more});
const txt=(x,y,t,opts={})=>svg('text',{x,y,fill:dark,'text-anchor':'middle','font-size':14,'font-family':'system-ui, sans-serif',...opts},t);
const face=(w,h,label,children)=>svg('svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':label,style:'width:100%;height:auto;display:block;background:#fffdf4;border-radius:12px'},children);
function dial(label,h,m,hands,answer){
 const xy=(k,steps,r)=>[66+Math.sin(k*2*Math.PI/steps)*r,60-Math.cos(k*2*Math.PI/steps)*r];
 const ticks=Array.from({length:60},(_,i)=>line(...xy(i,60,44),...xy(i,60,i%5===0?39:42),i%5===0?blue:faint,i%5===0?2:1));
 const marks=Array.from({length:12},(_,i)=>txt(...(()=>{const [x,y]=xy(i,12,32);return[x,y+3.5]})(),String(i||12),{'font-size':10,'font-weight':600}));
 return face(132,answer?166:144,label+(answer?'. '+answer:''),[svg('circle',{cx:66,cy:60,r:47,fill:'#fffef9',stroke:blue,'stroke-width':2}),ticks,marks,hands?line(66,60,...xy((h%12)+m/60,12,24),dark,4):null,hands?line(66,60,...xy(m,60,37),orange,2.6):null,svg('circle',{cx:66,cy:60,r:3,fill:dark}),txt(66,128,label,{'font-size':15}),answer?txt(66,151,answer,{'font-size':13,fill:blue}):null]);
}
function interval(from,to,overnight,revealed){
 const a=minutes(from),b=minutes(to)+(overnight?1440:0),d=b-a;
 const midnight=overnight?30+240*(1440-a)/d:0;
 const lab=from+' → '+to+(overnight?' следующего дня':'')+(revealed?': '+duration(d):'');
 return face(300,100,lab,[line(30,53,270,53,blue,3),svg('path',{d:'M264 48l7 5-7 5',fill:'none',stroke:blue,'stroke-width':2}),line(30,45,30,61,dark),line(270,45,270,61,dark),txt(30,34,from),txt(270,34,to),overnight?line(midnight,50,midnight,62,orange,2):null,overnight?txt(midnight,80,'полночь',{'font-size':12,fill:orange}):null,txt(150,31,revealed?duration(d):'сколько прошло?',{'font-size':13,fill:blue})]);
}
function compareDurations(revealed){
 const a=17*60+5,b=9*60+30,scale=235/a;
 return face(315,120,'Длительности двух поездок'+(revealed?': разность '+duration(a-b):''),[txt(16,21,'Первая: 17 ч 5 мин',{'text-anchor':'start'}),line(17,34,17+a*scale,34,blue,7),txt(16,63,'Вторая: 9 ч 30 мин',{'text-anchor':'start'}),line(17,77,17+b*scale,77,orange,7),line(17+b*scale,77,17+a*scale,77,faint,2,{'stroke-dasharray':'3 5'}),txt(17+(a+b)*scale/2,104,revealed?duration(a-b):'на сколько?',{'font-size':13})]);
}
export function renderWorkbookIllustration(card,{E,revealed=false}={}){
 if(!card||card.book!=='workbook'||card.part!==2||card.reference_year!==2025||card.mode!=='reference-2025'||typeof card.id!=='string'||!card.id.startsWith(prefix)||typeof E!=='function')return null;
 const key=card.id.slice(prefix.length),p=Number(key.slice(0,3)),ans=card.answer,v=card.visualization||{},prompt=card.prompt_summary||'';
 if(p!==card.page)return null;
 let parts=[];
 if(Object.hasOwn(clocks,key)){
  const [mode,values]=clocks[key],read=mode==='read';
  let times;
  if(read){times=values;if(v.kind!=='clock_dials'||!same(v.dials?.map(d=>[d.hour,d.minute]),times)||!same(ans,times.flatMap(([h,m])=>[fmt(h,m),fmt(h+12,m)])))return null;}
  else {if(v.kind!=='table'||!same(card.input?.labels,values))return null;times=values.map(s=>s.split(':').map(Number));if(!same(ans,times.map(([,m])=>m/5||12)))return null;}
  parts=times.map(([h,m],i)=>dial(read?'Часы '+(i+1):values[i],h,m,read||revealed,revealed?(read?fmt(h,m)+' / '+fmt(h+12,m):'Минутная на '+(m/5||12)):null));
 }else if(Object.hasOwn(intervals,key)){
  const tuples=intervals[key];const expected=tuples.flatMap(([s,t,night])=>{const d=minutes(t)-minutes(s)+(night?1440:0);return[Math.floor(d/60),d%60]});
  if(!same(ans,expected)||!tuples.every(([s,t,n])=>prompt.includes(s)&&prompt.includes(t)&&(!n||prompt.includes('следующего дня'))))return null;
  parts=tuples.map(([s,t,n])=>interval(s,t,n,revealed));
 }else if(key==='045-1'&&same(ans,[7,35])&&same(v.terms,['09:30','17:05'])&&prompt.includes('17 ч 5 мин')&&prompt.includes('9 ч 30 мин'))parts=[compareDurations(revealed)];
 else return drawVolume(card,{E,revealed})??drawSteps(card,{E,revealed});
 const isClock=Object.hasOwn(clocks,key);
 return E('span',{'data-independent-time':key,style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,'+(isClock?'92px':'205px')+'),1fr));gap:7px;align-items:start;max-width:'+(isClock?'490':'620')+'px;margin:6px auto;'},...parts);
}
