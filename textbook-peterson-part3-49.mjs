const line='#426e77';
const art=(w,h,alt,content)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="#faf7ef"/>'+content+'</svg>'),alt,width:w,height:h});
const grid=art(232,85,'Прямоугольная сетка: семь столбцов, два ряда квадратных клеток.','<path d="M18 14h196v56H18zM18 42h196'+Array.from({length:6},(_,i)=>'M'+(46+28*i)+' 14v56').join('')+'" fill="none" stroke="'+line+'" stroke-width="1.7"/>');
const cube=art(103,77,'Куб.', '<path d="M16 33h43v35H16zM16 33l20-20h43v35L59 68m0-35 20-20" fill="#eac983" fill-opacity=".72" stroke="'+line+'" stroke-width="2"/><path d="M36 13v35h43m-43 0L16 68" fill="none" stroke="'+line+'" stroke-dasharray="4 3"/>');
const symbols=art(83,60,'Скобки, знак вычитания и знак умножения.','<path d="M22 13q-19 18 0 34m14-34q19 18 0 34m-15-17h15m23-8 15 15m0-15L59 37" stroke="#b65c51" stroke-width="3" fill="none" stroke-linecap="round"/>');
export const part3Page49Artwork={p3p49grid:grid,p3p49cube:cube,p3p49symbols:symbols};
const letters=['а','б','в','г'], computational=[[254,966],[809,421],[358,604],[705,108]], corrected=[[643,540],[309,709],[908,76]];
const preStyle='background:var(--notebook-bg,transparent);color:var(--notebook-ink,inherit);padding:.55rem .65rem;font:600 1rem/1.35 ui-monospace,monospace;text-align:left;overflow:auto;display:inline-block;margin:.15rem 0;font-variant-numeric:tabular-nums';
const shown=(e,s,lab)=>e('pre',{style:preStyle,'aria-label':lab},s);
const place=(e,arr)=>e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.6rem'},...arr.map((row,i)=>e('div',{},e('strong',{},letters[i]+')'),e('div',{},row))));
function columns(a,b){
 const factor=String(b).split('').reverse().map(Number), prod=a*b, len=String(prod).length;
 const R=s=>String(s).padStart(len);
 return ['  '+R(a),'× '+R(b),'  '+'─'.repeat(len),...factor.map((d,i)=>(i?'+' :' ')+' '+String(d*a).padStart(len-i)+' '.repeat(i)),'  '+'─'.repeat(len),'  '+R(prod)].join('\n');
}
const written=(e,ex)=>place(e,ex.map(([a,b])=>shown(e,columns(a,b),'Умножение '+a+' на '+b+' столбиком.')));
const wrong=[
 ['    643','  × 540','   ────','   2572','+ 3215 ','  ─────','  34622'],
 ['    309','  × 709','   ────','   2781','+ 2163 ','  ─────','  23421'],
 ['     908','   ×  76','    ────','    5448','+ 6356  ','  ──────','  631048']
];
const cipher=[['Я','140 + 60 − 280 : 7 · 5',0],['Г','90 · 3 + 20 − 140 : 5',262],['А','(400 − 25 · 3 · 2) : 10',25],['И','(17 + 7 · 9 + 5 · 8) : 20',6],['Р','130 · 2 − 360 : 30',248],['Ц','(270 − 240 : 4 · 3) : 9',10]];
function divRows(n,d){
 const chars=String(n), col=[];let rem=0, started=false;
 for(let i=0;i<chars.length;i++){const part=rem*10+Number(chars[i]);const digit=Math.floor(part/d);rem=part%d;if(!started&&digit===0)continue;started=true;col.push({pos:i,part,sub:digit*d,rem,digit});}
 return col;
}
function divBlock(n,d){
 const chars=String(n),steps=divRows(n,d),q=steps.map(v=>v.digit).join('');
 const rows=[' '+chars+' │ '+d],align=(v,i)=>String(v).padStart(i+2,' ');
 steps.forEach(({part,sub,pos},i)=>{
  if(i)rows.push(align(part,pos));
  const digits=String(sub),left=' '.repeat(pos+1-digits.length);
  const subtraction=left+'−'+digits;
  rows.push(i?subtraction:subtraction.padEnd(chars.length+1,' ')+' │ '+q);
  rows.push(left+' '+'─'.repeat(digits.length));
 });
 rows.push(align(steps.at(-1).rem,chars.length-1));
 return rows.join('\n');
}
const divisions=e=>e('div',{style:'display:flex;flex-wrap:wrap;gap:.45rem'},...[[976326,7],[702514,5],[18360,7]].map(([n,d])=>shown(e,divBlock(n,d),'Деление '+n+' на '+d+' по цифрам.')));
export const part3Page49={title:'Задачи на работу',lesson:22,first:5,art:{8:'p3p49symbols',12:'p3p49cube',14:'p3p49grid'},tasks:[
 {prompt:'Найди ошибки в трёх записях. Перепиши примеры в тетрадь и вычисли правильно.',items:[],illustration:e=>place(e,wrong.map((w,i)=>shown(e,w.join('\n'),'Исходное неверное вычисление '+letters[i]+'. Набор записанных чисел: '+w.slice(0,2).concat(w.slice(3,5),w[6]).join(', ')+'.'))),workedIllustration:e=>written(e,corrected),work:['Смотри, под каким разрядом стоят единицы каждого неполного произведения. При умножении на десятки или сотни сдвигай строку на один или два разряда.'],steps:['а) У 540 в разряде единиц 0. Строка 2 572 относится к десяткам, строка 3 215 — к сотням. 25 720 + 321 500 = 347 220.','б) У 709 нет десятков. Строка 2 163 относится к сотням, сдвинь её сразу на два разряда. 2 781 + 216 300 = 219 081.','в) В числе 76 семёрка обозначает десятки, поэтому строку 6 356 сдвигаем только на один разряд. 5 448 + 63 560 = 69 008.']},
 {prompt:'Вычисли и проверь результаты на калькуляторе.',items:computational.map(([a,b],i)=>letters[i]+') '+a+' · '+b),workedIllustration:e=>written(e,computational),work:['Умножай верхнее число на каждую цифру второго множителя. Помни о сдвиге строки на разряд и о пропущенной строке, когда цифра равна нулю.'],steps:['а) 245 364.','б) 340 589.','в) 216 232.','г) 76 140.','При проверке вводи на калькуляторе исходные два множителя, а не промежуточную сумму.']},
 {prompt:'Выполни оба задания о делении с остатком.',items:['а) По формуле a = b · c + r, r < b, найди делимое: делитель 8, частное 25, остаток 5.','б) Раздели с остатком и проверь: 976 326 : 7; 702 514 : 5; 183 600 : 70.'],workedIllustration:divisions,work:['Проверка: делитель × неполное частное + остаток = делимое. Остаток должен быть меньше делителя.'],steps:['а) 8 · 25 + 5 = 200 + 5 = 205; 5 < 8.','б) 976 326 : 7 = 139 475 (ост. 1), проверка: 7 · 139 475 + 1 = 976 326.','702 514 : 5 = 140 502 (ост. 4), проверка: 5 · 140 502 + 4 = 702 514.','У 183 600 и 70 можно убрать по одному нулю: 18 360 : 7 = 2 622 (ост. 6). В исходных единицах остаток в 10 раз больше: 183 600 : 70 = 2 622 (ост. 60). Проверка: 70 · 2 622 + 60 = 183 600.']},
 {prompt:'Вычисли значение выражения.',items:['(702 − 99) · 324 − (728 + 50 · 90)'],work:['Действия по порядку:','702 − 99 = 603.','50 · 90 = 4 500.','728 + 4 500 = 5 228.','603 · 324 = 195 372.','195 372 − 5 228 = 190 144.'],steps:['В первых скобках выполни вычитание, во вторых — сначала умножение. Затем закончи умножение и вычитание снаружи.']},
 {prompt:'Реши уравнения, поясняя порядок действий.',items:['а) (720 − t · 6) : 9 = 60','б) 4 · (250 : a + 12) = 68'],work:['60 · 9 = 540.','720 − 540 = 180.','180 : 6 = 30.','68 : 4 = 17.','17 − 12 = 5.','250 : 5 = 50.'],steps:['а) Делимое 720 − t · 6 = 60 · 9 = 540. Неизвестное вычитаемое t · 6 = 720 − 540 = 180. t = 180 : 6 = 30. Проверка: (720 − 30 · 6) : 9 = 60.','б) Множитель 250 : a + 12 = 68 : 4 = 17. Слагаемое 250 : a = 17 − 12 = 5. Делитель a = 250 : 5 = 50. Проверка: 4 · (250 : 50 + 12) = 68.']},
 {prompt:'Вычисли и расположи ответы от наибольшего к наименьшему. Буквы назовут древнеримских богинь красоты. Узнай, сколько их было и как их звали.',items:cipher.map(([letter,expr])=>letter+' — '+expr),work:['Я:','140 + 60 = 200.','280 : 7 = 40.','40 · 5 = 200.','200 − 200 = 0.','Г:','90 · 3 = 270.','140 : 5 = 28.','270 + 20 = 290.','290 − 28 = 262.','А:','25 · 3 = 75.','75 · 2 = 150.','400 − 150 = 250.','250 : 10 = 25.','И:','7 · 9 = 63.','5 · 8 = 40.','17 + 63 = 80.','80 + 40 = 120.','120 : 20 = 6.','Р:','130 · 2 = 260.','360 : 30 = 12.','260 − 12 = 248.','Ц:','240 : 4 = 60.','60 · 3 = 180.','270 − 180 = 90.','90 : 9 = 10.','ГРАЦИЯ.'],steps:['Г — 262, Р — 248, А — 25, Ц — 10, И — 6, Я — 0.','Слово в шифре — «ГРАЦИЯ». В римской традиции группу называли грациями. Их обычно изображали втроём: Аглая, Евфросина и Талия.']},
 {prompt:'Запиши множества делителей и кратных числа 28.',items:[],work:['Составь пары множителей с произведением 28; кратные получай умножением 28 на 0, 1, 2 и дальше.'],steps:['Делители: {1, 2, 4, 7, 14, 28}. Кратные: {0, 28, 56, 84, 112, …}.']},
 {prompt:'Ребро куба 11 см. Найди площадь всей поверхности, сумму длин рёбер и объём.',items:[],work:['11 · 11 = 121.','121 · 6 = 726.','11 · 12 = 132.','121 · 11 = 1 331.'],steps:['Площадь грани 11 · 11 = 121 см². Поверхность 121 · 6 = 726 см².','Сумма длин рёбер 11 · 12 = 132 см.','Объём 11 · 11 · 11 = 1 331 см³.']},
 {prompt:'* Какое число стоит сразу после самого большого двадцатизначного числа?',items:[],work:['Самое большое число из 20 цифр состоит из двадцати девяток. Прибавь 1.'],steps:['99 999 999 999 999 999 999 + 1 = 100 000 000 000 000 000 000. Получается единица и 20 нулей.']},
 {prompt:'* Сколько квадратов на рисунке?',items:[],work:['Сначала считай квадраты размером с клетку, потом более крупные.'],steps:['Квадратов 1 × 1: 2 · 7 = 14. Квадрат 2 × 2 можно расположить шестью способами. Более крупный квадрат не помещается по высоте.','Всего 14 + 6 = 20 квадратов.']}
 ]};

