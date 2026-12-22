function art(e,W,H,content,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const mattress=e=>art(e,121,96,'<g stroke="#8da38f" stroke-width="1.25"><rect x="14" y="71" width="91" height="14" rx="7" fill="#99c5c6"/><path d="M22 76h72m-72 5h72" stroke="#d7dd94" stroke-width="2.6"/><rect x="15" y="60" width="92" height="13" rx="7" fill="#c1cc8b"/><rect x="13" y="46" width="93" height="15" rx="5" fill="#e1aec0"/><path d="M20 53h80" stroke="#f1dacb" stroke-dasharray="3 3"/></g><g stroke="#a88678" stroke-width="1.2"><path d="M40 43q12-19 31-13l9-15 13 8 7 11-7 6-7-11-8 12H51z" fill="#a6c589"/><circle cx="34" cy="24" r="13" fill="#edc199"/><path d="M20 23q-4-11 13-16l9 5-11 8-7 5z" fill="#c48b84"/><path d="M38 31l-4 12 23 0 8-11-15-2z" fill="#81adb9"/><path d="M93 23l8-6 7 6-8 6m-2 6 9-5 6 6-11 5" fill="#cb8798"/><circle cx="35" cy="24" r="1.2" fill="#645b58"/></g>','Персонаж лежит на стопке сложенного белья.');
const performer=e=>{
 const balls=[[16,35,'36'],[39,13,'16'],[64,36,'64']].map(([x,y,n])=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="#e0eae4" stroke="#a0bcb8"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" fill="#a86e86" font-family="sans-serif" font-size="12">'+n+'</text>').join('');
 return art(e,82,120,balls+'<g stroke="#a88678" stroke-width="1.25"><path d="M20 107q-4-20 11-29l8 9 10-10q18 5 13 24l-11 9-13-8-12 8z" fill="#d2a3b8"/><path d="M27 86l-10-13-7-2 0 10 11 12m41-5 9-12 3 6-3 10" fill="#e5c884"/><circle cx="40" cy="68" r="14" fill="#ecc199"/><path d="M24 70q-9-13 5-17 4-9 12-5 15-3 17 10l-5 12-8-10-12 8-6 5z" fill="#db9a79"/><circle cx="40" cy="71" r="3" fill="#c58893"/><path d="M36 77q4 4 9-1" fill="none"/></g>','Жонглёр и числа 16, 36, 64.');
};
const objects={l:[[204,573],[503,445],'line'],AB:[[118,437],[253,524],'ray'],TS:[[465,486],[419,601],'ray'],MK:[[223,449],[340,447],'segment'],CD:[[178,523],[134,635],'segment'],EF:[[249,575],[337,645],'segment']};
const inquiries=[['l','AB'],['l','TS'],['l','MK'],['l','CD'],['AB','TS'],['MK','CD'],['TS','MK'],['TS','EF']];
const tags=[...'абвгдежз'];
const sub=(a,b)=>a.map((n,i)=>n-b[i]);
const cross=([x,y],[u,v])=>x*v-y*u;
const at=(p,q,t)=>p.map((x,i)=>x+t*(q[i]-x));
const includes=(t,kind)=>kind==='line'||t>=0&&(kind==='ray'||t<=1);
function intersection([key1,key2]){
 const [p,q,k]=objects[key1],[a,b,l]=objects[key2],u=sub(q,p),v=sub(b,a),d=sub(a,p),det=cross(u,v);
 const t=cross(d,v)/det,s=cross(d,u)/det;
 return {hit:includes(t,k)&&includes(s,l),point:at(p,q,t)};
}
const hits=inquiries.map(intersection);
const markLabels=[['A',109,448],['B',234,531],['M',223,466],['K',340,465],['C',163,523],['D',113,635],['E',240,587],['F',347,645],['T',478,493],['S',432,598],['l',492,443]];
function diagram(e,worked){
 const X=x=>x-91,Y=y=>y-423,to=([x,y])=>X(x).toFixed(2)+' '+Y(y).toFixed(2);
 const path=(p,q)=>'M'+to(p)+'L'+to(q);
 const mark=(p,q)=>{
  const [dx,dy]=sub(q,p),mag=Math.hypot(dx,dy),off=[-dy/mag*4.2,dx/mag*4.2];
  return path(p.map((x,i)=>x-off[i]),p.map((x,i)=>x+off[i]));
 };
 let body='';
 if(worked){
  body+='<path d="'+path(at(...objects.l.slice(0,2),-.26),objects.l[0])+path(objects.AB[1],at(...objects.AB.slice(0,2),2.42))+path(objects.TS[1],at(...objects.TS.slice(0,2),1.38))+'" stroke="#b37c9b" fill="none" stroke-width="1.55" stroke-dasharray="4 3"/>';
 }
 for(const [a,b,kind] of Object.values(objects)){
  body+='<path d="'+path(a,b)+(kind==='line'?'':mark(a,b))+(kind==='segment'?mark(b,a):'')+'" fill="none" stroke="#56747f" stroke-width="1.5"/>';
 }
 if(worked)body+=hits.filter(h=>h.hit).map(({point:[x,y]})=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="3.3" fill="#9e658e"/>').join('');
 body+='<g font-family="sans-serif" font-style="italic" font-size="12" fill="#4a6971" text-anchor="middle">'+markLabels.map(([letter,x,y])=>'<text x="'+X(x)+'" y="'+Y(y)+'">'+letter+'</text>').join('')+'</g>';
 return art(e,420,249,body,worked?'На продолжениях отмечены три пересечения: прямой l с лучом AB, прямой l с отрезком CD и лучей AB и TS.':'Прямая l идёт снизу слева вверх направо. Луч AB направлен вниз вправо, луч TS — вниз влево. Отрезки MK, CD и EF отмечены двумя концами.');
}
const factors=n=>Array.from({length:Math.floor(Math.sqrt(n))},(_,i)=>i+1).filter(d=>n%d===0).map(d=>[d,n/d]);
function factorTables(e){
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;'},...[16,36,64].map(n=>
  e('figure',{style:'margin:0;'},e('figcaption',{},String(n)),
   e('table',{'aria-label':'Пары множителей числа '+n,style:'border-collapse:collapse;'},e('tbody',{},
     ...factors(n).map(([a,b])=>e('tr',{},e('td',{style:'border:1px solid #87978b;padding:.2em .45em;'},a+' × '+b),e('td',{style:'border:1px solid #87978b;padding:.2em .45em;'},a+' + '+b+' = '+(a+b)))))))));
}
function cubes(e){
 const box=(n,color,label)=>{
  const W=64,h=32,dx=24,dy=12,x=14,y=25;
  const front=[[x,y+h],[x+W,y+h],[x+W,y+h+W],[x,y+h+W]],top=[[x,y+h],[x+dx,y+h-dy],[x+W+dx,y+h-dy],[x+W,y+h]],side=[[x+W,y+h],[x+W+dx,y+h-dy],[x+W+dx,y+h-dy+W],[x+W,y+h+W]];
  const face=(p,c)=>'<polygon points="'+p.map(a=>a.join(',')).join(' ')+'" fill="'+c+'" stroke="#718884" stroke-width="1.05"/>';
  let drawing=face(front,color[0])+face(top,color[1])+face(side,color[2]);
  const segment=(a,b)=>'M'+a.join(' ')+'L'+b.join(' ');
  for(let i=1;i<n;i++){const t=i/n;drawing+='<path d="'+segment(at(front[0],front[1],t),at(front[3],front[2],t))+segment(at(front[0],front[3],t),at(front[1],front[2],t))+segment(at(top[0],top[1],t),at(top[3],top[2],t))+segment(at(top[0],top[3],t),at(top[1],top[2],t))+segment(at(side[0],side[1],t),at(side[3],side[2],t))+segment(at(side[0],side[3],t),at(side[1],side[2],t))+'" fill="none" stroke="#71938c" stroke-width=".85"/>';}
  return e('figure',{style:'margin:0;text-align:center;'},e('figcaption',{},label),art(e,119,128,drawing,label+': куб из '+n+' кубиков вдоль каждого ребра.'));
 };
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;'},box(4,['#e2a8ad','#efc2c2','#ce959f'],'Красные: 4 × 4 × 4'),box(2,['#a9c7a6','#c9debc','#96b59b'],'Зелёные: 2 × 2 × 2'));
}
export const verificationPart3_56={objects,inquiries,hits,factors:[16,36,64].map(factors),products:[1976170,43092000,39785100],fabric:[384,416],green:8};
export const pagePart3_56={title:'Решение задач',lesson:25,first:6,tasks:[
 {prompt:'В швейной мастерской в первый день сшили 24 одинаковых комплекта белья, во второй — на два комплекта больше. На две партии ушло 800 м ткани. Какой расход ткани был в каждый из двух дней?',items:[],illustration:mattress,
  work:['24 + 2 = 26 (комплектов)','24 + 26 = 50 (комплектов)','800 : 50 = 16 (м)','24 × 16 = 384 (м)','26 × 16 = 416 (м)','384 + 416 = 800 (м)'],
  steps:['На все комплекты ткани ушло поровну на каждый комплект: 16 м. В первый день израсходовали 384 м, а во второй — 416 м.']},
 {prompt:'Вычисли оба выражения.',items:['а) 270 : 9 × 7 − 360 : (16 : 4) + (42 : 7 × 6 + 14)','б) 125 × 0 : (45 × 4) + (120 × 10 : 100 − 8) × (15 × 1 000 : 5)'],
  work:['16 : 4 = 4','42 : 7 = 6','6 × 6 = 36','36 + 14 = 50','270 : 9 = 30','30 × 7 = 210','360 : 4 = 90','210 − 90 = 120','120 + 50 = 170','45 × 4 = 180','120 × 10 = 1 200','1 200 : 100 = 12','12 − 8 = 4','15 × 1 000 = 15 000','15 000 : 5 = 3 000','125 × 0 = 0','0 : 180 = 0','4 × 3 000 = 12 000','0 + 12 000 = 12 000'],
  steps:['Сначала вычисляем скобки. В первой строке остаётся 210 − 90 + 50, во второй — 0 + 4 × 3 000. Ответы: 170 и 12 000.']},
 {prompt:'Найди три произведения. Сложи наибольшее и наименьшее, затем вычти наименьшее из наибольшего.',items:['2 590 × 763','9 450 × 4 560','49 300 × 807'],
  work:['2 590 × 763 = 1 976 170','9 450 × 4 560 = 43 092 000','49 300 × 807 = 39 785 100','43 092 000 + 1 976 170 = 45 068 170','43 092 000 − 1 976 170 = 41 115 830'],
  steps:['Сравниваем уже полученные произведения, а не множители. Наибольшее — 43 092 000; наименьшее — 1 976 170.']},
 {prompt:'По чертежу определи, у каких пар есть общая точка.',items:['а) прямая l и луч AB','б) прямая l и луч TS','в) прямая l и отрезок MK','г) прямая l и отрезок CD','д) лучи AB и TS','е) отрезки MK и CD','ж) луч TS и отрезок MK','з) луч TS и отрезок EF'],illustration:e=>diagram(e,false),workedIllustration:e=>diagram(e,true),
  work:hits.map(({hit},i)=>tags[i]+') '+(hit?'Да, пересекаются.':'Нет, не пересекаются.')),
  steps:['Прямую продлеваем в обе стороны; луч — только от его начала через вторую букву; отрезок не продлеваем. На исходном чертеже точки пересечений не отмечены, поэтому у прямой l с отрезком CD пересечение видно лишь после продолжения прямой. Три ответа «да» — а), г) и д).']},
 {prompt:'Математическое исследование: подбери пары натуральных множителей и сравни их суммы.',items:[
  'а) Запиши все способы представить 16 произведением двух множителей. Для каждой пары посчитай сумму и найди наименьшую.','б) Повтори для 36, затем для 64. Выскажи предположение.'],illustration:performer,workedIllustration:factorTables,
  work:[16,36,64].flatMap(n=>factors(n).map(([a,b])=>a+' + '+b+' = '+(a+b))),
  steps:['Перестановку одной и той же пары второй раз не записываем. У 16 наименьшая сумма 8 (4 и 4), у 36 — 12 (6 и 6), у 64 — 16 (8 и 8). Можно предположить: при фиксированном произведении наименьшую сумму дают два наиболее близких множителя, а для полного квадрата — равные.']},
 {prompt:'У Романа есть красные и зелёные кубики. Ребро зелёного вдвое длиннее ребра красного. Из 64 красных кубиков он собрал большой куб. Сколько зелёных кубиков нужно для большого куба того же размера?',items:[],workedIllustration:cubes,
  work:['4 × 4 = 16','16 × 4 = 64','4 : 2 = 2','2 × 2 = 4','4 × 2 = 8'],
  steps:['У большого куба вдоль каждого ребра помещаются четыре маленьких красных кубика. Зелёный вдвое длиннее, поэтому вдоль каждого ребра помещаются два зелёных. Всего 2 × 2 × 2 = 8 кубиков: меняются сразу длина, ширина и высота, а не только одно ребро.']}
]};
