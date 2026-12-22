const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const price=[10,12,15,20];
const lists=[[[85,54],[279,68],[406,49],[9032,97]],[[415,36],[709,79],[3705,68],[20507,94]]];
const tasksMul=(arr)=>arr.map(([a,b])=>fmt(a)+' × '+fmt(b));
const mulWork=(arr,detail)=>arr.flatMap(([a,b])=>[
 ...(detail?[fmt(a)+' × '+b%10+' = '+fmt(a*(b%10)),fmt(a)+' × '+(b-b%10)+' = '+fmt(a*(b-b%10))]:[]),
 fmt(a)+' × '+b+' = '+fmt(a*b)
]);
function art(e,W,H,content,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const motorcycle=e=>art(e,135,90,'<path d="M5 77h124" stroke="#aab896" stroke-width="2"/><g stroke="#728e93" stroke-width="2" fill="none"><circle cx="23" cy="65" r="13"/><circle cx="99" cy="65" r="13"/><path d="M23 65l15-18 25 18H33l13-16 31-4 14-8 8 28" fill="#cf9390" stroke="#9e7c84"/><path d="M91 39l-2-10h8m-54 15-3-7h13"/><path d="M71 30l-11 13-15-2m24-10 5 17 18-11m-20 8l-9 10 5 7" stroke="#99776e" stroke-width="5"/><path d="M66 21q-4-10 7-14 11-2 15 8l-6 10-13 1z" fill="#86b2bd"/><path d="M69 17h17" stroke="#d398a1" stroke-width="4"/><path d="M108 43h14m-12-8h14" stroke="#b3cbc7"/></g><path d="M18 37V14h31l5 4-5 5H18" stroke="#9d8b63" fill="#efcf83"/><text x="21" y="21" fill="#786f59" font-size="7" font-family="sans-serif">Клин</text>','Мотоциклист рядом с указателем на Клин.');
const measures=e=>art(e,116,94,'<rect x="10" y="8" width="93" height="62" rx="4" fill="#f3eed9" stroke="#b2a183"/><g fill="#855c76" font-family="sans-serif" font-size="10"><text x="16" y="23">1 см = 10 мм</text><text x="16" y="36">1 км = 1 000 м</text><text x="16" y="49">1 дм = 10 см</text></g><path d="M53 72q3-15 17-17 18-1 24 11l-2 21H56z" fill="#88b4c5" stroke="#7798a0"/><circle cx="76" cy="51" r="11" fill="#ecc29d" stroke="#a78573"/><path d="M64 50q-1-12 11-13l13 6 2 8-7-3-8-4z" fill="#ce95a7"/><path d="M65 64l-16 7-14-2" stroke="#b3907b" stroke-width="3"/><path d="M47 25l-16 40" stroke="#a0916d" stroke-width="1.3"/><path d="M13 78h34v9H13z" fill="#92bac0" stroke="#7798a0"/>','Персонаж у доски с тремя единицами длины: 1 см = 10 мм; 1 км = 1 000 м; 1 дм = 10 см.');
function cost(e,filled){
 const common='border:1px solid #87978b;text-align:center;padding:.24em .37em;white-space:nowrap;'; 
 const make=(label,row)=>e('tr',{},e('th',{scope:'row',style:common+'background:rgba(193,170,102,.20);'},label),...row.map(v=>e('td',{style:common+'min-width:1.55em;'},String(v))));
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem;'},
  e('div',{style:'max-width:100%;overflow:auto;'},e('table',{'aria-label':filled?'Таблица вычислений':'Таблица для заполнения',style:'border-collapse:collapse;font-variant-numeric:tabular-nums;'},
  e('tbody',{},make('a, р./шт.',[...price,'a']),make('n, штук',filled?[...price.map(a=>240/a),'240 : a']:Array(5).fill('\u00a0'))))),
  e('div',{},e('p',{},'C = 240 р.'),e('p',{style:'padding:.2em .35em;border:1px solid #94b5a8;border-radius:4px;'},filled?'n = 240 : a':'n = …')));
}
const lengths=[
 ['3 см 5 мм','мм',35],['3 дм 5 см','см',35],['3 дм 5 мм','мм',305],['3 дм 5 см','мм',350],['3 м 5 дм','см',350],
 ['3 км 5 м','м',3005],['3 км 5 м','дм',30050],['3 км 5 м','см',300500],['3 км 5 м','мм',3005000],['3 км 5 см','мм',3000050]
];
const variants=[
 [['8'],['9'],['6','7'],[],['1'],['2','3','4','5'],[]],
 [['8'],['9'],['5','6','7'],[],[],['2','3','4'],['1']]
];
const centers=[[56,53,43],[113,53,43],[85,100,43]];
function diagram(e,groups,alt){
 let svg=centers.map(([x,y,r],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+['#f5e1c0','#d3e8e4','#e5d7e9'][i]+'" fill-opacity=".41" stroke="'+['#987b6d','#769b91','#9c7d9a'][i]+'" stroke-width="1.45"/>').join('');
 const xy=[[15,18,'A'],[147,18,'B'],[36,132,'C']];
 if(groups)xy.push(...[[36,45],[135,45],[85,121],[85,37],[59,79],[109,79],[85,69]].map(([x,y],i)=>[x,y,groups[i].join(', ')]));
 svg+='<g fill="#4a6971" text-anchor="middle" font-family="sans-serif" font-size="10.5">'+xy.map(([x,y,s])=>'<text x="'+x+'" y="'+y+'">'+s+'</text>').join('')+'</g>';
 return art(e,169,149,svg,alt);
}
const venn=e=>diagram(e,null,'Три пересекающихся круга: A слева, B справа, C снизу.');
const vennWorked=e=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.55rem;'},...variants.map((groups,i)=>e('figure',{style:'margin:0;text-align:center;'},e('figcaption',{},'Вариант '+(i+1)),diagram(e,groups,'Размещение девяти элементов, вариант '+(i+1)+'.'))));
export const verificationPart3_29={price,lists,lengths,variants};
export const pagePart3_29={title:'Формула стоимости',lesson:13,first:4,tasks:[
 {prompt:'У Игоря 240 р. Заполни таблицу: сколько тетрадей можно купить при каждой указанной цене? Запиши зависимость количества n от цены одной тетради a.',items:[],illustration:e=>cost(e,false),workedIllustration:e=>cost(e,true),
  work:price.map(a=>'240 : '+a+' = '+240/a+' (тетрадей)'),
  steps:['Чтобы найти количество, делим общую стоимость на цену одной тетради: n = 240 : a. По данным столбцам получаются 24, 20, 16 и 12. Если цена не делит 240 нацело, купить можно только целое число тетрадей: берём частное без остатка.']},
 {prompt:'Выполни умножение и поясни шаги. Затем найди сумму и разность наибольшего и наименьшего произведений.',items:tasksMul(lists[0]),
  work:[...mulWork(lists[0],true),'876 104 + 4 590 = 880 694','876 104 − 4 590 = 871 514'],
  steps:['Множитель раскладываем на единицы и десятки и складываем два частичных произведения. При записи в столбик строка десятков сдвигается на разряд влево.','Наибольшее произведение 876 104, наименьшее 4 590. Их сумма 880 694, разность 871 514.']},
 {prompt:'Вычисли четыре произведения.',items:tasksMul(lists[1]),
  work:mulWork(lists[1],false),steps:['Пишем два частичных произведения и складываем. Например, при 709 × 79 первое — это 709 × 9, второе — 709 × 70. Не пропускаем ноль в числе 709.']},
 {prompt:'Мотоциклист ехал из Москвы в Клин со скоростью 45 км/ч. На пути длиной 90 км он остановился сначала на 25 мин, затем на 35 мин. В Клин он прибыл в 13 ч 20 мин. Когда он выехал из Москвы?',items:[],illustration:motorcycle,
  work:['90 : 45 = 2 (ч)','25 + 35 = 60 (мин)','2 + 1 = 3 (ч)','13 ч 20 мин − 3 ч = 10 ч 20 мин'],
  steps:['Два часа мотоциклист ехал, ещё ровно час стоял. От времени прибытия отнимаем все три часа. Ответ: в 10:20.']},
 {prompt:'Вспомни таблицу мер длины. Переведи каждую величину в указанную единицу.',items:lengths.map(([s,u],i)=>(i===0?'а) ':i===5?'б) ':'')+s+' = … '+u),illustration:measures,
  work:lengths.map(([s,u,n])=>s+' = '+fmt(n)+' '+u),
  steps:['Сначала переводим каждую часть в нужную единицу, потом складываем. В 1 м 10 дм, 100 см и 1 000 мм. В 1 км 1 000 м. В последней строке добавляем 5 см = 50 мм, поэтому получается 3 000 050 мм.']},
 {prompt:'Вычисли значения выражений с величинами длины.',items:['а) (30 км − 5 км 964 м) : 6','б) 40 км 20 м − 78 м 28 мм × 500'],
  work:['30 000 − 5 964 = 24 036 (м)','24 036 : 6 = 4 006 (м)','4 006 м = 4 км 6 м','78 028 × 500 = 39 014 000 (мм)','40 020 000 − 39 014 000 = 1 006 000 (мм)','1 006 000 мм = 1 км 6 м'],
  steps:['а) Выражаем длины в метрах и сначала считаем скобки. 30 км − 5 км 964 м = 24 км 36 м, а не 24 км 6 м. Делим 24 036 м на 6.','б) Переводим обе величины в миллиметры. Сначала умножаем 78 028 мм на 500, затем вычитаем из 40 020 000 мм.']},
 {prompt:'Запиши делители 21 и множество чисел, кратных 21.',items:[],
  work:['Делители: {1; 3; 7; 21}.','Положительные кратные: {21; 42; 63; 84; 105; 126; …}.'],
  steps:['Пары множителей: 1 × 21 и 3 × 7. Положительные кратные получаем, умножая 21 на натуральные числа. Если рассматривается и ноль, он тоже кратен 21.']},
 {prompt:'Расположи девять элементов в трёх множествах. В A должно быть два элемента, в B — пять, в C — семь. Покажи несколько разных способов.',items:[],illustration:venn,workedIllustration:vennWorked,
  work:['1) A = {1; 8}; B = {2; 3; 4; 5; 9}; C = {1; 2; 3; 4; 5; 6; 7}.','2) A = {1; 8}; B = {1; 2; 3; 4; 9}; C = {1; 2; 3; 4; 5; 6; 7}.'],
  steps:['Цифры 1–9 служат метками девяти элементов. Элемент в пересечении одновременно входит в два или три множества, но остаётся одним элементом. В первом варианте нет элемента сразу во всех трёх множествах, а во втором таким элементом является 1. В обоих случаях мощности множеств 2, 5 и 7 и использованы все девять меток.']}
]};
