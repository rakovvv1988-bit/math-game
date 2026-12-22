const ink='#29425b',blue='#36738a';
const text=(x,y,n,s=14,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-family="system-ui,sans-serif" font-size="'+s+'">'+n+'</text>';
const svg=(w,h,alt,content)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="#faf7ef"/>'+content+'</svg>'),alt,width:w,height:h});
const tick=i=>24+59*i;
const rayContent=(steps)=>'<path d="M24 49h323m0 0-9-5m9 5-9 5" stroke="'+blue+'" stroke-width="1.7" fill="none"/>'+
 Array.from({length:6},(_,i)=>'<path d="M'+tick(i)+' 45v9" stroke="'+ink+'" stroke-width="1.3"/>'+text(tick(i),70,45*i)).join('')+
 Array.from({length:steps},(_,i)=>'<path d="M'+tick(i)+' 49q29.5-20 59 0" fill="none" stroke="#ad7159" stroke-width="1.5"/>').join('')+
 '<path d="M24 29h59m0 0-7-4m7 4-7 4" stroke="'+blue+'" stroke-width="1.3" fill="none"/>'+text(53,21,'45 км/ч',12,blue);
const blankRay=svg(366,85,'Числовой луч с отметками 0, 45, 90, 135, 180, 225. По образцу два одинаковых шага от нуля, скорость 45 км/ч.',rayContent(2));
const fullRay=svg(366,85,'Четыре одинаковых шага по 45 км до отметки 180 км.',rayContent(4));
export const part3Page05Artwork={p3p05ray:blankRay};
const cell='border:1px solid #8da7a9;padding:.35rem .45rem;text-align:center';
const table=(e,filled)=>e('table',{style:'max-width:100%;border-collapse:collapse;line-height:1.35','aria-label':filled?'Заполненная таблица движения аэросаней':'Таблица движения аэросаней с пропусками'},
 e('thead',{},e('tr',{},...['Время t, ч','1','2','3','4','t'].map(s=>e('th',{scope:'col',style:cell},s)))),
 e('tbody',{},e('tr',{},e('th',{scope:'row',style:cell},'Путь s, км'),...(filled?['45','90','135','180','45 · t']:['□','□','□','□','□']).map(s=>e('td',{style:cell},s)))));
const img=(e,p)=>e('img',{...p,style:'display:block;max-width:100%;height:auto;margin:.4rem 0'});
const t2=(e,filled)=>e('div',{},img(e,filled?fullRay:blankRay),
 ...(filled?[]:[e('p',{},'Сколько километров проедут аэросани за 1 ч, 2 ч, 3 ч, 4 ч и за t часов? Заполни таблицу в тетради. Напиши формулу, которая связывает путь s и время t.')]),
 table(e,filled),e('p',{},filled?'v = 45 км/ч; s = 45 · t.':'v = 45 км/ч; s = … · t.'));
const ruleContent=e=>e('div',{style:'margin-top:.65em'},e('p',{},e('strong',{},'s = v · t. '),'Путь равен скорости, умноженной на время.'),
 e('p',{},'По правилу поиска неизвестного множителя получаются две обратные формулы:'),
 e('ul',{},e('li',{},e('strong',{},'v = s : t. '),'Скорость равна пути, делённому на время.'),e('li',{},e('strong',{},'t = s : v. '),'Время равно пути, делённому на скорость.')),
 e('p',{},'Буквы s, v и t пишут строчными, чтобы не путать s с площадью S и v с объёмом V.'));
export const part3Page05={title:'Формула пути',lesson:2,first:1,ruleAfter:3,footnote:'Пропуски в заданиях учебника заполняй в тетради.',
 rule:'Буквой v обозначим скорость, t — время движения, s — пройденный путь. При постоянной скорости эти три величины связаны формулой пути.',
 ruleIllustration:ruleContent,tasks:[
 {prompt:'Прочитай четыре формулы, объясни их смысл и вспомни другие формулы. Для чего нужны формулы и как их получают?',items:['S = a · b','P = (a + b) · 2','V = a · b · c','a = b · c + r'],work:['Одна и та же буква может обозначать разную величину в разных задачах. Начни с того, что описывает каждая формула.'],steps:['S = a · b: площадь прямоугольника — произведение его сторон.','P = (a + b) · 2: периметр прямоугольника — удвоенная сумма длины и ширины.','V = a · b · c: объём прямоугольного параллелепипеда — произведение длины, ширины и высоты.','a = b · c + r: при делении с остатком делимое равно произведению делителя и частного, к которому прибавили остаток.','Ещё пример: P = a · 4 для периметра квадрата. Формулу получают, когда устанавливают общую связь между величинами, а потом используют для вычислений.']},
 {prompt:'Скорость аэросаней 45 км/ч. Начерти числовой луч по образцу и покажи движение саней.',items:[],illustration:e=>t2(e,false),workedIllustration:e=>t2(e,true),work:['Каждый час добавляется ещё один отрезок длиной 45 км. Чтобы найти путь, умножь 45 на число часов.'],steps:['1 ч: 45 · 1 = 45 км.','2 ч: 45 · 2 = 90 км.','3 ч: 45 · 3 = 135 км.','4 ч: 45 · 4 = 180 км.','За t часов пройдено s = 45 · t километров.']},
 {prompt:'Разбери предыдущую задачу и установи, как найти пройденный путь s, если объект двигался со скоростью v в течение t единиц времени.',items:[],work:['За одну единицу времени путь равен v. При постоянной скорости за каждую следующую единицу прибавляется столько же.'],steps:['За 1 единицу времени — v, за 2 — v · 2, за 3 — v · 3.','За t единиц времени путь s = v · t. Помни о согласованных единицах: например, при км/ч время в часах, а путь в километрах.']}
]};
