// Independently drawn worked teaching diagrams for existing textbook solution facts.
// This does not claim printed-page fidelity. Never use on the clean textbook leaf.
const stamps={"62/6":4212419998,"62/7":983450302,"87/1":319382656,"87/2":3071212159,"87/3":3791004443,"88/5":575690327,"88/6":607214002};
function fingerprint(t){let h=2166136261;for(const c of JSON.stringify([t.prompt,t.items,t.work,t.steps]))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h}
const ink='#294253', blue='#d4ecfa', warm='#f7e6ac', green='#d5ecdd', orange='#a7571c';
const text=(x,y,s,size=13)=>
 '<text x="'+x+'" y="'+y+'" fill="'+ink+'" font-family="system-ui,sans-serif" text-anchor="middle" font-size="'+size+'">'+s+'</text>';
const rect=(x,y,w,h,fill=blue)=>
 '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="1.7"/>';
const line=(x1,y1,x2,y2,stroke=ink)=>
 '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+stroke+'" stroke-width="2"/>';
function path(d,stroke=orange){return '<path d="'+d+'" stroke="'+stroke+'" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'}
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
function image(e,w,h,body,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="10" fill="#fffdf6"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),width:w,height:h,alt,style:'display:block;max-width:100%;height:auto;margin:.5rem auto;'});
}
function time(e,start,end,delta,alt){
 const row=(x,y,v,fill)=>rect(x,y,104,35,fill)+text(x+52,y+23,v,16);
 const body=text(70,23,'Отправление',12)+text(270,23,'Прибытие',12)+row(18,34,start,blue)+row(218,34,end,green)+line(124,52,216,52)+path('M207 46l9 6-9 6',ink)+
 line(69,91,270,91,orange)+line(69,87,69,95,orange)+line(270,87,270,95,orange)+text(170,112,delta,15)+text(170,135,'Схема времени, не в масштабе',11);
 return image(e,340,145,body,alt);
}
function labeledRect(x,y,w,h,a,b,unit,fill=blue){
 return rect(x,y,w,h,fill)+text(x+w/2,y-7,a+' '+unit,12)+text(x-24,y+h/2+4,b+' '+unit,12);
}
export function workedPart2Diagram(t,{year,part,page,number,e}={}){
 if(year!==2022||part!==2||!t||typeof e!=='function'||t.solutionArt||typeof t.workedIllustration==='function')return null;
 const k=page+'/'+number;if(!Object.hasOwn(stamps,k)||fingerprint(t)!==stamps[k])return null;
 if(k==='62/6'){
   const start=7*60+35,duration=10*60+20,end=start+duration;
   return time(e,'07:35',String(Math.floor(end/60))+':'+end%60,'10 ч 20 мин','Вылет 7:35 плюс 10 часов 20 минут: прилёт в 17:55.');
 }
 if(k==='62/7')return time(e,'09:18','21:56','12 ч 38 мин','Поездка с 9:18 до 21:56 длилась 12 часов 38 минут.');
 if(k==='87/1'){
   const body=labeledRect(128,39,84,84,7,7,'дм',green)+text(170,143,'7 дм',12)+text(240,83,'7 дм',12)+path('M125 34H215V128H125Z')+text(170,164,'P = 4 · 7 = 28 дм',15);
   return image(e,340,175,body,'Квадрат, каждая сторона 7 дм; периметр равен 28 дм.');
 }
 if(k==='87/2'){
   let body='';for(const [i,[a,b,u]] of [[6,9,'м'],[58,70,'дм'],[30,80,'см']].entries()){
    const top=25+i*96,w=102,h=Math.round(w*Math.min(a,b)/Math.max(a,b));body+=labeledRect(62,top,w,h,Math.max(a,b),Math.min(a,b),u)+text(252,top+18,'S = '+fmt(a*b)+' '+u+'²',14)+text(252,top+39,'P = '+fmt(2*(a+b))+' '+u,14);
   }
   return image(e,340,286,body+text(170,278,'Фигуры в разных масштабах',11),'Три прямоугольника. Площади 54 м², 4 060 дм², 2 400 см²; периметры 30 м, 256 дм, 220 см.');
 }
 if(k==='87/3'){
   const body=labeledRect(78,36,184,138,80,60,'см',blue)+text(170,112,'4 800 см²',21)+text(170,199,'4 800 : 60 = 80 см',16);
   return image(e,340,211,body,'Прямоугольник шириной 60 см и длиной 80 см, площадь 4 800 см².');
 }
 if(k==='88/5'){
   const body=labeledRect(54,48,126,36,14,4,'м',blue)+text(117,104,'S = 56 м²')+text(117,122,'P = 36 м')+
    labeledRect(235,22,81,81,9,9,'м',green)+text(276,123,'P = 36 м')+text(276,142,'S = 81 м²',14)+text(170,167,'Периметры равны',13);
   return image(e,340,177,body,'Прямоугольник 14 на 4 м; квадрат 9 на 9 м. Их периметры равны 36 м, площадь квадрата 81 м².');
 }
 if(k==='88/6'){
   const body=labeledRect(62,34,90,90,30,30,'см',blue)+text(107,145,'P = 120 см')+text(107,164,'S = 900 см²')+
    labeledRect(235,34,90,90,9,9,'дм',green)+text(280,145,'P = 36 дм')+text(280,164,'S = 81 дм²')+text(170,192,'P = 4 · k     S = k · k',16)+text(170,211,'Фигуры в разных масштабах',11);
   return image(e,340,222,body,'Квадрат со стороной 30 см: периметр 120 см, площадь 900 см². Квадрат со стороной 9 дм: периметр 36 дм, площадь 81 дм².');
 }
 return null;
}
