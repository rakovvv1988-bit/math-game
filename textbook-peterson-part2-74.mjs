const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const values=[16,120,480,8000,10016];
const rows=[['a × 3','×',3,a=>a*3],['a : 4',':',4,a=>a/4],['a + 95','+',95,a=>a+95],['a − 16','−',16,a=>a-16]];
const divisions=[[38,5],[63,8],[523,10],[7459,100],[440,60],[780,90],[5200,160],[7500,120]];
const tags=[...'абвгдежз'];
const results=divisions.map(([a,b])=>[Math.floor(a/b),a%b]);
function art(e,W,H,content,alt){
 const body='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="12" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(body),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const garden=e=>art(e,132,88,'<rect x="11" y="52" width="109" height="28" rx="8" fill="#e1edd6"/><path d="M66 54V23m0 12L55 24m11 10 12-10" fill="none" stroke="#a57760" stroke-width="4"/><g fill="#97be78" stroke="#60906a"><circle cx="55" cy="27" r="13"/><circle cx="68" cy="16" r="14"/><circle cx="80" cy="28" r="12"/></g><g fill="#d69064"><circle cx="59" cy="23" r="3"/><circle cx="72" cy="28" r="3"/><circle cx="76" cy="15" r="3"/></g><path d="M12 67l7-9 7 9v14H12zm26 0 7-9 7 9v14H38zm26 0 7-9 7 9v14H64zm26 0 7-9 7 9v14H90zM8 71h101" fill="#ebc88e" stroke="#a8815b" stroke-width="1.5"/><path d="M22 56q-5-13 3-17 8-2 9 8l11 1-13 6-7 12z" fill="#7fa891" stroke="#507d74"/><g transform="translate(104 39) rotate(-17)"><rect x="-10" y="-10" width="20" height="20" rx="4" fill="#e2ece4" stroke="#6e937b"/><text y="4" text-anchor="middle" fill="#476e60" font-size="13" font-family="sans-serif">a</text></g>','Дерево, птица на ограде и карточка с буквой a.');
const pear=e=>art(e,79,79,'<path d="M41 20q11-13 18-7-5 12-18 12" fill="#9dbb72" stroke="#74915a"/><path d="M41 30q-5-12-1-18" fill="none" stroke="#956c4f" stroke-width="3"/><path d="M42 25c15 0 12 16 21 24 16 20-6 28-23 27-22 0-33-10-24-24 6-7 14-27 26-27z" fill="#eacb77" stroke="#b48b55" stroke-width="1.5"/><path d="M20 50Q10 35 6 42q-2 11 14 12" fill="#d49dae" stroke="#a17788"/>','Груша с листком и маленькой гусеницей.');
const windowArt=e=>art(e,122,82,'<rect x="12" y="6" width="98" height="70" rx="6" fill="#ead9b9" stroke="#b3a17d"/><path d="M39 14h44v42H39zM61 14v42M39 35h44" fill="#cfe5eb" stroke="#ae8d72" stroke-width="3"/><path d="M26 12h70M29 12v32q13-9 13-32m51 0v32q-13-9-13-32" fill="#e8a9b5" stroke="#b98094" stroke-width="2"/><g stroke="#ad8876" stroke-width="1.35"><path d="M26 76q3-24 20-20 13 3 14 20" fill="#db9ba9"/><circle cx="43" cy="51" r="11" fill="#f3cda4"/><path d="M32 50q-1-12 9-13 7 0 12 11-10-4-21 2" fill="#d6a168"/><path d="M63 76q3-24 20-20 13 3 14 20" fill="#91bfc4"/><circle cx="80" cy="51" r="11" fill="#f3cda4"/><path d="M69 51q1-14 10-14 8 0 12 11-11-3-22 3" fill="#d9b677"/></g>','Двое детей возле окна с занавесками.');
function valueTable(e,filled){
 const common='border:1px solid #8da49e;text-align:center;padding:.3em .42em;white-space:nowrap;';
 const cell=(tag,v,scope)=>e(tag,{...(scope?{scope}:{}),style:common+(tag==='th'?'font-weight:750;background:rgba(143,178,147,.18);':'')},v);
 return e('div',{style:'max-width:100%;overflow-x:auto;'},e('table',{'aria-label':filled?'Значения четырёх выражений':'Незаполненная таблица значений',style:'margin:.4rem auto;border-collapse:collapse;font-variant-numeric:tabular-nums;'},
  e('thead',{},e('tr',{},cell('th','a','col'),...values.map(n=>cell('th',fmt(n),'col')))),
  e('tbody',{},...rows.map(([label,_op,_n,calc])=>e('tr',{},cell('th',label,'row'),...values.map(n=>cell('td',filled?fmt(calc(n)):'\u00a0')))))));
}
function divideAngle(a,b){
 let residue=0,started=false;
 const digits=String(a),lines=[];
 for(let i=0;i<digits.length;i++){
  const current=10*residue+Number(digits[i]),q=Math.floor(current/b);
  residue=current-q*b;
  if(!started&&!q&&i<digits.length-1)continue;
  started=true;
  const align=n=>String(n).padStart(i+1,' ').padEnd(digits.length,' ');
  if(lines.length)lines.push(' '+align(current));
  lines.push('−'+align(q*b),' '+''.padEnd(digits.length,'─'));
 }
 lines.push(' '+String(residue).padStart(digits.length,' '));
 return ' '+digits+' │ '+b+'\n '+''.padEnd(digits.length,' ')+' ├'+''.padEnd(String(Math.floor(a/b)).length+1,'─')+'\n'+lines.map((l,i)=>l+(i===0?' │ '+Math.floor(a/b):'')).join('\n');
}
function divisionWork(e){
 return e('div',{style:'display:flex;flex-wrap:wrap;gap:.45rem;justify-content:center;'},
 ...divisions.map(([a,b],i)=>{
  let A=a,B=b,s=1;
  while(A%10===0&&B%10===0){A/=10;B/=10;s*=10;}
  return e('figure',{style:'margin:0;min-width:100px;'},e('figcaption',{},tags[i]+') '+fmt(a)+' : '+fmt(b)),
   e('pre',{class:'textbook-written-stack',style:'white-space:pre;font-variant-numeric:tabular-nums;'},divideAngle(A,B)),
   ...(s>1?[e('small',{},'Остаток '+(A%B)+' × '+s+' = '+(a%b)+'.')]:[]));
 }));
}
export const verificationPart2_74={divisions,results,values:rows.map(([_a,_b,_c,f])=>values.map(f)),programAnswers:[72415650,176940400]};
export const pagePart2_74={title:'Верно и неверно. Высказывания',lesson:31,first:5,tasks:[
 {prompt:'Можно ли сказать, верно или неверно само выражение 7 × 23 − 36? Допиши к нему два окончания: чтобы в одном случае вышло верное высказывание, а в другом — неверное.',items:['а) Верное высказывание.','б) Неверное высказывание.'],illustration:garden,
  work:['23 × 7 = 161','161 − 36 = 125','а) 7 × 23 − 36 = 125.','б) 7 × 23 − 36 > 200.'],steps:['Отдельно выражение только называет число. Суждение появляется, когда мы, например, сравниваем это число с другим.']},
 {prompt:'Прочитай шесть разностей. Запиши вместо них одну разность с буквой a, чтобы из неё можно было получить каждую из шести.',items:['14 − 5     14 − 7     14 − 9','14 − 6     14 − 8     14 − 10'],
  work:['14 − a, где a принимает значения 5, 6, 7, 8, 9 и 10.'],steps:['Читаем первую запись: «разность чисел четырнадцать и пять». Остальные читаются так же, только меняется второе число. Именно его заменяем буквой.']},
 {prompt:'Подбери все значения y, при которых 36 : y выполняется без остатка. Как называются числа 36 и y в этой записи?',items:[],
  work:['1 × 36 = 36','2 × 18 = 36','3 × 12 = 36','4 × 9 = 36','6 × 6 = 36','y: 1, 2, 3, 4, 6, 9, 12, 18, 36.','36 — делимое (кратное выбранному y); y — делитель числа 36.'],steps:['Подбираем пары множителей числа 36. После пары 6 и 6 все пары повторяются в обратном порядке. На ноль делить нельзя.']},
 {prompt:'Для каждого примера запиши частное и остаток, затем проверь деление.',items:divisions.map(([a,b],i)=>tags[i]+') '+fmt(a)+' : '+fmt(b)),workedIllustration:divisionWork,
  work:divisions.flatMap(([a,b],i)=>{const [q,r]=results[i];return [tags[i]+') '+fmt(a)+' : '+fmt(b)+' = '+q+' (ост. '+r+')',fmt(b)+' × '+q+' = '+fmt(b*q),fmt(b*q)+' + '+r+' = '+fmt(a)];}),
  steps:['Проверка: делитель умножаем на частное, прибавляем остаток и получаем делимое. Остаток должен быть меньше делителя.','Для круглых чисел можно убрать одинаковое количество нулей у делимого и делителя. Частное не изменится, а к остатку возвращаем убранные нули.']},
 {prompt:'Вася взял неизвестное число, умножил его на 2, поделил на 10, затем умножил на 14 и вычел 18. Получилось 52. Найди задуманное число.',items:[],
  work:['52 + 18 = 70','70 : 14 = 5','5 × 10 = 50','50 : 2 = 25','Ответ: Вася задумал 25.'],steps:['Идём с конца и заменяем каждое действие обратным. Проверка: 25 → 50 → 5 → 70 → 52.']},
 {prompt:'В первом саду 12 яблонь и 7 груш. Во втором саду из 50 деревьев 14 — груши, а остальные — яблони. Сколько яблонь и сколько груш вместе? Каких деревьев больше и на сколько? Предложи ещё один вопрос, на который отвечают эти данные.',items:[],
  work:['50 − 14 = 36 (яблонь)','12 + 36 = 48 (яблонь)','7 + 14 = 21 (груша)','48 − 21 = 27 (деревьев)','12 + 7 = 19 (деревьев)','19 + 50 = 69 (деревьев)'],steps:['Сначала узнаём, сколько яблонь во втором саду. Затем складываем по видам: 48 яблонь и 21 груша. Яблонь на 27 больше.','Дополнительный вопрос: сколько деревьев в двух садах? 69.']},
 {prompt:'Для каждого примера сначала пронумеруй действия, затем вычисли значение.',items:['а) (92 578 + 3 206) × 800 − (50 010 − 3 215) × 90','б) (42 071 − 970 × 40) × 7 000 − 48 000 : 80 + 256 740 × 600'],illustration:pear,
  work:['92 578 + 3 206 = 95 784','50 010 − 3 215 = 46 795','95 784 × 800 = 76 627 200','46 795 × 90 = 4 211 550','76 627 200 − 4 211 550 = 72 415 650','970 × 40 = 38 800','42 071 − 38 800 = 3 271','3 271 × 7 000 = 22 897 000','48 000 : 80 = 600','256 740 × 600 = 154 044 000','22 897 000 − 600 = 22 896 400','22 896 400 + 154 044 000 = 176 940 400'],
  steps:['а) 1) сложение в первой скобке; 2) вычитание во второй; 3) умножение на 800; 4) умножение на 90; 5) вычитание произведений. Ответ: 72 415 650.','б) 1) умножение в скобках; 2) вычитание в скобках; 3) умножение на 7 000; 4) деление на 80; 5) умножение на 600; 6) вычитание; 7) сложение. Ответ: 176 940 400.']},
 {prompt:'Перенеси таблицу в тетрадь. В каждом столбце подставь указанное значение a во все четыре выражения.',items:[],
  illustration:e=>e('div',{style:'display:flex;flex-wrap:wrap;gap:.45rem;align-items:center;justify-content:center;'},valueTable(e,false),windowArt(e)),workedIllustration:e=>valueTable(e,true),
  work:rows.flatMap(([_label,op,b,f])=>values.map(a=>fmt(a)+' '+op+' '+b+' = '+fmt(f(a)))),steps:['Берём значение a из верхней строки. Например, при a = 16 деление на 4 даёт 4, а вычитание 16 даёт 0.']},
 {prompt:'Могут ли три натуральных числа, идущих подряд, в сумме дать 70? Определи, верно ли это высказывание.',items:[],
  work:['22 + 23 + 24 = 69','23 + 24 + 25 = 72','Между 69 и 72 нет ещё одной возможной суммы подряд идущей тройки.'],steps:['У первого и третьего числа отклонения от среднего равны −1 и +1. Поэтому сумма равна трём средним числам и делится на 3. Число 70 на 3 без остатка не делится. Высказывание неверно.']}
]};
