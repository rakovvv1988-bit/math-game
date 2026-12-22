const images=(e,content,alt,w,h)=>e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#faf7ec"/>'+content+'</svg>'),alt,width:String(w),height:String(h),style:'display:block;max-width:100%;height:auto;margin:.5rem auto;'});
const texts=(entries)=>'<g fill="#283f5b" font-family="system-ui,sans-serif" font-size="15" font-weight="550" text-anchor="middle">'+entries.map(([v,x,y])=>'<text x="'+x+'" y="'+y+'">'+v+'</text>').join('')+'</g>';
const rectangle=(e,{top,bottom,width,labels=['',''],alt})=>images(e,
 '<rect x="50" y="23" width="157" height="30" fill="#cfe5f4"/><rect x="50" y="53" width="157" height="43" fill="#f3d9a1"/><path d="M50 23h157v73H50z M50 53h157" stroke="#424f70" stroke-width="2" fill="none"/>'+
 texts([[width,128,18],[top,33,43],[bottom,32,79],[labels[0],128,43],[labels[1],128,80]]),alt,258,109);
const dist=e=>rectangle(e,{top:'a',bottom:'b',width:'c',alt:'Прямоугольник шириной c, разделённый горизонтально на две полосы высотой a и b.'});
const gridStyle='border-collapse:collapse;font-variant-numeric:tabular-nums;font-family:ui-monospace,monospace;text-align:center;inline-size:max-content;max-inline-size:100%;margin:.3rem auto;';
function grid(e,{title,rows,note,lines=[2]}){
 const cell='padding:0;width:1.55em;height:1.5em;border:1px solid #6d849e88;text-align:center';
 return e('table',{style:gridStyle},e('caption',{style:'font-size:.76em;text-align:start;color:inherit;'},title),
 e('tbody',{},...rows.map((cols,i)=>e('tr',{style:lines.includes(i)?'border-top:2px solid currentColor':''},
 ...cols.map(v=>e('td',{style:cell+(note===i?'font:700 .73em system-ui,sans-serif;color:var(--pt-note-ink,#90512b)':'')},v))))));
}
const mulA=[ [56,7],[95,4],[79,4],[68,9],[32,5] ];
const mulB=[ [98,5],[27,7],[86,8],[56,6],[74,4] ];
const blanks=e=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:start;gap:.45rem;margin-top:.7rem;'},
 ...mulA.map(([a,b])=>grid(e,{title:a+' · '+b,rows:[['','',...String(a)],['','×','',b],['','','','']]})));
function sample(e){
 return e('div',{},
 rectangle(e,{top:'4',bottom:'20',width:'8',labels:['4 · 8','20 · 8'],alt:'Прямоугольник шириной 8: верхняя полоса длиной 4, нижняя длиной 20. На полосах указаны 4 умножить на 8 и 20 умножить на 8.'}),
 e('div',{style:'display:flex;align-items:flex-start;justify-content:center;flex-wrap:wrap;gap:.8rem;margin:.5rem auto;'},
 grid(e,{title:'Частичные произведения',lines:[2,4],rows:[['','','2','4'],['','×','','8'],['','','3','2'],['+','1','6','0'],['','1','9','2']]}),
 grid(e,{title:'Короткая запись',lines:[3],note:0,rows:[['','','3',''],['','','2','4'],['','×','','8'],['','1','9','2']]})));
}
function venn(e){
 const outlines='<ellipse cx="112" cy="63" rx="74" ry="40" fill="#f9da73" stroke="#61738a" stroke-width="1.5"/><ellipse cx="200" cy="63" rx="74" ry="40" fill="#f9da73" stroke="#61738a" stroke-width="1.5"/>'+
 '<path d="M156 30.83 A74 40 0 0 1 156 95.17 A74 40 0 0 1 156 30.83Z" fill="#f9da73" stroke="#c83640" stroke-width="2.8"/>';
 const star='<path d="M147 39l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="#d9529e" stroke="#344359"/>';
 const circle='<circle cx="92" cy="78" r="8" fill="#79bd5f" stroke="#344359"/>';
 const tri='<path d="M232 72l9-15 9 15z" fill="#ffe17b" stroke="#344359"/>';
 return images(e,outlines+star+circle+tri+texts([['C',74,19],['D',242,19],['b',80,53],['m',163,79]]),'Жёлтым закрашено объединение C и D. Внутри только C — b и зелёный круг, внутри только D — жёлтый треугольник. Красным обведена общая часть — розовая звезда и m.',312,117);
}
function givenSets(e){
 // Geometric symbols have text names above; this strip visualizes the same elements.
 const shape={
  star:'<path d="M0-8l2.5 5 6 1-4 4 1 6-5.5-3-5.5 3 1-6-4-4 6-1z" fill="#d9529e" stroke="#344359"/>',
  circle:'<circle r="7" fill="#79bd5f" stroke="#344359"/>',
  tri:'<path d="M0-8 8 7H-8z" fill="#ffe17b" stroke="#344359"/>'
 };
 const use=(type,x,y)=>'<g transform="translate('+x+' '+y+')">'+shape[type]+'</g>';
 return images(e,texts([['C = {b;',39,22],[';',88,22],[';',116,22],['m}',136,22],['D = {',182,22],[';',218,22],['m;',236,22],['}',277,22]])+
 use('star',76,16)+use('circle',103,16)+use('star',208,16)+use('tri',260,16),'C: b, розовая звезда, зелёный круг, m. D: розовая звезда, m, жёлтый треугольник.',292,35);
}
const expr=(seq)=>seq.map(([a,b])=>a+' · '+b);
const solved=(seq)=>seq.map(([a,b])=>a+' · '+b+' = '+(a*b));
export const page42={title:'Умножение чисел в столбик: 24 · 8',lesson:16,first:1,
 tasks:[
 {prompt:'Вычисли обе записи. Назови способы сложения и вычитания трёхзначных чисел и объясни, чем удобен столбик.',items:['378 + 127','513 − 69'],work:['378 + 127 = 505','513 − 69 = 444'],steps:['Можно разложить числа на разряды или использовать запись в столбик. Во втором случае единицы, десятки и сотни выровнены и легче заметить, где нужен перенос или заём.','В первом примере перенос есть из единиц в десятки и из десятков в сотни. Во втором примере занимай в соседнем старшем разряде сначала для единиц, затем для десятков.']},
 {prompt:'Как умножить сумму на число? Рассмотри разделённый прямоугольник и дополни равенство.',items:['(a + b) · c = …'],illustration:dist,work:['(a + b) · c = a · c + b · c.'],steps:['Площадь всего прямоугольника равна сумме площадей верхней и нижней полосы. Их высоты a и b, ширина каждой c.']},
 {prompt:'Рассмотри образец 24 · 8. По прямоугольнику объясни, откуда берутся частичные произведения и как из них получается короткая запись столбиком.',items:[],illustration:sample,work:['4 · 8 = 32','20 · 8 = 160','32 + 160 = 192','24 · 8 = 192'],steps:['Разложи 24 на 20 и 4. Умножь каждую часть на 8 и сложи результаты.','В короткой записи 32 — это 3 десятка и 2 единицы. В разряде единиц запиши 2, а 3 десятка отметь мелко над цифрой десятков.','Умножь 2 десятка на 8: выйдет 16 десятков. Прибавь перенесённые 3 десятка: получится 19 десятков. С двумя единицами это 192.']},
 {prompt:'Перенеси пять примеров в клеточки и умножь столбиком.',items:[],illustration:blanks,work:solved(mulA),steps:['Начни с единиц. Если получилось двузначное число, запиши единицы под чертой, а десятки перенеси в следующий разряд. Потом умножь десятки и прибавь перенос.']},
 {prompt:'Вычисли все пять произведений столбиком.',items:expr(mulB),work:solved(mulB),steps:['Следи за переносом десятков. Например, в 98 · 5 произведение единиц равно 40: в ответе пишем 0, а 4 переносим к десяткам.']},
 {prompt:'Перечисли элементы каждого множества в фигурных скобках.',items:['а) Двузначные числа меньше 14.','б) Трёхзначные числа больше 998.','в) Все трёхзначные числа из цифр 5, 8 и 1 без повторения цифр.'],work:['а) {10; 11; 12; 13}.','б) {999}.','в) {158; 185; 518; 581; 815; 851}.'],steps:['Двузначные числа начинаются с 10, трёхзначные заканчиваются на 999.','Для пункта в) три варианта цифры сотен и по два порядка для оставшихся цифр.']},
 {prompt:'Построй диаграмму для данных множеств и расставь их элементы.',items:['а) Найди C ∩ D и C ∪ D.','б) Обведи C ∩ D красным и закрась C ∪ D жёлтым.'],illustration:givenSets,workedIllustration:venn,work:['C ∩ D = {розовая звезда; m}.','C ∪ D = {b; розовая звезда; зелёный круг; m; жёлтый треугольник}.','Красная линия окружает только общую часть. Жёлтым закрашены обе области целиком.'],steps:['Найди элементы, которые встречаются в обоих списках. Запиши их только один раз в общей части диаграммы.','Для объединения возьми вообще все разные элементы из двух списков.']}
 ]};
export const products42={mulA,mulB};
