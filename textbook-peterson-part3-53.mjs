const line='#426e77';
const art=(w,h,alt,content)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="#faf7ef"/>'+content+'</svg>'),alt,width:w,height:h});
const hike=art(104,75,'Турист с рюкзаком.','<path d="M7 68q26-12 62-2t30-2" stroke="#8bac8f" stroke-width="3" fill="none"/><circle cx="57" cy="21" r="7" fill="#efc49a"/><path d="M49 18h16m-11 12-10 15 13 8m-11-8-13 18m23-10 14 9m-17-31 13 5 10-7m0 0 6 36" stroke="'+line+'" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="34" y="23" width="17" height="23" rx="6" fill="#bc8d67"/>');
const toys=art(103,73,'Две игрушки на столе мастеров.','<path d="M9 55h86M15 55v10m73-10v10" stroke="'+line+'" stroke-width="3"/><circle cx="34" cy="35" r="9" fill="#d5aa80"/><circle cx="27" cy="28" r="4" fill="#d5aa80"/><circle cx="40" cy="28" r="4" fill="#d5aa80"/><ellipse cx="34" cy="47" rx="12" ry="8" fill="#bc8d67"/><circle cx="70" cy="35" r="8" fill="#efc49a"/><path d="M59 33h22l-5-9H65zm3 12h16l4 10H59z" fill="#9abbb3"/>');
const balloons=art(102,74,'Воздушные шарики.','<path d="M22 30q-4 18 26 36m-5-34q-3 15 5 34m14-38q4 20-14 38m29-30q6 15-29 30" stroke="'+line+'" fill="none"/><ellipse cx="22" cy="23" rx="10" ry="13" fill="#df997d"/><ellipse cx="43" cy="25" rx="10" ry="13" fill="#e0be68"/><ellipse cx="62" cy="20" rx="10" ry="13" fill="#9ebfa0"/><ellipse cx="79" cy="27" rx="10" ry="13" fill="#9bbec3"/>');
const fabric=art(104,74,'Два отреза ткани и юбка.','<rect x="13" y="31" width="48" height="15" rx="7" fill="#b5d3c7"/><rect x="8" y="46" width="53" height="16" rx="7" fill="#dcc18a"/><ellipse cx="55" cy="38" rx="6" ry="5" fill="#91a9a0"/><ellipse cx="55" cy="54" rx="6" ry="5" fill="#b59868"/><path d="M67 25h19l10 34H58z" fill="#d69da4" stroke="'+line+'" stroke-width="1.5"/><path d="M73 33 67 57m13-24 6 24" stroke="#a56e83" fill="none"/>');
export const part3Page53Artwork={p3p53hike:hike,p3p53toys:toys,p3p53balloons:balloons,p3p53fabric:fabric};
const cell='border:1px solid #8da7a9;padding:.27rem .32rem;text-align:center';
const table=(e,label,[measure,unit,count],[m,u,c],filled)=>e('table',{style:'max-width:100%;border-collapse:collapse;line-height:1.35','aria-label':label},
 e('thead',{},e('tr',{},...['',measure,unit,count].map(v=>e('th',{scope:'col',style:cell},v)))),
 e('tbody',{},
 e('tr',{},e('th',{scope:'row',style:cell},'I'),e('td',{style:cell},'32 '+m),e('td',{style:cell,rowspan:3},(filled?'4':'Одинаковая: ?')+' '+u),e('td',{style:cell},(filled?'8':'?')+' '+c)),
 e('tr',{},e('th',{scope:'row',style:cell},'II'),e('td',{style:cell},'24 '+m),e('td',{style:cell},(filled?'6':'?')+' '+c)),
 e('tr',{},e('th',{scope:'row',style:cell},'I + II'),e('td',{style:cell},(filled?'56':'(32 + 24)')+' '+m),e('td',{style:cell},'14 '+c))));
const data=[
 ['а) Турист в первый день прошёл 32 км, во второй — 24 км. За эти два дня он шёл в сумме 14 ч с одной и той же скоростью. Сколько времени он шёл в каждый день?', 'Два дня пути туриста',['s','v','t'],['км','км/ч','ч'],hike],
 ['б) Первый мастер сделал 32 игрушки, второй — 24. Вместе они затратили 14 ч. Сколько часов работал каждый, если за час мастера делали одинаковое количество игрушек?', 'Работа двух мастеров',['A','w','t'],['игр.','игр./ч','ч'],toys],
 ['в) Две подруги из Цветограда купили 14 одинаковых воздушных шариков. Первая заплатила 32 монеты, вторая — 24. Сколько шариков купила каждая?', 'Покупки подруг из Цветограда',['C','a','n'],['монет','монет/шт.','шт.'],balloons],
 ['г) Из двух отрезов шёлка сшили 14 одинаковых юбок. Первый отрез был длиной 32 м, второй — 24 м. Сколько юбок получилось из каждого отреза?', 'Расход шёлка',['Расход ткани','На одну юбку','Количество юбок'],['м','м/юб.','юб.'],fabric]
];
const block=(e,filled)=>e('div',{},...data.map(([prompt,label,heads,units,img])=>e('section',{style:'margin:.55rem 0'},
 e('p',{},filled?label:prompt),e('div',{style:'display:flex;align-items:center;gap:.45rem;flex-wrap:wrap'},table(e,label,heads,units,filled),...(filled?[]:[e('img',{...img,style:'display:block;max-width:100%;height:auto'})])))),
 ...(filled?[]:[e('p',{},'Что общего в этих задачах? Почему совпадают действия?')]));
export const part3Page53={title:'Формула произведения',lesson:24,first:2,tasks:[
 {prompt:'Реши четыре задачи и сравни их условия и решения.',items:[],illustration:e=>block(e,false),workedIllustration:e=>block(e,true),work:['Сложи две части: 32 + 24 = 56. Затем раздели 56 на общий показатель 14: получишь то, что одинаково для двух строк. Осталось разделить каждую часть на это число.'],steps:['56 : 14 = 4; 32 : 4 = 8; 24 : 4 = 6.','а) Постоянная скорость 4 км/ч. Первый день — 8 ч, второй — 6 ч.','б) Каждый мастер делал по 4 игрушки в час. Первый работал 8 ч, второй — 6 ч.','в) Один шарик стоит 4 монеты. Первая подруга купила 8 шариков, вторая — 6.','г) На каждую юбку уходит 4 м шёлка. Из первого отреза сшили 8 юбок, из второго — 6.','Во всех задачах одна величина равна произведению двух других: a = b · c. Ищем неизвестный множитель делением. Значения совпадают, но смысл и единицы у них разные.']}
 ]};

