// Peterson grade 3, 2022 page-linked edition, part 3, printed p.20.
function svg(width,height,body,alt){
 const text='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'">'+body+'</svg>';
 return {width,height,alt,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(text)};
}
const storm=svg(344,108,
 '<rect x="14" y="12" width="316" height="84" rx="26" fill="#edf6fb"/><g stroke="#456979" stroke-width="2" stroke-linejoin="round"><path d="M66 51q1-12 15-12 3-13 18-11 13-9 24 2 17 1 17 13 0 12-15 12H76z" fill="#9db8d3"/><path d="M96 53 81 73h12L83 88l26-23H97l10-12z" fill="#efb95b"/><path d="M121 61l-7 11m18-11-7 11" fill="none" stroke="#7abbd1" stroke-linecap="round"/>'+
 '<circle cx="200" cy="51" r="13" fill="#efb58a"/><path d="M187 49q0-18 17-15 11 3 12 12l-8-2-7-7-6 7z" fill="#ce915f"/><path d="M178 83q2-18 22-18 23 0 26 18z" fill="#dea3ad"/><path d="M224 53q8-11 16-9m-18 17q8-8 16-6" fill="none" stroke="#7b9fbb" stroke-linecap="round"/></g><circle cx="274" cy="42" r="12" fill="#ffd47a"/>',
 'Марина, грозовая туча и вспышка молнии.');
function carArt(kind){
 const paints={truck:'#de9394',bus:'#91c4c6',car:'#dfa082'};
 const bodies={
 truck:'<path d="M84 49h89v27H84z" fill="#e1bd81"/><path d="M173 76V39h35l24 20v17z" fill="#de9394"/><path d="M181 44h22l12 15h-34z" fill="#e8fafa"/>',
 bus:'<path d="M88 46q0-13 13-13h108q16 0 17 17v26H88z" fill="#91c4c6"/><path d="M97 42h24v20H97zM127 42h24v20h-24zM157 42h24v20h-24zM187 42h22q7 0 9 10v10h-31z" fill="#f2ffff"/>',
 car:'<path d="M86 63q12-8 27-9l24-20h59l21 20h15q12 2 14 13v9H86z" fill="#dfa082"/><path d="M126 53l17-14h44l15 14z" fill="#e8fafa"/><path d="M161 39v14" fill="none"/>'
 };
 const alt={truck:'Грузовик на дороге.',bus:'Автобус на дороге.',car:'Легковой автомобиль на дороге.'};
 return svg(325,99,'<rect x="14" y="10" width="297" height="78" rx="24" fill="#f4f8e6"/><path d="M36 81q63-11 121-4 60 8 130-4" fill="none" stroke="#9eb198" stroke-width="2"/><circle cx="263" cy="34" r="11" fill="#f7cf72"/><g stroke="#405663" stroke-width="2" stroke-linejoin="round">'+bodies[kind]+'<circle cx="111" cy="77" r="8" fill="#596c79"/><circle cx="198" cy="77" r="8" fill="#596c79"/></g>',alt[kind]);
}
function homeworkShapes(answer){
 const cards=[
 {x:77,w:45,h:45,top:'5 м',side:'5 м',conditions:['S = ?','P = ?'],resolved:['S = 25 м²','P = 20 м']},
 {x:218,w:45,h:45,top:answer?'7 см':'',side:'',conditions:['P = 28 см','S = ?'],resolved:['P = 28 см','S = 49 см²']},
 {x:359,w:80,h:45,top:'6 дм',side:answer?'2 дм':'',conditions:['S = 12 дм²','P = ?'],resolved:['S = 12 дм²','P = 16 дм']},
 {x:500,w:80,h:45,top:answer?'5 см':'',side:'4 см',conditions:['P = 18 см','S = ?'],resolved:['P = 18 см','S = 20 см²']}
 ];
 const label=(x,y,t,align='middle',color='#385362')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" fill="'+color+'" font-family="system-ui,sans-serif" font-size="12">'+t+'</text>';
 const group=cards.map(({x,w,h,top,side,conditions,resolved})=>{
  const selected=answer?resolved:conditions;
  return '<rect x="'+(x-66)+'" y="7" width="132" height="131" rx="12" fill="#f3f8fd"/>'+
   '<rect x="'+(x-w/2)+'" y="35" width="'+w+'" height="'+h+'" rx="1" fill="#fffdf7" stroke="#33546b" stroke-width="2"/>'+
   label(x,27,top)+label(x+w/2+3,62,side,'start')+
   label(x,102,selected[0]) +label(x,122,selected[1],'middle',answer?'#277180':'#385362');
 }).join('');
 const alt=answer?'Слева направо площади 25 м², 49 см², 12 дм² и 20 см²; периметры 20 м, 28 см, 16 дм и 18 см.':
  'Слева направо: квадрат со стороной 5 м, ищем площадь и периметр; квадрат периметром 28 см, ищем площадь; прямоугольник со стороной 6 дм и площадью 12 дм², ищем периметр; прямоугольник со стороной 4 см и периметром 18 см, ищем площадь.';
 return svg(575,147,group,alt);
}
const truck=carArt('truck'),bus=carArt('bus');
const tables=[
 {title:'а) Грузовик',same:'Одинаковое: ? км',result:'На ? ч меньше обратно',
  rows:[['Туда','45 км/ч','4 ч'],['Обратно','(45 + 15) км/ч','? ч']],
  values:[['Туда','45 км/ч','4 ч'],['Обратно','60 км/ч','3 ч']],solutionSame:'180 км',solutionResult:'На 1 ч меньше обратно',art:truck},
 {title:'б) Автобус',same:'432 км',result:'На ? км/ч больше во втором случае',
  rows:[['I','? км/ч','8 ч'],['II','? км/ч','(8 − 2) ч']],
  values:[['I','54 км/ч','8 ч'],['II','72 км/ч','6 ч']],solutionSame:'432 км',solutionResult:'На 18 км/ч больше',art:bus}
];
function task2Tables(e,done){
 const cell='border:1px solid currentColor;padding:.32em .45em;text-align:center;white-space:nowrap;min-width:2ch;';
 return e('div',{},...tables.map(q=>e('div',{style:'display:flex;align-items:flex-start;flex-wrap:wrap;gap:.45em 1em;margin:.4em 0;'},
   e('div',{style:'max-width:100%;overflow-x:auto;'},e('table',{'aria-label':q.title,style:'border-collapse:collapse;font-variant-numeric:tabular-nums;'},
    e('caption',{style:'text-align:left;margin-bottom:.3em;'},q.title),
    e('thead',{},e('tr',{},...['','s','v','t'].map(t=>e('th',{scope:'col',style:cell},t)))),
    e('tbody',{},...(done?q.values:q.rows).map(([row,v,t],i)=>e('tr',{},e('th',{scope:'row',style:cell},row),
     ...(i===0?[e('td',{rowspan:'2',style:cell},done?q.solutionSame:q.same)]:[]),e('td',{style:cell},v),e('td',{style:cell},t))))),
    e('p',{style:'margin:.25em 0;'},done?q.solutionResult:q.result)),
   ...(!done?[e('img',{src:q.art.src,alt:q.art.alt,width:210,height:64,loading:'lazy',style:'display:block;max-width:100%;height:auto'})]:[]))));
}
export const part3Page20Artwork={p3p20Storm:storm,p3p20Shapes:homeworkShapes(false),p3p20Driver:carArt('car')};
export const part3Page20SolutionArtwork={3:homeworkShapes(true)};
export const part3Page20={
 title:'Решение задач',lesson:9,first:1,art:{1:'p3p20Storm',3:'p3p20Shapes',4:'p3p20Driver'},tasks:[
 {prompt:'Реши задачи о скорости звука и света по указанным в них данным.',
  items:['а) Марина услышала гром через 5 с после вспышки. Как далеко ударила молния, если скорость звука 330 м/с?','б) На Солнце произошла вспышка. Через какое время её увидят на Земле? Скорость света для расчёта — 300 000 км/с, расстояние до Солнца — 150 000 000 км.'],
  work:['330 · 5 = 1 650','1 650 м — расстояние до места удара.','150 000 000 : 300 000 = 500','500 с = 8 мин 20 с.'],
  steps:['Путь звука найди умножением скорости на 5 секунд.','Время света найди делением расстояния на скорость. В обоих числах можно убрать по пять общих нулей: остаётся 1 500 : 3.']},
 {prompt:'Реши две задачи о том, как изменение скорости влияет на время в дороге.',
  items:['а) Грузовик проехал из A в B за 4 часа со скоростью 45 км/ч. Назад он ехал по той же дороге на 15 км/ч быстрее. На сколько меньше занял обратный путь?',
   'б) Автобус проехал 432 км за 8 часов. На сколько км/ч надо увеличить скорость, чтобы пройти те же 432 км на 2 часа быстрее?'],
  illustration:e=>task2Tables(e,false),workedIllustration:e=>task2Tables(e,true),
  work:['45 · 4 = 180','45 + 15 = 60','180 : 60 = 3','4 − 3 = 1','а) На 1 ч меньше.',
   '432 : 8 = 54','8 − 2 = 6','432 : 6 = 72','72 − 54 = 18','б) На 18 км/ч больше.'],
  steps:['Для грузовика сначала найди длину дороги. По ней и по новой скорости вычисли обратное время, затем сравни его с исходными 4 часами.','Для автобуса сначала вычисли исходную скорость, затем скорость для 6 часов. Разность двух скоростей даёт ответ.']},
 {prompt:'Вычисли устно недостающие площади S и периметры P четырёх фигур слева направо.',
  work:['1) Квадрат: S = 25 м², P = 20 м.','2) Квадрат: сторона 7 см, S = 49 см².','3) Прямоугольник: вторая сторона 2 дм, P = 16 дм.','4) Прямоугольник: вторая сторона 5 см, S = 20 см².'],
  steps:['1) У квадрата площадь — 5 · 5, периметр — 4 · 5.','2) Раздели периметр 28 на 4, затем умножь 7 на 7.','3) Раздели 12 дм² на 6 дм, чтобы найти вторую сторону. Сложи стороны и удвой.','4) Половина периметра — 9 см. Вычти 4 см, затем перемножь обе стороны.']},
 {prompt:'За 7 часов автомобиль должен проехать 630 км. Первые 2 часа скорость была 70 км/ч, следующие 3 часа — на 20 км/ч больше. С какой скоростью нужно проехать оставшийся путь, чтобы прибыть вовремя?',
  work:['70 · 2 = 140','70 + 20 = 90','90 · 3 = 270','140 + 270 = 410','630 − 410 = 220','2 + 3 = 5','7 − 5 = 2','220 : 2 = 110','Ответ: 110 км/ч.'],
  steps:['Сложи пути первого и второго участков, затем вычти результат из 630 км.','Проверь, сколько часов осталось от семи.','Раздели оставшиеся 220 км на оставшиеся два часа.']}
 ]
};
export const pagePart3_20=part3Page20;
