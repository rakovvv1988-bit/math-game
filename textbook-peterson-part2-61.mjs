// Peterson grade 3, 2022 page-linked edition, part 2, printed p. 61.
// Lesson 25, rule block at the very top, followed by exercises 3–5.
const hoursRoman=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
const cases3=[[8,0],[1,10],[3,40],[11,55]];
const cases4=[[8,20],[9,35],[5,5],[2,30]];
const angles=[2,4,5,7,11,9];
function svg(w,h,body,alt){
 const text='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
 return {src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(text),alt,width:w,height:h};
}
function point(x,y,m,r){
 const a=m*Math.PI/30;
 return [(x+Math.sin(a)*r).toFixed(2),(y-Math.cos(a)*r).toFixed(2)];
}
function line(x1,y1,x2,y2,stroke,w,cls=''){
 return '<line class="'+cls+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round"/>';
}
function clock(x,y,h,m,{roman=false,r=49,showArc=false,guides=false}={}){
 const hi=(h%12)*5+m/12;
 const allTicks=Array.from({length:60},(_,i)=>{
 const big=i%5===0; return line(...point(x,y,i,r-(big?8:4)),...point(x,y,i,r-1),big?'#43596a':'#8794a2',big?1.4:.75);
 }).join('');
 const numbers=Array.from({length:12},(_,i)=>{
 const [tx,ty]=point(x,y,i*5,r-15);
 return '<text x="'+tx+'" y="'+(Number(ty)+3)+'" text-anchor="middle" fill="#43596a" font-size="'+(roman?8:9)+'" font-family="system-ui,sans-serif">'+(roman?hoursRoman[i]:i||12)+'</text>';
 }).join('');
 const [hx,hy]=point(x,y,hi,r*.53),[mx,my]=point(x,y,m,r*.81);
 let arc='';
 if(showArc&&h%12){
 const angle=h%12<=6?1:0,[ax,ay]=point(x,y,0,r*.31),[bx,by]=point(x,y,h*5,r*.31);
 arc='<path d="M'+x+' '+y+' L'+ax+' '+ay+' A'+(r*.31)+' '+(r*.31)+' 0 0 '+angle+' '+bx+' '+by+' Z" fill="#f3d9a1" stroke="#d89549" stroke-width="1"/>';
 }
 const marker=guides?line(...point(x,y,35,r+5),...point(x,y,38,r+5),'#138490',2.2)+line(...point(x,y,38,r*.84),...point(x,y,38,r+7),'#138490',1.8):'';
 return '<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fffdf7" stroke="#324d62" stroke-width="2.1"/>'+allTicks+numbers+arc+
  line(x,y,hx,hy,'#9b3b64',4.2,'hour')+line(x,y,mx,my,'#246f85',2.7,'minute')+
  '<circle cx="'+x+'" cy="'+y+'" r="3.3" fill="#324d62"/>'+marker+'</g>';
}
function clocks(items,alt){
 return svg(570,149,'<rect x="4" y="6" width="562" height="136" rx="14" fill="#f4f4fd"/>'+
  items.map(([h,m],i)=>{
    const x=75+i*140;return clock(x,66,h,m,{roman:i%2===1})+
    '<text x="'+x+'" y="132" text-anchor="middle" fill="#324d62" font-family="system-ui,sans-serif" font-size="15">'+['а','б','в','г'][i]+')'+'</text>';
  }).join(''),alt);
}
const ruleImage=svg(468,173,
 '<rect x="4" y="4" width="460" height="165" rx="16" fill="#fff7df"/>'+clock(94,87,4,38,{r:63,guides:true})+
 '<text x="179" y="54" font-family="system-ui,sans-serif" font-size="15" fill="#374c5b">1. Короткая стрелка: 4 часа.</text>'+
 '<text x="179" y="87" font-family="system-ui,sans-serif" font-size="15" fill="#374c5b">2. Длинная: 7 · 5 + 3 = 38 минут.</text>'+
 '<text x="179" y="120" font-family="system-ui,sans-serif" font-size="15" fill="#374c5b">3. Получается 4 часа 38 минут.</text>',
 'Разбор показания 4:38: часовая стрелка между 4 и 5, минутная на третьей риске после 7.');
const angleNames=['острый','тупой','тупой','тупой','острый','прямой'];
const angleImage=svg(600,180,
 '<rect x="5" y="6" width="590" height="167" rx="18" fill="#f6f7ff"/>'+
 angles.map((h,i)=>{
  const x=55+i*98;const deg=30*Math.min(h,12-h);
  return clock(x,66,h,0,{r:42,showArc:true})+
  '<text x="'+x+'" y="130" text-anchor="middle" fill="#324d62" font-family="system-ui,sans-serif" font-size="13">'+h+':00 · '+deg+'°</text>'+
  '<text x="'+x+'" y="150" text-anchor="middle" fill="#76405b" font-family="system-ui,sans-serif" font-size="12">'+angleNames[i]+'</text>';
 }).join(''),'Меньшие углы между стрелками в 2, 4, 5, 7, 11 и 9 часов: острый, тупой, тупой, тупой, острый и прямой.');
export const part2Page61Artwork={
 p2p61ReadRule:ruleImage,
 p2p61Task3Clocks:clocks(cases3,'Четыре циферблата. А: короткая на 8, длинная на 12. Б: короткая сразу за I, длинная на II. В: короткая между 3 и 4, длинная на 8. Г: короткая почти на XII, длинная на XI.'),
 p2p61Task4Clocks:clocks(cases4,'Четыре циферблата. А: короткая между 8 и 9, длинная на 4. Б: короткая между IX и X, длинная на VII. В: короткая сразу за 5, длинная на 1. Г: короткая между II и III, длинная на VI.')
};
export const part2Page61SolutionArtwork={5:angleImage};
export const part2Page61={
 title:'Часы',lesson:25,first:3,
 ruleAfter:0,rule:'Сначала найди час, который уже прошла короткая стрелка. Затем посчитай минуты по длинной стрелке: между соседними числами на циферблате пять минут. Назови часы и минуты.',
 ruleArt:'p2p61ReadRule',art:{3:'p2p61Task3Clocks',4:'p2p61Task4Clocks'},tasks:[
 {prompt:'Посмотри на четыре циферблата. Для каждого назови время до полудня и после полудня.',
  work:['а) 08:00 или 20:00','б) 01:10 или 13:10','в) 03:40 или 15:40','г) 11:55 или 23:55'],
  steps:['Короткая стрелка показывает, сколько полных часов прошло. Если она между двумя числами, бери то, которое она уже прошла.','На примерах длинная стрелка стоит соответственно на 12, 2, 8 и 11. Это 0, 10, 40 и 55 минут.','У циферблата 12 часов. Чтобы получить вечерний или дневной вариант этих показаний, добавь 12 часов.']},
 {prompt:'Назови время на рисунках двумя способами. Например, 1:15 — час пятнадцать или пятнадцать минут второго; 5:40 — пять сорок или без двадцати шесть.',
  work:['а) 8:20 — восемь часов двадцать минут / двадцать минут девятого.','б) 9:35 — девять часов тридцать пять минут / без двадцати пяти минут десять.','в) 5:05 — пять часов пять минут / пять минут шестого.','г) 2:30 — два часа тридцать минут / половина третьего.'],
  steps:['Выражение «двадцать минут девятого» говорит о двадцати минутах после восьми.','Во втором примере до десяти осталось 60 − 35 = 25 минут.','Половина третьего — это тридцать минут после двух.']},
 {prompt:'Проследи за движением стрелок и сравни углы на циферблате.',
  items:['а) Как направлены стрелки ровно в 12 часов? Где остановятся короткая и длинная стрелки после трёх полных оборотов длинной?','б) Назови вид меньшего угла между стрелками в 2, 4, 5, 7, 11 и 9 часов: острый, прямой или тупой.'],
  work:['а) В 12:00 обе стрелки на отметке 12. Через три часа: короткая на 3, длинная снова на 12.','б) 2:00 — острый; 4:00 — тупой; 5:00 — тупой; 7:00 — тупой; 11:00 — острый; 9:00 — прямой.'],
  steps:['За полный оборот длинной стрелки проходит один час. За три оборота короткая уходит на три числа вперёд.','Считай промежутки от 12 до короткой стрелки по более короткой дуге. Три промежутка — прямой угол. Меньше трёх — острый, четыре или пять — тупой.']}
 ]
};
export const pagePart2_61=part2Page61;
