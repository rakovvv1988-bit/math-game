// Peterson grade 3, 2022, part 3, page 11. Two distinct motion models.
const ink='#29425b',sea='#2c756c',coral='#976144';
const label=(x,y,n,s=13,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-family="system-ui,sans-serif" font-size="'+s+'">'+n+'</text>';
const path=(d,c=ink,w=1.6)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
const dot=(x,y,r,fill=sea)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
const x=i=>48+49*i;
const arrow=(x1,y,x2)=>path('M'+x1+' '+y+'H'+x2+'m0 0 '+(x2>x1?-7:7)+' -4m0 8 '+(x2>x1?7:-7)+' -4',sea,2);
const locations=[
 [[0,'Ромашково'],[5,'Петушки'],[10,'Горки']],
 [[0,'Москва'],[4,'Турбаза'],[10,'Икша']]
];
function ray(kind,complete){
 const bicycle=kind===0, start=bicycle?5:4, v=bicycle?15:3;
 const ticks=Array.from({length:11},(_,i)=>path('M'+x(i)+' 63v8')+label(x(i),86,i*v)).join('');
 const names=locations[kind].map(([i,n])=>dot(x(i),67,3.8)+label(x(i),105,n,13,sea)).join('');
 const steps=bicycle ? Array.from({length:5},(_,i)=>path('M'+x(i)+' 67q24.5 -22 49 0',coral,1.8)).join('') :
  complete?Array.from({length:6},(_,i)=>path('M'+x(4+i)+' 67q24.5 -22 49 0',coral,1.8)).join(''):'';
 const figure=bicycle?
  '<g transform="translate('+ (x(start)+12) +' 34)">'+dot(0,20,7,'#c8dcd5')+dot(25,20,7,'#c8dcd5')+path('M0 20L8 9l8 11H0m16 0 6-14 3 14M6 9h6m8-3h6M10 10l5-8 7 7M15 2L10-3')+dot(9,-7,4,coral)+'</g>':
  '<g transform="translate('+ (x(start)-27) +' 36)">'+path('M0 13l4-10 7 6 8 1M4 3l-5 5M3 11l-2 12m3-12 9 10m5-12v14')+dot(4,-3,4,coral)+'</g>';
 const content=path('M48 67H562m0 0-7-4m7 4-7 4')+ticks+names+steps+arrow(x(start),49,x(start+(bicycle?-1:1)))+
  label(x(start)+(bicycle?-24:24),40,v+' км/ч',12,sea)+label(557,86,'км',11,sea)+figure;
 let alt=bicycle?'Ромашково на отметке 0 км, Петушки на 75 км, Горки на 150 км. От отметки 75 стрелка влево, скорость 15 км/ч. На луче пять равных шагов.':'Москва на отметке 0 км, турбаза на 12 км, Икша на 30 км. От отметки 12 стрелка вправо, скорость 3 км/ч.';
 if(!bicycle&&complete)alt+=' Шесть шагов: 12, 15, 18, 21, 24, 27, 30 км.';
 return {alt,width:584,height:116,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="584" height="116" viewBox="0 0 584 116"><rect width="100%" height="100%" rx="11" fill="#faf7ef"/>'+content+'</svg>')};
}
const img=(e,data)=>e('div',{style:'overflow-x:auto;max-width:100%'},e('img',{...data,style:'width:100%;max-width:584px;min-width:385px;height:auto;display:block;margin:.4rem 0'}));
const specs=[
 {who:'велосипедиста',v:15,n:5,rows:[['s, км',t=>15*t,'15 · t'],['d, км',t=>75-15*t,'75 − 15 · t'],['D, км',t=>75+15*t,'75 + 15 · t']]},
 {who:'туриста',v:3,n:6,rows:[['s, км',t=>3*t,'3 · t'],['d, км',t=>12+3*t,'12 + 3 · t'],['D, км',t=>18-3*t,'18 − 3 · t']]}
];
const cell='border:1px solid currentColor;padding:.27rem .36rem;text-align:center;white-space:nowrap';
function table(e,kind,complete){
 const {who,v,n,rows}=specs[kind], hours=Array.from({length:n+1},(_,i)=>i);
 const th=(scope,value)=>e('th',{scope,style:cell},String(value));
 const td=value=>e('td',{style:cell},String(value));
 return e('div',{},e('p',{},'v = '+v+' км/ч'),
  e('div',{style:'overflow-x:auto;max-width:100%'},e('table',{style:'border-collapse:collapse','aria-label':(complete?'Решение: таблица движения ':'Заполни таблицу движения ')+who},
   e('thead',{},e('tr',{},...['t, ч',...hours,'t'].map(t=>th('col',t)))),
   e('tbody',{},...rows.map(([name,fn,formula])=>e('tr',{},th('row',name),...hours.map(t=>td(complete?fn(t):' ')),td(complete?formula:' ')))))),
  ...(!complete?[e('p',{},'s = …  d = …  D = …')]:[]));
}
const bike=ray(0,false),hiker=ray(1,false),hikerAnswer=ray(1,true);
export const part3Page11={title:'Формулы зависимостей между величинами',lesson:5,first:1,tasks:[
 {prompt:'а) Рассмотри движение велосипедиста на луче. Назови место старта, направление и скорость. Где он был спустя 1, 2, 3 и 4 часа? За сколько часов он проехал весь путь?',items:[],
  illustration:e=>e('div',{},img(e,bike),e('p',{},'б) Обозначим пройденный путь через s, расстояние до Ромашкова через d, до Горок через D. Как с течением времени t меняются расстояния d и D?'),e('p',{},'в) Заполни таблицу и вырази s, d и D через t.'),table(e,0,false)),
  workedIllustration:e=>table(e,0,true),
  work:['а) Из Петушков в Ромашково, 15 км/ч. Через 1, 2, 3, 4 ч: отметки 60, 45, 30 и 15 км.','75 : 15 = 5.','Ответ: весь путь занял 5 часов.','б) d уменьшается на 15 км каждый час, а D увеличивается на 15 км.','в) При t от 0 до 5: s = 15 · t; d = 75 − 15 · t; D = 75 + 15 · t.'],
  steps:['Петушки стоят на отметке 75, а Ромашково — на нуле. Стрелка указывает влево. Чтобы найти очередную отметку, каждый час вычитай 15 км.','В начале и до Ромашкова, и до Горок по 75 км. Велосипедист приближается к первому месту и отдаляется от второго на одну и ту же величину s.']},
 {prompt:'а) По рисунку назови место выхода туриста, направление и скорость. Сам начерти луч в тетради и покажи шагами его движение.',items:[],
  illustration:e=>e('div',{},img(e,hiker),e('p',{},'б) Пусть s — километры от начала прогулки, d — километры до Москвы, D — километры до Икши. Заполни таблицу и найди формулы для этих трёх величин через время t.'),table(e,1,false)),
  workedIllustration:e=>e('div',{},img(e,hikerAnswer),table(e,1,true)),
  work:['а) С турбазы в Икшу, 3 км/ч. Луч: 12 → 15 → 18 → 21 → 24 → 27 → 30 км.','30 − 12 = 18.','18 : 3 = 6.','Турист пройдёт 18 км за 6 часов.','б) При t от 0 до 6: s = 3 · t; d = 12 + 3 · t; D = 18 − 3 · t.'],
  steps:['Турбаза на отметке 12, Икша — на 30. Турист идёт вправо: каждый час прибавляй к текущей отметке 3 км.','Москва позади: расстояние до неё растёт от 12 км. Икша впереди: начальное расстояние до неё 18 км, оно убывает.']}
]};

