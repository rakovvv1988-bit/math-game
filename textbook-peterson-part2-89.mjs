// Peterson grade 3, 2022 page-linked edition, part 2, printed p.89.
const base={A:[62,145],D:[237,145],M:[62,69],K:[237,69],B:[115,115],C:[290,115],N:[115,39],P:[290,39]};
const vertical=[['A','M'],['B','N'],['C','P'],['D','K']];
const long=[['A','D'],['B','C'],['M','K'],['N','P']];
const deep=[['A','B'],['D','C'],['M','N'],['K','P']];
const allEdges=[...vertical,...long,...deep];
const hidden=new Set(['AB','BC','BN']);
const faces={top:['M','N','P','K'],right:['D','K','P','C'],back:['B','N','P','C'],bottom:['A','B','C','D'],front:['A','M','K','D']};
function svg(width,height,body,alt){
 const text='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'">'+body+'</svg>';
 return {width,height,alt,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(text)};
}
const line=(a,b,ink,w=2,dash=false)=>'<path d="M'+a.join(' ')+'L'+b.join(' ')+'" fill="none" stroke="'+ink+'" stroke-width="'+w+'" stroke-linecap="round"'+(dash?' stroke-dasharray="4 4"':'')+'/>';
const label=(x,y,t,ink='#2e5062',size=13)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+ink+'" font-size="'+size+'" font-family="system-ui,sans-serif">'+t+'</text>';
const poly=(p,list,fill)=>'<polygon points="'+list.map(k=>p[k].join(',')).join(' ')+'" fill="'+fill+'"/>';
function edges(p,accent=()=>false){
 return [...allEdges].sort((a,b)=>Number(hidden.has(b.join('')))-Number(hidden.has(a.join('')))).map(([a,b])=>{
  const faded=hidden.has(a+b);return line(p[a],p[b],accent(a+b)?'#a8568b':faded?'#7993a1':'#304a5e',accent(a+b)?3.6:2,faded);
 }).join('');
}
function boxPanel(mode){
 const p=mode==='cube'?{A:[62,145],D:[163,145],M:[62,44],K:[163,44],B:[108,112],C:[209,112],N:[108,11],P:[209,11]}:base;
 let body=poly(p,faces.front,'#edf6ff')+poly(p,faces.top,mode==='answer'?'#f0d7a4':'#d7eae6')+poly(p,faces.right,mode==='answer'?'#c5e0bf':'#c6def2');
 if(mode==='layer'){
  const lerp=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
  const raised=Object.fromEntries(['A','B','C','D'].map(k=>[k,[p[k][0],p[k][1]-15]]));
  body+=poly(p,faces.bottom,'#f8dd8f')+
   poly(raised,faces.bottom,'#fceb9f')+
   poly({...raised,'a':p.A,'d':p.D,'c':p.C},['A','D','d','a'],'#dfbc6f')+
   poly({...raised,'d':p.D,'c':p.C},['D','C','c','d'],'#cfad67');
  for(let i=1;i<4;i++){
   const a=lerp(raised.A,raised.D,i/4),b=lerp(raised.B,raised.C,i/4);
   body+=line(a,b,'#91734a',1)+line(a,[a[0],a[1]+15],'#91734a',1);
  }
  for(let i=1;i<3;i++){
   const a=lerp(raised.A,raised.B,i/3),b=lerp(raised.D,raised.C,i/3);
   body+=line(a,b,'#91734a',1)+line(b,[b[0],b[1]+15],'#91734a',1);
  }
 }
 body+=edges(p,k=>mode==='answer'?vertical.some(v=>v.join('')===k):mode==='cube'?['AD','DC','DK'].includes(k):false);
 if(mode==='question'||mode==='answer'){
  const off={A:[-11,13],D:[1,15],B:[12,-1],C:[12,1],M:[-11,-6],K:[11,0],N:[0,-8],P:[9,-7]};
  body+=Object.keys(p).map(k=>label(p[k][0]+off[k][0],p[k][1]+off[k][1],k,'#2e5062',14)).join('');
 }
 if(mode==='dimensions'||mode==='layer'){
  const words=mode==='dimensions'?['длина','ширина','высота']:['a','b','c'];
  body+=label(149,164,words[0])+label(268,145,words[1])+label(208,109,words[2]);
 }
 if(mode==='cube')body+=label(112,162,'a','#a8568b')+label(188,144,'a','#a8568b')+label(176,99,'a','#a8568b');
 const alts={
  dimensions:'Прямоугольный параллелепипед: три направления рёбер соответствуют длине, ширине и высоте.',
  layer:'Снизу показан слой единичных кубиков на основании a на b, высота фигуры c.',
  cube:'У куба длина, ширина и высота одинаковые, каждая равна a.',
  question:'Вершины параллелепипеда. Лицевая грань: от нижней левой по часовой стрелке A, M, K, D. Соответствующие задние вершины: B, N, P, C. Скрытые рёбра пунктирные.',
  answer:'Жёлтым выделена верхняя грань MNPK, зелёным правая DKPC. Розовым выделены четыре вертикальных ребра AM, BN, CP и DK.'
 };
 return svg(mode==='cube'?249:345,180,'<rect x="3" y="3" width="'+(mode==='cube'?243:339)+'" height="174" rx="14" fill="#f8fbff"/>'+body,alts[mode]);
}
const pack=svg(330,102,
 '<rect x="13" y="9" width="304" height="83" rx="24" fill="#fff5df"/><g stroke="#3b5567" stroke-width="2" stroke-linejoin="round"><path d="M119 31l33-12 75 13-27 13z" fill="#fee29c"/><path d="M119 31v41l81 13V45z" fill="#b9dde5"/><path d="m200 45 27-13v41l-27 12z" fill="#8fc7b8"/><path d="m154 25 15-6 28 5-12 8z" fill="#eaa781"/><circle cx="170" cy="50" r="13" fill="#f0c05e"/><path d="M164 54q6-13 12 0" fill="none" stroke-linecap="round"/><path d="m242 69 11-27 6 3-10 27zm14 3 19-22 5 5-18 22z" fill="#eba98e"/></g>',
 'Картонная коробочка к задаче об объёме.');
const diagrams=['dimensions','layer','cube'].map(boxPanel);
function ruleArt(e){
 const image=a=>e('img',{src:a.src,alt:a.alt,width:a.width,height:a.height,loading:'lazy',style:'display:block;max-width:100%;height:auto'});
 return e('div',{},
  e('p',{},'У этой фигуры 6 граней, 12 рёбер и 8 вершин. В каждом из трёх направлений по четыре равных ребра. У некоторых коробок размеры разных направлений тоже равны.'),
  e('div',{style:'display:flex;flex-wrap:wrap;gap:.45em;align-items:flex-start'},...diagrams.map(image)),
  e('p',{},'Если единичные кубики уложены на основании a на b, в одном слое их a · b. При высоте c получаем c таких слоёв: V = (a · b) · c.'),
  e('p',{},'Если все три измерения равны a, это куб; его объём равен V = a · a · a.'));
}
export const part2Page89Artwork={p2p89Box:pack,p2p89NamedPrism:boxPanel('question')};
export const part2Page89SolutionArtwork={3:boxPanel('answer')};
export const part2Page89={
 title:'Формула объёма прямоугольного параллелепипеда',lesson:39,first:1,
 ruleAfter:1,rule:'Объём прямоугольного параллелепипеда — произведение длины, ширины и высоты, выраженных в одинаковых единицах: V = a · b · c. У куба все три измерения одинаковы.',
 ruleIllustration:ruleArt,art:{1:'p2p89Box',3:'p2p89NamedPrism'},tasks:[
 {prompt:'Реши обе задачи. Запиши формулу объёма для каждой фигуры.',
  items:['а) Коробка: длина 4 дм, ширина 3 дм, высота 5 дм. Каков её объём?','б) Алик склеил куб, длина ребра 9 см. Каков его объём?'],
  work:['а) V = a · b · c','4 · 3 = 12','12 · 5 = 60','Объём коробки — 60 дм³.','б) V = a · a · a','9 · 9 = 81','81 · 9 = 729','Объём куба — 729 см³.'],
  steps:['Для коробки найди площадь основания 4 · 3, затем умножь на высоту 5.','У куба каждое из трёх измерений равно 9. Умножь три девятки.','Запиши единицы объёма: кубические дециметры и кубические сантиметры.']},
 {prompt:'На модели прямоугольного параллелепипеда покажи и посчитай грани, рёбра, вершины. Найди равные рёбра и грани.',
  work:['Граней — 6. Противоположные грани равны: три пары.','Рёбер — 12. В каждом из трёх направлений по 4 равных ребра.','Вершин — 8.'],
  steps:['Возьми обычную прямоугольную коробку. Поверхности — это грани, линии встречи боков — рёбра, углы коробки — вершины.','Сравни верх и низ, левую и правую стороны, переднюю и заднюю стороны. Это три пары равных граней.','Если некоторые размеры совпадают, как у куба, равных между собой рёбер и граней может оказаться больше, чем в этих группах.']},
 {prompt:'По буквам на чертеже назови верхнюю и правую грани, рёбра той же длины, что AM, вершины задней грани и грань, равную ABCD.',
  work:['а) Верхняя — MNPK, правая — DKPC.','б) BN, CP, DK.','в) Задняя грань: B, N, P, C.','г) Нижней грани ABCD равна верхняя MNPK.'],
  steps:['Чтобы назвать грань, обойди её вершины по контуру. Можно начать с любой вершины и выбрать любое направление обхода.','AM, BN, CP и DK идут в одном направлении и соединяют верхнюю грань с нижней. На изображённом параллелепипеде это рёбра одной высоты.','Нижняя и верхняя грани лежат напротив и имеют одинаковые длину и ширину.']}
 ]
};
export const pagePart2_89=part2Page89;
