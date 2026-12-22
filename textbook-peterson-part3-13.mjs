import {wideTextbookColumn} from './textbook-peterson-part3-10.mjs?v=20261222-part3-p10';
// Peterson grade 3, 2022 page-linked edition, part 3, printed p.13.
// Target photo resolves errors in the index prose and handwritten answers.
const train={label:'Поезд',first:'Калуга',goal:'Вологда',last:'Вологда',start:160,target:640,end:640,velocity:80,initialGoal:480,initialOther:160,direction:1};
const bus={label:'Автобус',first:'Брянск',goal:'Брянск',last:'Воронеж',start:360,target:0,end:480,velocity:60,initialGoal:360,initialOther:120,direction:-1};
const time=[0,1,2,3,4,5,6];
const data=route=>[
 ['s, км',...time.map(t=>route.velocity*t),route.velocity+' · t'],
 ['d, км',...time.map(t=>route.initialGoal-route.velocity*t),route.initialGoal+' − '+route.velocity+' · t'],
 ['D, км',...time.map(t=>route.initialOther+route.velocity*t),route.initialOther+' + '+route.velocity+' · t']
];
function svg(w,h,body,alt){
 return {width:w,height:h,alt,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>')};
}
function transport(x,y,kind){
 const train=kind==='Поезд';
 const shape=train?'<path d="M1 22q2-9 13-9h27l12 10v6H1z" fill="#87c4ab"/><path d="M9 10h34v5H9z" fill="#b3d6c1"/><path d="M7 16h27v6H7zm29 0h8l6 6H36z" fill="#e1f4f4"/>':
  '<path d="M1 16q0-6 7-6h34q10 0 11 12v8H1z" fill="#e8bd80"/><path d="M7 14h10v9H7zm14 0h11v9H21zm15 0h9l5 9H36z" fill="#e1f4f4"/>';
 return '<g transform="translate('+x+' '+y+')" stroke="#375767" stroke-width="1.75" stroke-linejoin="round">'+shape+'<circle cx="13" cy="30" r="4" fill="#52727e"/><circle cx="43" cy="30" r="4" fill="#52727e"/></g>';
}
function ray(route,solution){
 const at=n=>54+n/route.velocity*62, y=70;
 const ticks=Array.from({length:9},(_,i)=>i*route.velocity);
 const start=at(route.start),endpoint=at(route.target);
 const locations=[[0,route.first],[route.start,'Москва'],[route.end,route.last]];
 const label=(x,z,t,ink='#2e5062',s=13)=>'<text x="'+x+'" y="'+z+'" text-anchor="middle" fill="'+ink+'" font-size="'+s+'" font-family="system-ui,sans-serif">'+t+'</text>';
 const pos=t=>route.start+route.direction*route.velocity*t;
 const half=(t,z)=>pos(t)+(pos(t+1)-pos(t))*z;
 const dir=route.direction;
 const segments=solution?time.slice(0,-1).map(t=>{
   const a=at(pos(t)),b=at(pos(t+1));
   return '<path d="M'+a+' '+y+'Q'+at(half(t,.5))+' 36 '+b+' '+y+'m'+(-6*dir)+' -5 '+(6*dir)+' 5 '+(-6*dir)+' 5" fill="none" stroke="#326e85" stroke-width="1.8"/>'+label(at(half(t,.5)),43,(t+1)+' ч', '#326e85',11);
 }).join(''):'';
 const ph=solution?null:dir>0?start-61:start+8;
 const direction=solution?'<circle cx="'+endpoint+'" cy="'+y+'" r="4" fill="#aa5272"/>':
  transport(ph,31,route.label)+
  '<path d="M'+start+' '+y+'v-25h'+(62*dir)+'m'+(-7*dir)+' -4 '+(7*dir)+' 4 '+(-7*dir)+' 4" fill="none" stroke="#2e5062" stroke-width="2"/>'+
  label(start+31*dir,37,route.velocity+' км/ч');
 return svg(620,130,'<rect x="7" y="6" width="606" height="118" rx="17" fill="#edf8f7"/>'+
  '<path d="M54 '+y+'H582m-8-4 8 4-8 4" fill="none" stroke="#355465" stroke-width="1.7"/>'+
  ticks.map(n=>'<path d="M'+at(n)+' '+(y-5)+'v10" stroke="#5d7784"/>'+label(at(n),91,n)).join('')+
  locations.map(([n,t])=>'<circle cx="'+at(n)+'" cy="'+y+'" r="3" fill="#355465"/>'+label(at(n),112,t)).join('')+segments+direction,
  solution?route.label+' за шесть часов от Москвы до станции «'+route.goal+'»: на луче показано шесть шагов по '+route.velocity+' км.':
  route.label+' находится в Москве на отметке '+route.start+' км. '+route.first+' на отметке ноль, '+route.last+' на отметке '+route.end+'. Стрелка скорости направлена '+(dir>0?'вправо':'влево')+', '+route.velocity+' километров в час.');
}
function table(e,route,answer){
 const layout='border:1px solid currentColor;padding:.31em .44em;min-width:2ch;text-align:center;white-space:nowrap;';
 const rows=[['t, ч',...time,'t'],...data(route).map(([label,...values])=>[label,...values.map(v=>answer?v:'')])];
 const formulas=answer?data(route).map(row=>row[0].split(',')[0]+' = '+row.at(-1)):['s = …','d = …','D = …'];
 return e('div',{style:'display:flex;flex-wrap:wrap;align-items:flex-start;gap:.45em 1em;margin:.4em 0;max-width:100%;overflow-x:auto;'},
  e('table',{'aria-label':route.label+': зависимость пути и расстояний от времени',style:'border-collapse:collapse;font-variant-numeric:tabular-nums;'},
    e('thead',{},e('tr',{},...rows[0].map(v=>e('th',{scope:'col',style:layout},String(v))))),
    e('tbody',{},...rows.slice(1).map(row=>e('tr',{},...row.map((v,i)=>i===0?e('th',{scope:'row',style:layout},v):e('td',v===''?{style:layout,'aria-label':'Пропуск'}:{style:layout},v===''?' ':String(v))))))),
  e('div',{style:'border:1px solid currentColor;border-radius:.4em;padding:.35em .6em;'},e('div',{},'v = '+route.velocity+' км/ч'),...formulas.map(t=>e('div',{},t))));
}
const smallTransport=svg(330,93,'<rect x="11" y="9" width="308" height="74" rx="20" fill="#f3f6e8"/><path d="M33 67h263" stroke="#91aaa7" stroke-width="2" stroke-linecap="round"/>'+transport(105,33,'Поезд')+transport(171,33,'Автобус'),'Поезд и автобус, небольшая иллюстрация к вычислениям.');
export const part3Page13Artwork={p3p13Train:ray(train,false),p3p13Bus:ray(bus,false),p3p13Vehicles:smallTransport};
export const part3Page13SolutionArtwork={1:ray(train,true),2:ray(bus,true)};
export const part3Page13={title:'Решение задач',lesson:6,first:1,art:{1:'p3p13Train',2:'p3p13Bus',3:'p3p13Vehicles'},tasks:[
 {prompt:'По рисунку определи город отправления, направление поезда и скорость. Покажи движение на числовом луче. Заполни таблицу и запиши формулы.',
  items:['s — пройденный путь; d — расстояние от поезда до Вологды; D — расстояние от поезда до Калуги; t — время движения в часах.'],
  illustration:e=>table(e,train,false),workedIllustration:e=>table(e,train,true),
  work:['Москва → Вологда, скорость 80 км/ч.','640 − 160 = 480','s = 80 · t','d = 480 − 80 · t','D = 160 + 80 · t'],
  steps:['Поезд стоит на отметке 160 и движется вправо, к отметке 640. До Вологды в начале 480 км, от Калуги до Москвы 160 км.','Каждый час к пути прибавляются 80 км. До Вологды на столько же ближе; от Калуги на столько же дальше.','На числовом луче покажи шесть шагов вправо от Москвы. Через шесть часов поезд приходит в Вологду.']},
 {prompt:'По рисунку определи, откуда и куда едет автобус и какова его скорость. Покажи движение на числовом луче. Заполни таблицу и запиши формулы.',
  items:['s — пройденный путь; d — расстояние от автобуса до Брянска; D — расстояние от автобуса до Воронежа; t — время движения в часах.'],
  illustration:e=>table(e,bus,false),workedIllustration:e=>table(e,bus,true),
  work:['Москва → Брянск, скорость 60 км/ч.','480 − 360 = 120','s = 60 · t','d = 360 − 60 · t','D = 120 + 60 · t'],
  steps:['На луче Москва на 360 км, Брянск на нуле, Воронеж на 480 км. Стрелка автобуса идёт влево, к Брянску.','В начале до Брянска 360 км, а до Воронежа 120 км. Каждый час до Брянска становится ближе на 60 км, до Воронежа — дальше на 60 км.','За шесть часов сделай шесть шагов по 60 влево. В конце автобус окажется в Брянске.']},
 {prompt:'Выполни вычисления и проверь результаты на калькуляторе.',
  items:['а) 49 237 + 181 048','б) 6 080 010 − 5 550 481','в) 700 · 209 530','г) 60 002 400 : 80'],
  workedIllustration:e=>wideTextbookColumn(e,209530,'×',700),
  work:['49 237 + 181 048 = 230 285','6 080 010 − 5 550 481 = 529 529','700 · 209 530 = 146 671 000','60 002 400 : 80 = 750 030'],
  steps:['Сложение и вычитание записывай по разрядам. В вычитании занимай через нули, когда в текущем разряде цифры не хватает.','При умножении на 700 можно умножить 209 530 на 7 и приписать два нуля.','В делении сократи по одному общему нулю у 60 002 400 и 80. При делении уголком не пропускай нули в частном.','В калькулятор введи исходные примеры, чтобы проверить каждое из четырёх ответов.']}
]};
export const pagePart3_13=part3Page13;
