const figures=[
 {name:'А',cells:[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2],[2,2]]},
 {name:'В',cells:[[0,0],[0,1],[1,1],[0,2],[1,2],[2,2]]},
 {name:'С',cells:[[1,0],[0,1],[1,1],[2,1],[1,2]]}
];
const edges=cells=>{
 const occupied=new Set(cells.map(String));
 return cells.flatMap(([x,y])=>[
  [[x,y-1],[x,y],[x+1,y]],[[x+1,y],[x+1,y],[x+1,y+1]],
  [[x,y+1],[x,y+1],[x+1,y+1]],[[x-1,y],[x,y],[x,y+1]]
 ].filter(([near])=>!occupied.has(String(near))).map(([,a,b])=>[a,b]));
};
function art(e,w,h,body,alt){
 const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#f3f5ef"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(source),width:String(w),height:String(h),alt,style:'display:block;max-width:100%;height:auto;margin:.45rem auto;'});
}
const lot=(e,worked=false)=>{
 const outline='<path d="M25 25H205V85H145V145H25Z" fill="#a9dab2" stroke="#396b67" stroke-width="2"/><path d="M145 25V85" fill="none" stroke="#396b67" stroke-width="2" stroke-dasharray="3 3"/>';
 const labels=worked?'<g text-anchor="middle" fill="#31576d" font-family="sans-serif" font-size="12"><text x="85" y="18">40 м</text><text x="175" y="18">20 м</text><text x="85" y="92">1 600 м²</text><text x="176" y="61">400 м²</text></g>':'';
 return art(e,232,164,outline+labels,worked?'Участок из двух квадратов: площади 1 600 и 400 квадратных метров. Штриховая общая сторона не входит в ограду.':
  'Большой квадрат со стороной 40 м. К верхней половине его правой стороны примыкает квадрат со стороной 20 м. Общая сторона показана штрихом.');
};
function fence(e){
 const boards=Array.from({length:11},(_,i)=>'<path d="M'+(28+i*14)+' 82V42l6-6 6 6v40z" fill="'+(i%2===0?'#d9b677':'#e5c688')+'" stroke="#957751"/>').join('');
 const kid=(x,col)=>'<g transform="translate('+x+' 0)" stroke="#6b8491" stroke-width="1.25"><rect x="-10" y="47" width="21" height="27" rx="6" fill="'+col+'"/><circle cy="36" r="11" fill="#efc499"/><path d="M-11 34q-3-14 8-14 12 0 15 13z" fill="#be966e"/><path d="M-5 73v13m10-13v13" stroke-width="3"/></g>';
 return art(e,223,105,'<path d="M11 88h202m-182-31h159m-159 15h159" fill="none" stroke="#95b480" stroke-width="4"/>'+boards+kid(18,'#dca79e')+kid(201,'#90c0b5'),
 'Двое детей рядом с деревянной оградой.');
}
function sticks(e,worked=false){
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;'},...figures.map(({name,cells})=>{
  const grid=worked?cells.map(([x,y])=>'<rect x="'+(18+x*26)+'" y="'+(18+y*26)+'" width="26" height="26" fill="#d0edda" stroke="#6aac9d" stroke-width="1"/>').join(''):'';
  const lines=edges(cells).map(([[x,y],[xx,yy]])=>'<path d="M'+(18+x*26+(xx-x)*1.25)+' '+(18+y*26+(yy-y)*1.25)+'L'+(18+xx*26-(xx-x)*1.25)+' '+(18+yy*26-(yy-y)*1.25)+'" stroke="#b37b44" stroke-width="3" stroke-linecap="round"/>').join('');
  return e('figure',{style:'margin:0;text-align:center;'},e('figcaption',{},name),
   art(e,114,114,grid+lines,worked?'Фигура '+name+': закрашено '+cells.length+' единичных квадратов.':'Фигура '+name+', контур выложен из палочек.'));
 }));
}
function gameTeam(e,worked=false){
 const lx=188,rx=271,ml=153,cm=229,mr=305;
 const ball=(x,y,r,fill)=>'<g stroke="#618196" stroke-width="1.35"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/><path d="M'+(x-r)+' '+y+'h'+(2*r)+'m-'+r+' -'+r+'v'+(2*r)+'" fill="none"/></g>';
 const player=(x,col)=>'<g transform="translate('+x+' 0)" stroke="#52758b" stroke-width="1.45"><circle cx="0" cy="33" r="8" fill="#eec59e"/><rect x="-9" y="41" width="18" height="22" rx="5" fill="'+col+'"/><path d="M-5 62l-8 15m17-15 9 15m-20-33-10-13m26 13 9-13" fill="none" stroke-width="3"/></g>';
 const labels='<g text-anchor="middle" fill="#344c62" font-family="sans-serif" font-size="12"><text x="143" y="21">В — 18 чел.</text><text x="312" y="21">Б — 16 чел.</text><text x="'+ml+'" y="62">'+(worked?'16':'?')+' чел.</text><text x="'+cm+'" y="62">'+(worked?'2':'?')+' чел.</text><text x="'+mr+'" y="62">'+(worked?'14':'?')+' чел.</text><text x="230" y="111">32 чел.</text></g>';
 return art(e,460,120,'<g fill="none" stroke="#536b83" stroke-width="1.7"><ellipse cx="'+lx+'" cy="58" rx="80" ry="33"/><ellipse cx="'+rx+'" cy="58" rx="80" ry="33"/><path d="M114 88q0 11 8 11h101l6 4 6-4h104q8 0 8-11"/></g>'+labels+player(45,'#8dc6c7')+player(412,'#dfad8f')+
 ball(61,23,7,'#e1e9d1')+ball(424,20,7,'#da9a68'),
 worked?'Волейбол без баскетбола — 16 учеников, обе секции — 2, только баскетбол — 14.':'Диаграмма двух пересекающихся секций. Волейбол — 18, баскетбол — 16, вместе 32 ученика; значения трёх областей неизвестны.');
}
export const verificationPart2_39={orders:[288,5],land:[2000,200],sticks:figures.map(f=>[f.name,edges(f.cells).length,f.cells.length]),teams:[2,16,14]};
export const pagePart2_39={title:'Перемещение фигур на плоскости',lesson:15,first:11,tasks:[
 {prompt:'Упрости выражения. Используй свойства сложения и умножения.',items:['23 + a + 77','42 + b + 34 + 158','25 · c · 4','d · 7 · 5 · 2 · 5 · 2'],
  work:['23 + a + 77 = (23 + 77) + a = 100 + a.','42 + b + 34 + 158 = (42 + 158) + 34 + b = 234 + b.','25 · c · 4 = (25 · 4) · c = 100 · c.','d · 7 · 5 · 2 · 5 · 2 = d · 7 · (5 · 2) · (5 · 2) = 700 · d.'],
  steps:['По переместительному свойству можно менять местами слагаемые или множители. По сочетательному их можно объединять в удобные группы.','Значения букв не даны: вычисляем только известные числа.']},
 {prompt:'Запиши порядок действий и вычисли значения двух выражений. Назови использованные свойства чисел.',items:['а) 19 · 0 + (13 − 8) : 5 · 296 − 8 : 1','б) (48 + 5 : 5) : 7 − 6 · (29 − 28) : 3'],
  work:['а) Начни со скобок, затем выполни независимые умножения и деления.','13 − 8 = 5','19 × 0 = 0','5 : 5 = 1','1 × 296 = 296','8 : 1 = 8','0 + 296 = 296','296 − 8 = 288.',
   'б) В первой скобке начни с деления, затем сложи. Во второй скобке вычти.','5 : 5 = 1','48 + 1 = 49','29 − 28 = 1','49 : 7 = 7','6 × 1 = 6','6 : 3 = 2','7 − 2 = 5.'],
  steps:['При умножении на ноль получается ноль, при добавлении нуля число не меняется. При умножении и делении на единицу число остаётся тем же. Ненулевое число, разделённое само на себя, даёт единицу.']},
 {prompt:'Участок состоит из двух квадратов, соединённых как на схеме. Их стороны — 40 м и 20 м. Найди площадь участка и длину ограды вокруг него.',items:[],
  illustration:e=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;align-items:center;'},lot(e),fence(e)),workedIllustration:e=>lot(e,true),
  work:['40 × 40 = 1 600 (кв. м)','20 × 20 = 400 (кв. м)','1 600 + 400 = 2 000 (кв. м)','Площадь всего участка.',
    '40 × 4 = 160 (м)','20 × 4 = 80 (м)','160 + 80 = 240 (м)','20 × 2 = 40 (м)','240 − 40 = 200 (м)','Ответ: площадь 2 000 м², ограда 200 м.'],
  steps:['Квадраты не перекрываются, поэтому площади складываем.','У каждого квадрата четыре стороны. Если сложить оба периметра, общую сторону 20 м посчитаем два раза. Ограда проходит только снаружи, поэтому вычитаем 40 м.']},
 {prompt:'Сложи по рисунку фигуры А, В и С, каждый раз используя 12 одинаковых палочек. Сравни их периметры и площади.',items:[],illustration:e=>sticks(e),workedIllustration:e=>sticks(e,true),
  work:['Все три периметра одинаковы: по 12 длин палочки.','Площадь А — 7 единичных квадратов; В — 6; С — 5.','Ответ: периметры равны, площадь больше всего у А.'],
  steps:['Для периметра считаем палочки по контуру. Для площади мысленно делим каждую фигуру на единичные квадраты и считаем их. Фигуры с одинаковым периметром могут иметь разную площадь.']},
 {prompt:'Из 32 учеников класса 18 ходят на волейбол, 16 — на баскетбол. Каждый ходит хотя бы на одну из этих секций. Сколько ребят ходят в обе секции, сколько — только на волейбол и сколько — только на баскетбол?',items:[],illustration:e=>gameTeam(e),workedIllustration:e=>gameTeam(e,true),
  work:['18 + 16 = 34 (ученика)','При сложении повторно посчитаны только ученики, которые ходят в обе секции.','34 − 32 = 2 (ученика)','Ходят на обе секции.','18 − 2 = 16 (учеников)','Ходят только на волейбол.','16 − 2 = 14 (учеников)','Ходят только на баскетбол.','Ответ: 2 в обе секции, 16 только на волейбол, 14 только на баскетбол.'],
  steps:['Сложи числа участников двух секций. Сумма превышает размер класса на число учеников, попавших в оба списка.','В каждом виде спорта вычти эти два человека, чтобы осталось число посещающих только одну секцию. Проверка: 16 + 2 + 14 = 32.']}
 ]};
