const art=(e,W,H,content,alt)=>{
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="12" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
};
const train=e=>art(e,135,59,'<path d="M9 49h118m-111 4h106" stroke="#9d9a77" stroke-width="2"/><g stroke="#7b9188" stroke-width="1.25"><path d="M11 41q5-14 19-20 11-12 40-12h53l2 31H16z" fill="#e1cf79"/><path d="M33 21q10-8 26-9l-3 10H33z" fill="#b9dbe3"/><path d="M64 13h44v8H64z" fill="#b9dbe3"/><path d="M22 30h101v6H18z" fill="#c38489"/><circle cx="40" cy="43" r="5" fill="#819095"/><circle cx="70" cy="43" r="5" fill="#819095"/><circle cx="106" cy="43" r="5" fill="#819095"/></g>','Пассажирский поезд.');
const cyclist=e=>art(e,130,76,'<path d="M8 67h112" stroke="#a9b78c" stroke-width="2"/><g stroke="#708f8e" fill="none" stroke-width="2"><circle cx="27" cy="49" r="16"/><circle cx="95" cy="49" r="16"/><path d="M27 49l16-22 26 22H27m15-22h39l-12 22m26 0-13-28 8-7m-53 13h13" stroke="#ad7d84" stroke-width="2.4"/><circle cx="61" cy="14" r="7" fill="#e9c09a"/><path d="M57 11q3-10 14-7 4 2 3 6l-17 1z" fill="#81aeb6"/><path d="M57 20l-7 17 11 5m-4-10 13-7 12-5m-22 20 9 2l-4 9" stroke="#b48b6b" stroke-width="4"/></g>','Велосипедист на дорожке.');
const timesArt=e=>art(e,125,108,'<path d="M95 11q-5 16 15 18-21 7-22-9 0-5 7-9" fill="#edce78"/><path d="M34 79H21m0 22h13m-13-21q0 7 6 10-6 3-6 10m13-20q0 7-7 10 7 3 7 10" fill="none" stroke="#a9946a" stroke-width="1.8"/><path d="M23 97h9l-4-4z" fill="#d8ae6f"/><g stroke="#a27c6c" stroke-width="2"><path d="M71 54l2-11m0 0q-10-12 0-13 12 0 3 13m-21 54-5 6m39-6 5 6" fill="none"/><circle cx="72" cy="73" r="28" fill="#e0b583"/><circle cx="72" cy="73" r="23" fill="#faf2d8"/><path d="M72 73l11 6m-11-6-4-13" stroke="#577c88" stroke-linecap="round"/><circle cx="72" cy="73" r="2" fill="#577c88"/></g><g fill="#8199a0"><circle cx="72" cy="53" r="1.25"/><circle cx="92" cy="73" r="1.25"/><circle cx="72" cy="93" r="1.25"/><circle cx="52" cy="73" r="1.25"/></g>','Часы, песочные часы и луна.');
const masksPrompt=[
 ['  500□','+ □7□8','  ────','  6□54'],
 ['   □□59□','×    800',' ────────',' 508□2□□□'],
 [' □□□□ │ 8','−3□   ├────',' ──   │ □□□','   2□','  −□□','   ──','    0']
];
const masksDone=[
 ['  5006','+ 1748','  ────','  6754'],
 ['   63590','×    800',' ────────',' 50872000'],
 ['   63591','×    800',' ────────',' 50872800'],
 [' 3224 │ 8','−32   ├────',' ──   │ 403','   24','  −24','   ──','    0']
];
const pre=(e,lines)=>e('pre',{class:'textbook-written-stack',style:'font-family:ui-monospace,monospace;white-space:pre;font-variant-numeric:tabular-nums;'},lines.join('\n'));
function masks(e,done){
 const arms=done?masksDone:masksPrompt;
 const labels=done?['Сложение','Умножение, вариант 1','Умножение, вариант 2','Деление']:['Сложение','Умножение','Деление'];
 return e('div',{style:'display:flex;flex-wrap:wrap;gap:.45rem;justify-content:center;'},...arms.map((lines,i)=>e('figure',{style:'margin:0;'},e('figcaption',{},labels[i]),pre(e,lines))));
}
const quotient=6029,remainder=4;
const longDivision=e=>pre(e,[' 48236 │ 8','−48    ├─────',' ──    │ 6029','   2','  −0','   ─','   23','  −16','   ──','    76','   −72','    ──','     4']);
// Wider textbook arithmetic without changing input limits in the interactive trainer.
export function wideTextbookColumn(e,a,op,b){
 const label={'+':'Сложение','−':'Вычитание','×':'Умножение',':':'Деление'}[op];
 const result=op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:a/b;
 if(!Number.isSafeInteger(result))throw new Error('Invalid exact written operation');
 if(op===':'){
  const left=String(a),right=String(b),rows=[' '+left+' │ '+right];
  let rem=0,started=false;
  for(let i=0;i<left.length;i++){
   const cur=rem*10+Number(left[i]),q=Math.floor(cur/b),prod=q*b;
   rem=cur-prod;
   if(!started&&q===0&&i!==left.length-1)continue;
   if(started)rows.push(String(cur).padStart(i+2,' '));
   const off=i+1-String(prod).length;
   const lower=' '.repeat(off)+'−'+prod;
   rows.push(started?lower:lower.padEnd(left.length+1,' ')+' │ '+result);
   rows.push(' '.repeat(off+1)+'─'.repeat(String(prod).length));
   started=true;
  }
  rows.push(String(rem).padStart(left.length+1,' '));
  return e('figure',{class:'tb-angle'},e('figcaption',{},'Деление уголком: '+a+' : '+b),pre(e,rows));
 }
 const first=String(a),second=String(b),n=Math.max(first.length,second.length,String(result).length);
 const top=Array.from(first.padStart(n,' ')),bottom=Array.from(second.padStart(n,' '));
 const toDigits=x=>Array.from(String(x).padStart(n,' '));
 const matrix=[],row=(values,kind,sign='',rule=false)=>matrix.push({values,kind,sign,rule});
 if(op==='+'||op==='×'){
  const carry=Array(n).fill('');let c=0;
  // Only a single non-zero multiplier digit is needed for the printed examples.
  const digit=op==='×'?Number(String(b).replace(/0+$/u,'')):null;
  if(op==='×'&&digit>9)throw new Error('Expected single significant digit');
  const topCarry=op==='×'?Array.from(String(a).padStart(n,' ')):top;
  for(let i=n-1;i>0;i--){
   const partial=(op==='+'?Number(topCarry[i])+Number(bottom[i]):Number(topCarry[i])*digit)+c;
   c=Math.floor(partial/10);if(c)carry[i-1]=c;
  }
  if(carry.some(Boolean))row(carry,'carry');
 }else{
  const cur=top.map(Number),given=Array(n).fill(''),patched=Array(n).fill('');
  for(let i=n-1;i>0;i--)if(cur[i]<Number(bottom[i])){
   let j=i-1;while(cur[j]===0)j--;
   cur[j]--;given[j]='−1';patched[j]=cur[j];
   for(let k=j+1;k<i;k++){cur[k]=9;given[k]='−1';patched[k]=9;}
   cur[i]+=10;patched[i]=cur[i];
  }
  if(given.some(Boolean)){row(given,'borrow');row(patched,'borrow');}
 }
 row(top,'operand');row(bottom,'operand',op);
 if(op==='×'){
  const zeros=String(b).length-String(b).replace(/0+$/u,'').length;
  if(zeros)row(toDigits(Math.round(result/10**zeros)),'partial','',true);
  row(toDigits(result),'answer','',true);
 }else row(toDigits(result),'answer','',true);
 return e('div',{class:'tb-writing-stack-scroll'},e('table',{class:'tb-writing-stack'},e('caption',{},label+' столбиком: '+a+' '+op+' '+b),
  e('tbody',{},...matrix.map(({values,kind,sign,rule})=>e('tr',{class:'tb-writing-stack-row'+(rule?' tb-writing-stack-rule':'')+(['carry','borrow'].includes(kind)?' tb-writing-stack-note':''),'data-row-kind':kind},
   e('td',{class:'tb-writing-stack-sign','aria-hidden':'true'},sign),...values.map(v=>e('td',{class:'tb-writing-stack-digit',style:'min-width:1em;text-align:center'},String(v))))))));
}
export const verificationPart3_10={equations:[60,5,40],masks:[[5006,1748,6754],[63590,800,50872000],[63591,800,50872800],[3224,8,403]],quotient,remainder};
export const pagePart3_10={title:'Формулы зависимостей между величинами',lesson:4,first:3,tasks:[
 {prompt:'Поезд едет 5 ч. Найди пройденный путь для каждой скорости, а затем запиши формулу, которая связывает путь s со скоростью v в этом случае.',items:['Скорость: 70 км/ч, 82 км/ч, 90 км/ч, 100 км/ч, v км/ч.'],illustration:train,
  work:['70 × 5 = 350 (км)','82 × 5 = 410 (км)','90 × 5 = 450 (км)','100 × 5 = 500 (км)','s = v × 5.'],
  steps:['Путь равен произведению скорости на время. Поезд в каждом случае едет 5 часов, значит в формуле для этого поезда время заменяем числом 5.']},
 {prompt:'Велосипедисту нужно проехать 60 км. Сколько времени он потратит при каждой скорости? Запиши формулу для времени t через скорость v.',items:['Скорость: 10 км/ч, 12 км/ч, 15 км/ч, 20 км/ч, v км/ч.'],illustration:cyclist,
  work:['60 : 10 = 6 (ч)','60 : 12 = 5 (ч)','60 : 15 = 4 (ч)','60 : 20 = 3 (ч)','t = 60 : v.'],
  steps:['Чтобы найти время, путь делим на скорость. Здесь путь всегда равен 60 км, а скорость положительна.']},
 {prompt:'Определи, хватит ли указанного времени на дорогу.',items:[
  'а) Между пристанями 160 км. Дойдёт ли катер за 9 ч, если его скорость 18 км/ч?','б) От дома Саши до школы 1 км. Дойдёт ли Саша за 15 мин, если идёт со скоростью 80 м/мин?'],
  work:['18 × 9 = 162 (км)','162 − 160 = 2 (км)','80 × 15 = 1 200 (м)','1 200 − 1 000 = 200 (м)'],
  steps:['а) Да. За 9 ч с этой скоростью можно пройти 162 км, а нужно 160 км. До второй пристани катер дойдёт раньше.','б) Да. 1 км — это 1 000 м. За 15 мин с такой скоростью можно пройти 1 200 м, поэтому Саша успеет.']},
 {prompt:'Реши три уравнения с пояснениями и сделай проверку подстановкой.',items:['а) 14 − 360 : x = 8','б) (450 : y + 50) : 70 = 2','в) (3 × z + 160) : 7 = 40'],
  work:['14 − 8 = 6','360 : 6 = 60','2 × 70 = 140','140 − 50 = 90','450 : 90 = 5','40 × 7 = 280','280 − 160 = 120','120 : 3 = 40'],
  steps:['а) Вычитаемое 360 : x равно 6, поэтому x = 60. Проверка: 14 − 360 : 60 = 8.','б) Сумма в скобках равна 140. Тогда 450 : y = 90 и y = 5. Проверка: (450 : 5 + 50) : 70 = 2.','в) Сумма в скобках равна 280. Тогда 3 × z = 120 и z = 40. Проверка: (3 × 40 + 160) : 7 = 40.']},
 {prompt:'Запиши два множества: делители числа 13 и числа, кратные 13.',items:[],
  work:['Делители: {1; 13}.','Положительные кратные: {13; 26; 39; 52; 65; …}.'],
  steps:['13 делится без остатка только на 1 и 13. Положительные кратные получаем, умножая 13 на 1, 2, 3 и дальше. Если рассматривают и ноль, он тоже кратен 13.']},
 {prompt:'Вставь пропущенные цифры, проверь записи на калькуляторе, затем выполни проверку обратным действием.',items:[],illustration:e=>masks(e,false),workedIllustration:e=>masks(e,true),
  work:['5 006 + 1 748 = 6 754','6 754 − 5 006 = 1 748','63 590 × 800 = 50 872 000','50 872 000 : 800 = 63 590','63 591 × 800 = 50 872 800','50 872 800 : 800 = 63 591','3 224 : 8 = 403','403 × 8 = 3 224'],
  steps:['Сложение: из разряда единиц получаем 6, из десятков 4, из сотен результата 7, а из тысяч второго слагаемого 1.','Умножение: делим границы 50 800 000 и 50 899 999 на 800. Тогда первый множитель должен лежать между 63 500 и 63 624, то есть подходит только вид 63 59□. При умножении на 8 для последних двух цифр 90 и 91 получаются 720 и 728, а с 92 уже 736. Поэтому в произведении без двух последних нулей на месте десятков стоит нужная 2 только при 0 и 1 на конце множителя.','Деление: первое вычитаемое равно 32, а последнее — 24. В частном пишем ноль для разряда, где неполное делимое 2 меньше 8. Окончательный остаток — ноль.']},
 {prompt:'Катя разделила 48 236 на 8 и получила частное 629, остаток 2. Проверь результат по формуле деления с остатком, найди ошибку и вычисли заново.',items:[],workedIllustration:longDivision,
  work:['8 × 629 = 5 032','5 032 + 2 = 5 034','48 236 : 8 = 6 029 (ост. 4)','8 × 6 029 = 48 232','48 232 + 4 = 48 236'],
  steps:['Катин результат не проходит проверку: 5 034 не равно 48 236.','После 48 сносим 2. Двойка меньше 8, но разряд нельзя пропустить: в частном ставим ноль. Затем 23 делим на 8, получаем 2 и остаток 7. Сносим 6, получаем 76. Последняя цифра частного 9, остаток 4, и он меньше делителя.']},
 {prompt:'Найди частное и остаток в каждом делении. Проверь ответы по формуле деления с остатком.',items:['а) 14 : 5','б) 6 : 3','в) 2 : 3'],
  work:['а) 14 : 5 = 2 (ост. 4)','5 × 2 = 10','10 + 4 = 14','б) 6 : 3 = 2 (ост. 0)','3 × 2 = 6','6 + 0 = 6','в) 2 : 3 = 0 (ост. 2)','3 × 0 = 0','0 + 2 = 2'],
  steps:['Делимое = делитель × частное + остаток. Во всех трёх примерах остаток меньше делителя. Если делимое меньше делителя, частное равно нулю, а остаток равен делимому.']},
 {prompt:'Вычисли и проверь каждую запись обратным действием.',items:['а) 483 567 823 + 998 430','б) 2 666 990 000 − 89 607 787','в) 37 090 × 6 000','г) 210 040 000 : 500'],
  workedIllustration:e=>e('div',{},wideTextbookColumn(e,483567823,'+',998430),wideTextbookColumn(e,484566253,'−',483567823),wideTextbookColumn(e,2666990000,'−',89607787),wideTextbookColumn(e,2577382213,'+',89607787),wideTextbookColumn(e,420080,'×',500)),
  work:['483 567 823 + 998 430 = 484 566 253','484 566 253 − 483 567 823 = 998 430','2 666 990 000 − 89 607 787 = 2 577 382 213','2 577 382 213 + 89 607 787 = 2 666 990 000','37 090 × 6 000 = 222 540 000','222 540 000 : 37 090 = 6 000','210 040 000 : 500 = 420 080','420 080 × 500 = 210 040 000'],
  steps:['При сложении и вычитании выравниваем цифры по разрядам. В последнем делении сначала убираем по два конечных нуля у обоих чисел: получаем 2 100 400 : 5.']},
 {prompt:'Сравни длительности и выбери большую в каждой паре.',items:['а) 1 сутки или 1 000 мин','б) 1 месяц или 1 000 ч','в) 1 000 000 с или 1 год'],illustration:timesArt,
  work:['24 × 60 = 1 440 (мин)','31 × 24 = 744 (ч)','24 × 60 = 1 440 (мин)','1 440 × 60 = 86 400 (с)','86 400 × 365 = 31 536 000 (с)'],
  steps:['а) Дольше сутки: 1 440 минут больше 1 000.','б) Дольше 1 000 часов: даже самый длинный календарный месяц длится 744 часа.','в) Дольше год: в обычном году 31 536 000 секунд, а в високосном ещё больше.']}
]};
