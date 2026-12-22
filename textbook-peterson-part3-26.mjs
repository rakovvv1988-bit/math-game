function art(e,W,H,content,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const sailors=e=>art(e,114,80,'<g stroke="#856f70" stroke-width="1.2"><path d="M22 62q0-24 17-28 15-3 25 15l-6 20z" fill="#84b4c3"/><circle cx="42" cy="27" r="13" fill="#ecc29d"/><path d="M27 27q1-18 17-17l14 16-8 2-5-7-13 9z" fill="#d1909e"/><g fill="#e9dcc7"><circle cx="34" cy="20" r="1.4"/><circle cx="44" cy="17" r="1.4"/><circle cx="50" cy="23" r="1.4"/></g><circle cx="41" cy="27" r="1"/><circle cx="48" cy="28" r="1"/><path d="M63 63q-3-18 10-28l16 1 12 26z" fill="#81a5bf"/><circle cx="80" cy="28" r="12" fill="#edc199"/><path d="M65 24l8-16 9 5 10-5 5 16-7 5-11-6-10 5z" fill="#958caf"/><path d="M73 33q7 13 14 2" fill="#d1976c"/><path d="M29 52l23-8 24 11-27 12z" fill="#f3ecd5"/></g><text x="45" y="57" fill="#a96c81" font-size="10" font-family="sans-serif" transform="rotate(15 45 57)">a  b</text>','Два сказочных персонажа рассматривают запись с буквами.');
const bird=e=>art(e,111,89,'<path d="M59 37q14-32 31-23L73 33q20-12 26-3L72 43" fill="#94b87e" stroke="#718f70"/><ellipse cx="64" cy="49" rx="18" ry="24" fill="#b5c884" stroke="#799576"/><ellipse cx="58" cy="51" rx="10" ry="16" fill="#e2cf7d"/><circle cx="53" cy="30" r="12" fill="#a2c385"/><circle cx="49" cy="28" r="1.8" fill="#56707a"/><path d="M42 30l-11 5 12 3z" fill="#dfa86d"/><path d="M56 70v7l-6 3m18-9 4 7 6 1" stroke="#9e8a68" stroke-width="2" fill="none"/><path d="M10 11q8-11 19 0 10 5 6 15-3 8-16 5l-8 4 3-7q-8-4-4-17z" fill="#e8e5d6" stroke="#a49b8e"/><text x="23" y="26" text-anchor="middle" fill="#7e6a8f" font-size="16" font-family="sans-serif">?</text>','Зелёный попугай рядом с вопросительным знаком.');
const cinema=e=>art(e,126,101,'<rect x="17" y="10" width="93" height="66" rx="4" fill="#90afb9" stroke="#6e8995" stroke-width="1.4"/><rect x="24" y="16" width="79" height="53" rx="2" fill="#e7eee6"/><path d="M28 52q20-11 36 0 15-8 39 2v14H25z" fill="#a3c4cf"/><path d="M43 52l34-5 9 4-8 7H49z" fill="#c99573"/><path d="M54 46l10-25 16 22z" fill="#d48a90"/><g stroke="#9e8071">'+Array.from({length:4},(_,i)=>'<circle cx="'+(29+i*22)+'" cy="76" r="7" fill="#edc398"/><rect x="'+(19+i*22)+'" y="85" width="20" height="11" rx="4" fill="#c890ac"/>').join('')+'</g>','Зрители перед экраном кинотеатра.');
const grid=(e,parts,worked)=>{
 const [top,side1,side2]=parts;
 const body='<rect x="25" y="25" width="130" height="79" fill="'+(worked?'#e4f0e2':'#fbfaee')+'" stroke="#748891" stroke-width="1.45"/>'+
 '<path d="M25 58h130" stroke="#748891" stroke-width="1.45"/><g fill="#506776" font-size="13" font-family="sans-serif"><text x="89" y="17" text-anchor="middle">'+top+'</text><text x="13" y="46" text-anchor="middle">'+side1+'</text><text x="13" y="85" text-anchor="middle">'+side2+'</text>'+
 (worked?'<text x="89" y="46" text-anchor="middle">21 × 6 = 126</text><text x="89" y="85" text-anchor="middle">21 × 50 = 1 050</text>':'')+'</g>';
 return art(e,165,112,body,'Ширина прямоугольника '+top+', высоты его частей '+side1+' и '+side2+'.'+(worked?' Частичные площади: 126 и 1 050.':''));
};
const display=(e,rows,alt)=>e('pre',{class:'textbook-written-stack','aria-label':alt,style:'margin:.25rem;font-family:ui-monospace,monospace;white-space:pre;font-variant-numeric:tabular-nums;'},rows.join('\n'));
const separately=['   126','+ 1050','  ────','  1176'];
const writingWithZero=['     21','×    56','   ────','    126','+  1050','   ────','   1176'];
const writingShifted=['     21','×    56','   ────','    126','+  105 ','   ────','   1176'];
const sampleWritten=['    2137','×     51','   ─────','    2137','+ 10685 ','   ─────','  108987'];
const movieWritten=['     32','×    18','   ────','    256','+   32 ','   ────','    576'];
const flex=(e,...children)=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem;'},...children);
const methodDiagram=e=>flex(e,grid(e,['21','6','50'],true),display(e,separately,'Сумма 126 и 1 050 равна 1 176.'),e('span',{'aria-hidden':'true'},'→'),
 display(e,writingWithZero,'Столбик с нулём в частичном произведении 1 050.'),e('span',{'aria-hidden':'true'},'→'),
 display(e,writingShifted,'Тот же столбик: 105 сдвинуто на один разряд влево.'));
function colorStack(e){
 const rows=[
  {x:38,y:13,n:4,color:'#fffdf3'},{x:66,y:30,n:1,color:'#e6b7cd'},{x:80,y:30,n:1,color:'#b9dbe5'},
  {x:38,y:48,n:4,color:'#b9dbe5'},{x:24,y:67,n:4,color:'#e6b7cd'},{x:24,y:86,n:5,color:'#fffdf3'}
 ];
 const rects=rows.flatMap(({x,y,n,color})=>Array.from({length:n},(_,i)=>'<rect x="'+(x+i*14)+'" y="'+y+'" width="11" height="13" rx="1" fill="'+color+'" stroke="#7f8e84"/>')).join('');
 return art(e,100,107,rects+'<path d="M15 46h80M9 83h86" stroke="#708680" stroke-width="1.1"/><g fill="#75847f" font-family="sans-serif" font-size="12"><text x="11" y="40">×</text><text x="1" y="76">+</text></g>','Цветовая схема умножения: голубой разряд единиц даёт первую строку, розовый разряд десятков — вторую строку со сдвигом.');
}
function example(e){
 return e('div',{},e('strong',{},'Пример: 2 137 × 51'),flex(e,display(e,sampleWritten,'2 137 на 51: 2 137 плюс 106 850 получается 108 987.'),colorStack(e),bird(e)));
}
const rule='Умножение многозначного числа на двузначное.\nСначала умножь первое число на цифру единиц второго. Затем умножь его на цифру десятков. Запиши результат для десятков на один разряд левее первого результата и сложи две строки.';
export const verificationPart3_26={distributive:[126,1050,1176],ruleExample:[2137,106850,108987],cinema:[256,320,576]};
export const pagePart3_26={title:'Умножение на двузначное число',lesson:12,first:1,rule,ruleAfter:1,ruleIllustration:example,tasks:[
 {prompt:'Разбери два рисунка: как умножение на сумму помогает умножать на двузначное число?',items:[],
  illustration:e=>e('div',{},e('p',{},'а) По верхней схеме объясни умножение числа на сумму и закончи вычисление.'),
   flex(e,grid(e,['a','b','c'],false),e('div',{},e('p',{},'a × (b + c) = a × b + a × c'),e('p',{},'21 × 56 = 21 × (50 + 6) = …')),sailors(e)),
   e('p',{},'б) По нижней схеме объясни, как ту же идею записывают столбиком.'),methodDiagram(e)),
  work:['21 × 6 = 126','21 × 50 = 1 050','126 + 1 050 = 1 176','21 × 56 = 1 176'],
  steps:['а) Целый прямоугольник разделён на две части. Чтобы найти его площадь, складываем площади частей: a × b и a × c. Здесь 56 = 50 + 6.','б) Сначала пишем 126 от единиц. Затем 21 × 5 = 105, но это 105 десятков: записываем 105 на один столбец левее, что равно 1 050. Складываем два частичных произведения.']},
 {prompt:'В кинотеатре 18 рядов по 32 места. Найди по готовой записи, сколько мест в 8 рядах, в 10 рядах и во всём зале.',items:[],
  illustration:e=>flex(e,display(e,movieWritten,'Столбик умножения 32 на 18, две строки частичных произведений и итог.'),cinema(e)),
  work:['32 × 8 = 256 (мест)','32 × 10 = 320 (мест)','256 + 320 = 576 (мест)'],steps:['Первая строка под чертой отвечает за восемь рядов. Вторая стоит на один разряд левее: 32 десятка — это 320 мест в десяти рядах. Складываем: всего 576 мест.']}
]};
