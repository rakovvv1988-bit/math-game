const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const multipliers=[[3015,24],[527,609],[81030,2600],[12800,3560],[8170,706],[9030,9040]];
const flex=(e,...children)=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem;'},...children);
function art(e,W,H,content,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const formulaArt=e=>art(e,110,91,'<g stroke="#997f70" stroke-width="1.25"><path d="M37 67q-5-21 7-29 20-6 33 12l-4 23-25 3z" fill="#e1c47c"/><circle cx="58" cy="31" r="13" fill="#ecd09d"/><path d="M43 26q5-17 19-16 9 2 14 12l-9 4z" fill="#b3c5bf"/><path d="M47 22h23" stroke="#c58e96" stroke-width="2.6"/><path d="M42 54l-14-17-1-9m43 27 9 5-7 11" fill="none" stroke="#a88672" stroke-width="3"/><path d="M22 18q-6-12 8-11 5-5 12 0 9 0 7 11-2 9-12 5l-6 4-2-5z" fill="#eee7d8"/><path d="M31 70l34-14 16 15-32 14z" fill="#efe9d8"/></g><text x="34" y="16" text-anchor="middle" fill="#8a667f" font-size="7.5" font-family="sans-serif">A = w × t</text>','Персонаж записывает формулу работы.');
const sewingArt=e=>art(e,99,89,'<g stroke="#9e8d86" stroke-width="1.2"><path d="M30 74q-3-18 7-28 15-9 29 6l4 24-19-3-7 6z" fill="#a3b6c8"/><circle cx="49" cy="36" r="12" fill="#eec49d"/><path d="M34 35q2-12 12-15 12 1 17 10l-8 3-10-5z" fill="#ce95ac"/><path d="M45 42q6 5 11 0" fill="#ce8f79"/><path d="M23 63l29-5 17 13-27 4z" fill="#dde7d8"/><path d="M71 8q16-10 21 3 6 8-6 16l-11-2-5 4 2-10q-5-3-1-11z" fill="#f1e7db"/></g><text x="82" y="18" text-anchor="middle" fill="#a16f85" font-size="12" font-family="sans-serif">×</text>','Персонаж рассматривает записи и обдумывает умножение.');
const books=e=>art(e,105,104,'<g stroke="#8f9b85" stroke-width="1.15">'+Array.from({length:6},(_,i)=>'<rect x="'+(13+i%2*4)+'" y="'+(12+i*9)+'" width="57" height="8" rx="2" fill="'+['#d7c286','#a7c7c3','#d9a8b5'][i%3]+'"/><path d="M19 '+(16+i*9)+'h42" stroke="#f5ecdb"/>').join('')+'<circle cx="66" cy="67" r="11" fill="#edc199"/><path d="M54 64q2-13 13-12l10 10-13 3z" fill="#87afbe"/><path d="M49 93q-2-18 13-20 13-5 25 15l-6 11z" fill="#88b4c5"/><path d="M56 78l-12-5-8 7" fill="none" stroke="#aa8b72" stroke-width="3"/></g>','Персонаж возле высокой стопки тетрадей.');
const row1a=[['I','96 шт.','8 дней'],['II','60 шт.','? дней']];
const row1b=[['I','96 см²','8 см'],['II','60 см²','? см']];
const row2=[['I','? к.','4 дня'],['II','? к.','7 дней'],['II − I','42 к.','(7 − 4) дней'],['III','? к.','20 дней']];
function table(e,heads,rows,merged,alt){
 const style='border:1px solid #87978b;text-align:center;padding:.24em .37em;white-space:nowrap;'; 
 const make=(tag,v,attributes={})=>e(tag,{style:style+(tag==='th'?'background:rgba(193,170,102,.20);':''),...attributes},v);
 const h=e('thead',{},e('tr',{},make('th','\u00a0',{scope:'col'}),...heads.map(v=>make('th',v,{scope:'col'}))));
 const tr=([key,left,right],i)=>e('tr',{},make('th',key,{scope:'row'}),make('td',left),
  ...(i===0?[e('td',{style,rowspan:String(rows.length)},'одинаковая',e('br',{}),merged)]:[]),make('td',right));
 return e('div',{style:'max-width:100%;overflow-x:auto;'},e('table',{'aria-label':alt,style:'border-collapse:collapse;font-variant-numeric:tabular-nums;margin:.3rem auto;'},h,e('tbody',{},...rows.map(tr))));
}
function firstTables(e,done){
 const a=done?[row1a[0],['II','60 шт.','5 дней']]:row1a,b=done?[row1b[0],['II','60 см²','5 см']]:row1b;
 const figures=e('div',{},e('figure',{style:'margin:0;'},e('figcaption',{},'а)'),table(e,['A','w','t'],a,done?'12 шт./день':'? шт./день','Работа, производительность, время')),
  e('figure',{style:'margin:0;'},e('figcaption',{},'б)'),table(e,['S','a','b'],b,done?'12 см':'? см','Площадь, длина, ширина')));
 return done?figures:flex(e,figures,formulaArt(e));
}
function tailorTable(e,done){
 const solved=[['I','56 к.','4 дня'],['II','98 к.','7 дней'],['II − I','42 к.','3 дня'],['III','280 к.','20 дней']];
 const t=table(e,['A','w','t'],done?solved:row2,done?'14 к./день':'? к./день','Работа портнихи за разные сроки');
 return done?t:flex(e,t,sewingArt(e));
}
const workA=['720 : 90 = 8','6 × 8 = 48','48 : 4 = 12','12 + 28 = 40','560 : 8 = 70','900 : 50 = 18','18 × 3 = 54','40 : 5 = 8','70 − 54 = 16','16 + 8 = 24'];
const workB=['45 : 9 = 5','5 × 6 = 30','30 − 23 = 7','320 : 80 = 4','51 : 17 = 3','7 × 7 = 49','84 : 4 = 21','13 × 3 = 39','49 + 21 = 70','70 − 39 = 31'];
export const verificationPart3_61={multipliers,productValues:multipliers.map(([a,b])=>a*b),row1a,row1b,row2,tailor:[14,56,98,280],equations:[12,24],program:[24,31]};
export const pagePart3_61={title:'Решение задач',lesson:27,first:1,tasks:[
 {prompt:'По двум таблицам составь задачи и реши их. Сравни способы решения. Придумай и реши ещё две задачи с такой же схемой: на движение и на стоимость.',items:[],illustration:e=>firstTables(e,false),workedIllustration:e=>firstTables(e,true),
  work:['96 : 8 = 12','60 : 12 = 5'],
  steps:['а) За 8 дней мастерская изготовила 96 деталей. Сколько дней уйдёт на 60 деталей с той же производительностью? Сначала находим 12 деталей в день, затем 5 дней.','б) У первого прямоугольника площадь 96 см², ширина 8 см; у второго площадь 60 см². Длины одинаковые. Получаем длину 12 см и ширину второго прямоугольника 5 см.','Задача на движение: велосипедист проехал 96 км за 8 ч. За сколько часов с той же скоростью он проедет 60 км? Скорость 12 км/ч, время 5 ч.','Задача на стоимость: восемь одинаковых тетрадей стоят 96 р. Сколько таких тетрадей можно купить за 60 р.? Цена 12 р., можно купить 5 тетрадей.','Во всех четырёх случаях делают два деления: сначала находят общую величину, затем используют её во второй строке.']},
 {prompt:'Портниха за 4 дня сшила на 42 комплекта белья меньше, чем за 7 дней. Сколько комплектов она шила в день? Сколько сошьёт за 20 дней при том же темпе?',items:[],illustration:e=>tailorTable(e,false),workedIllustration:e=>tailorTable(e,true),
  work:['7 − 4 = 3 (дня)','42 : 3 = 14 (комплектов в день)','14 × 20 = 280 (комплектов)','14 × 4 = 56 (комплектов)','14 × 7 = 98 (комплектов)','98 − 56 = 42 (комплекта)'],
  steps:['Дополнительные 42 комплекта относятся к трём дополнительным дням. Значит, каждый день портниха шьёт 14 комплектов; за двадцать дней — 280.']},
 {prompt:'Запиши уравнение для каждого задуманного числа и реши его.',items:[
  'а) К числу прибавили 19, умножили результат на 5 и вычли 16. Получили 139. Какое число задумали?','б) Задуманное число вычли из 480. Разность разделили на 6, а затем прибавили 89. Получили 165. Какое число задумали?'],
  work:['139 + 16 = 155','155 : 5 = 31','31 − 19 = 12','165 − 89 = 76','76 × 6 = 456','480 − 456 = 24'],
  steps:['а) (x + 19) × 5 − 16 = 139. Идём от последнего действия к первому. Ответ: 12. Проверка: (12 + 19) × 5 − 16 = 139.','б) (480 − x) : 6 + 89 = 165. Получаем разность 456, затем вычитаем её из 480. Ответ: 24. Проверка: (480 − 24) : 6 + 89 = 165.']},
 {prompt:'Пронумеруй действия, затем вычисли значения двух выражений.',items:['а) 560 : (720 : 90) − 900 : 50 × 3 + (6 × 8 : 4 + 28) : 5','б) 7 × (45 : 9 × 6 − 23) + 84 : (320 : 80) − 13 × (51 : 17)'],illustration:books,
  work:[...workA,...workB],steps:['Сначала вычисляем скобки в порядке, показанном в записи, потом умножения и деления в каждой части. Снаружи остаются а) 70 − 54 + 8 и б) 49 + 21 − 39. Ответы: 24 и 31.']},
 {prompt:'Найди значения шести произведений.',items:multipliers.map(([a,b],i)=>[...'абвгде'][i]+') '+fmt(a)+' × '+fmt(b)),
  work:multipliers.map(([a,b])=>fmt(a)+' × '+fmt(b)+' = '+fmt(a*b)),steps:['При умножении круглых чисел считаем без конечных нулей и возвращаем общее число убранных нулей. Ноль внутри числа не убираем: он обозначает место разряда.']}
]};
