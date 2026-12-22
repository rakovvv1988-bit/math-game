const ink='#29425b',blue='#36738a',pink='#bb5d88';
const label=(x,y,n,s=15,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-family="system-ui,sans-serif" font-size="'+s+'">'+n+'</text>';
const svg=(w,h,alt,content)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="#faf7ef"/>'+content+'</svg>'),alt,width:w,height:h});
const line=([x,y],[X,Y],c=pink)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" fill="none" stroke="'+c+'" stroke-width="1.7" stroke-linecap="round"/>';
const dot=([x,y],name,dx=10,dy=-7)=>'<circle cx="'+x+'" cy="'+y+'" r="2.8" fill="'+ink+'"/>'+label(x+dx,y+dy,name,14);
const shift=(x,y,s)=>'<g transform="translate('+x+' '+y+')">'+s+'</g>';
const folded=svg(188,129,'Раскрытый лист: вертикальный сгиб l, точки A и B стоят друг напротив друга по разные стороны сгиба.',
 '<rect x="28" y="12" width="132" height="105" rx="4" fill="#fffdf8" stroke="'+blue+'" stroke-width="1.5"/>'+
 line([94,12],[94,117])+label(104,31,'l')+dot([59,57],'A',-9,15)+dot([129,57],'B',9,15));
const center=[124,55],axis1=[33,75],axis2=[215,35],orth1=[124-720/91,19],orth2=[124+720/91,91];
const diagram=svg(390,120,'Косая ось l пересекает отрезок AB перпендикулярно в точке O; одинаковые засечки отмечают равенство AO и OB.',
 line(axis1,axis2)+line(orth1,orth2,ink)+dot(orth1,'A',-11,4)+dot(orth2,'B',10,7)+dot(center,'O',-10,15)+label(207,26,'l')+
 '<path d="M124 55l-2-9 9-2 2 9M113 39l15-3m-7 36 15-3" stroke="'+blue+'" fill="none" stroke-width="1.4"/>'+
 label(292,53,'AB ⟂ l',17)+label(292,77,'AO = OB',17));
const cfg=[
 [[15,78],[141,28],[78,29],[78,78],'A','D','а)'],
 [[19,23],[145,86],[87,21],[59,77],'C','D','б)'],
 [[58,86],[90,12],[26,33],[114.8,71.4],'E','F','в)'],
 [[44,23],[107,91],[31,55],[106,55],'K','M','г)']
];
// Exactly symmetric panels b and c: place pairs using the perpendicular to each central axis.
const reflect=(p,a,b)=>{
 const u=b[0]-a[0], v=b[1]-a[1],t=((p[0]-a[0])*u+(p[1]-a[1])*v)/(u*u+v*v);
 return [2*(a[0]+t*u)-p[0],2*(a[1]+t*v)-p[1]];
};
for(const i of [1,2])cfg[i][3]=reflect(cfg[i][2],cfg[i][0],cfg[i][1]);
const panels=svg(390,242,'Четыре рисунка с наклонными прямыми l и точками по разные стороны. а) A и D, б) C и D, в) E и F, г) K и M.',
 cfg.map(([a,b,p,q,pn,qn,n],i)=>shift(22+190*Math.floor(i/2),12+113*(i%2),
  '<rect x="0" y="0" width="155" height="102" rx="4" fill="#fffdf8" stroke="'+blue+'" stroke-width="1.5"/>'+
  label(-10,14,n,14)+line(a,b)+label(b[0]-4,b[1]+15,'l',13)+dot(p,pn,p[0]<38?-12:10,p[1]<40? -8:10)+dot(q,qn,q[0]>106?11:-11,11))).join(''));
export const part2Page40Artwork={p2p40fold:folded,p2p40rule:diagram,p2p40panels:panels};
export const part2Page40={title:'Симметрия относительно прямой',lesson:16,first:1,ruleAfter:1,rule:'Точки A и B симметричны относительно прямой l, если AB пересекает l под прямым углом и точка их пересечения делит AB пополам. Прямая l называется осью симметрии.',ruleArt:'p2p40rule',art:{1:'p2p40fold',2:'p2p40panels'},tasks:[
 {prompt:'Практическая работа. Сложи лист пополам и сделай циркулем одну отметку-прокол через обе половины. Разверни лист, обозначь сгиб l, точки A и B. Соедини их, назови точку пересечения O и измерь AO и BO. Угольником определи углы между AB и сгибом. Что получилось?',segments:['Практическая работа. Сложи лист пополам, проколи обе половины ножкой циркуля и разверни. Назови прямую сгиба l, точки прокола A и B.','Проведи AB и назови O его точку пересечения со сгибом. Измерь отрезки AO и BO. Что заметил?','С помощью угольника проверь углы, которые образуют AB и прямая l. Что заметил?'],items:[],work:['Сравни расстояния до линии сгиба и проверь прямой угол.'],steps:['Отрезки AO и BO равны: на сложенном листе точки A и B совпадали.','Углы при пересечении прямой l и AB прямые: AB перпендикулярен l.']},
 {prompt:'Выбери рисунки, на которых две отмеченные точки симметричны относительно l, и объясни свой выбор.',items:[],work:['Мысленно соедини точки. Нужны два признака: отрезок под прямым углом к l и его середина на l.'],steps:['а) A и D не подходят: отрезок между точками не перпендикулярен прямой l.','б) C и D подходят: прямая l перпендикулярна отрезку CD и делит его пополам.','в) E и F подходят: прямая l перпендикулярна отрезку EF и делит его пополам.','г) K и M не подходят: горизонтальный отрезок KM не перпендикулярен наклонной прямой l.','Ответ: б) и в).']}
]};
export const part2Page40Audit=cfg.map(([a,b,p,q])=>Math.hypot(...reflect(p,a,b).map((v,i)=>v-q[i]))<1e-8);
