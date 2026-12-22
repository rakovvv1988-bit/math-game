// Part 2 / 2022 page-numbered edition, lesson 30. The page image resolves:
// no separation of 56 in №7; c=3785 in №8; asks for a price difference in №10г.
const vM=[0,6,12,18,24],vP=[0,22,44,66,88],vX=[0,1,2,3,4,56];
const groupCss='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(13rem,100%),1fr));gap:.6rem;align-items:start';
const tableCss='width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums';
const cellCss='border:1px solid currentColor;text-align:center;padding:.3rem;white-space:nowrap';
const table6=(e,label,variable,expr,values,calc,solved)=>e('table',{style:tableCss},
 e('caption',{},label),
 e('tbody',{},
  e('tr',{},e('th',{scope:'row',style:cellCss},variable),...values.map(x=>e('td',{style:cellCss},String(x)))),
  e('tr',{},e('th',{scope:'row',style:cellCss},expr),...values.map(x=>e('td',{style:cellCss},solved?String(calc(x)):'□')))));
const tables6=(e,solved)=>e('div',{style:groupCss},table6(e,'а)','m','m · 3',vM,x=>x*3,solved),table6(e,'б)','p','p : 11',vP,x=>x/11,solved));
const table9=e=>e('div',{style:'overflow-x:auto;max-width:100%'},e('table',{style:tableCss,'aria-label':'Три пары уравнений по столбцам'},
 e('tbody',{},...[
  ['x + a = n','x − b = c','d − x = k'],
  ['x · a = n','x : b = c','d : x = k']
 ].map(row=>e('tr',{},...row.map(x=>e('td',{style:cellCss},x)))))));
const calc11=[
 ['а','9 752 + 141 763',['9 752 + 141 763 = 151 515.']],
 ['б','60 203 − 5 658',['60 203 − 5 658 = 54 545.']],
 ['в','1 083 060 : 90',['Сокращаем по одному нулю: 1 083 060 : 90 = 108 306 : 9.','108 306 : 9 = 12 034.']],
 ['г','2 087 · 600',['2 087 · 6 = 12 522.','Дописываем два нуля. Ответ: 1 252 200.']],
 ['д','(410 020 − 69 945) · 400',['410 020 − 69 945 = 340 075.','Умножаем 340 075 на 4 столбиком (запись ниже) и дописываем два нуля. Ответ: 136 030 000.']],
 ['е','(228 102 + 92 458) : 80',['228 102 + 92 458 = 320 560.','Сокращаем по одному нулю: 320 560 : 80 = 32 056 : 8.','32 056 : 8 = 4 007.']]
];
// Same notebook styling as the common renderer, for a multiplicand beyond the trainer's five-digit cap.
const extendedStack=(e,a,b)=>{
 const result=String(a*b),digits=[...String(a)].map(Number),width=result.length,car=Array(width).fill('');
 for(let i=digits.length-1,carry=0;i>=0;i--){
  carry=Math.floor((digits[i]*b+carry)/10);
  if(carry&&i>0)car[width-digits.length+i-1]=carry;
 }
 const padded=n=>String(n).padStart(width,' ').split('').map(v=>v.trim());
 const row=(role,sign,vals,extra='')=>e('tr',{class:'tb-writing-stack-row'+extra,'data-row-kind':role},e('td',{class:'tb-writing-stack-sign','aria-hidden':'true'},sign),...vals.map(v=>e('td',{class:'tb-writing-stack-digit',style:'min-width:1em;text-align:center'},String(v))));
 return e('div',{class:'tb-writing-stack-scroll'},e('table',{class:'tb-writing-stack'},
  e('caption',{},'д) Умножение без конечных нулей множителя: 340 075 × 4'),
  e('tbody',{},row('carry','',car,' tb-writing-stack-note'),row('operand','',padded(a)),row('operand','×',padded(b)),row('result','',padded(result),' tb-writing-stack-rule'))));
};
const rows12=Array.from({length:9},(_,i)=>Array.from({length:10},(_,j)=>(i+1)*j)).map(row=>row.map(n=>Math.floor(n/10)+n%10));
const maxima12=rows12.map(row=>Math.max(...row));
const proof12=e=>e('div',{style:'overflow-x:auto;max-width:100%'},e('table',{style:tableCss,'aria-label':'Максимальная сумма цифр произведения для каждого разряда десятков'},
 e('thead',{},e('tr',{},e('th',{scope:'col',style:cellCss},'Цифра десятков'),...maxima12.map((_,i)=>e('th',{scope:'col',style:cellCss},String(i+1))))),
 e('tbody',{},e('tr',{},e('th',{scope:'row',style:cellCss},'Максимум'),...maxima12.map(n=>e('td',{style:cellCss},String(n)))))));
const logo=(()=>{
 const s='<svg xmlns="http://www.w3.org/2000/svg" width="275" height="85" viewBox="0 0 275 85"><rect width="275" height="85" rx="12" fill="#faf7ef"/><rect x="17" y="24" width="62" height="45" rx="9" fill="#abd8e2"/><circle cx="33" cy="69" r="6" fill="#244553"/><circle cx="65" cy="69" r="6" fill="#244553"/><rect x="24" y="33" width="45" height="15" rx="3" fill="#f3f5e9"/><path d="M92 52q14 -21 29 1q14 -16 29 0" fill="#fae2a1" stroke="#99683d" stroke-width="2"/><circle cx="126" cy="34" r="9" fill="#fae2a1"/><path d="M132 35h13l-8 7" fill="#d88244"/><path d="M165 36q42 20 85 0" fill="none" stroke="#496274" stroke-width="2"/><circle cx="180" cy="40" r="7" fill="#ac593f"/><circle cx="208" cy="45" r="7" fill="#4a9668"/><circle cx="235" cy="41" r="7" fill="#ac593f"/></svg>';
 return {width:275,height:85,alt:'Автобус, птица и гирлянда рядом с задачами блицтурнира.',src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)};
})();
export const part2Page72={
 title:'Выражение с переменной',lesson:30,first:6,tasks:[
  {prompt:'Назови переменные, их заданные значения и выражения. Дополни обе таблицы в тетради и перечисли все полученные значения.',items:[],
   illustration:e=>tables6(e,false),workedIllustration:e=>tables6(e,true),
   work:['а) Переменная m: 0, 6, 12, 18, 24. Значения m · 3: 0, 18, 36, 54, 72.','б) Переменная p: 0, 22, 44, 66, 88. Значения p : 11: 0, 2, 4, 6, 8.'],
   steps:['Верхняя строка задаёт значения переменной. Подставляй их по одному и записывай результат под тем числом, которое подставил.']},
  {prompt:'Прочитай выражение 80 · x несколькими способами. Вычисли его значение для каждого x.',items:['x = '+vX.join(', ')],
   work:['«Произведение чисел 80 и x»; «80 умножить на x»; «число 80 увеличить в x раз» (для положительного x).',...vX.map(x=>'80 · '+x+' = '+(80*x)+'.')],
   steps:['Умножая на 80, можно сначала умножить на 8, затем умножить на 10. Число 56 — одно значение x, не два отдельных числа.']},
  {prompt:'Вычисли a − (b + c) и a − b − c при указанных значениях. Сравни ответы и объясни совпадение.',items:['a = 5 308; b = 924; c = 3 785.'],
   work:['Первое выражение: сначала сумма b + c.','924 + 3 785 = 4 709.','5 308 − 4 709 = 599.','Второе выражение: вычитания по порядку.','5 308 − 924 = 4 384.','4 384 − 3 785 = 599.','Ответы одинаковые: 599.'],
   steps:['Вычесть всю сумму можно за один раз. Можно также по очереди вычесть сначала одно, а потом другое слагаемое.']},
  {prompt:'Вырази x. Сравни два уравнения внутри каждого столбца: что общего в способе нахождения x?',items:[],
   illustration:table9,
   work:['1-й столбец: x + a = n → x = n − a; x · a = n → x = n : a.','2-й столбец: x − b = c → x = c + b; x : b = c → x = c · b.','3-й столбец: d − x = k → x = d − k; d : x = k → x = d : k.'],
   steps:['В первом столбце, чтобы найти слагаемое или множитель, делаем обратное действие над результатом.','Во втором x стоит первым: чтобы найти уменьшаемое или делимое, возвращаем вычтенное или восстанавливаем произведение.','В третьем неизвестно второе число; используем те же виды действий, не меняя местами известные числа. Деление допустимо лишь на ненулевое число, а все записанные операции должны быть выполнимы.']},
  {prompt:'Блицтурнир. Для каждого вопроса запиши выражение, а не угадывай число.',items:[
   'а) В автобусе ехали a человек. На остановке 5 человек вышли и 7 вошли. Сколько теперь человек?',
   'б) Гусь весит 4 кг, утка на b кг легче. Сколько они весят вместе?',
   'в) В гирлянде 30 лампочек; c из них красные, другие зелёные. На сколько красных больше?',
   'г) Юбка стоит d рублей, платье втрое дороже. На сколько рублей юбка дешевле платья?',
   'д) Лошадь выпила 3 ведра воды, а верблюд на x вёдер больше. Во сколько раз больше выпил верблюд?'],
   illustration:e=>e('img',{...logo,style:'display:block;max-width:100%;height:auto'}),
   work:['а) a − 5 + 7 человек.','б) 4 + (4 − b) кг.','в) c − (30 − c) лампочек.','г) 3 · d − d = 2 · d рублей.','д) (3 + x) : 3 раза.'],
   steps:['«На сколько» спрашивает о разности. «Во сколько раз» спрашивает о частном. Утку, зелёные лампочки, платье и количество воды у верблюда сначала вырази отдельно.']},
  {prompt:'Вычисли шесть выражений. Сначала выполни действие в скобках, если скобки есть.',items:calc11.map(([l,t])=>l+') '+t),
   work:calc11.flatMap(([l,t,lines])=>[l+') '+t,...lines]),workedIllustration:e=>extendedStack(e,340075,4),
   steps:['В делениях на 90 и 80 убираем по одному конечному нулю в делимом и делителе.','При умножении на 600 или 400 сначала умножаем на 6 или 4, затем дописываем два нуля.']},
  {prompt:'У каждого двузначного числа перемножь его цифры. Затем найди сумму цифр полученного произведения. Какой максимум возможен?',items:[],
   work:['77: 7 · 7 = 49.','4 + 9 = 13.','Наибольшая сумма — 13. Таблица ниже показывает максимум при каждой возможной цифре десятков.'],
   workedIllustration:proof12,
   steps:['Для цифры десятков от 1 до 9 набери в строке десять произведений: на 0, 1, …, 9. В каждом сложи цифры, оставь максимум строки.','Для строк 1–9 получаем максимумы: '+maxima12.join(', ')+'. Среди них больше всего 13.']}
 ]
};
