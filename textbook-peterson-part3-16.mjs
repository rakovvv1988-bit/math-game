const art=(e,W,H,content,alt)=>{
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="11" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
};
const pencil=e=>art(e,147,35,'<path d="M7 6H103v23H7z" fill="#ece6d6" stroke="#afa290"/><text x="15" y="22" fill="#64747b" font-size="12" font-family="sans-serif">1 · 2 · 3 · 4</text><path d="M77 18l7 7 11-13" fill="none" stroke="#9e6583" stroke-width="2.8"/><path d="M101 17l-13 1 11-5 37-8 3 9z" fill="#d58e8c" stroke="#a97073"/><path d="M88 18l9-4 1 4z" fill="#d5aa80"/>','Карандаш и четыре отмеченных шага алгоритма.');
const travel=e=>art(e,130,76,'<g stroke="#728f8e" stroke-width="1.25"><path d="M11 27q6-13 21-12l34 4 25-8 3 8-24 10-26-2-9 12H17z" fill="#dbba72"/><path d="M16 28q4-8 14-9l7 2-4 8z" fill="#b0d7df"/><path d="M40 17V8m-21 0h44M24 39l-2 5h23" fill="none" stroke-width="2"/><path d="M54 60l3-10 12-6 10-9h19l13 10 8 7v10H54z" fill="#d48b84"/><path d="M77 44l6-6h13l9 7z" fill="#b5dbe0"/><circle cx="71" cy="61" r="6" fill="#738893"/><circle cx="104" cy="61" r="6" fill="#738893"/></g>','Вертолёт и легковой автомобиль.');
const train=e=>art(e,130,76,'<g transform="translate(5 42) rotate(-13)" stroke="#859089" stroke-width="1.3"><path d="M0 24h113m-109 5h106" stroke="#aa9b76" stroke-width="2"/><path d="M3 19q8-11 13-13 14-9 30-10l26 2v22H3z" fill="#dfbc78"/><path d="M72 4h35v16H72z" fill="#9db896"/><path d="M22 4h21l-4 7H12zm27 0h14v7H47zm28 3h7v7h-7zm12 0h7v7h-7z" fill="#afd2dd"/><path d="M12 15h58m5 1h32" fill="none" stroke="#c4828a" stroke-width="2.8"/><circle cx="25" cy="22" r="3.5" fill="#748a91"/><circle cx="54" cy="22" r="3.5" fill="#748a91"/><circle cx="86" cy="22" r="3.5" fill="#748a91"/></g>','Поезд на рельсах.');
const camel=e=>{
 const shape='<path d="M1 22q3-5 7-5l7-1 6-12q4-3 7 3l2 5q5-6 10-1l6 7 5 1 5-9 4-6q5-3 8 1l4 4-7 3-6 12 0 15-3 8h-4l1-8-4-10h-8l-1 12 3 5h-5l-4-7-2-10H23l-2 12 2 5h-4l-3-7-1-8-7-3-6 1z" fill="#dcb477" stroke="#a38562" stroke-width="1.4"/><path d="M29 15h15l5 8-15 2-10-4z" fill="#ca929d"/><circle cx="65" cy="8" r="1.1" fill="#655c59"/>';
 return art(e,139,92,'<circle cx="114" cy="15" r="9" fill="#ecc773"/><path d="M5 77Q35 53 73 66t61-4v24H5z" fill="#edcf87"/><g transform="translate(56 27) scale(.93)">'+shape+'</g><g transform="translate(15 40) scale(.74)">'+shape+'</g><g transform="translate(80 49) scale(.61)">'+shape+'</g>','Караван верблюдов на песчаных холмах.');
};
const detail=[
 ['а) Вертолёт летит 840 км за 3 ч, а автомобиль преодолевает те же 840 км за 7 ч. Кто движется быстрее и на сколько отличается скорость?',travel],
 ['б) Поезд за 5 ч проходит 320 км. Сколько километров он проедет за 8 ч с той же скоростью?',train],
 ['в) В первый день караван верблюдов шёл 8 ч со скоростью 9 км/ч, во второй — 6 ч со скоростью 8 км/ч, в третий — 9 ч со скоростью 7 км/ч. Сколько километров караван прошёл за три дня?',camel]
];
const filled=[
 [['Вертолёт','840 км','280 км/ч','3 ч'],['Автомобиль','840 км','120 км/ч','7 ч']],
 [['I','320 км','64 км/ч','5 ч'],['II','512 км','64 км/ч','8 ч']],
 [['I','72 км','9 км/ч','8 ч'],['II','48 км','8 км/ч','6 ч'],['III','63 км','7 км/ч','9 ч']]
];
function renderTable(e,i,done){
 const handoff=i===0?'Больше на ? км/ч':i===1?'Одинаковая':null;
 const rowLabels=filled[i].map(r=>r[0]);
 const box='min-width:2.6em;padding:.22em .4em;text-align:center;border:1px solid #87978b;';
 const cell=(tag,v,more={})=>e(tag,{style:box+(tag==='th'?'font-weight:750;background:rgba(193,170,102,.20);':''),...more},v||'\u00a0');
 return e('div',{style:'max-width:100%;overflow-x:auto;'},e('table',{'aria-label':'Таблица '+(i+1)+(done?' с заполненными данными':' для заполнения'),style:'border-collapse:collapse;font-variant-numeric:tabular-nums;margin:.3rem auto;'},
  e('thead',{},e('tr',{},cell('th','',{scope:'col'}),...['s','v','t'].map(label=>cell('th',label,{scope:'col'})))),
  e('tbody',{},...rowLabels.map((label,j)=>e('tr',{},cell('th',label,{scope:'row'}),
   ...(done?filled[i][j].slice(1).map(v=>cell('td',v)):
    [cell('td',''),...(handoff?(j===0?[cell('td',handoff,{rowspan:'2'})]:[]):[cell('td','')]),cell('td','')]))))));
}
function tables(e,done){
 return e('div',{},...detail.map(([s,draw],i)=>e('div',{style:'margin:.4rem 0;'},
 ...(!done?[e('p',{},s)]:[e('strong',{},['а)','б)','в)'][i])]),
 e('div',{style:'display:flex;flex-wrap:wrap;gap:.45rem;align-items:center;justify-content:center;'},renderTable(e,i,done),...(!done?[draw(e)]:[])))));
}
const rule='Алгоритм решения задач с помощью таблиц.\n1. Прочитай условие и вопрос.\n2. Внеси в таблицу данные и отметь то, что ещё нужно узнать.\n3. Наметь, в каком порядке искать неизвестные величины.\n4. Реши задачу в выбранном порядке.';
export const verificationPart3_16={filled,answers:[160,512,183],equations:[60,180,5],ordered:[3896,32650,94517,302650,3002650],difference:2998754};
export const pagePart3_16={title:'Задачи на движение',lesson:7,first:3,rule,ruleAfter:0,ruleIllustration:pencil,tasks:[
 {prompt:'Перенеси три заготовки в тетрадь, внеси известные величины и реши задачи.',items:[],illustration:e=>tables(e,false),workedIllustration:e=>tables(e,true),
  work:['840 : 3 = 280 (км/ч)','840 : 7 = 120 (км/ч)','280 − 120 = 160 (км/ч)','320 : 5 = 64 (км/ч)','64 × 8 = 512 (км)','9 × 8 = 72 (км)','8 × 6 = 48 (км)','7 × 9 = 63 (км)','72 + 48 = 120 (км)','120 + 63 = 183 (км)'],
  steps:['а) Расстояние одинаковое. Делим его на время каждого участника и вычитаем скорости: вертолёт быстрее на 160 км/ч.','б) Сначала находим общую для двух строк скорость, затем умножаем её на 8 ч: 512 км.','в) Для каждого дня умножаем скорость на время. Складываем три расстояния: 183 км.']},
 {prompt:'Реши уравнения с пояснениями. Подставь ответы и проверь равенства.',items:['а) x × 7 − 80 = 340','б) (900 − y) : 9 = 80','в) (350 : y + 10) × 7 = 560'],
  work:['340 + 80 = 420','420 : 7 = 60','80 × 9 = 720','900 − 720 = 180','560 : 7 = 80','80 − 10 = 70','350 : 70 = 5'],
  steps:['а) Уменьшаемое x × 7 равно 420, поэтому x = 60. Проверка: 60 × 7 − 80 = 340.','б) Делимое 900 − y равно 720, поэтому y = 180. Проверка: (900 − 180) : 9 = 80.','в) Выражение в скобках равно 80, значит 350 : y = 70 и y = 5. Проверка: (350 : 5 + 10) × 7 = 560.']},
 {prompt:'Прочитай числа, расположи от меньшего к большему и вычти наименьшее из наибольшего.',items:['94 517; 3 896; 3 002 650; 302 650; 32 650'],
  work:['94 517 — девяносто четыре тысячи пятьсот семнадцать.','3 896 — три тысячи восемьсот девяносто шесть.','3 002 650 — три миллиона две тысячи шестьсот пятьдесят.','302 650 — триста две тысячи шестьсот пятьдесят.','32 650 — тридцать две тысячи шестьсот пятьдесят.','3 896 < 32 650 < 94 517 < 302 650 < 3 002 650.','3 002 650 − 3 896 = 2 998 754'],
  steps:['Сначала сравниваем количество цифр. Если цифр поровну, читаем разряды слева направо до первой различающейся цифры.'] }
]};
