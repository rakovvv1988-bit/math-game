const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const pic=(w,h,alt,art)=>({width:w,height:h,alt,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="#f3f5ef"/>'+art+'</svg>')});
const img=(e,v)=>e('img',{...v,style:'display:block;max-width:100%;height:auto'});
const vector=(b,i=1)=>'<g transform="translate('+b+' '+i+')"><path d="M2 25h60l-3-9-13-3-10-10H21L9 16H2Z" fill="#d9aa63" stroke="#79908a" stroke-width="1.5"/><path d="M20 5h14l8 9H13Z" fill="#bddbe1"/><circle cx="13" cy="25" r="5" fill="#506c75"/><circle cx="51" cy="25" r="5" fill="#506c75"/></g>';
const factory=pic(205,109,'Декоративная иллюстрация к задаче: завод и автомобили.',
 '<path d="M9 85V42l18 11V42l18 11V42l19 11v32Z" fill="#cfa885" stroke="#7d9183" stroke-width="1.8"/><rect x="14" y="15" width="12" height="32" fill="#ac806c"/><path d="M22 18Q25 6 46 12M25 25q9-9 24-3" stroke="#bfcbd1" fill="none" stroke-width="3"/><g fill="#c6d9df"><rect x="15" y="62" width="10" height="10"/><rect x="30" y="62" width="10" height="10"/><rect x="45" y="62" width="10" height="10"/></g>'+vector(73,62)+vector(130,56));
const bird=pic(230,110,'Небольшой рисунок птицы с раскрытыми крыльями; название предстоит расшифровать.',
 '<path d="M8 37q40 10 69 2l27 10 13-9 9 2 11 8 18-11q28 5 64-9l-32 25-30 10-17-2-12 9 9 10-25-3-18 6 3-16-16-5-21-1-26-10Z" fill="#8a6c58" stroke="#654c4a" stroke-width="2"/><path d="M120 45q8-11 20-9l7 6-7 6h-13z" fill="#c29b62"/><circle cx="139" cy="41" r="1.7" fill="#273c41"/><path d="M6 97L50 71l23 13 27-16 31 16 28-14 65 27Z" fill="#b9c9b9"/>');
const products=[['а',752,128],['б',246,496],['в',405,527],['г',906,358],['д',1029,374],['е',8503,982],['ж',5007,716],['з',30209,245]];
const cipher=[['Р',706,329],['Е',364,214],['К',569,456],['У',508,652],['Т',47045,84],['Б',2580,27]];
const ordered=[...cipher].sort((a,b)=>a[1]*a[2]-b[1]*b[2]);
const sums=([,a,b])=>fmt(a)+' · '+fmt(b)+' = '+fmt(a*b);
const wide='display:flex;flex-wrap:wrap;gap:.45rem;align-items:center;';
const stack=(e,b)=>{
 const a=485,mult=String(b).split('').reverse().map(Number), digits=Math.max(String(a*b).length,6);
 const row=(n,places,sym,border='')=>e('div',{style:'display:grid;grid-template-columns:repeat('+(digits+1)+',1.22em);text-align:center;line-height:1.55;'+border},
  e('span',{},sym),...[...((String(n)+' '.repeat(places)).padStart(digits,' '))].map(s=>e('span',{},s===' '?' ':s)));
 return e('div',{'aria-label':'Дан столбик 485 на '+b+' с вычисленными промежуточными произведениями',style:'font-variant-numeric:tabular-nums;font-family:ui-monospace,monospace;padding:.33rem;'},
  row(a,0,''),row(b,0,'×'),...mult.map((d,i)=>row(a*d,i,i===1?'+':'',i?'':'border-top:1px solid currentColor;')),row(a*b,0,'','border-top:1px solid currentColor;'));
};
const model=e=>e('div',{style:wide},stack(e,365),stack(e,366),img(e,factory));
const cards=e=>e('div',{style:wide},e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:.3rem;flex:1 1 270px;'},...cipher.map(([l,a,b])=>e('div',{style:'border:1px solid currentColor;border-radius:.32rem;padding:.3rem .45rem;'},e('strong',{style:'margin-right:.5rem'},l),fmt(a)+' · '+fmt(b)))),img(e,bird));
const blitz=['n : (n − 3)','b + b : 5','4y − 2x км','c − 6d груш','k : 3 · 8 руб.'];
const blanks=(e,answers=false)=>e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:.25rem;'},...['а','б','в','г','д'].map((l,i)=>e('div',{style:'border:1px dashed #aa8d48;border-radius:4px;padding:.3rem .45rem;min-height:1.8rem;','aria-label':answers?undefined:'Место ответа '+l},l+') '+(answers?blitz[i]:' '))));
const species=e=>e('div',{style:wide},img(e,bird),e('p',{},'Беркут — крупный хищный орёл с золотистыми перьями на затылке. Он высматривает добычу, например зайцев, над открытыми местами. ',e('a',{href:'https://www.allaboutbirds.org/guide/Golden_Eagle/overview',rel:'noopener noreferrer'},'О беркуте: Корнеллская лаборатория орнитологии')));
export const verificationPart3_39={products,cipher,ordered,blitz};
export const pagePart3_39={title:'Умножение на трёхзначное число',lesson:18,first:3,tasks:[
 {prompt:'Завод каждый день выпускает 485 автомобилей. Прочитай две готовые записи умножения. На какие вопросы они отвечают? Определи без пересчёта произведений, на сколько второе больше первого.',
  items:[],illustration:model,work:['485 · 365 = 177 025','485 · 366 = 177 510','366 − 365 = 1','177 510 − 177 025 = 485','Ответ: за обычный год 177 025 машин, за високосный 177 510; разница 485 машин.'],
  steps:['Первый столбик даёт выпуск за 365 дней, второй — за 366. Во втором случае завод работает всего на один день больше. Разница равна выпуску за один день: 485 машин. Это видно без вычисления обоих произведений.']},
 {prompt:'Выполни восемь умножений на трёхзначное число.',items:products.map(([l,a,b])=>l+') '+fmt(a)+' · '+fmt(b)),
  work:products.map(row=>row[0]+') '+sums(row)),steps:['Умножай верхнее число сначала на единицы нижнего, затем на его десятки и сотни. Каждый новый ряд начинай под его разрядом: второй на клетку левее первого, третий ещё на клетку левее. Сложи три промежуточных результата.']},
 {prompt:'Посчитай значения на карточках. Прочитай буквы в порядке возрастания ответов и узнай, кто зашифрован. Найди сведения о нём в энциклопедии или Интернете.',
  items:[],illustration:cards,workedIllustration:species,
  work:[...cipher.map(sums),ordered.map(([l,a,b])=>fmt(a*b)+' — '+l).join('; '),'Ответ: БЕРКУТ.'],
  steps:['Сначала вычисли в столбик все шесть произведений. Сравни результаты начиная со старших разрядов. Буква самой маленькой величины стоит первой, самой большой — последней.']},
 {prompt:'Реши оба уравнения, затем проверь ответы подстановкой.',items:['а) 62 − (116 + x) : 5 = 34','б) 540 : (y · 3 − 60) = 6'],
  work:['62 − 34 = 28','28 · 5 = 140','140 − 116 = 24','540 : 6 = 90','90 + 60 = 150','150 : 3 = 50','Ответы: x = 24; y = 50.'],
  steps:['а) Сначала найди вычитаемое (116 + x) : 5, затем делимое 116 + x и неизвестное слагаемое. Проверка: 62 − (116 + 24) : 5 = 62 − 28 = 34.','б) Найди делитель y · 3 − 60, затем уменьшаемое y · 3 и неизвестный множитель. Проверка: 540 : (50 · 3 − 60) = 540 : 90 = 6.']},
 {prompt:'Блицтурнир. Для каждой ситуации запиши выражение с буквами.',
  items:['а) Олег съел n пирожков, Саша — на 3 меньше. Во сколько раз меньше пирожков съел Саша?','б) У Маши b марок, а у Гены в 5 раз меньше. Сколько марок у них вместе?','в) Аня шла 2 ч со скоростью x км/ч, Полина — 4 ч со скоростью y км/ч. На сколько дальше ушла Полина?','г) В вазе было c груш. Шесть раз взяли по d груш. Сколько осталось?','д) Три одинаковые конфеты стоят k рублей. Сколько стоят восемь таких конфет?'],
  illustration:e=>blanks(e),workedIllustration:e=>blanks(e,true),
  work:['а) n : (n − 3), если n > 3.','б) b + b : 5 марок.','в) 4y − 2x км.','г) c − 6d груш.','д) k : 3 · 8 рублей.'],
  steps:['а) Саша съел n − 3. Чтобы узнать, во сколько раз, раздели число пирожков Олега на число пирожков Саши; на ноль не делим.','б) Генино число марок найди делением, затем прибавь Машино.','в) Для каждой девочки умножь скорость на время. Из пути Полины вычти путь Ани.','г) Всего взяли 6d. Вычти это количество из того, что было.','д) Раздели цену трёх конфет на 3, чтобы узнать цену одной. Умножь эту цену на 8.']}
]};
