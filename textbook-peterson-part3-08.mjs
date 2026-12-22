const art=(e,W,H,content,alt)=>{
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="12" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
};
const car=e=>art(e,110,66,'<g stroke="#a79564" stroke-width="1.55"><path d="M12 47q1-12 16-16l12-14 28-4 19 8 9 14 6 8-3 10H12z" fill="#ebcc73"/><path d="M38 31l9-13 19-2-2 15zM70 18l14 5 5 8H69z" fill="#afdae3"/><path d="M14 43l9-4 3 6-10 3z" fill="#f3edc1"/><circle cx="31" cy="51" r="8" fill="#788a94"/><circle cx="31" cy="51" r="3" fill="#e1e4d7"/><circle cx="83" cy="51" r="8" fill="#788a94"/><circle cx="83" cy="51" r="3" fill="#e1e4d7"/></g>','Жёлтый легковой автомобиль.');
const gaugeValues=[100,90,50];
const gaugeLabels=['Легковой автомобиль','Автобус','Грузовик'];
function point(v,r){
 const a=Math.PI*(1-v/160);
 return [(68+r*Math.cos(a)).toFixed(2),(65-r*Math.sin(a)).toFixed(2)];
}
function dials(e,worked){
 let arc='<path d="M11 65a57 57 0 0 1 114 0" fill="#f2f1e4" stroke="#718884" stroke-width="1.6"/>';
 for(let v=0;v<=160;v+=10){
  const [x,y]=point(v,55),[X,Y]=point(v,v%20===0?47:50);
  arc+='<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="#54717b" stroke-width="'+(v%20===0?1.45:.9)+'"/>';
  if(v%20===0){
   const [tx,ty]=point(v,40);
   arc+='<text x="'+tx+'" y="'+ty+'" dy=".32em" text-anchor="middle" fill="#506776" font-size="7.5" font-family="sans-serif">'+v+'</text>';
  }
 }
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;'},...gaugeValues.map((v,i)=>{
  const [x,y]=point(v,34),label=gaugeLabels[i];
  return e('figure',{style:'margin:0;text-align:center;'},art(e,136,77,arc+'<text x="68" y="46" text-anchor="middle" fill="#506776" font-family="sans-serif" font-size="8">км/ч</text><path d="M68 65L'+x+' '+y+'" stroke="#855d79" stroke-width="2.4" stroke-linecap="round"/><circle cx="68" cy="65" r="3" fill="#855d79"/>',worked?label+': '+v+' км/ч.':label+': шкала спидометра от 0 до 160 километров в час.'),
    e('figcaption',{},label+(worked?' — '+v+' км/ч':'')));
 }));
}
const gooseArt=e=>{
 const goose='<path d="M1 22q8-2 15-1l6-15q2-6 7-5l7 3-7 4-2 14q5 3 4 7-10 7-25 1l-5-3 8-2z" fill="#e1e9e3" stroke="#769aa0" stroke-width="1.05"/><path d="M12 22L5 7q-2-4 1-4l14 10 5 10q-8 7-13-1z" fill="#a5c9c4" stroke="#769aa0" stroke-width="1.05"/><path d="M29 4h6l6 3-9 1z" fill="#dbb36d"/><circle cx="29" cy="4" r="1" fill="#536976"/>';
 const land=[[15,35,.75],[53,15,.58],[93,24,.82],[29,82,.6],[70,72,.72],[105,58,.65]];
 return art(e,149,116,'<g fill="#e3eeea" stroke="#a2c2bf"><path d="M5 22q0-5 5-6 1-6 6-6 4 0 6 6 7-4 11 2 5 0 5 4-16 5-33 0zM105 99q0-5 7-6 4-7 10-1 5-3 9 2 6 0 7 6-19 4-33-1z"/></g>'+land.map(([x,y,s],i)=>'<g transform="translate('+x+' '+y+') scale('+s+')'+(i%3===2?' translate(41 0) scale(-1 1)':'')+'">'+goose+'</g>').join(''),'Несколько гусей в полёте; декоративный рисунок не показывает размер стаи из задачи.');
};
const vennRegions=[['5','□'],['d','△'],['3','7','n']];
function venn(e){
 const svg='<ellipse cx="70" cy="60" rx="60" ry="43" fill="#dcebe0" stroke="#6e9184" stroke-width="1.65"/><ellipse cx="153" cy="60" rx="72" ry="49" fill="#efe1e5" fill-opacity=".72" stroke="#a37b91" stroke-width="1.65"/>'+
 '<g font-family="sans-serif" font-size="13" fill="#4a6971"><text x="14" y="21">A</text><text x="202" y="17">B</text><text x="43" y="43">5</text><text x="94" y="50" font-style="italic">d</text><text x="154" y="39">3</text><text x="188" y="67">7</text><text x="143" y="88" font-style="italic">n</text></g>'+
 '<g fill="#5b7680"><circle cx="38" cy="46" r="1.7"/><circle cx="37" cy="77" r="1.7"/><circle cx="89" cy="53" r="1.7"/><circle cx="89" cy="77" r="1.7"/><circle cx="150" cy="42" r="1.7"/><circle cx="183" cy="70" r="1.7"/><circle cx="139" cy="91" r="1.7"/></g><g stroke="#547d79" stroke-width="1.35" fill="none"><rect x="44" y="73" width="12" height="12"/><path d="M94 82l7-12 7 12z"/></g>';
 return e('div',{style:'display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.45rem;'},
 art(e,236,117,svg,'Диаграмма двух пересекающихся овалов A и B. Слева от общей части 5 и квадрат; в области наложения d и треугольник; справа 3, 7 и n.'),gooseArt(e));
}
const dividers=[1,2,3,4,6,12];
const timeTerms=[
 ['5 ч 6 мин','56 мин',306,56],['9 мин 20 с','560 с',560,560],['1 сут 15 ч','115 ч',39,115],
 ['108 мин','1 ч 8 мин',108,68],['734 с','7 мин 34 с',734,454],['206 ч','2 сут 6 ч',206,54]
];
const compare=(l,r)=>l>r?'>':l<r?'<':'=';
const timeOps=['5 × 60 = 300','300 + 6 = 306','9 × 60 = 540','540 + 20 = 560','24 + 15 = 39','60 + 8 = 68','7 × 60 = 420','420 + 34 = 454','2 × 24 = 48','48 + 6 = 54'];
export const verificationPart3_08={gaugeValues,gaugeLabels,dividers,vennRegions,timeTerms,program:[7,34],equations:[6,8],geese:8};
export const pagePart3_08={title:'Решение задач',lesson:3,first:5,tasks:[
 {prompt:'Запиши порядок действий для каждого выражения и вычисли его значение.',items:['а) 50 − (600 × 3) : (4 × 25) − 5 × (40 − 7 × 5)','б) (80 × 8 + 420 : 7) : 100 + (140 : 20 + 38 : 19) × 3'],illustration:car,
  work:['600 × 3 = 1 800','4 × 25 = 100','1 800 : 100 = 18','7 × 5 = 35','40 − 35 = 5','5 × 5 = 25','50 − 18 = 32','32 − 25 = 7','80 × 8 = 640','420 : 7 = 60','640 + 60 = 700','700 : 100 = 7','140 : 20 = 7','38 : 19 = 2','7 + 2 = 9','9 × 3 = 27','7 + 27 = 34'],
  steps:['а) Находим частное из первых двух скобок и произведение с третьей скобкой. Затем вычитаем их из 50 по порядку. Ответ: 7.','б) Считаем левую сумму в скобках и делим её на 100. Правую сумму в скобках умножаем на 3. Складываем два результата: 34.']},
 {prompt:'Считай показание каждого спидометра и запиши скорости трёх машин.',items:[],illustration:e=>dials(e,false),workedIllustration:e=>dials(e,true),
  work:gaugeValues.map((v,i)=>gaugeLabels[i]+' — '+v+' км/ч.'),steps:['Между двумя подписанными делениями по 20 км/ч есть одна промежуточная риска. Поэтому соседние риски отличаются на 10 км/ч.']},
 {prompt:'Придумай и реши свою задачу, где известны расстояние и время, а требуется найти скорость.',items:[],
  work:['Пример: автобус проехал 144 км за 3 часа. Какова его скорость?','144 : 3 = 48 (км/ч)'],steps:['Ответ для этого примера: 48 км/ч. Можно выбрать другой сюжет и другие числа. Чтобы найти скорость, делим путь на время.']},
 {prompt:'Поставь нужный знак сравнения. Если единицы разные, сначала переведи величины в одни и те же единицы.',items:timeTerms.map(([a,b])=>a+' □ '+b),
  work:[...timeOps,...timeTerms.map(([a,b,l,r])=>a+' '+compare(l,r)+' '+b)],steps:['В часе 60 минут, в минуте 60 секунд, в сутках 24 часа. Сравниваем только после перевода. Например, 9 мин 20 с дают ровно 560 с.']},
 {prompt:'Реши оба уравнения, поясняя шаги. Подставь ответы и проверь равенства.',items:['а) (780 − m × 60) : 6 = 70','б) 640 : (x × 9 + 8) = 8'],
  work:['70 × 6 = 420','780 − 420 = 360','360 : 60 = 6','640 : 8 = 80','80 − 8 = 72','72 : 9 = 8'],
  steps:['а) Делимое равно 420, значит вычитаемое m × 60 равно 360 и m = 6. Проверка: (780 − 6 × 60) : 6 = 70.','б) Делитель равен 80. Тогда x × 9 = 72 и x = 8. Проверка: 640 : (8 × 9 + 8) = 8.']},
 {prompt:'Запиши множество делителей 12 и множество чисел, кратных 12.',items:[],
  work:['Делители: {1; 2; 3; 4; 6; 12}.','Положительные кратные: {12; 24; 36; 48; 60; …}.'],
  steps:['Для делителей подбираем пары 1 × 12, 2 × 6 и 3 × 4. Положительные кратные получаем, умножая 12 на 1, 2, 3 и так далее, поэтому список не заканчивается. Если рассматривают и ноль, он тоже кратен 12: 12 × 0 = 0.']},
 {prompt:'Посмотри на диаграмму Эйлера — Венна. Запиши множества A и B в фигурных скобках, затем найди их пересечение и объединение.',items:[],illustration:venn,
  work:['A = {5; □; d; △}.','B = {d; △; 3; 7; n}.','A ∩ B = {d; △}.','A ∪ B = {5; □; d; △; 3; 7; n}.'],
  steps:['В пересечение берём только элементы из общей части двух овалов. В объединение берём элементы обоих овалов, каждый ровно один раз.']},
 {prompt:'Гусак встретил летящую стаю и принял её за двадцать гусей. Ему объяснили: если удвоить число гусей в стае, прибавить ещё трёх и самого гусака, то как раз будет двадцать. Сколько гусей летело в стае?',items:[],
  work:['3 + 1 = 4 (гуся)','20 − 4 = 16 (гусей)','16 : 2 = 8 (гусей)'],steps:['Сначала убираем из 20 трёх добавленных гусей и встречного гусака. Полученное число вдвое больше размера исходной стаи. Проверка: два раза по 8, ещё 3 и ещё 1 дают 20.']}
]};
