const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const items=[
 '96 · 10 : 8','8 100 : 10 : 90','87 : 3 · 5','72 : 8 · 7 : 3','(100 − 30) · 60 : 100','(80 + 240 · 3) : 20','36 · (150 − 140) : 4','540 : (196 − 106) · 20'
];
const calculations=[
 [[96,'×',10,960],[960,':',8,120]],[[8100,':',10,810],[810,':',90,9]],
 [[87,':',3,29],[29,'×',5,145]],[[72,':',8,9],[9,'×',7,63],[63,':',3,21]],
 [[100,'−',30,70],[70,'×',60,4200],[4200,':',100,42]],
 [[240,'×',3,720],[80,'+',720,800],[800,':',20,40]],
 [[150,'−',140,10],[36,'×',10,360],[360,':',4,90]],
 [[196,'−',106,90],[540,':',90,6],[6,'×',20,120]]
];
const answers=calculations.map(ns=>ns.at(-1)[3]);
const points=[
 [420,112,498,0,13],[60,157,503,7,13],[1245,219,508,13,12],[9,295,495,8,7],[21,325,516,9,13],[210,405,501,0,13],
 [1200,105,541,0,13],[12,168,535,9,12],[145,280,544,13,13],[30,365,543,9,13],[1045,426,555,0,13],[4,245,562,0,13],
 [120,188,568,0,13],[40,281,570,11,13],[140,152,577,0,13],[189,468,580,0,13],[55,104,599,0,13],[42,327,592,11,13],
 [135,405,593,0,13],[402,436,601,0,13],[102,156,615,0,13],[220,226,616,13,12],[90,305,621,13,12],[900,382,617,0,13],[8,487,617,0,13]
].map(([n,x,y,dx,dy])=>[n,x-80,y-484,dx,dy]);
const combos=Array.from({length:5},(_,i)=>i);
const setA=combos.flatMap(i=>combos.filter(j=>j>i).map(j=>combos.map(k=>k===i||k===j?'С':'К').join('')));
const setB=combos.flatMap(i=>combos.filter(j=>j!==i).map(j=>combos.map(k=>k===i?'К':k===j?'Ж':'З').join('')));
const colors={К:'#cc5556',С:'#5176bc',Ж:'#eac656',З:'#57a779'};
const names={К:'красная',С:'синяя',Ж:'жёлтая',З:'зелёная'};
function art(e,W,H,body,alt){
 const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf8ef"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(source),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
function puzzle(e,solved=false){
 const lookup=new Map(points.map(([n,x,y])=>[n,[x,y]]));
 const shape=solved?'<polyline points="'+answers.map(n=>lookup.get(n).join(',')).join(' ')+'" fill="none" stroke="#316c93" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>':'';
 const marks=points.map(([n,x,y,dx,dy])=>'<circle cx="'+x+'" cy="'+y+'" r="2.1" fill="#344b60"/><text x="'+(x+dx)+'" y="'+(y+dy)+'">'+fmt(n)+'</text>').join('');
 return art(e,438,158,shape+'<g text-anchor="middle" fill="#304e64" font-family="sans-serif" font-size="12">'+marks+'</g>',
  solved?'Точки соединены в порядке ответов: получилась стрелка, направленная влево.':'Поле из 25 точек с числовыми подписями. Между точками ещё нет линий.');
}
const grapes=e=>art(e,144,74,'<g stroke="#797652" stroke-width="1.3"><path d="M37 20q4-11 12-10" fill="none" stroke="#6e946a" stroke-width="3"/>'+
 [[28,22],[38,22],[48,22],[33,31],[43,31],[38,40]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="6" fill="#bea2cc"/>').join('')+
 '<path d="M13 44h57l-6 15H20z" fill="#e1ba7d"/><circle cx="100" cy="33" r="20" fill="#ebc481"/><circle cx="87" cy="19" r="7" fill="#e3b46e"/><circle cx="113" cy="19" r="7" fill="#e3b46e"/><circle cx="94" cy="33" r="2" fill="#6a6256"/><circle cx="106" cy="33" r="2" fill="#6a6256"/><path d="M96 42q4 4 8 0" fill="none"/></g>',
 'Гроздь винограда на блюде и сказочный зверёк.');
const scratch=e=>e('div',{'aria-hidden':'true',style:'display:grid;width:min(100%,9.5em);margin:.35em auto;gap:.45em;padding:.35em .6em;border-radius:.4em;background:var(--pt-accent-soft,#f1e8c3);'},...Array.from({length:4},()=>e('span',{style:'display:block;min-height:.78em;border-bottom:1px dashed #8297a4;'})));
const fisher=e=>art(e,135,107,'<g transform="translate(62 9)" stroke="#6b8496" stroke-width="1.4"><circle cy="25" r="13" fill="#efc49a"/><path d="M-13 24q-2-14 10-17 13 0 18 13l6 1-3 5z" fill="#a4bd72"/><rect x="-12" y="37" width="25" height="38" rx="8" fill="#b4d2e7"/><path d="M-6 75v20m12-20v20m-16-48-11 20m32-20 8-14" fill="none" stroke-linecap="round" stroke-width="4"/><path d="M20 46 58-3m0 0v55" fill="none" stroke="#bc9b61" stroke-width="1.8"/><circle cx="-4" cy="24" r="1.1" fill="#445968"/><circle cx="4" cy="24" r="1.1" fill="#445968"/><path d="M-26 52-34 46v13zm-1 0q8-11 17-1-8 9-17 1z" fill="#86c0c6"/></g>',
 'Сказочный рыбак рядом с полем точек.');
function flags(e){
 const flag=sequence=>e('figure',{style:'margin:0;'},art(e,74,57,[...sequence].map((c,i)=>'<rect x="3" y="'+(3+i*10)+'" width="68" height="10" fill="'+colors[c]+'"/>').join('')+
   '<rect x="3" y="3" width="68" height="50" fill="none" stroke="#556d7a"/>',[...sequence].map(x=>names[x]).join(', ')+' полосы сверху вниз.'));
 const group=(s,arr)=>e('section',{},e('h5',{},s),e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(4.5rem,1fr));gap:.2rem .4rem;'},...arr.map(flag)));
 return e('div',{},group('а) Красные и синие полосы',setA),group('б) Красная, жёлтая и зелёные полосы',setB));
}
export const verificationPart2_48={difference:[3814,3276],answers,pointCount:points.length,flags:[setA,setB]};
export const pagePart2_48={title:'Решение задач',lesson:19,first:7,tasks:[
 {prompt:'Объясни, почему эти записи обозначают одно и то же. Вычисли два примера удобным способом, используя равенства.',items:['(a + b) − c = (a − c) + b = a + (b − c)','(1 527 + 2 814) − 527','(3 276 + 964) − 964'],
  work:['(1 527 + 2 814) − 527 = (1 527 − 527) + 2 814.','1 527 − 527 = 1 000','1 000 + 2 814 = 3 814','(3 276 + 964) − 964 = 3 276 + (964 − 964).','964 − 964 = 0','3 276 + 0 = 3 276'],
  steps:['Чтобы вычесть число из суммы, можно вычесть его из одного слагаемого и затем прибавить другое. Выбирай слагаемое, из которого удобно вычитать; для изучаемых неотрицательных чисел оно должно быть не меньше вычитаемого.']},
 {prompt:'Блицтурнир. Составь выражение для ответа на каждый вопрос.',items:[
  'а) Семь одинаковых ящиков вмещают d кг винограда. Сколько килограммов вмещают 12 таких ящиков?',
  'б) Три одинаковые булочки стоят a рублей. Сколько таких булочек можно купить за b рублей?',
  'в) Брат на k лет старше сестры. Вместе им t лет. Сколько лет сестре?',
  'г) В трёх кусках m метров ткани. В первом x метров, во втором — втрое больше. Сколько метров в третьем куске?'],
  illustration:e=>e('div',{},grapes(e),scratch(e)),
  work:['а) (d : 7) · 12 кг.','б) b : (a : 3) булочек.','в) (t − k) : 2 лет.','г) m − (x + 3 · x) м.'],
  steps:['В а) сначала найди вместимость одного ящика, в б) — цену одной булочки.','В в) убери возрастную разницу k: останутся два одинаковых возраста сестры. Поэтому подели разность t и k пополам.','В г) вычисли длину второго куска, сложи с первым и вычти из полной длины.']},
 {prompt:'Вычисли восемь выражений. Наложи прозрачную плёнку на поле и соедини точки с найденными ответами по порядку. Какая фигура получилась?',items:items.map((s,i)=>(i+1)+') '+s),
  illustration:e=>e('div',{},fisher(e),puzzle(e)),workedIllustration:e=>puzzle(e,true),
  work:calculations.flatMap((rows,i)=>[(i+1)+')',...rows.map(([a,o,b,c])=>fmt(a)+' '+o+' '+fmt(b)+' = '+fmt(c))]).concat(['Порядок точек: '+answers.map(fmt).join(' → ')+'.','Получилась стрелка, направленная влево.']),
  steps:['Сначала вычисли действия внутри скобок; внутри скобок умножение и деление тоже выполняются перед сложением или вычитанием.','Иди от первого ответа к последнему. Первая и восьмая точки совпадают, поэтому стрелка замыкается.']},
 {prompt:'Сколько разных флагов из пяти горизонтальных полос можно раскрасить по каждому условию? Нарисуй все варианты.',items:[
  'а) Три полосы красные, две синие.','б) Одна полоса красная, одна жёлтая, три зелёные.'],
  work:['а) 10 способов. Выбираем места только для двух синих полос: 4 + 3 + 2 + 1 = 10. Остальные полосы будут красными.','б) 20 способов. Для красной полосы 5 мест, для жёлтой остаётся 4. 5 × 4 = 20. Остальные полосы будут зелёными.'],
  steps:['В а) перебирай позиции первой синей полосы сверху и размещай вторую только ниже неё, чтобы не считать рисунки дважды.','В б) поставь красную полосу в первое место, перебери все четыре места для жёлтой, затем перемести красную на следующее место. Это даст все рисунки без повторов.'],workedIllustration:flags}
 ]};
