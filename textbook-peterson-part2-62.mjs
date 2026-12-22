const masks=[
 {a:'37?52?4',b:'?42?63?',c:'12?09?76',minus:false},
 {a:'?86?6?45',b:'?529?4',c:'2?40?61?',minus:true}
];
const base=[[0,0],[46,0],[18,26],[34,33],[34,46],[0,46]];
const transforms=[[46,false],[-19,false],[180,false],[-112,false],[63,true],[0,false]];
const figPts=([degrees,flip])=>{
 const theta=degrees*Math.PI/180;
 const sin=Math.sin(theta),cos=Math.cos(theta);
 return base.map(([x0,y0])=>{const x=x0-23,y=(y0-23)*(flip?-1:1);return [x*cos-y*sin+40,x*sin+y*cos+38];});
};
function art(e,W,H,body,alt){
 const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf8ef"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(source),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
function oddFigures(e,solved=false){
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.22em;'},...transforms.map((s,i)=>e('figure',{style:'margin:0;text-align:center;'},
  art(e,80,74,'<polygon points="'+figPts(s).map(([x,y])=>x.toFixed(2)+','+y.toFixed(2)).join(' ')+'" fill="'+(solved&&i===4?'#e7b6ac':'#c3e3b1')+'" stroke="#56777b" stroke-width="1.5" stroke-linejoin="round"/>',
   solved&&i===4?'Фигура 5, зеркальное отражение.':'Многоугольник '+(i+1)+'.'),e('figcaption',{},String(i+1)))));
}
function rowBox(e,marker,s,width,style=''){
 return e('div',{style:'display:grid;grid-template-columns:repeat('+(width+1)+',1.09em);justify-content:end;align-items:center;text-align:center;'+style},
  ...[marker,...s.padStart(width,' ')].map(ch=>e('span',{style:'width:.96em;height:1.04em;justify-self:center;line-height:1.04;'+
   (ch==='?'?'border:1px solid #639caf;border-radius:.12em;box-sizing:border-box;':'')},ch==='?'||ch===' '?'':ch)));
}
const fill=e=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.55rem;margin:.5rem 0;'},...masks.map(({a,b,c,minus},i)=>{
 const w=c.length,access=s=>[...s].map(ch=>ch==='?'?'пропуск':ch).join(' ');
 return e('figure',{style:'margin:0;'},e('figcaption',{},['а','б'][i]+')'),
  e('div',{role:'img','aria-label':access(a)+(minus?' минус ':' плюс ')+access(b)+', равно '+access(c),style:'font-family:ui-monospace,monospace;font-variant-numeric:tabular-nums;padding:.38em;'},
   rowBox(e,' ',a,w),rowBox(e,minus?'−':'+',b,w),rowBox(e,' ',c,w,'border-top:1px solid currentColor;')));
}));
function transport(e){
 const plane='<g transform="translate(21 15)" stroke="#66839b" stroke-width="1.5"><path d="M5 26h25l11-19h12L45 26h25l10-8h8l-5 14-13 6H49l-3 15H35l-7-15H10z" fill="#b1d0e0"/><path d="M11 30h60" stroke="#ce8884"/></g>';
 const train='<g transform="translate(126 35)" stroke="#66839b" stroke-width="1.5"><rect x="7" y="12" width="38" height="22" rx="3" fill="#abcfb9"/><rect x="18" y="2" width="17" height="21" rx="3" fill="#b2cfe0"/><path d="M45 15h13v13h10v6H41z" fill="#d9aaa3"/><circle cx="19" cy="36" r="5" fill="#91a8ba"/><circle cx="48" cy="36" r="5" fill="#91a8ba"/></g>';
 const boat='<g transform="translate(222 23)" stroke="#66839b" stroke-width="1.5"><rect x="20" y="18" width="34" height="24" rx="3" fill="#f1deac"/><path d="M38 18V4h10v14M6 38h67l-12 15H19z" fill="#e1a6a6"/><path d="M3 60q10-6 20 0t20 0t20 0t18 0" fill="none" stroke="#87c7d7" stroke-width="2"/></g>';
 return art(e,319,105,plane+train+boat,'Самолёт, поезд и теплоход — герои трёх задач о времени.');
}
const theater=e=>art(e,170,104,'<g stroke="#9e6877" stroke-width="1.5"><path d="M13 18h144v10H13ZM16 25h34q1 23-22 60H16Zm138 0h-34q-1 23 22 60h12Z" fill="#dda3a7"/><path d="M25 29q3 19-4 43m18-47q-5 20-13 31m115-27q-3 19 4 43m-18-47q5 20 13 31" fill="none"/><path d="M16 85h138v9H16z" fill="#e4c384" stroke="#ad9368"/><rect x="75" y="49" width="21" height="30" rx="5" fill="#84b4c6" stroke="#5d8898"/><circle cx="85" cy="42" r="9" fill="#edc498"/></g>',
 'Театральная сцена с занавесом и актёром.');
const route=e=>e('ol',{style:'margin:.3rem 0;'},e('li',{},'09:15 — Ветрово, отправление.'),e('li',{},'13:35 — Макеевка, прибытие.'),e('li',{},'13:47 — Макеевка, после стоянки.'),e('li',{},'18:57 — Ветрово, возвращение.'));
export const verificationPart2_62={times:[17*60+55,12*60+38,18*60+57,19*60+30,2*60+5],compare:['>','<','<','>','<','>'],
 program:[42,736],operations:[5070,4902800,2222400,69030,27070200,7052],masks,solutions:[[3785244,8424632,12209876],[28656545,252934,28403611]],orientations:transforms};
export const pagePart2_62={title:'Часы',lesson:25,first:6,tasks:[
 {prompt:'Самолёт вылетел в 7 ч 35 мин утра. Полёт продлился 10 ч 20 мин. Во сколько самолёт прилетел?',items:[],
  work:['7 ч 35 мин + 10 ч 20 мин = 17 ч 55 мин.','Ответ: в 17:55.'],
  steps:['К времени вылета прибавь длительность полёта: 7 + 10 часов и 35 + 20 минут.']},
 {prompt:'Поезд отправился в 9 ч 18 мин утра и прибыл в 21 ч 56 мин. Сколько времени заняла поездка?',items:[],
  work:['21 ч 56 мин − 9 ч 18 мин = 12 ч 38 мин.','Ответ: 12 ч 38 мин.'],
  steps:['Из времени прибытия вычти время отправления. Отдельно получаются 12 часов и 38 минут.']},
 {prompt:'Теплоход вышел из Ветрово в 9 ч 15 мин утра. До пристани Макеевка он шёл 4 ч 20 мин, стоял там 12 мин, а назад шёл 5 ч 10 мин. Во сколько он вернулся в Ветрово?',items:[],illustration:transport,workedIllustration:route,
  work:['9 ч 15 мин + 4 ч 20 мин = 13 ч 35 мин.','13 ч 35 мин + 12 мин = 13 ч 47 мин.','13 ч 47 мин + 5 ч 10 мин = 18 ч 57 мин.','Ответ: в 18:57.'],
  steps:['К времени отправления прибавь в порядке событий путь туда, остановку и обратный путь.']},
 {prompt:'Реши задачи о времени спектакля и сеанса.',items:[
  'а) Спектакль закончился в 9 ч 45 мин вечера. Он шёл 2 ч 15 мин. Во сколько начался спектакль?',
  'б) Киносеанс начался в 11 ч 35 мин и закончился в 13 ч 40 мин. Какова длительность сеанса?'],illustration:theater,
  work:['а) 9 ч 45 мин вечера = 21 ч 45 мин.','21 ч 45 мин − 2 ч 15 мин = 19 ч 30 мин.','Ответ: в 19:30, то есть в 7:30 вечера.',
   'б) 13 ч 40 мин − 11 ч 35 мин = 2 ч 5 мин.','Ответ: 2 ч 5 мин.'],
  steps:['В а) вычти длительность из времени окончания. В б) вычти время начала из времени окончания.']},
 {prompt:'Сравни времена. Вставь вместо клетки знак <, > или =.',items:['3 ч □ 48 мин','36 с □ 7 мин','1 ч 18 мин □ 118 мин','5 ч 6 мин □ 56 мин','2 мин 40 с □ 200 с','4 мин 5 с □ 45 с'],
  work:['3 ч = 180 мин > 48 мин.','36 с < 420 с = 7 мин.','1 ч 18 мин = 78 мин < 118 мин.','5 ч 6 мин = 306 мин > 56 мин.','2 мин 40 с = 160 с < 200 с.','4 мин 5 с = 245 с > 45 с.'],
  steps:['В одном часе 60 минут, в одной минуте 60 секунд. Прежде чем сравнивать, приведи обе записи к одной единице.']},
 {prompt:'Составь порядок действий и вычисли значения двух выражений.',items:['а) 9 · 4 : 1 + (70 − 8 · 8) · 1 − 0 : 35','б) 729 · (5 − 4) + (27 : 3 + 6) − 48 : (2 · 3)'],
  work:['а) В скобках начни с произведения:','8 × 8 = 64','70 − 64 = 6','9 × 4 = 36','36 : 1 = 36','6 × 1 = 6','0 : 35 = 0','36 + 6 = 42','42 − 0 = 42',
   'б) Сначала вычисления в скобках:','5 − 4 = 1','27 : 3 = 9','9 + 6 = 15','2 × 3 = 6','729 × 1 = 729','48 : 6 = 8','729 + 15 = 744','744 − 8 = 736'],
  steps:['Выполни вычисления в скобках, затем умножения и деления. В конце останутся сложение и вычитание, считай слева направо.']},
 {prompt:'Выполни вычисления.',items:['а) 4 563 000 : 900','б) 70 040 · 70','в) 18 520 : 5 · 600','г) 92 040 · 30 : 40','д) 300 · (100 000 − 9 766)','е) (556 262 + 7 898) : 80'],
  work:['а) 4 563 000 : 900 = 5 070','б) 70 040 × 70 = 4 902 800','в)','18 520 : 5 = 3 704','3 704 × 600 = 2 222 400','г)','92 040 × 30 = 2 761 200','2 761 200 : 40 = 69 030','д)','100 000 − 9 766 = 90 234','300 × 90 234 = 27 070 200','е)','556 262 + 7 898 = 564 160','564 160 : 80 = 7 052'],
  steps:['В а) сократи по два общих нуля: 45 630 : 9. Умножая круглые числа, сначала посчитай без конечных нулей, затем допиши их. При смешанных умножении и делении действуй слева направо, если скобки не указывают иначе.']},
 {prompt:'Вставь пропущенные цифры в оба столбика и проверь результаты на калькуляторе.',items:[],illustration:fill,
  work:['а) 3 785 244 + 8 424 632 = 12 209 876','б) 28 656 545 − 252 934 = 28 403 611'],
  steps:['Начинай с единиц. В а) из 4 и неизвестной цифры должна получиться последняя цифра 6, поэтому впиши 2. Продолжай по разрядам, учитывая переносы.','В б) последние цифры 5 и 4 дают 1, а в разряде десятков 4 минус неизвестное должно равняться 1. Впиши 3 и продолжай по разрядам, учитывая займы.']},
 {prompt:'Найди лишнюю фигуру и объясни, по какому признаку она отличается от остальных.',items:[],
  illustration:e=>oddFigures(e),workedIllustration:e=>oddFigures(e,true),
  work:['Лишняя фигура 5. Остальные можно получить поворотами одной фигуры. Чтобы получить пятую, нужно её зеркально отразить.'],
  steps:['Не сравнивай, куда обращён выступ: он поворачивается вместе с фигурой. Следи за порядком длинных и коротких сторон вдоль контура. При повороте порядок сохраняется, а у зеркального отражения идёт в обратную сторону.']}
 ]};
