const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const values=[
 [6009916480,'Шесть миллиардов девять миллионов девятьсот шестнадцать тысяч четыреста восемьдесят'],
 [32730000020,'Тридцать два миллиарда семьсот тридцать миллионов двадцать'],
 [93001082564,'Девяносто три миллиарда один миллион восемьдесят две тысячи пятьсот шестьдесят четыре'],
 [800026740005,'Восемьсот миллиардов двадцать шесть миллионов семьсот сорок тысяч пять']
];
const samples=[
 ['7 тыс. 38 ед.',7038,'семь тысяч тридцать восемь'],
 ['406 тыс. 2 ед.',406002,'четыреста шесть тысяч два'],
 ['2 млн 405 тыс. 9 ед.',2405009,'два миллиона четыреста пять тысяч девять'],
 ['53 млрд 8 млн 16 ед.',53008000016,'пятьдесят три миллиарда восемь миллионов шестнадцать']
];
const abc=['а','б','в','г','д','е'];
function table(e){
 const style='padding:.3rem .44rem;border:1px solid currentColor;text-align:end;white-space:nowrap';
 return e('table',{style:'border-collapse:collapse;font-variant-numeric:tabular-nums;margin:.55em auto;max-width:100%;'},
 e('thead',{},e('tr',{},...['млрд','млн','тыс.','ед.'].map(x=>e('th',{scope:'col',style},x)))),
 e('tbody',{},...values.map(([n])=>e('tr',{},...fmt(n).split(' ').map(g=>e('td',{style},g))))));
}
const triplets=[[2,4,8],[3,0,6],[5,8,0]];
function image(e,c,alt,w,h){return e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#faf6e9"/>'+c+'</svg>'),alt,width:String(w),height:String(h),style:'display:block;max-width:100%;height:auto;margin:.5rem auto;'});}
const triangle=(x,y,n,col)=>'<path d="M'+x+' '+(y-n)+'l'+n+' '+(2*n)+'h-'+2*n+'Z" stroke="#31526d" stroke-width="1" fill="'+col+'"/>';
const model=(e,[h,d,u])=>image(e,
 Array.from({length:h},(_,i)=>triangle(19+(i%3)*26,23+Math.floor(i/3)*26,10,'#8bd2ef')).join('')+
 Array.from({length:d},(_,i)=>triangle(101+(i%3)*13,20+Math.floor(i/3)*13,5,'#b7dfe9')).join('')+
 Array.from({length:u},(_,i)=>'<circle cx="'+(155+i%3*9)+'" cy="'+(22+Math.floor(i/3)*10)+'" r="2.5" fill="#28495a"/>').join(''),
 'Больших треугольников: '+h+', маленьких треугольников: '+d+', точек: '+u+'.',184,70);
const task3=e=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;'},...triplets.map((t,i)=>e('figure',{style:'margin:0;'},e('figcaption',{},abc[i]+')'),model(e,t))));
const ruleExample=e=>e('figure',{style:'margin:.55em 0;'},e('figcaption',{},'Пример: 302 054 в сотнях тысяч, десятках и единицах.'),
 e('div',{style:'display:flex;gap:.35rem;flex-wrap:wrap;margin:.4em 0;font-family:ui-monospace,monospace;font-variant-numeric:tabular-nums;'},...['3','0205','4'].map(x=>e('span',{style:'background:var(--pt-accent-soft,#deebf9);color:#182a48;border-radius:.32em;padding:.2em .46em;'},x))),
 e('p',{},'3 сот. тыс. + 205 дес. + 4 ед.'));
const conversions=[
 [5070,[[1000,'тыс.'],[10,'дес.']]],
 [24803,[[1000,'тыс.'],[1,'ед.']]],
 [6319000,[[1000000,'млн'],[1000,'тыс.']]],
 [31584702,[[1000000,'млн'],[1000,'тыс.'],[1,'ед.']]],
 [49305064,[[100000,'сот. тыс.'],[100,'сот.'],[1,'ед.']]],
 [58120900,[[1000000,'млн'],[1000,'тыс.'],[10,'дес.']]]
];
const convert=([n,units])=>{let rest=n;const result=units.map(([size,unit])=>{const amount=Math.floor(rest/size);rest-=amount*size;return {size,unit,amount};});return {result,rest};};
export const verification78={tens:values.map(([n])=>Math.floor(n/10000)),conversions:conversions.map(convert)};
export const page78={title:'Преобразование единиц счёта',lesson:28,first:1,ruleAfter:4,
 rule:'Чтобы выразить число в заданных единицах счёта, отметь разряды этих единиц и поставь черту сразу справа от каждого отмеченного разряда. Читай группы слева направо: каждая группа показывает, сколько получилось соответствующих единиц. Нули в начале группы при записи её количества не нужны.',
 ruleIllustration:ruleExample,
 tasks:[
 {prompt:'Прочитай числа из разрядной таблицы. Для каждого назови цифру в разряде десятков тысяч и скажи, сколько десятков тысяч содержится в числе целиком.',items:[],illustration:table,
 work:values.flatMap(([n,read])=>{const t=Math.floor(n/10000);return [fmt(n)+' — '+read.toLowerCase()+'.','Цифра десятков тысяч: '+t%10+'; всего десятков тысяч: '+fmt(t)+'.'];}),
 steps:['Разряд десятков тысяч — пятая цифра справа. Чтобы узнать полное число десятков тысяч, отдели четыре последние цифры и прочитай всё, что осталось слева.']},
 {prompt:'Запиши четыре числа цифрами и прочитай их вслух.',items:samples.map(([item],i)=>abc[i]+') '+item),
 work:samples.map(([,n,read],i)=>abc[i]+') '+fmt(n)+' — '+read+'.'),
 steps:['Начни с наибольшего указанного класса. Между ним и классом единиц выдели по три позиции на каждый класс. Если класс пропущен, заполни его тремя нулями.']},
 {prompt:'Определи, какие числа показаны на рисунках. Для каждого запиши два варианта: в сотнях и единицах, затем в десятках и единицах.',items:[],illustration:task3,
 work:triplets.map(([h,d,u],i)=>{const n=h*100+d*10+u;return abc[i]+') '+n+' = '+h+' сот. '+(d*10+u)+' ед. = '+(h*10+d)+' дес. '+u+' ед.';}),
 steps:['Большой треугольник — сотня, маленький — десяток, точка — единица. Если нужны только сотни и единицы, десятки пересчитай в единицы. Если нужны десятки и единицы, замени каждую сотню десятью десятками.']},
 {prompt:'Сколько полных сотен и оставшихся единиц в числе 36 007? Объясни, как таким способом выразить число в выбранных единицах счёта.',items:[],
 work:['36 007 = 360 сот. + 7 ед.','В разряде сотен стоит 0, но всего полных сотен 360.'],
 steps:['Для сотен отдели справа две цифры: 360 | 07. Слева 360 сотен, справа 7 единиц. Начальный ноль в количестве единиц не пишем.']},
 {prompt:'Вырази числа через указанные единицы счёта.',items:[
 'а) 5 070 в тысячах и десятках.','б) 24 803 в тысячах и единицах.','в) 6 319 000 в миллионах и тысячах.',
 'г) 31 584 702 в миллионах, тысячах и единицах.','д) 49 305 064 в сотнях тысяч, сотнях и единицах.','е) 58 120 900 в миллионах, тысячах и десятках.'
 ],work:conversions.map((c,i)=>abc[i]+') '+fmt(c[0])+' = '+convert(c).result.map(x=>fmt(x.amount)+' '+x.unit).join(' + ')+'.'),
 steps:['Дели запись на группы по правой границе каждого указанного разряда.','Например, для д) получится 493 | 050 | 64, то есть 493 сотни тысяч, 50 сотен, 64 единицы.']}
 ]};
