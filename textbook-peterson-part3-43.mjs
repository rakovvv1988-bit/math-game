const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
function art(e,W,H,content,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="8" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const detective=e=>art(e,102,92,'<g stroke="#9e8a73" stroke-width="1.15"><path d="M37 78q-3-18 10-28l21 0q16 13 14 29z" fill="#e1ba78"/><circle cx="61" cy="36" r="13" fill="#edc199"/><path d="M43 32q1-18 18-21 17 2 22 17l-15-2-12 5z" fill="#ba8278"/><path d="M52 20l22 4m-10-10 5 10" stroke="#e9c587"/><circle cx="62" cy="36" r="1.3" fill="#615b5b"/><path d="M45 68l-15-12" stroke="#9b826b" stroke-width="5"/><circle cx="28" cy="47" r="14" fill="#c6e1de" stroke="#81a6a8" stroke-width="2.5"/><path d="M20 43l9-5m-8 9 10-5" stroke="#ecf1e4" stroke-width="1.7"/></g>','Юный сыщик рассматривает записи через лупу.');
const bouquet=e=>{
 const flowers=[[39,26,8,'#d491a3'],[54,36,7,'#e2af83'],[66,26,7,'#d491a3'],[43,53,7,'#c68b98'],[68,54,8,'#d592a1'],[29,48,7,'#dbad89']];
 const blossoms=flowers.map(([x,y,r,c])=>'<g transform="translate('+x+' '+y+')" fill="'+c+'">'+Array.from({length:6},(_,i)=>'<ellipse rx="3" ry="'+r+'" transform="rotate('+(i*30)+')"/>').join('')+'<circle r="2.6" fill="#ebcf88"/></g>').join('');
 return art(e,100,81,'<path d="M50 71L36 24m14 47 11-43m-11 43 23-21m-23 21L29 46" fill="none" stroke="#8baa8c" stroke-width="2.3"/><path d="M55 64q14-12 21-4-7 11-21 8m-9-5q-14-14-20-4 8 11 20 9" fill="#a2bc8f"/>'+blossoms+'<path d="M45 72l12-3-2 6-10 1z" fill="#c7909d"/>','Букет роз и гербер.');
};
const train=e=>art(e,107,101,'<path d="M8 87h91m-88 5h84" stroke="#a69979" stroke-width="2"/><g stroke="#72959a" stroke-width="1.3"><path d="M16 73V55q7-11 33-10h14V33h27v40z" fill="#90bead"/><path d="M62 36h32l-7-8H68z" fill="#c48b87"/><path d="M68 41h15v14H68z" fill="#cce4e4"/><path d="M28 52V42h13v11m-16-13h20v6H25z" fill="#88aebc"/><ellipse cx="22" cy="63" rx="13" ry="12" fill="#9cc5cb"/><path d="M12 63h20M16 57l11 12m0-12-11 12" stroke="#c7848c" stroke-width="2.5"/><path d="M14 75h27l-5 8H10z" fill="#c88a86"/><circle cx="37" cy="77" r="8" fill="#c9898d"/><circle cx="58" cy="77" r="8" fill="#c9898d"/><circle cx="78" cy="77" r="8" fill="#c9898d"/><path d="M30 33q-7-6-2-11 4-5 11 0-5-7 2-11 8-3 15 3 6-6 10-1 6 8-4 11-6 1-10-3-3 7-11 6-3 6-11 6z" fill="#c5dcdf" stroke="#a0bdc4"/></g>','Небольшой паровоз.');
const incorrect=[
 {cols:6,rows:['  750 ',' ×63  ',' 225  ','+450  ',' 6750 '],bar:[1,4]},
 {cols:7,rows:['   930 ',' ×  49 ','  8370 ','+3720  ',' 45370 '],bar:[2,5]},
 {cols:8,rows:['   8400 ','  ×670  ','  588   ','+504    ',' 562800 '],bar:[2,6]}
];
const pairs=[[750,63],[930,49],[8400,670]];
const multipliers=[[318,956],[729,304],[407,501],[60080,264]];
function gridErrors(e,record,i){
 const n=record.cols,u=17,W=n*u+4,H=5*u+4;
 const gx=Array.from({length:n+1},(_,x)=>'M'+(2+x*u)+' 2v'+(H-4)).join('');
 const gy=Array.from({length:6},(_,y)=>'M2 '+(2+y*u)+'h'+(W-4)).join('');
 const lines=[2,4].map(y=>'<path d="M'+(2+u*(record.bar[0]))+' '+(2+y*u)+'H'+(2+u*(1+record.bar[1]))+'" stroke="#748891" stroke-width="1.3"/>').join('');
 const visible=record.rows.flatMap((row,y)=>[...row].map((s,x)=>s.trim()?'<text x="'+(2+u*(x+.48))+'" y="'+(2+u*(y+.78))+'">'+s+'</text>':'')).join('');
 return e('figure',{style:'margin:0;text-align:center;'},e('figcaption',{},['Первый столбик','Второй столбик','Третий столбик'][i]),art(e,W,H,'<path d="'+gx+gy+'" fill="none" stroke="#94bdc8" stroke-width=".8"/>'+lines+'<g text-anchor="middle" fill="#4a646e" font-size="15" font-style="italic" font-family="ui-monospace,monospace">'+visible+'</g>','Ошибочная запись: '+record.rows.map(s=>s.trim()).join('; ')+'.'));
}
const flex=(e,...children)=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem;'},...children);
function stacked(e,a,b){
 const W=String(a*b).length+2,pad=x=>String(x).padStart(W,' '),bar='─'.repeat(W);
 const parts=[...String(b)].reverse().map((d,i)=>pad(String(a*Number(d))+' '.repeat(i)));
 parts[1]='+'+parts[1].slice(1);
 return e('pre',{class:'textbook-written-stack',style:'margin:.25rem;font-family:ui-monospace,monospace;white-space:pre;font-variant-numeric:tabular-nums;'},[pad(a),'×'+String(b).padStart(W-1,' '),bar,...parts,bar,pad(a*b)].join('\n'));
}
const cost=[['C, р.',null,840,6300,null,8500,3600],['a, р./шт.',92,null,90,25,500,null],['n, штук',6,5,null,40,null,120]];
const costComplete=[['C, р.',552,840,6300,1000,8500,3600],['a, р./шт.',92,168,90,25,500,30],['n, штук',6,5,70,40,17,120]];
const T=[0,1,2,3,4,5,6];
const D=t=>480-80*t;
function table(e,rows,alt){
 const common='border:1px solid #87978b;text-align:center;padding:.24em .37em;white-space:nowrap;'; 
 return e('div',{style:'max-width:100%;overflow-x:auto;'},e('table',{'aria-label':alt,style:'border-collapse:collapse;font-variant-numeric:tabular-nums;margin:.3rem auto;'},
  e('tbody',{},...rows.map(([label,...row])=>e('tr',{},e('th',{scope:'row',style:common+'background:rgba(193,170,102,.20);'},label),...row.map(v=>e('td',{style:common+'min-width:1.55em;'},v===null?'\u00a0':typeof v==='number'?fmt(v):v)))))));
}
const timeRows=(full)=>[['t, ч',...T,'t'],['d, км',...(full?[...T.map(D),'480 − 80 × t']:Array(8).fill(null))]];
const route=e=>art(e,391,74,'<path d="M8 19h21v27H8zM29 10h16v36H29zM11 13h7v7m17-16v7" fill="#c29286" stroke="#9d7c78"/><path d="M58 48H365M58 48V33q0-12 14-13h278q15 0 15 13v15M146 44v8m108-8v8" fill="none" stroke="#748891" stroke-width="1.35"/><g fill="#4a6971" text-anchor="middle" font-family="sans-serif" font-size="12"><text x="58" y="68">Брест</text><text x="365" y="68">Киев</text><text x="106" y="39">I</text><text x="200" y="39">II</text><text x="311" y="39">осталось</text><text x="311" y="65">? км</text></g>','Схема пути от Бреста до Киева: первый участок, второй участок, затем неизвестное оставшееся расстояние.');
export const verificationPart3_43={incorrect,pairs,multipliers,cost,costComplete,T,remaining:T.map(D)};
export const pagePart3_43={title:'Решение задач',lesson:20,first:1,tasks:[
 {prompt:'Найди ошибки в трёх записях. Перепиши примеры в тетрадь и вычисли заново, правильно размещая разряды.',items:[],
  illustration:e=>flex(e,...incorrect.map((r,i)=>gridErrors(e,r,i)),detective(e)),workedIllustration:e=>flex(e,...pairs.map(([a,b])=>stacked(e,a,b))),
  work:['750 × 3 = 2 250','750 × 60 = 45 000','2 250 + 45 000 = 47 250','930 × 9 = 8 370','930 × 40 = 37 200','8 370 + 37 200 = 45 570','8 400 × 70 = 588 000','8 400 × 600 = 5 040 000','588 000 + 5 040 000 = 5 628 000'],
  steps:['Первый: если считать 75 × 63 без конечного нуля, 450 десятков нужно сдвинуть на одну позицию левее строки 225. После сложения возвращаем один ноль.','Второй: частичные произведения стоят правильно. Ошибка при сложении: в сотнях 3 + 2 = 5, а не 3.','Третий: без конечных нулей это 84 × 67 = 5 628. У 8 400 два конечных нуля, у 670 один. В ответе нужны все три нуля, а не два.']},
 {prompt:'Выполни умножение.',items:multipliers.map(([a,b])=>fmt(a)+' × '+fmt(b)),
  work:multipliers.map(([a,b])=>fmt(a)+' × '+fmt(b)+' = '+fmt(a*b)),
  steps:['Сдвиг строки зависит от её разряда. В 304 и 501 ноль стоит в десятках: нулевую строку можно не писать, но строку сотен всё равно сдвигаем на два разряда.']},
 {prompt:'Вспомни формулу стоимости и заполни пропущенные клетки.',items:[],illustration:e=>table(e,cost,'Таблица стоимости с пропусками'),workedIllustration:e=>table(e,costComplete,'Заполненная таблица стоимости'),
  work:['92 × 6 = 552 (р.)','840 : 5 = 168 (р./шт.)','6 300 : 90 = 70 (шт.)','25 × 40 = 1 000 (р.)','8 500 : 500 = 17 (шт.)','3 600 : 120 = 30 (р./шт.)'],
  steps:['Стоимость C = a × n, где a — цена за штуку, n — количество. Если неизвестны цена или количество, стоимость делим на известное число.']},
 {prompt:'В букет положили 5 роз и 6 гербер. Одна роза стоит 45 р., одна гербера в три раза дешевле. Какова стоимость букета?',items:[],illustration:bouquet,
  work:['45 : 3 = 15 (р.)','45 × 5 = 225 (р.)','15 × 6 = 90 (р.)','225 + 90 = 315 (р.)'],steps:['Сначала выясняем цену одной герберы, потом считаем стоимость цветов каждого вида и складываем.']},
 {prompt:'За стол и четыре одинаковых стула заплатили 2 800 р. Стол отдельно стоил 1 200 р. Сколько заплатили за один стул?',items:[],
  work:['2 800 − 1 200 = 1 600 (р.)','1 600 : 4 = 400 (р.)'],steps:['Убираем цену стола из общей суммы. Остаток — стоимость четырёх одинаковых стульев, делим его на четыре.']},
 {prompt:'Вырази оставшийся путь через время движения и заполни таблицу.',items:[],
  illustration:e=>e('div',{},e('p',{},'а) От Бреста до Киева в условии около 600 км. Поезд сначала ехал 2 часа со скоростью 60 км/ч, затем t часов со скоростью 80 км/ч. Запиши выражение для оставшегося пути. Вычисли его при t = 1, 2, 3, 4, 5, 6. Может ли t быть равно 10?'),route(e),
   e('p',{},'б) Обозначь оставшееся до Киева расстояние через d, заполни таблицу и запиши формулу d через t.'),flex(e,table(e,timeRows(false),'Таблица пути с пустой строкой расстояний'),train(e))),
  workedIllustration:e=>table(e,timeRows(true),'Заполненная таблица оставшегося пути'),
  work:['2 × 60 = 120 (км)','600 − 120 = 480 (км)',...T.map(t=>'480 − '+(80*t)+' = '+D(t)+' (км)'),'80 × 10 = 800 (км)','120 + 800 = 920 (км)'],
  steps:['Оставшийся путь d = 600 − (120 + 80 × t) = 480 − 80 × t. После первого этапа осталось 480 км; каждый дополнительный час уменьшает путь на 80 км.','Через 6 часов второго участка поезд уже доехал. Значение t = 10 не подходит: поезд тогда проехал бы 920 км, что больше исходных 600 км.']}
]};
