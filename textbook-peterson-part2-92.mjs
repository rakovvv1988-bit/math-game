const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const X=[1,2,3,4,5,6,7],input=[9,18,27,36,45];
const prev=[1000000,8700000,43060000,105250000],next=[87999,417099,65045079,203100049999];
const ops=[[16358907,'+',9444293,25803200],[5000610,'−',4938535,62075],[609000,'×',90,54810000],[700,'×',20070,14049000],[1904750,':',50,38095],[74464000,':',800,93080]];
const art=(e,W,H,content,alt)=>{
 const body='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(body),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.3rem auto;'});
};
function table(e,rows,alt){
 const common='border:1px solid #87978b;text-align:center;padding:.18em .34em;white-space:nowrap;'; 
 return e('div',{style:'max-width:100%;overflow-x:auto;'},e('table',{'aria-label':alt,style:'margin:.25rem auto;border-collapse:collapse;font-variant-numeric:tabular-nums;'},
  e('tbody',{},...rows.map(([label,...row])=>e('tr',{},e('th',{scope:'row',style:common+'background:rgba(203,174,100,.22);'},label),...row.map(v=>e('td',{style:common},String(v))))))));
}
const twoTables=e=>e('div',{style:'display:flex;flex-wrap:wrap;gap:.45rem;justify-content:center;'},
 ...[['а)',X.map(x=>5*x)],['б)',X.map(x=>x*x)]].map(([label,arr])=>e('figure',{style:'margin:0;'},e('figcaption',{},label),table(e,[['x',...X],['y',...arr]],'Значения x и y, '+label))));
const targetPolygons=[
 [[[8,75],[69,29],[170,75],[65,94]],[[92,75],[207,33],[190,94]]],
 [[[17,62],[45,37],[153,49],[103,99]],[[10,80],[107,24],[145,86]]]
];
const square=[[34,28],[101,28],[101,91],[34,91]];
const extraPolygons=[
 [square,[[47,40],[89,43],[67,75]]],
 [square,[[14,98],[70,39],[128,94]]],
 [square,[[10,65],[96,13],[117,112]]]
];
function clip(poly,by){
 const area=by.reduce((s,[x,y],j)=>{const [u,v]=by[(j+1)%by.length];return s+x*v-y*u;},0),sign=Math.sign(area);
 let out=poly;
 for(let j=0;j<by.length;j++){
  const [x,y]=by[j],[u,v]=by[(j+1)%by.length];
  const dist=([a,b])=>sign*((u-x)*(b-y)-(v-y)*(a-x));
  const src=out;out=[];
  for(let i=0;i<src.length;i++){
   const a=src[i],b=src[(i+1)%src.length],A=dist(a),B=dist(b);
   if((A>=0)!==(B>=0)){const t=A/(A-B);out.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);}
   if(B>=0)out.push(b);
  }
 }
 return out;
}
const polygon=(p,fill,stroke,width)=>'<polygon points="'+p.map(v=>v.map(n=>n.toFixed(2)).join(',')).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
function geometry(e,worked){
 const all=worked?[...targetPolygons,...extraPolygons]:targetPolygons;
 const names=['а)','б)','Доп. 1','Доп. 2','Доп. 3'];
 const title=worked?e('p',{},'Цветом выделены общие части. Первые две схемы относятся к рисункам учебника, остальные — примеры для тетради.'):null;
 return e('div',{},...(title?[title]:[]),e('div',{style:'display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;'},...all.map(([q,t],i)=>{
  const shared=clip(q,t),counts=['','точка','отрезок','треугольник','четырёхугольник','пятиугольник','шестиугольник','семиугольник'];
  let draw=polygon(q,'#dee8dc','none',0)+polygon(t,'#f1dfd7','none',0);
  if(worked)draw+=polygon(shared,'#d7add0','none',0);
  draw+=polygon(q,'none','#668e83',1.8)+polygon(t,'none','#b47980',1.8);
  return e('figure',{style:'margin:0;text-align:center;'},e('figcaption',{},names[i]),art(e,i===0?215:i===1?162:142,114,draw,worked?'Пересечение фигур: '+counts[shared.length]+'.':'Треугольник наложен на четырёхугольник. Видны их общие точки.'));
 })));
}
const cubes=[['А','1','2u','3d'],['В','1','2d','3d'],['Д','1','3d','2u'],['Ж','2d','1','3u'],['З','2d','3u','1'],['Б','2u','3d','1'],['Г','2d','1','3d'],['Е','2d','3d','1'],['М','3d','1','2u']];
const cubeFaces=[
 [[0,14],[23,7],[23,21]],[[0,14],[23,21],[0,38]],[[23,21],[46,14],[23,45]]
];
function dot(face,orientation){
 const [o,u,v]=cubeFaces[face],count=Number(orientation[0]),up=orientation.endsWith('u');
 const ts=count===1?[.5]:count===2?[.29,.71]:[.25,.5,.75];
 return ts.map(a=>{const b=up?1-a:a;return '<circle cx="'+(o[0]+a*(u[0]-o[0])+b*(v[0]-o[0]))+'" cy="'+(o[1]+a*(u[1]-o[1])+b*(v[1]-o[1]))+'" r="1.45" fill="#526b74"/>';}).join('');
}
function cubeCard(e,c){
 const [label,...faces]=c,body='<g transform="translate(7 5)"><path d="M0 14L23 7 46 14 46 38 23 45 0 38z" fill="#e1eadc"/><path d="M0 14L23 7 46 14 23 21z" fill="#e8e2c8"/><path d="M23 21L46 14 46 38 23 45z" fill="#cfe2de"/><path d="M0 14L23 7 46 14 46 38 23 45 0 38zM0 14l23 7 23-7m-23 7v24" fill="none" stroke="#718884" stroke-width="1.1"/>'+faces.map((code,i)=>dot(i,code)).join('')+'</g>';
 return e('figure',{style:'margin:0;text-align:center;'},art(e,60,55,body,'Кубик '+label+'.'),e('figcaption',{},label));
}
function blocks(e,worked){
 const group=list=>e('div',{style:'display:flex;flex-wrap:wrap;gap:.3rem;justify-content:center;'},...list.map(c=>cubeCard(e,c)));
 return e('div',{},...(worked?[group([cubes[8],cubes[7]])]:[group(cubes.slice(0,5)),group(cubes.slice(5))]));
}
export const verificationPart2_92={X,input,prev,next,ops,cubes,cubeFaces,targetPolygons,extraPolygons,cross:targetPolygons.map(([q,t])=>clip(q,t).length),other:extraPolygons.map(([q,t])=>clip(q,t).length)};
export const pagePart2_92={title:'Решение задач',lesson:40,first:9,tasks:[
 {prompt:'Реши три уравнения, поясняя действия. Проверь каждое подстановкой.',items:['50 − 9 × a = 23','(m : 5 + 3) × 6 = 48','56 : (36 : k − 2) = 8'],
  work:['50 − 23 = 27','27 : 9 = 3','48 : 6 = 8','8 − 3 = 5','5 × 5 = 25','56 : 8 = 7','7 + 2 = 9','36 : 9 = 4'],
  steps:['В первом уравнении находим вычитаемое 27, затем a = 3. Проверка: 50 − 9 × 3 = 23.','Во втором делим 48 на 6; из суммы 8 вычитаем 3. Частное m : 5 равно 5, поэтому m = 25. Проверка: (25 : 5 + 3) × 6 = 48.','В третьем делитель 36 : k − 2 равен 7; значит 36 : k равно 9 и k = 4. Проверка: 56 : (36 : 4 − 2) = 8.']},
 {prompt:'Посчитай 80 − x для пяти данных x и занеси результаты в таблицу.',items:['x: 9, 18, 27, 36, 45'],
  workedIllustration:e=>table(e,[['x',...input],['80 − x',...input.map(x=>80-x)]],'Таблица вычисленных разностей'),
  work:input.map(x=>'80 − '+x+' = '+(80-x)),steps:['При каждом вычислении уменьшаемое остаётся 80, а вычитаемое берём из списка.']},
 {prompt:'Определи связь между x и y в каждой таблице. Запиши формулы, по которым находится y, если известен x.',items:[],illustration:twoTables,
  work:['а) y = x × 5','2 × 5 = 10','7 × 5 = 35','б) y = x × x','2 × 2 = 4','7 × 7 = 49'],steps:['В первой таблице y в пять раз больше x; во второй y получается умножением x на себя. Проверяем закономерность во всех столбцах.']},
 {prompt:'Назови число, которое стоит на одно место раньше каждого из данных чисел.',items:prev.map(fmt),work:prev.map(a=>fmt(a)+' − 1 = '+fmt(a-1)),
  steps:['Вычитаем единицу. Если разряд оканчивается на нули, занимаем до первого ненулевого разряда; в этих нулевых разрядах после вычитания появляются девятки.']},
 {prompt:'Назови следующее число после каждого из данных в натуральном ряду.',items:next.map(fmt),work:next.map(a=>fmt(a)+' + 1 = '+fmt(a+1)),
  steps:['Прибавляем единицу. Если в конце стоят девятки, они сменяются нулями, а в следующий разряд переносится единица.']},
 {prompt:'Выполни шесть вычислений.',items:ops.map(([a,o,b])=>fmt(a)+' '+o+' '+fmt(b)),
  work:ops.map(([a,o,b,n])=>fmt(a)+' '+o+' '+fmt(b)+' = '+fmt(n)),
  steps:['При сложении и вычитании записываем единицы под единицами, десятки под десятками.','В умножении сначала считаем без конечных нулей, затем возвращаем их в произведение. В делении убираем одинаковое число нулей из делимого и делителя: 190 475 : 5 и 744 640 : 8.']},
 {prompt:'Назови две фигуры на каждой схеме и определи их общую часть. Придумай другие пересечения треугольника и четырёхугольника, нарисуй их и закрась общую область.',items:[],illustration:e=>geometry(e,false),workedIllustration:e=>geometry(e,true),
  work:['а) Треугольник и четырёхугольник; общая часть — четырёхугольник.','б) Треугольник и четырёхугольник; общая часть — шестиугольник.'],steps:['Смотрим только на область, которая одновременно внутри обеих фигур. Если треугольник целиком внутри четырёхугольника, общей частью будет весь треугольник; другие положения фигур дают другие многоугольники.']},
 {prompt:'Выбери кубик, у которого можно совместить с кубиком М все три показанные грани, включая положение точек. При желании проверь поворот на модели.',items:[],illustration:e=>blocks(e,false),workedIllustration:e=>blocks(e,true),
  work:['Подходит кубик Е.'],steps:['Поверни кубик М так, чтобы его правая грань с двумя точками стала верхней, верхняя с тремя — левой, а левая с одной — правой. На Е совпадает не только порядок граней, но и направление рядов точек.'] }
]};
