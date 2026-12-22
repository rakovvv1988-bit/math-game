const stroke='#29455a',bg='#fcf8ee', ink='#24354b';
const col={yellow:'#f5d477',blue:'#8ad1e8',green:'#9bd4a3',pink:'#f4a8cc',purple:'#bdafe9',orange:'#f2a765'};
const tx=(s,x,y)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+ink+'" stroke="none" font-family="system-ui,sans-serif" font-size="15" font-weight="650">'+s+'</text>';
const fig=(x,y,n,g,fill=bg)=>'<g transform="translate('+x+' '+y+')" stroke="'+stroke+'" stroke-width="1.5" fill="'+fill+'">'+g+tx(n,0,5)+'</g>';
const ellipse=(x,y,rx,ry,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" stroke="'+stroke+'" stroke-width="2" fill="'+c+'" fill-opacity=".12"/>';
const sq=(size)=>'<rect x="'+(-size/2)+'" y="'+(-size/2)+'" width="'+size+'" height="'+size+'" rx="2"/>';
const tri='<path d="M-19 13 3-18 20 13Z"/>';
const media=(e,content,alt,w=400,h=180)=>e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="16" fill="'+bg+'"/>'+content+'</svg>'),alt,width:String(w),height:String(h),style:'display:block;width:min(100%,400px);height:auto;margin:.65em auto;'});
function solids(e){
 const cylinder='<path d="M-14-10 H14 V15 Q0 26-14 15Z"/><ellipse cy="-10" rx="14" ry="5"/>';
 const pyramid='<path d="M-16 12 L3-16 17 10 5 17Z M3-16 5 17"/>';
 const cone='<path d="M-14 11 L0-16 14 11 Q0 24-14 11Z"/>';
 const cube='<path d="M-13-5 -2-13 15-13 15 7 6 16 -13 16Z M-13-5H6L15-13 M6-5V16"/>';
 const bar='<path d="M-23-4 -14-13 23-13 23 5 14 14 -23 14Z M-23-4H14L23-13 M14-4V14"/>';
 return media(e,ellipse(147,88,124,70,col.green)+fig(80,61,'a',cylinder,col.purple)+fig(190,55,'b',pyramid,col.orange)+fig(96,117,'e',bar,col.yellow)+fig(202,114,'f','<circle r="19"/>',col.pink)+fig(319,56,'c',cone,col.blue)+fig(321,116,'d',cube,col.green),'Внутри линии: цилиндр a, пирамида b, параллелепипед e, шар f. Снаружи: конус c и куб d.',400,175);
}
function nested(e){
 const c=ellipse(198,86,167,73,col.blue)+ellipse(159,79,73,43,col.green)+tx('C',55,46)+tx('D',110,51);
 return media(e,c+fig(129,76,'a',tri)+fig(188,83,'b','<path d="M-16-17 19-4-10 15Z"/>')+fig(64,95,'c','<rect x="-18" y="-13" width="36" height="26"/>')+fig(261,113,'d','<path d="M-18 14 -9-16 18-13 15 14Z"/>')+fig(141,137,'e','<path d="M-22-9 12-17 21 9 2 3-16 14Z"/>')+fig(303,69,'f','<path d="M-21 0-10-15H10L21 0 10 15H-10Z"/>'),'Внутри внешней области C: треугольники a и b и ещё четыре фигуры c, d, e, f. В маленькой области D, вложенной в C, находятся только треугольники a и b.',400,170);
}
function overlap(e){
 const curves=ellipse(142,84,119,63,col.blue)+ellipse(252,84,119,63,col.green)+tx('A',42,51)+tx('B',350,51);
 return media(e,curves+fig(75,77,'a',sq(24),col.yellow)+fig(116,51,'b',sq(24),col.blue)+fig(86,116,'d',sq(24),col.blue)+fig(135,123,'e',sq(24),col.yellow)+fig(201,60,'f',sq(35),col.yellow)+fig(193,108,'c',sq(35),col.green)+fig(304,63,'m','<circle r="23"/>',col.green)+fig(296,114,'k','<path d="M-23 17 0-21 23 17Z"/>',col.blue),'Только в левой области A: маленькие квадраты a, b, d, e. В общей части: большие квадраты c и f. Только в правой области B: большой круг m и большой треугольник k.',400,165);
}
const baskets=[['апельсин','мандарин','банан'],['яблоко','груша'],['персик','слива']];
const combos=(i,j)=>baskets[i].flatMap(a=>baskets[j].map(b=>a+' + '+b)).join('; ') + '.';
export const page19={
 title:'Решение задач',lesson:6,first:13,
 tasks:[
 {prompt:'Назови шесть тел на рисунке. Запиши в фигурных скобках, какие из них находятся внутри границы (A), а какие снаружи (B). Что у них общего?',items:[],illustration:solids,
 work:['a — цилиндр, b — пирамида, c — конус, d — куб, e — прямоугольный параллелепипед, f — шар.','A = {a; b; e; f}.','B = {c; d}.','Все шесть фигур объёмные.'],steps:['Рассмотри границу, а не только положение рисунков на листе. Каждую букву запиши в одну из двух групп.']},
 {prompt:'Запиши C и D в фигурных скобках. Назови общий признак каждой группы. Какая из них целиком входит в другую? Проверь принадлежность элементов в обе стороны.',items:[],illustration:nested,
 work:['C = {a; b; c; d; e; f}: все эти фигуры — многоугольники.','D = {a; b}: обе фигуры — треугольники.','D — часть C. Все элементы D входят в C. Не все элементы C входят в D: c, d, e, f — вне D; a и b входят в обе группы.'],steps:['Заметь, что граница D целиком внутри C. Элементы внутри D поэтому находятся ещё и внутри C.']},
 {prompt:'Назови общее свойство фигур в A, в B и в их пересечении. В каждой записи поставь вместо точек ∈ или ∉.',items:['a … A','c … A','f … A','k … A','a … B','c … B','f … B','k … B'],illustration:overlap,
 work:['A — квадраты; B — большие фигуры.','Общая часть: {c; f}, два больших квадрата.','a ∈ A, c ∈ A, f ∈ A, k ∉ A.','a ∉ B, c ∈ B, f ∈ B, k ∈ B.'],steps:['Если фигура находится в общей части, она одновременно внутри A и внутри B. Проверь каждую букву по контуру обеих областей.']},
 {prompt:'Составь все пары фруктов, беря по одному из двух разных ваз. Сколько таких пар?',items:baskets.map((v,i)=>'Ваза '+(i+1)+': '+v.join(', ')+'.'),
 work:['Вазы 1 и 2: '+combos(0,1),'Вазы 1 и 3: '+combos(0,2),'Вазы 2 и 3: '+combos(1,2),'6 + 6 + 4 = 16 пар.'],steps:['Сначала выбери пару ваз: 1 и 2, 1 и 3 или 2 и 3.','Для каждого фрукта из первой выбранной вазы перебери фрукты из второй. Не бери третий фрукт и не считай пару второй раз в обратном порядке.']}
 ]};
