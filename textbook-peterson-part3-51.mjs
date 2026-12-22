const source='https://www.tcd.ie/trinitywriters/writers/jonathan-swift/';
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const cards=[['И',340,750],['С',5970,500],['Ф',408,509],['В',782,608],['Т',239,694]];
const sorted=cards.map(([l,a,b])=>[l,a*b]).sort((a,b)=>b[1]-a[1]);
const dataConversion=[
 ['7 м 85 см',785,412,'см','3 234 м 20 см'],
 ['4 см² 6 мм²',406,503,'мм²','2 042 см² 18 мм²'],
 ['6 дм³ 94 см³',6094,904,'см³','5 508 дм³ 976 см³'],
 ['3 кг 68 г',3068,706,'г','2 166 кг 8 г'],
 ['8 мин 24 с',504,375,'с','52 ч 30 мин'],
 ['1 ч 15 мин',75,576,'мин','720 ч, то есть 30 сут']
];
const tags=[...'абвгде'];
const flex=(e,...children)=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem;'},...children);
function art(e,W,H,content,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const gulliver=e=>{
 const ship='<path d="M2 23h39l-7 9H9z" fill="#b68e74" stroke="#95816c"/><path d="M21 25V2" stroke="#829b97"/><path d="M20 5L7 21h13zm3 2 11 14H23z" fill="#f3e7cb" stroke="#b09b7f"/><path d="M21 1l8 3-8 2" fill="#ce95a6"/>';
 return art(e,149,102,'<path d="M3 63q12-8 27 0t27 0 27 0 27 0 34 0v34H3z" fill="#b5d8df"/><path d="M8 80q12-5 24 0t24 0 24 0 24 0 24 0m-113 9q13-5 27 0t27 0 27 0" fill="none" stroke="#8eb8c9"/><g transform="translate(9 52) scale(.8)">'+ship+'</g><g transform="translate(34 34) scale(.69)">'+ship+'</g><g transform="translate(55 47) scale(.58)">'+ship+'</g><g stroke="#a88678" stroke-width="1.25"><path d="M89 87l5-23 23 0 9 23-10 5-10-13-6 15z" fill="#c989a0"/><path d="M88 66q0-24 13-27 21-4 30 18l-11 5-5-7 4 15z" fill="#dfc077"/><circle cx="105" cy="33" r="13" fill="#edc199"/><path d="M87 31l4-7h9l2-14 16 1 4 15 10 2-1 5z" fill="#be8b9f"/><path d="M98 41l15 4-5 13-11-8z" fill="#ba879f"/><circle cx="103" cy="33" r="1" fill="#615b5b"/></g>','Гулливер стоит в воде рядом с маленькими парусниками.');
};
const aquarium=e=>art(e,120,77,'<g stroke="#738e96" stroke-width="1.15"><circle cx="63" cy="21" r="14" fill="#edc199"/><path d="M46 23q-2-17 18-17l14 7 3 12-10-4-7-8-7 11z" fill="#c8927b"/><rect x="14" y="34" width="93" height="32" rx="3" fill="#d2e8ec"/><path d="M14 45q17-6 35 0t32 0 26 0v20H14z" fill="#acd2de"/><path d="M16 62h89v4H16z" fill="#e1c89b"/><path d="M42 53q6-7 13 0-5 7-13 0l-5 4v-8zM73 56q6-7 13 0-5 7-13 0l-5 4v-8z" fill="#d5aa86"/><circle cx="12" cy="48" r="5" fill="#edc199"/><circle cx="108" cy="48" r="5" fill="#edc199"/></g>','Ребёнок держит прямоугольный аквариум.');
function table(e,rows,alt){
 const common='border:1px solid #87978b;text-align:center;padding:.24em .37em;white-space:nowrap;'; 
 return e('div',{style:'max-width:100%;overflow-x:auto;'},e('table',{'aria-label':alt,style:'border-collapse:collapse;font-variant-numeric:tabular-nums;margin:.3rem auto;'},
  e('tbody',{},...rows.map(([label,...row])=>e('tr',{},e('th',{scope:'row',style:common+'background:rgba(193,170,102,.20);'},label),...row.map(v=>e('td',{style:common+'min-width:1.55em;'},String(v))))))));
}
function cipherTiles(e){
 const grouped=[cards.slice(0,2),cards.slice(2,4),cards.slice(4)];
 const style='border:1px solid #87978b;text-align:center;padding:.22em .35em;white-space:nowrap;';
 const tile=([letter,a,b])=>e('tr',{},e('th',{scope:'row',style:style+'background:rgba(193,170,102,.20);'},letter),e('td',{style},fmt(a)+' × '+fmt(b)));
 return flex(e,...grouped.map(group=>e('table',{'aria-label':'Карточки шифра',style:'border-collapse:separate;border-spacing:0 .25em;align-self:flex-start;'},e('tbody',{},...group.map(tile)))));
}
const X=[1,2,3,4,5];
const twoTables=e=>flex(e,...[['а)',X.map(x=>3*x)],['б)',X.map(x=>x+4)]].map(([label,arr])=>e('figure',{style:'margin:0;'},e('figcaption',{},label),table(e,[['x',...X],['y',...arr]],'Значения x и y, '+label))));
const figurePaths=[
 '<circle cx="45" cy="45" r="32"/><path d="M13 45h64M45 13v64"/>',
 '<path d="M13 13h64L13 77h64zM32 13L58 77M58 13L32 77"/>',
 '<path d="M13 13h64v64H13zM13 45h64m-32-32v64"/>',
 '<path d="M45 13Q45 45 77 45Q45 45 45 77Q45 45 13 45Q45 45 45 13ZM45 13v64M13 45h64"/>',
 '<path d="M17 77L45 13l28 64zM17 77l42-32m14 32L31 45"/>',
 '<path d="M13 13h64a32 32 0 0 1-64 0zM13 77h64a32 32 0 0 0-64 0zM32 13l26 64M58 13L32 77"/>'
];
const labels=[...'ABCDEF'];
function figures(e,worked){
 return flex(e,...figurePaths.map((svg,i)=>e('figure',{style:'margin:0;text-align:center;'},e('figcaption',{},labels[i]),
  art(e,90,90,'<g stroke="#5d7782" stroke-width="1.35" fill="none" stroke-linejoin="round">'+svg+'</g>'+(worked?'<path d="M45 5v80'+(i===4?'':'M5 45h80')+'" stroke="#b37c9b" fill="none" stroke-width="1.5" stroke-dasharray="4 3"/>':''),'Фигура '+labels[i]+(worked?(i===4?': вертикальная ось симметрии.':': вертикальная и горизонтальная оси симметрии.') :'.')))));
}
export const verificationPart3_51={cards,sorted,source,dataConversion,answers:[334480,25003320,137775160],axes:[2,2,2,2,1,2]};
export const pagePart3_51={title:'Решение задач',lesson:23,first:6,tasks:[
 {prompt:'Вычисли произведения с карточек и расположи ответы от большего к меньшему. Прочитай получившуюся фамилию и узнай в энциклопедии или Интернете, кто это.',items:[],illustration:cipherTiles,
  workedIllustration:e=>e('p',{},e('a',{href:source,target:'_blank',rel:'noopener noreferrer'},'О Джонатане Свифте на сайте Тринити-колледжа')),
  work:[...cards.map(([_l,a,b])=>fmt(a)+' × '+fmt(b)+' = '+fmt(a*b)),...sorted.map(([l,n])=>fmt(n)+' → '+l),'СВИФТ'],
  steps:['Джонатан Свифт — писатель и сатирик, автор «Путешествий Гулливера». Книга впервые вышла в 1726 году.']},
 {prompt:'Посчитай три выражения. Сравни результаты и объясни, что изменилось из-за скобок.',items:['3 524 120 − 398 705 : 5 × 40','(3 524 120 − 398 705) : 5 × 40','(3 524 120 − 398 705 : 5) × 40'],illustration:gulliver,
  work:['398 705 : 5 = 79 741','79 741 × 40 = 3 189 640','3 524 120 − 3 189 640 = 334 480','3 524 120 − 398 705 = 3 125 415','3 125 415 : 5 = 625 083','625 083 × 40 = 25 003 320','398 705 : 5 = 79 741','3 524 120 − 79 741 = 3 444 379','3 444 379 × 40 = 137 775 160'],
  steps:['Без скобок вычитаем в самом конце. Во втором выражении вычитаем сразу. В третьем делим внутри скобок, вычитаем и только потом умножаем. Числа и знаки те же, но значения разные: 334 480 < 25 003 320 < 137 775 160.']},
 {prompt:'Выполни умножение составных величин.',items:dataConversion.map(([initial,_,n],i)=>tags[i]+') '+initial+' × '+n),
  work:dataConversion.flatMap(([initial,a,b,u,result])=>[initial+' = '+fmt(a)+' '+u,fmt(a)+' × '+b+' = '+fmt(a*b)+' ('+u+')',fmt(a*b)+' '+u+' = '+result]),
  steps:['Сначала переводим величину в меньшую единицу, затем умножаем. В 1 см² — 100 мм², а в 1 дм³ — 1 000 см³. Для времени используем 60 секунд в минуте, 60 минут в часе и 24 часа в сутках.']},
 {prompt:'Площадь нижней грани прямоугольного параллелепипеда 800 см², его объём 24 000 см³. Найди высоту.',items:[],
  work:['24 000 : 800 = 30 (см)'],steps:['Объём равен площади основания, умноженной на высоту. Поэтому делим объём на площадь основания. 30 см — это 3 дм.']},
 {prompt:'Для каждого случая запиши формулу объёма прямоугольного параллелепипеда.',items:['а) Длина 8, ширина 4, высота c.','б) Площадь основания 45, высота h.','в) Площадь основания S, высота h.'],illustration:aquarium,
  work:['а) V = 8 × 4 × c = 32 × c.','б) V = 45 × h.','в) V = S × h.'],steps:['Если площадь основания не дана, сначала умножаем длину на ширину. Затем в каждом случае умножаем площадь основания на высоту.']},
 {prompt:'Найди связь между x и y в каждой таблице и запиши формулу для y.',items:[],illustration:twoTables,
  work:['а) y = 3 × x.','б) y = x + 4.'],steps:['В первой таблице каждое нижнее число в три раза больше верхнего, во второй — на четыре больше него.']},
 {prompt:'У всех фигур, кроме одной, есть одинаковое свойство. Найди лишнюю фигуру и объясни своё решение.',items:[],illustration:e=>figures(e,false),workedIllustration:e=>figures(e,true),
  work:['Лишняя фигура E.'],steps:['У пяти фигур можно провести и вертикальную, и горизонтальную ось симметрии. У E есть только вертикальная: отражение в горизонтальной линии не совмещает фигуру с самой собой.']}
]};
