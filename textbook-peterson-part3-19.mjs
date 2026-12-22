function art(e,W,H,content,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const boats=e=>{
 const boat='<path d="M1 22q19 1 36-9 10 5 15 3-10 19-43 16z" fill="#d9b469" stroke="#9c875f" stroke-width="1.25"/><path d="M9 29q19-3 35-13M19 11l-9 27" fill="none" stroke="#a57f64" stroke-width="1.8"/><circle cx="23" cy="8" r="6" fill="#efc49a"/><path d="M16 8Q16 0 25 1l7 6-16 1z" fill="#ca929d"/><path d="M20 14l-2 10h14l-4-10z" fill="#83b0ba"/>';
 return art(e,124,80,'<g stroke="#9cc5cb" stroke-width="2" fill="none"><path d="M7 25q12-6 24 0t24 0 24 0 24 0M15 49q13-7 26 0t26 0 26 0 26 0M9 65q13-7 26 0t26 0 26 0 26 0"/></g><g transform="translate(11 9)">'+boat+'</g><g transform="translate(111 38) scale(-1 1)">'+boat+'</g>','Две лодки на реке идут в противоположных направлениях.');
};
const pondering=e=>art(e,113,88,'<rect x="11" y="62" width="93" height="15" rx="4" fill="#dfc18d"/><path d="M38 61l16-12 30 5-13 13z" fill="#f3e7d5" stroke="#b09b83"/><path d="M49 57l17 3m-12-5 17 2" stroke="#c38a95"/><path d="M29 56q-10-12-5-21l7 2 6 14 9 2-1 6z" fill="#8db48b" stroke="#718f80"/><circle cx="31" cy="36" r="6" fill="#8db48b"/><path d="M35 36l8 3-7 2" fill="#e1a56f"/><path d="M64 60q-7-17 1-25 16-8 26 11l-3 14z" fill="#88aebd"/><circle cx="75" cy="29" r="10" fill="#e9c09a"/><path d="M64 27q1-12 14-13l9 12-10-3z" fill="#d199ab"/><circle cx="77" cy="29" r="1.1" fill="#755e59"/><path d="M91 7q13-8 18 2 4 9-12 13l-6 4 1-8q-8-4-1-11" fill="#ece7d9" stroke="#a59893"/><text x="100" y="16" text-anchor="middle" fill="#90627b" font-size="12" font-family="sans-serif">?</text>','Ребёнок размышляет у тетради; рядом попугай.');
const rectangle=e=>art(e,151,82,'<rect x="13" y="24" width="112" height="46" fill="#fffdf3" stroke="#748891" stroke-width="1.55"/><g fill="#4a6971" font-family="sans-serif" font-size="13" font-style="italic"><text x="67" y="17">a</text><text x="132" y="51">b</text></g>','Прямоугольник: горизонтальная сторона a, вертикальная b.');
const shapeDim=[[12,6,4,4],[96,80,40,28]];
function shapes(e,worked){
 const outline='#708f80',fill='#dcebd9',line='#a17c93';
 const a='<path d="M27 27h132v44h44v22H27Z" fill="'+fill+'" stroke="'+outline+'" stroke-width="1.5"/>'+
  (worked?'<path d="M159 71v22" stroke="'+line+'" stroke-width="1.6" stroke-dasharray="4 3"/>':'')+
  '<g fill="#506776" font-size="11" font-family="sans-serif"><text x="81" y="20">12 м</text><text x="5" y="62">6 м</text><text x="165" y="51">4 м</text><text x="175" y="65">4 м</text></g>';
 const b='<rect x="44" y="23" width="115.2" height="96" fill="'+fill+'" stroke="'+outline+'" stroke-width="1.5"/><rect x="77.6" y="54.2" width="48" height="33.6" fill="#fffdf3" stroke="'+outline+'" stroke-width="1.35"/>'+
  '<g fill="#506776" font-size="11" font-family="sans-serif"><text x="86" y="17">96 см</text><text x="9" y="75">80 см</text><text x="86" y="50">40 см</text><text x="128" y="76">28 см</text></g>';
 const figures=[[219,106,a,'Ступенчатая фигура. Длина сверху 12 м, слева высота 6 м, ступень вправо 4 м, перепад высоты 4 м.'],[174,128,b,'Прямоугольник 96 на 80 см с незакрашенным прямоугольником 40 на 28 см внутри.']];
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;'},...figures.map(([w,h,svg,alt],i)=>e('figure',{style:'margin:0;'},e('figcaption',{},i?'б)':'а)'),art(e,w,h,svg,alt))));
}
const patterns=[
 [[3,5,7,9],[9,25,49,'?']],
 [[4,6,8,10],[15,35,63,'?']],
 [[2,3,4,5],[5,10,17,'?']]
];
const missing=[81,99,26];
function numberTables(e,done){
 const fig=([r,s],i)=>{
  const rows=[r,done?[...s.slice(0,3),missing[i]]:s];
  const cell=v=>e('td',{style:'border:1px solid #87978b;text-align:center;padding:.18em .38em;min-width:1.55em;'},String(v));
  const body=e('tbody',{},...rows.map(row=>e('tr',{},...row.map(cell))));
  return e('figure',{style:'margin:0;'},e('figcaption',{},['а)','б)','в)'][i]),
   e('table',{'aria-label':'Таблица '+(i+1),style:'border-collapse:collapse;font-variant-numeric:tabular-nums;'},body));
 };
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.55rem;'},...patterns.map(fig));
}
export const verificationPart3_19={shapeDim,patterns,missing,answers:[8,1,420],areas:[80,6560],equations:[3,90],program:[27,0]};
export const pagePart3_19={title:'Задачи на движение',lesson:8,first:4,tasks:[
 {prompt:'Для каждой задачи запиши выражение с буквами и вычисли его при указанных значениях.',items:[
  'а) Лодка плывёт a км вниз по реке со скоростью b км/ч, а возвращается со скоростью c км/ч. Сколько часов занимает весь путь? a = 30, b = 10, c = 6.',
  'б) За k ч Валя прошла x км, а Серёжа за то же время прошёл y км. На сколько скорость Серёжи больше? x = 12, y = 15, k = 3.',
  'в) Машина проехала d км за n ч. Какой путь она пройдёт за m ч, не меняя скорость? d = 240, n = 4, m = 7.'],illustration:boats,
  work:['а) a : b + a : c','30 : 10 = 3 (ч)','30 : 6 = 5 (ч)','3 + 5 = 8 (ч)','б) y : k − x : k','15 : 3 = 5 (км/ч)','12 : 3 = 4 (км/ч)','5 − 4 = 1 (км/ч)','в) (d : n) × m','240 : 4 = 60 (км/ч)','60 × 7 = 420 (км)'],
  steps:['а) Путь в обе стороны одинаковый, а скорости разные. Считаем время каждого участка и складываем: 8 ч.','б) Делим каждое расстояние на общее время, затем сравниваем скорости вычитанием: разница 1 км/ч.','в) Сначала находим скорость машины, потом умножаем её на новое время: 420 км.']},
 {prompt:'Длина прямоугольника — a, ширина — b. Объясни, какие величины обозначают эти выражения.',items:['a + b     a × 2 + b × 2     a × b','a − b     (a + b) × 2     a : b'],illustration:rectangle,
  work:['a + b — сумма двух соседних сторон, то есть половина периметра.','a × 2 + b × 2 — периметр: две длины и две ширины.','a × b — площадь.','a − b — на сколько длина больше ширины.','(a + b) × 2 — тот же периметр: удвоенная сумма соседних сторон.','a : b — отношение длины к ширине, или во сколько раз длина больше ширины.'],
  steps:['Для периметра складываем длины всех сторон. Для площади перемножаем две соседние стороны.']},
 {prompt:'Вычисли площадь каждой закрашенной фигуры по размерам на схеме.',items:[],illustration:e=>shapes(e,false),workedIllustration:e=>shapes(e,true),
  work:['12 × 6 = 72 (м²)','6 − 4 = 2 (м)','4 × 2 = 8 (м²)','72 + 8 = 80 (м²)','96 × 80 = 7 680 (см²)','40 × 28 = 1 120 (см²)','7 680 − 1 120 = 6 560 (см²)'],
  steps:['а) Разделяем ступенчатую фигуру по пунктиру на прямоугольники 12×6 и 4×2 м, складываем площади.','б) Из площади большого прямоугольника вычитаем площадь белого прямоугольника внутри.']},
 {prompt:'Объясни каждый шаг решения уравнений и проверь ответы подстановкой.',items:['а) (150 : x + 6) : 7 = 8','б) 800 − (y × 8 − 20) = 100'],
  work:['8 × 7 = 56','56 − 6 = 50','150 : 50 = 3','800 − 100 = 700','700 + 20 = 720','720 : 8 = 90'],
  steps:['а) Делимое равно 56. Из этой суммы вычитаем 6 и получаем 150 : x = 50, откуда x = 3. Проверка: (150 : 3 + 6) : 7 = 8.','б) Вычитаемое равно 700. Прибавляем 20 и получаем y × 8 = 720, откуда y = 90. Проверка: 800 − (90 × 8 − 20) = 100.']},
 {prompt:'Пронумеруй действия в каждом выражении и вычисли его значение.',items:['а) 0 × 19 + (45 : 1 − 0) × 1 − 18 × (12 : 12)','б) 1 × 0 + (3 × 8 − 6 × 4) × 5 − 0 : (945 − 732)'],illustration:pondering,
  work:['45 : 1 = 45','45 − 0 = 45','12 : 12 = 1','0 × 19 = 0','45 × 1 = 45','18 × 1 = 18','0 + 45 = 45','45 − 18 = 27','3 × 8 = 24','6 × 4 = 24','24 − 24 = 0','945 − 732 = 213','1 × 0 = 0','0 × 5 = 0','0 : 213 = 0','0 + 0 = 0','0 − 0 = 0'],
  steps:['Сначала вычисляем скобки в каждом примере, затем остальные умножения и деления. В конце складываем и вычитаем слева направо. Ответы: а) 27; б) 0.']},
 {prompt:'Запиши делители 16 и множество чисел, кратных 16.',items:[],
  work:['Делители: {1; 2; 4; 8; 16}.','Положительные кратные: {16; 32; 48; 64; 80; …}.'],
  steps:['Подбираем пары множителей: 1 × 16, 2 × 8 и 4 × 4. Положительные кратные получаем, умножая 16 на натуральные числа. Если рассматривают и ноль, он тоже кратен 16.']},
 {prompt:'Найди правило, связывающее верхний и нижний ряд. Заполни последний столбец каждой таблицы.',items:[],illustration:e=>numberTables(e,false),workedIllustration:e=>numberTables(e,true),
  work:['9 × 9 = 81','10 × 10 = 100','100 − 1 = 99','5 × 5 = 25','25 + 1 = 26'],
  steps:['а) Нижнее число — квадрат верхнего. б) Квадрат верхнего минус один. в) Квадрат верхнего плюс один. Правила дают все известные значения, а пропуски равны 81, 99 и 26.']}
]};
