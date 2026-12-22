const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const letters=['а','б','в','г'];
const sums=[[325,7260,68],[9593,724,32807],[6084,25615,82,705],[80088,232,7509,67]];
function figure(e,w,h,body,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="13" fill="#f3f5ef"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:w,height:h,alt,style:'display:block;max-width:100%;height:auto;margin:.5rem auto;'});
}
const cities=['Брест','Москва','Екатеринбург','Новосибирск','Иркутск'];
const km=[1099,1667,1524,1851];
function railroad(e){
 const x=[29,100,219,326,445];
 const rails='<path d="M29 52H445m-416 6h416" fill="none" stroke="#51677a" stroke-width="2"/><path d="'+Array.from({length:42},(_,i)=>'M'+(29+10*i)+' 49v12').join('')+'" stroke="#8da1ad" stroke-width="1"/>';
 const station=x.map((v,i)=>'<circle cx="'+v+'" cy="55" r="5" fill="#fcf1d0" stroke="#334d68" stroke-width="2"/><text x="'+v+'" y="'+(i%2===0?22:34)+'" text-anchor="middle" fill="#293d53">'+cities[i]+'</text>').join('');
 const distances=km.map((v,i)=>'<text x="'+((x[i]+x[i+1])/2)+'" y="79" text-anchor="middle" fill="#334d68">'+fmt(v)+' км</text>').join('');
 return figure(e,474,91,'<g font-family="sans-serif" font-size="12">'+rails+station+'<path d="m100 44 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#c45244"/>'+distances+'</g>','Из Бреста до Москвы 1 099 км, из Москвы до Екатеринбурга 1 667 км, из Екатеринбурга до Новосибирска 1 524 км, из Новосибирска до Иркутска 1 851 км.');
}
const shapes=e=>figure(e,274,107,'<rect x="17" y="39" width="116" height="51" rx="2" fill="#c8e3f0" stroke="#316078" stroke-width="2"/><rect x="174" y="17" width="73" height="73" rx="2" fill="#f6ddb0" stroke="#835725" stroke-width="2"/>','Слева прямоугольник, справа квадрат.');
function drawing(e){
 const bear='<g fill="#c58d56" stroke="#6b4a32" stroke-width="2"><circle cx="43" cy="24" r="10"/><circle cx="81" cy="24" r="10"/><ellipse cx="62" cy="77" rx="34" ry="33"/><circle cx="62" cy="45" r="28"/><ellipse cx="62" cy="54" rx="15" ry="10" fill="#f7dbad"/><circle cx="52" cy="42" r="2" fill="#26353b"/><circle cx="72" cy="42" r="2" fill="#26353b"/><circle cx="62" cy="52" r="3" fill="#26353b"/></g>';
 const tools='<g transform="translate(66 81) rotate(-23)"><rect width="100" height="15" rx="2" fill="#f2d57c" stroke="#8a6e32"/><path d="'+Array.from({length:10},(_,i)=>'M'+(i*9+7)+' 0v'+(i%2===0?7:4)).join('')+'" stroke="#765c28"/></g>';
 return figure(e,265,118,bear+'<rect x="181" y="59" width="62" height="43" rx="2" fill="#f5db8b" stroke="#9e792f"/>'+tools+'<path d="m175 83 65-61" stroke="#314c66"/><g fill="#314c66" font-family="sans-serif" font-size="11"><circle cx="181" cy="77" r="2"/><text x="169" y="77">А</text><circle cx="210" cy="50" r="2"/><text x="213" y="51">С</text><circle cx="236" cy="26" r="2"/><text x="242" y="28">В</text></g>','Медвежонок с линейкой и листом; возле него наклонная прямая с отметками А, С, В.');
}
const lineWorked=e=>figure(e,390,69,'<path d="M18 45h354m-354 0 9-5m-9 5 9 5m345-5-9-5m9 5-9 5" fill="none" stroke="#344e65" stroke-width="2"/><g fill="#344e65" font-family="sans-serif" font-size="17" text-anchor="middle">'+[[77,'А'],[183,'С'],[295,'В']].map(([x,s])=>'<circle cx="'+x+'" cy="45" r="4"/><text x="'+x+'" y="29">'+s+'</text>').join('')+'</g>','Прямая продолжается в обе стороны. Точки слева направо: А, С, В.');
const sum=list=>list.reduce((a,b)=>a+b,0);
function carryDigits(ns){
 const answer=sum(ns), width=String(answer).length;
 const notes=Array(width).fill('');
 let carry=0;
 for(let i=width-1;i>=0;i--){
  const place=10**(width-1-i);
  if(carry)notes[i]=String(carry);
  carry=Math.floor((carry+sum(ns.map(v=>Math.floor(v/place)%10)))/10);
 }
 return notes;
}
function multiStacks(e){
 return e('div',{style:'display:flex;flex-wrap:wrap;gap:.65rem;justify-content:center;align-items:flex-start;margin:.45rem 0;'},...sums.map((ns,i)=>{
  const answer=sum(ns), width=String(answer).length, blank=' ';
  const row=(marker,nums,style='',notes=false)=>e('div',{style:'display:grid;grid-template-columns:repeat('+(width+1)+',1.22em);align-items:end;text-align:center;'+style},
   ...[marker,...nums].map(ch=>e('span',{style:'min-height:1.2em;white-space:pre;'},notes?e('small',{style:'font-size:.72em;'},ch||blank):ch||blank)));
  return e('figure',{style:'margin:0;padding:.3em .42em;'},e('figcaption',{},letters[i]+')'),
   e('div',{role:'img','aria-label':ns.map(fmt).join(' плюс ')+' равно '+fmt(answer),style:'font-family:ui-monospace,monospace;font-variant-numeric:tabular-nums;line-height:1.3;'},
    row(blank,carryDigits(ns),'color:var(--tb-note-ink,#926744);font-style:italic;',true), 
    ...ns.map((n,j)=>row(j===ns.length-1?'+':blank,[...String(n).padStart(width)])),
    row(blank,[...String(answer)],'border-top:1px solid currentColor;')));
 }));
}
const oral=[
 ['639 999 + 1',640000],
 ['87 905 − 300',87605],
 ['53 997 + 840 + 3 + 160',55000],
 ['3 200 000 − 1',3199999],
 ['218 520 + 40 000',258520],
 ['9 000 000 + 70 000 + 400 + 10',9070410]
];
export const verification85={sums:sums.map(sum),carries:sums.map(carryDigits),oral:oral.map(x=>x[1]),rail:sum(km),areas:[36,9,81],roots:[720,6,35,10],rayCount:4};
export const page85={title:'Решение задач',lesson:31,first:1,tasks:[
 {prompt:'Запиши каждое из трёх чисел цифрами.',items:['а) 28 тыс. 12 ед.','б) 15 млн 2 тыс. 320 ед.','в) 58 млн 6 тыс.'],
  work:['а) 28 012','б) 15 002 320','в) 58 006 000'],steps:['После первого класса оставляй по три места на каждый следующий класс: 28 | 012, 15 | 002 | 320, 58 | 006 | 000. Если в классе нет единиц, заполни его тремя нулями.']},
 {prompt:'Определи, сколько указанных единиц счёта содержится в каждом числе.',items:['а) 17 000 — в десятках, сотнях и тысячах.','б) 5 320 000 — в десятках, тысячах и десятках тысяч.'],
  work:['а) 1 700 десятков; 170 сотен; 17 тысяч.','б) 532 000 десятков; 5 320 тысяч; 532 десятка тысяч.'],steps:['Для десятков отделяем справа одну цифру, для сотен две, для тысяч три, для десятков тысяч четыре. Здесь все отделённые цифры — нули.']},
 {prompt:'Вычисли устно.',items:oral.map(x=>x[0]),work:oral.map(([t,n])=>t+' = '+fmt(n)),
  steps:['639 999 на единицу меньше 640 000, а 3 200 000 на единицу больше 3 199 999.','В третьем выражении собери две удобные пары: 53 997 с 3 и 840 со 160.','В последнем выражении слагаемые заполняют разные разряды.']},
 {prompt:'Найди значения четырёх сумм и сверь ответы на калькуляторе.',items:sums.map((a,i)=>letters[i]+') '+a.map(fmt).join(' + ')),
  work:sums.map((a,i)=>letters[i]+') '+a.map(fmt).join(' + ')+' = '+fmt(sum(a))),workedIllustration:multiStacks,
  steps:['Для письменного счёта поставь единицы под единицами, десятки под десятками. Сложи цифры каждой колонки справа налево; когда результат больше 9, перенеси целые десятки в соседнюю колонку.','Сверь каждую сумму: введи на калькуляторе исходные слагаемые, а не готовый результат.']},
 {prompt:'Составь порядок действий для каждого выражения и посчитай.',items:['а) 6 058 + (73 942 − 35 092)','б) 802 620 − (20 000 − 4 634) + 64 589'],
  work:['а) Сначала вычитаем в скобках, затем складываем.','73 942 − 35 092 = 38 850','6 058 + 38 850 = 44 908','б) Сначала вычитаем в скобках, затем идём слева направо.','20 000 − 4 634 = 15 366','802 620 − 15 366 = 787 254','787 254 + 64 589 = 851 843'],
  steps:['Действия в скобках выполняются первыми.','В пункте б) после скобок остались вычитание и сложение одинакового приоритета. Выполни их по порядку, слева направо.']},
 {prompt:'Железная дорога от Бреста до Москвы — 1 099 км, от Москвы до Екатеринбурга — 1 667 км, от Екатеринбурга до Новосибирска — 1 524 км, от Новосибирска до Иркутска — 1 851 км. Найди длину пути от Бреста до Иркутска по этой дороге.',items:[],illustration:railroad,
  work:['1 099 + 1 667 = 2 766 (км)','2 766 + 1 524 = 4 290 (км)','4 290 + 1 851 = 6 141 (км)','Ответ: 6 141 км.'],
  steps:['У маршрута четыре участка. Чтобы узнать длину всего пути, складываем длины всех участков.']},
 {prompt:'Найди неизвестное в каждом уравнении. Объясни выбор действия и проверь решения подстановкой.',items:['x : 72 = 10','600 : x = 100','x · 10 = 350','540 : x = 54'],
  work:['Неизвестное делимое:','x = 72 × 10 = 720','Проверка: 720 : 72 = 10.','Неизвестный делитель:','x = 600 : 100 = 6','Проверка: 600 : 6 = 100.','Неизвестный множитель:','x = 350 : 10 = 35','Проверка: 35 × 10 = 350.','Неизвестный делитель:','x = 540 : 54 = 10','Проверка: 540 : 10 = 54.'],
  steps:['Чтобы найти делимое, умножь делитель на частное. Чтобы найти делитель, раздели делимое на частное.','Чтобы найти множитель, раздели произведение на известный множитель.','Проверь: подставь найденное число вместо x в исходное уравнение.']},
 {prompt:'У прямоугольника длина 12 см, а ширина вдвое меньше. Найди площадь квадрата, периметр которого равен периметру этого прямоугольника.',items:[],illustration:shapes,
  work:['12 : 2 = 6 (см)','12 + 6 = 18 (см)','18 × 2 = 36 (см)','36 : 4 = 9 (см)','9 × 9 = 81 (кв. см)','Ответ: 81 см².'],
  steps:['Сначала вычислим ширину. Периметр прямоугольника равен двум длинам и двум ширинам.','Тот же периметр приходится на четыре равные стороны квадрата. Делим на 4 и находим сторону. Для площади умножаем сторону на неё же.']},
 {prompt:'Проведи прямую АВ и поставь на ней точку С. Сколько лучей получилось? Запиши их названия.',items:[],illustration:drawing,workedIllustration:lineWorked,
  work:['Один чертёж: А, С, В слева направо.','АВ и АС — два названия одного луча. ВА и ВС — тоже два названия одного луча.','Ответ: 4 различных луча — АВ (АС), СА, СВ и ВА (ВС).'],
  steps:['Первая буква показывает начало луча, вторая — его направление.','Из С получаются два разных луча. Из каждой крайней отмеченной точки можно назвать ещё по одному лучу в сторону остальных точек. Если начать в той же точке и идти в том же направлении, это один и тот же луч.']}
]};
