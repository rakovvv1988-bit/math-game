const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const calculations=[
 [45800,':',100,'×',10],[1000,'×',24,':',100],[600,'×',10,':',1000],[3600,':',10,'×',100],[52,'×',1000,':',100],
 [90,'×',40],[5,'×',80],[600,'×',8],[9,'×',700],[60,'×',50],[810,':',90],[2800,':',700],[3500,':',50],[1800,':',900],[420,':',70]
];
const op=(a,o,b)=>o===':'?a/b:a*b;
const answers=calculations.map(([a,o,b,p,c])=>p?op(op(a,o,b),p,c):op(a,o,b));
const spots=[
 [5200,110,451],[300,159,460],[24,218,464],[458,307,460],[240,366,457],[4580,428,457],[7,540,460],
 [700,128,490],[2,278,486],[6,329,499],[60,506,492],[4,141,522],[70,205,515],[2400,438,509],[36,523,528],
 [52,295,542],[9,214,549],[600,455,548],[36000,349,554],[20,99,555],[900,133,578],[6300,245,589],[480,490,593],
 [200,103,625],[3000,182,618],[400,280,621],[520,320,621],[40,395,609],[45,540,610],[4800,224,657],[48,408,665],
 [630,480,648],[90,136,677],[3600,321,685]
].map(([n,x,y])=>[n,x-83,y-433]);
function art(e,body,alt,w,h){
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="13" fill="#f3f5ef"/>'+body+'</svg>'),width:String(w),height:String(h),alt,style:'display:block;max-width:100%;height:auto;margin:.45rem auto;'});
}
function honey(e,solved=false){
 const scale=1.65;
 const pts=[20,20+72*scale,20+96*scale,20+188*scale];
 const colors=['#dcb267','#e1bf80','#ce9253'];
 const legend=pts.slice(0,3).map((x,i)=>'<text x="'+((x+pts[i+1])/2)+'" y="46" text-anchor="middle" fill="#483c30">'+['I','II','III'][i]+(solved?' · '+[72,24,92][i]+' кг':'')+'</text>').join('');
 const ticks=pts.map(x=>'<path d="M'+x+' 57v9" stroke="#483c30" stroke-width="1.5"/>').join('');
 const barrel=(transform,i)=>'<g transform="'+transform+'" stroke="#8a603e" stroke-width="2"><path d="M-17 0Q-24 13-17 28Q0 37 17 28Q24 14 17 0Z" fill="'+colors[i]+'"/><ellipse cx="0" cy="0" rx="17" ry="5" fill="#f0c983"/><path d="M-19 9Q0 15 19 9M-20 21Q0 27 20 21" fill="none" stroke="#49697c"/></g>';
 return art(e,'<g font-family="sans-serif" font-size="12"><path d="M20 61V46Q20 37 32 37H'+(pts[3]-12)+'Q'+pts[3]+' 37 '+pts[3]+' 46V61Z" fill="#f5deb1" stroke="#89603c"/>'+ticks+legend+'</g>'+
  barrel('translate(376 26)',0)+barrel('translate(418 39) scale(.71)',1)+barrel('translate(464 23) scale(1.13)',2),
  solved?'Три части модели: 72 кг, 24 кг и 92 кг.':'Схема трёх бочонков мёда. Части обозначены I, II, III; вторая часть короче первой, третья длиннее второй.',503,75);
}
function cameo(e){
 return art(e,'<path d="M116 88Q120 9 74 28M116 86Q123 46 145 56" fill="none" stroke="#6b9b52" stroke-width="5"/><path d="M117 84Q137 50 150 56Q142 77 117 84Z" fill="#a5be60"/><path d="M87 30Q77 12 63 26Q57 33 49 43Q57 44 61 48Q65 44 70 50Q74 45 80 46L90 32Z" fill="#80bcd7" stroke="#4f859c" stroke-width="2"/><path d="M62 50l-5 8M73 53l-4 8" stroke="#80bcd7" stroke-linecap="round" stroke-width="2"/><g transform="translate(30 45)"><path d="M-15 18Q-12 0 0 2Q-8 -14 10 -16Q17 -14 16 -9Q8 -7 18 2L22 18Z" fill="#d87978"/><circle cx="7" cy="18" r="13" fill="#f2cc97"/><path d="M-4 22Q5 43 20 23Q18 36 7 37Q1 35-4 22Z" fill="#fff5df"/><path d="M-6 35Q3 30 18 34L22 47H-9Z" fill="#6ba68c"/><circle cx="11" cy="15" r="1.5" fill="#435364"/></g>','Гном под цветком-колокольчиком.',161,99);
}
function dots(e,solved=false){
 const map=new Map(spots.map(([n,x,y])=>[n,[x,y]]));
 const coordinates=answers.map(a=>map.get(a).join(',')).join(' ');
 const line=solved?'<polyline points="'+coordinates+'" fill="none" stroke="#227e90" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>':'';
 const markers=spots.map(([n,x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="2.3" fill="#364b60"/><text x="'+x+'" y="'+(y+12)+'">'+fmt(n)+'</text>').join('');
 return art(e,line+'<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#2f4660">'+markers+'</g>',
 solved?'Точки соединены по порядку вычислений; получилась фигура, похожая на зубчатый лист с черешком.':'Поле из '+spots.length+' точек с числовыми подписями. Линий между точками пока нет.',480,273);
}
const detect=(pred)=>Array.from({length:9000},(_,i)=>i+1000).filter(n=>pred([...String(n)].map(Number)));
const equal=detect(a=>a.every(x=>x===a[0])), three=detect(a=>a.reduce((x,y)=>x+y,0)===3);
const formatSet=ns=>'{'+ns.join('; ')+'}';
const binary=(a,o,b,c)=>fmt(a)+' '+o+' '+fmt(b)+' = '+fmt(c);
export const verification103={honey:[24,92,188],dots:spots.length,sequence:answers,sets:[equal,three]};
export const page103={title:'Единицы длины',lesson:39,first:11,tasks:[
 {prompt:'Медвежонок запас на зиму три бочонка мёда. В первый он положил 72 кг, во второй — втрое меньше, чем в первый, в третий — на 68 кг больше, чем во второй. Сколько мёда во всём запасе?',items:[],illustration:e=>honey(e),workedIllustration:e=>honey(e,true),
  work:['72 : 3 = 24 (кг)','Во втором бочонке.','24 + 68 = 92 (кг)','В третьем бочонке.','72 + 24 = 96 (кг)','В первых двух вместе.','96 + 92 = 188 (кг)','Ответ: 188 кг мёда.'],
  steps:['«В 3 раза меньше» означает разделить на 3. «На 68 больше» означает прибавить 68.','Чтобы найти запас на зиму, сложи массы мёда во всех трёх бочонках.']},
 {prompt:'Придумай два выражения по указанным требованиям.',items:['а) Значение выражения — 150.','б) Значение произведения суммы и разности — 24.'],
  work:['а) Например: 95 + 55 = 150.','б) Например: (2 + 4) × (11 − 7) = 6 × 4 = 24.'],
  steps:['В а) подойдут разные выражения с результатом 150.','В б) сначала выбери два множителя, которые дают 24, например 6 и 4. Первый представь суммой, второй — разностью.']},
 {prompt:'Реши пронумерованные примеры. Наложи прозрачную плёнку на поле точек и соедини точки с найденными ответами по порядку номеров. Какая фигура появилась?',items:calculations.map(([a,o,b,p,c],i)=>(i+1)+') '+fmt(a)+' '+o+' '+fmt(b)+(p?' '+p+' '+fmt(c):'')),illustration:e=>e('div',{},cameo(e),dots(e)),workedIllustration:e=>dots(e,true),
  work:calculations.flatMap(([a,o,b,p,c],i)=>{const first=op(a,o,b), lead=(i+1)+')';return p?[lead,binary(a,o,b,first),binary(first,p,c,answers[i])]:[lead,binary(a,o,b,first)];}).concat(['Соединяем: '+answers.map(fmt).join(' → ')+'.','Получилась фигура, похожая на зубчатый лист с черешком.']),
  steps:['Умножение и деление одинакового приоритета выполняй слева направо. Перед делением круглых чисел можно убрать одинаковое количество нулей у делимого и делителя.','Два ответа равны 6: соответствующая точка встречается дважды, на шагах 3 и 15.']},
 {prompt:'Запиши два множества четырёхзначных чисел.',items:['а) Все четыре цифры одинаковы.','б) Сумма всех четырёх цифр равна 3.'],
  work:['а) '+formatSet(equal),'б) '+formatSet(three)],
  steps:['Одинаковая цифра может быть от 1 до 9: запись 0000 не является четырёхзначным числом.','Если первая цифра 1, остальные в сумме дают 2, что даёт 6 чисел. Если первая 2, остаётся 1 и получается 3 числа. Если первая 3, остальные цифры — нули. Всего 10 чисел.']}
]};
