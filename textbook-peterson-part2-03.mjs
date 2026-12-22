const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const ink='#29425b', teal='#26736d', amber='#955219', mono='ui-monospace,monospace';
const label=(x,y,n,s=18,c=ink,font='system-ui,sans-serif',align='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" fill="'+c+'" font-family="'+font+'" font-size="'+s+'">'+n+'</text>';
const rect=(x,y,w,h,fill='#fff',stroke='#c3d5d8',r=6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>';
const line=(x,y,w)=>'<path d="M'+x+' '+y+'h'+w+'" stroke="'+ink+'" stroke-width="1.5"/>';
const arrow=(x,y)=>'<path d="M'+x+' '+y+'h23m-6 -5l6 5-6 5" fill="none" stroke="'+teal+'" stroke-width="1.7"/>';
const image=(w,h,alt,child)=>({width:w,height:h,alt,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+rect(.5,.5,w-1,h-1,'#faf7ef','#e1e3dc',12)+child+'</svg>')});
const view=(e,data)=>e('img',{...data,style:'display:block;max-width:100%;height:auto;margin:.5rem 0'});
const amount=(str,right,y,s=17,c=ink)=>[...str].reverse().map((d,i)=>label(right-i*15,y,d,s,c,mono)).join('');
const columnExample=(right,top,mode)=>{
 let inner=amount('576',right,top+40)+amount('9',right,top+61)+label(right-61,top+61,'×',17,teal,mono)+line(right-52,top+69,61);
 if(mode==='wide'){
  inner+=amount('54',right,top+90)+amount('630',right,top+112)+amount('4500',right,top+134)+label(right-67,top+134,'+',17,teal,mono)+line(right-53,top+143,62)+amount('5184',right,top+164,17,teal);
 }
 if(mode==='compact'){
  inner+=label(right-30,top+21,'6',12,amber,mono)+label(right-15,top+21,'5',12,amber,mono)+amount('5184',right,top+91,17,teal);
 }
 return inner;
};
export const part2Page03Artwork={
 distribution:image(360,144,'Общий прямоугольник шириной d разбит на три горизонтальные полосы высотой a, b и c. Их площади: a·d, b·d и c·d.',
  label(180,23,'d',18,teal)+[['a','a · d',25,'#d7edeb'],['b','b · d',32,'#dce8f8'],['c','c · d',20,'#f8eaca']].map(([l,p,h,fill],i)=>{const y=[35,60,92][i];return rect(95,y,170,h,fill,'#a1bec3',2)+label(79,y+h/2+6,l,18)+label(180,y+h/2+6,p,16);}).join('')+label(180,133,'Площадь всей фигуры — сумма площадей полос',13,teal)),
 transform:image(410,225,'Число 576 разложено на 6, 70 и 500; умножения на 9 дают 54, 630 и 4500. Полная запись со сложением этих результатов переходит в короткую запись 576 × 9 с пометками 5 и 6 и ответом 5184.',
  label(83,27,'По разрядам',14,teal)+label(207,27,'Полная запись',14,teal)+label(345,27,'Короткая запись',14,teal)+
  [['6 · 9','54'],['70 · 9','630'],['500 · 9','4500']].map(([x,y],i)=>label(81,72+32*i,x+' = '+y,14,ink,mono)).join('')+
  label(81,180,'Складываем',13,teal)+label(81,199,'54 + 630 + 4500',12,ink,mono)+arrow(137,117)+arrow(264,117)+columnExample(236,44,'wide')+columnExample(370,44,'compact')),
 rule:image(160,115,'В столбике 576 умножают на 9. Над десятками написано 5, над сотнями 6. Результат — 5184.',columnExample(119,4,'compact')),
};
const factors=[[329,5],[8,824],[4,906],[407,7],[5706,5],[6,3087],[3,90802],[280019,9]];
const letters='абвгдежз';
const symbol=(a,b)=>fmt(a)+' · '+fmt(b);
const asColumn=([a,b],i)=>letters[i]+') '+symbol(Math.max(a,b),Math.min(a,b))+' = '+fmt(a*b)+'.';
// The interactive trainer has a 99 999 operand cap; reproduce the six-digit
// multiplication in the textbook only, without overriding its input limits.
const extendedStack=(e,a,b)=>{
 const result=String(a*b), digits=[...String(a)].map(Number), width=result.length;
 const items=Array(width).fill('');
 let carry=0;
 for(let i=digits.length-1;i>=0;i--){
  carry=Math.floor((digits[i]*b+carry)/10);
  if(carry&&i>0)items[width-digits.length+i-1]=carry;
 }
 const padded=n=>String(n).padStart(width,' ').split('').map(v=>v.trim());
 const row=(role,sign,vals,extra='')=>e('tr',{class:'tb-writing-stack-row'+extra,'data-row-kind':role},e('td',{class:'tb-writing-stack-sign','aria-hidden':'true'},sign),...vals.map(v=>e('td',{class:'tb-writing-stack-digit',style:'min-width:1em;text-align:center'},String(v))));
 return e('div',{class:'tb-writing-stack-scroll'},e('table',{class:'tb-writing-stack'},
  e('caption',{},'Умножение столбиком: '+fmt(a)+' × '+b),
  e('tbody',{},
   row('carry','',items,' tb-writing-stack-note'),
   row('operand','',padded(a)),
   row('operand','×',padded(b)),
   row('result','',padded(result),' tb-writing-stack-rule'))));
};
export const part2Page03={
 title:'Умножение на однозначное число',lesson:1,first:1,ruleAfter:1,
 rule:'Запиши однозначный множитель под единицами первого числа. Начни справа. Умножь очередную цифру, прибавь перенос из соседнего разряда справа, если он есть. В этом столбике запиши последнюю цифру результата, а остальное перенеси в следующий разряд слева. За последним разрядом запиши весь оставшийся результат.',
 ruleIllustration:e=>view(e,part2Page03Artwork.rule),tasks:[
  {prompt:'Разбери два рисунка к умножению на однозначное число.',items:[],
   illustration:e=>e('div',{},
    e('p',{},'а) Посмотри на полосы и объясни, почему (a + b + c) · d = a · d + b · d + c · d. Закончи 576 · 9 = (500 + 70 + 6) · 9 = … Что заметил? Сформулируй вывод.'),
    view(e,part2Page03Artwork.distribution),
    e('p',{},'б) По следующей схеме объясни, как из трёх разрядных произведений получается короткая запись 576 · 9 в столбик. Сделай вывод.'),
    view(e,part2Page03Artwork.transform)),
   work:['(500 + 70 + 6) · 9 = 4500 + 630 + 54 = 5184.','576 · 9 = 5 184.','Считай справа налево: каждую цифру умножай на 9 и прибавляй перенос.'],
   steps:['а) (500 + 70 + 6) · 9 = 500 · 9 + 70 · 9 + 6 · 9.','4500 + 630 + 54 = 5184.','Вывод: можно умножить каждое слагаемое на число отдельно, а затем сложить результаты.','б) 6 · 9 = 54. Пишем 4 в единицы, 5 десятков переносим.','7 · 9 + 5 = 68. Пишем 8 в десятки, 6 сотен переносим.','5 · 9 + 6 = 51. Пишем 1 в сотни и 5 в тысячи.','576 · 9 = 5 184.','Вывод: вместо трёх отдельных произведений считаем в одном столбике справа налево, с переносами.']},
  {prompt:'Для каждого примера запиши множители по разрядам и умножь столбиком.',items:factors.map(([a,b],i)=>letters[i]+') '+symbol(a,b)),
   work:[...factors.slice(0,-1).map(asColumn),'з) 280 019 · 9 = 2 520 171 (семизначное число).'],
   steps:['Если однозначный множитель дан первым, поменяй множители местами. Поставь его под единицами большего числа.','Умножай справа налево. Маленькие цифры над разрядами — переносы; прибавляй их на следующем шаге.','з) В столбике перенеси 8 к десяткам, 1 к сотням и 7 к сотням тысяч.'],workedIllustration:e=>extendedStack(e,...factors.at(-1))},
  {prompt:'Найди x, объясни, как отыскал неизвестное число, и проверь ответ подстановкой.',items:['x : 9 = 809','540 : x = 20','3 · x = 810'],
   work:['809 · 9 = 7 281.','x = 7 281. Проверка:','7 281 : 9 = 809.','540 : 20 = 27.','x = 27. Проверка:','540 : 27 = 20.','810 : 3 = 270.','x = 270. Проверка:','270 · 3 = 810.'],
   steps:['Чтобы найти делимое, умножаем частное на делитель.','809 · 9 = 7 281.','x = 7 281. Проверяем делением:','7 281 : 9 = 809.','Чтобы найти делитель, делим делимое на частное.','540 : 20 = 27.','x = 27. Проверяем делением:','540 : 27 = 20.','Чтобы найти неизвестный множитель, делим произведение на известный множитель.','810 : 3 = 270.','x = 270. Проверяем умножением:','270 · 3 = 810.']},
 ]
};
