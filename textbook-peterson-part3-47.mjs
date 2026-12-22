const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const rates=[2,3,4,6,9];
const products=[[152,387],[492,604],[999,555],[333,707]];
const cipher=[['Я',960,24],['Ф',573,68],['М',308,420],['Е',257,147],['И',705,935],['Н',896,908]];
const cipherSorted=cipher.map(([letter,a,b])=>[letter,a*b]).sort((l,r)=>r[1]-l[1]);
const comparisons=[
 ['7 дм 5 мм','75 мм',705,75,'мм'],['6 т 8 ц','6 800 кг',6800,6800,'кг'],
 ['9 м 2 дм','920 дм',92,920,'дм'],['6 кг 8 г','6 800 г',6008,6800,'г'],
 ['2 км 32 м','203 200 см',203200,203200,'см'],['6 ч 8 мин','68 мин',368,68,'мин']
];
function art(e,W,H,content,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const water=e=>art(e,139,92,'<path d="M7 39q19-15 58-9 37-6 61 10 13 13 4 29-20 17-70 14-54 1-54-29z" fill="#c6e2e5"/><g stroke="#99c2ca" fill="none" stroke-width="1.2"><path d="M15 67q10-5 20-1m15 6q14-5 26-1m12-29q14-5 30 1m-20 31q9-4 19 0"/></g><path d="M76 53q-5-17 8-24 13-9 24 6l10 23-22 8z" fill="#94b990"/><circle cx="97" cy="48" r="13" fill="#ecc8a4"/><path d="M83 47q-5-12 9-18 17-4 24 18l-12-4-7-8-7 11z" fill="#8fb892"/><path d="M85 61q13 5 26-1" fill="none" stroke="#88b8c5" stroke-width="2"/><path d="M20 59q5-13 25-11l-7 8 15 0q1 11-18 11-14-1-15-8z" fill="#9abb88"/><g transform="translate(40 54)" fill="#d295b6" stroke="#a5779c">'+Array.from({length:7},(_,i)=>'<ellipse rx="2.8" ry="11" transform="rotate('+(i*180/7)+')"/>').join('')+'<circle r="3.3" fill="#e1be73"/></g>','Кувшинка и сказочная водяная нимфа.');
const scrollArt=e=>art(e,103,88,'<rect x="28" y="46" width="57" height="27" rx="3" fill="#f3ead4" stroke="#b19b7c"/><path d="M28 66h60q7 8-4 12H27q-9-6 1-12z" fill="#dcc07e" stroke="#aa955f"/><path d="M35 55h32m-32 6h27" stroke="#c298a4" stroke-width="1.15"/><circle cx="53" cy="29" r="13" fill="#edc199"/><path d="M36 28q-8-12 9-14 3-10 12 0 15-5 17 10l-6 9-8-9-7 7-6-4-7 5z" fill="#e1b870"/><path d="M47 41l-7 10 13 5 15-9-6-8z" fill="#cf94a0"/><circle cx="55" cy="33" r="2" fill="#c3878a"/>','Сказочный персонаж разворачивает лист с записями.');
const pupil=e=>art(e,110,73,'<g stroke="#9e8d86" stroke-width="1.2"><path d="M34 65q3-14 11-19l26 0 15 19z" fill="#91b4c6"/><path d="M40 56l37 0M36 62l47 0" stroke="#ecead6" stroke-width="2.8"/><circle cx="58" cy="38" r="13" fill="#edc199"/><path d="M44 36q1-12 13-16l16 12-10 5-11-6z" fill="#ce95ac"/><path d="M50 44q6 7 13-1" fill="none"/><path d="M15 29q4-8 12-4 4 3 2 9l-8 10-10-5 2-8z" fill="#a4bd88"/><path d="M48 53l-17-10" stroke="#af8b76" stroke-width="3"/><path d="M76 8q18-8 26 1 4 9-7 18l-13-2-7 5 2-11q-5-5-1-11z" fill="#f1e8d8"/></g><text x="89" y="19" text-anchor="middle" fill="#9d637c" font-size="12" font-family="sans-serif">5</text>','Ученик показывает на число 5; рядом зелёная птица.');
const flex=(e,...children)=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem;'},...children);
function table(e,rows,alt){
 const common='border:1px solid #87978b;text-align:center;padding:.24em .37em;white-space:nowrap;'; 
 return e('div',{style:'max-width:100%;overflow-x:auto;'},e('table',{'aria-label':alt,style:'border-collapse:collapse;font-variant-numeric:tabular-nums;margin:.3rem auto;'},
  e('tbody',{},...rows.map(([label,...row])=>e('tr',{},e('th',{scope:'row',style:common+'background:rgba(193,170,102,.20);'},label),...row.map(v=>e('td',{style:common+'min-width:1.55em;'},v===null?'\u00a0':String(v))))))));
}
function taskRates(e,done){
 return flex(e,table(e,[['w, тар./мин',...rates,'w'],['t, мин',...(done?[...rates.map(r=>36/r),'36 : w']:Array(6).fill(null))]],done?'Таблица вычислений':'Таблица производительности с пропусками'),e('div',{},e('p',{},'A = 36 тар.'),e('p',{style:'border:1px solid #94b5a8;padding:.2em .35em;border-radius:4px;'},done?'t = 36 : w':'t = …')));
}
function cipherTiles(e){
 const grouped=[cipher.slice(0,3),cipher.slice(3)];
 const style='border:1px solid #87978b;text-align:center;padding:.24em .37em;white-space:nowrap;';
 const tile=([letter,a,b])=>e('tr',{},e('th',{scope:'row',style:style+'background:rgba(193,170,102,.20);'},letter),e('td',{style},fmt(a)+' × '+fmt(b)));
 return flex(e,...grouped.map(group=>e('table',{'aria-label':'Карточки шифра',style:'border-collapse:separate;border-spacing:0 .25em;'},e('tbody',{},...group.map(tile)))),water(e));
}
function points(e){
 const content='<path d="M13 68L174 24" stroke="#718f80" stroke-width="1.6"/><g fill="#4a6971" font-family="sans-serif" font-size="11"><text x="167" y="18" font-style="italic">a</text><text x="61" y="61">K</text><text x="65" y="31">L</text><text x="106" y="78">M</text><text x="135" y="46">N</text></g><g fill="#936f8f"><circle cx="60" cy="55.155" r="2.5"/><circle cx="58" cy="29" r="2.5"/><circle cx="101" cy="74" r="2.5"/><circle cx="133" cy="35.205" r="2.5"/></g>';
 return art(e,189,90,content,'Точки K и N находятся на прямой a, а L и M — вне прямой.');
}
function venn(e){
 const content='<circle cx="65" cy="56" r="43" fill="#d9e8dd" stroke="#7ea091"/><circle cx="119" cy="56" r="43" fill="#e9d8e6" fill-opacity=".72" stroke="#a07c98"/><g fill="#506776" font-size="13" font-family="sans-serif" text-anchor="middle"><text x="34" y="17">A</text><text x="151" y="17">B</text><text x="50" y="53">1</text><text x="53" y="72">2</text><text x="92" y="55">3</text><text x="92" y="73">4</text><text x="136" y="53">5</text><text x="133" y="72">6</text></g>';
 return art(e,182,108,content,'Диаграмма: только в A числа 1 и 2, в общей части 3 и 4, только в B числа 5 и 6.');
}
const expressionWorkA=['20 030 − 7 358 = 12 672','234 240 : 6 = 39 040','39 040 × 9 = 351 360','12 672 : 4 = 3 168','351 360 − 3 168 = 348 192'];
const expressionWorkB=['483 × 504 = 243 432','7 900 × 25 = 197 500','243 432 : 8 = 30 429','30 429 × 10 = 304 290','834 024 + 197 500 = 1 031 524','1 031 524 − 304 290 = 727 234'];
export const verificationPart3_47={rates,products,cipher,cipherSorted,comparisons,program:[348192,727234],equations:[5,270],etymology:'https://gardens.duke.edu/wp-content/uploads/Flora_2010.pdf#page=8'};
export const pagePart3_47={title:'Формула работы',lesson:21,first:6,tasks:[
 {prompt:'Тане надо вымыть 36 тарелок. Сколько минут займёт работа при скорости 2, 3, 4, 6, 9 или w тарелок за минуту? Заполни таблицу и вырази время t через производительность w.',items:[],illustration:e=>taskRates(e,false),workedIllustration:e=>taskRates(e,true),
  work:rates.map(w=>'36 : '+w+' = '+(36/w)+' (мин)'),steps:['Объём работы делим на число тарелок за минуту. Для этих 36 тарелок формула t = 36 : w; производительность должна быть больше нуля.']},
 {prompt:'Выполни четыре умножения.',items:products.map(([a,b])=>fmt(a)+' × '+fmt(b)),
  work:products.map(([a,b])=>fmt(a)+' × '+fmt(b)+' = '+fmt(a*b)),steps:['При умножении на 604 и 707 десятки дают ноль. Эту строку можно пропустить, но частичное произведение для сотен всё равно сдвигаем на два разряда.']},
 {prompt:'Вычисли произведения с карточек. Затем расположи ответы от большего к меньшему и прочитай название цветка. Узнай, откуда произошло это название.',items:[],illustration:cipherTiles,
  work:[...cipher.map(([_l,a,b])=>fmt(a)+' × '+fmt(b)+' = '+fmt(a*b)),...cipherSorted.map(([l,n])=>fmt(n)+' → '+l),'Получается НИМФЕЯ.'],
  steps:['Нимфея — это кувшинка. Название связано со словом «нимфа»: в греческих мифах так называли духов природы, в том числе тех, кто жил у воды. Кувшинки растут в воде.']},
 {prompt:'Укажи порядок действий, затем вычисли оба выражения.',items:['а) 234 240 : 6 × 9 − (20 030 − 7 358) : 4','б) 834 024 + 7 900 × 25 − (483 × 504) : 8 × 10'],illustration:scrollArt,
  work:[...expressionWorkA,...expressionWorkB],steps:['Сначала вычисляем скобки. Затем выполняем умножения и деления слева направо в каждой части. В конце складываем или вычитаем. Ответы: 348 192 и 727 234.']},
 {prompt:'Сравни величины. При необходимости переведи их в одинаковые единицы.',items:comparisons.map(([a,b])=>a+' □ '+b),
  work:comparisons.map(([a,b,l,r,u])=>a+' = '+fmt(l)+' '+u+'; '+fmt(l)+(l===r?' = ':l>r?' > ':' < ')+fmt(r)+' '+u),
  steps:['Например, 7 дм — это 700 мм, значит с ещё 5 мм получится 705 мм. А 6 т 8 ц — это 6 000 кг + 800 кг, ровно 6 800 кг.']},
 {prompt:'Реши оба уравнения с пояснениями и сделай проверку подстановкой.',items:['а) (700 : x + 20) : 4 = 40','б) 2 × (500 − y : 3) = 820'],
  work:['40 × 4 = 160','160 − 20 = 140','700 : 140 = 5','820 : 2 = 410','500 − 410 = 90','90 × 3 = 270'],
  steps:['а) Сумма 700 : x + 20 равна 160. Тогда 700 : x = 140 и x = 5. Проверка: (700 : 5 + 20) : 4 = 40.','б) Разность 500 − y : 3 равна 410. Тогда y : 3 = 90 и y = 270. Проверка: 2 × (500 − 270 : 3) = 820.']},
 {prompt:'Запиши делители 27 и множество чисел, кратных 27.',items:[],
  work:['Делители: {1; 3; 9; 27}.','Положительные кратные: {27; 54; 81; 108; 135; …}.'],
  steps:['Пары множителей 27 — это 1 и 27, 3 и 9. Кратные получаем, умножая 27 на натуральные числа. Если рассматривается и ноль, он тоже кратен 27.']},
 {prompt:'Начерти прямую a и отметь четыре точки так, чтобы выполнялись указанные условия.',items:['K ∈ a; L ∉ a; M ∉ a; N ∈ a.'],workedIllustration:points,
  work:['На прямой a: K и N.','Вне прямой a: L и M.'],steps:['∈ означает «принадлежит», ∉ — «не принадлежит». Точки L и M можно поставить по одну сторону от прямой или по разные.']},
 {prompt:'В A входят числа меньше 5, в B — числа больше 2 и меньше 7. Запиши множества в фигурных скобках, найди объединение и пересечение и изобрази их диаграммой Эйлера — Венна.',items:[],illustration:pupil,workedIllustration:venn,
  work:['A = {1; 2; 3; 4}.','B = {3; 4; 5; 6}.','A ∪ B = {1; 2; 3; 4; 5; 6}.','A ∩ B = {3; 4}.'],
  steps:['Как обычно в таких заданиях учебника, берём натуральные числа начиная с 1. В общей части овалов пишем только 3 и 4. Объединение содержит все элементы обоих овалов без повторов.']}
]};
