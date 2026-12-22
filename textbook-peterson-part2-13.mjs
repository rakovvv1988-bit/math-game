const stages=[
 {place:'Сотни',total:5,share:1,rest:1,word:'сотню',restWord:'сотня'},
 {place:'Десятки',total:13,share:3,rest:1,word:'десятка',restWord:'десяток'},
 {place:'Единицы',total:16,share:4,rest:0,word:'единицы',restWord:''}
];
const grouping=[400,120,16];
const partShares=grouping.map(n=>n/4);
const arithmeticPanel=' 536 │ 4\n−4   ├────\n 13  │ 134\n−12\n  16\n −16\n   0';
function svg(e,w,h,body,alt){
 const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="11" fill="#f3f5ef"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(source),width:String(w),height:String(h),alt,style:'display:block;max-width:100%;height:auto;margin:.45rem auto;'});
}
const tri=(x,y,n)=>'<path d="M'+x+' '+(y-n)+'l'+n+' '+(2*n)+'h-'+2*n+'Z" fill="#cfe5df" stroke="#49697c" stroke-width="1.25"/>';
function bundles(e){
 const big=[[18,32],[50,32],[82,32],[114,32],[166,32]].map(([x,y])=>tri(x,y,11)).join('');
 const small=[[191,28],[204,38],[240,32]].map(([x,y])=>tri(x,y,5)).join('');
 const dots=[[253,26],[261,26],[269,26],[253,36],[261,36],[269,36]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="2" fill="#314e67"/>').join('');
 const dividers='<path d="M136 12v41m86-41v41" stroke="#a86473" stroke-width="1.3" stroke-dasharray="3 3"/>';
 const labels='<g text-anchor="middle" fill="#2f5067" font-family="sans-serif" font-size="12"><text x="65" y="65">400</text><text x="175" y="65">120</text><text x="249" y="65">16</text></g>';
 return svg(e,286,75,big+small+dots+dividers+labels,'Модель разложения на 400, 120 и 16: четыре большие коробки; одна коробка и две пачки; одна пачка и шесть отдельных шариков.');
}
function packs(e){
 const p=(x,c)=>'<g transform="translate('+x+' 0)"><path d="M4 28 44 14l30 17-39 14Z" fill="#d0a967" stroke="#9e7b4c"/><path d="M8 27 44 16l25 15-33 10Z" fill="#fbebbf" stroke="#c6a567"/><ellipse cx="39" cy="27" rx="11" ry="7" fill="'+c+'" stroke="#7393a1"/><ellipse cx="36" cy="24" rx="4" ry="2" fill="#ffffff" opacity=".8"/></g>';
 return svg(e,214,56,p(1,'#e4818c')+p(67,'#a5cb83')+p(133,'#78bccd'),'Рядом с математической схемой изображены три разноцветные упаковки шариков.');
}
function people(e){
 const child=(x,y,c,h)=>'<g transform="translate('+x+' '+y+')"><path d="M-12 42v14m24-14v14" stroke="#536980" stroke-width="4" stroke-linecap="round"/><rect x="-16" y="23" width="32" height="24" rx="8" fill="'+c+'" stroke="#6b8394"/><circle cy="17" r="13" fill="#efc7a1" stroke="#917460"/><path d="M-13 16q-3-15 12-15 13 1 14 15-7-2-12-7-8 8-14 7" fill="'+h+'"/><circle cx="-4" cy="19" r="1" fill="#526478"/><circle cx="4" cy="19" r="1" fill="#526478"/><path d="M-3 23q3 3 6 0" fill="none" stroke="#8f6860"/></g>';
 const b=(x,y,c)=>'<path d="M'+x+' '+(y+12)+'l8 24" stroke="#76899b"/><ellipse cx="'+x+'" cy="'+y+'" rx="9" ry="13" fill="'+c+'" stroke="#6d8b99"/>';
 return svg(e,104,144,b(28,18,'#e69a9c')+b(52,14,'#e5bf63')+b(77,32,'#91c7d7')+child(66,41,'#8bc2c3','#b57347')+
 child(34,60,'#aacb86','#be954e')+child(71,73,'#dda2aa','#a16547')+child(37,84,'#8db6ce','#b68050'),'Четверо детей с цветными шариками.');
}
const card=(e,title,...contents)=>e('section',{style:'min-width:0;padding:.48rem .6rem;border:1px solid var(--pt-accent-soft,#c4dbe3);border-radius:.7rem;'},
 e('h5',{style:'margin:.05em 0 .28em;'},title),...contents);
function methods(e){
 const row=e('div',{style:'display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.45rem;'},bundles(e),packs(e));
 const units=e('ol',{style:'padding-inline-start:1.55em;margin:.25rem 0;'},...stages.map(({place,total,share,rest,word,restWord},i)=>
  e('li',{},e('strong',{},place+': '),String(total)+' : 4 даёт '+share+' '+word+(rest?'; в остатке 1 '+restWord:'.'))));
 return e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:.5rem;margin:.5rem 0;'},
  e('div',{style:'grid-column:1 / -1;'},card(e,'I способ. Удобные слагаемые',row,e('p',{},'536 : 4 = (400 + 120 + 16) : 4 = 400 : 4 + 120 : 4 + 16 : 4 = 100 + 30 + 4 = 134.'))),
  card(e,'II способ. По разрядам',units,e('p',{},'1 сотня, 3 десятка и 4 единицы: 134.')),
  card(e,'III способ. Деление углом',e('div',{style:'display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.42rem;'},
   e('pre',{class:'textbook-written-stack',style:'margin:.15rem 0;'},arithmeticPanel),people(e))));
}
const flowBoxes=[
 'Возьми самую короткую начальную часть делимого, в которой делитель помещается хотя бы один раз.',
 'Предусмотри места для цифр частного.',
 'Раздели неполное делимое: запиши цифру частного и найди остаток.',
 'К остатку припиши следующую цифру делимого.',
 'Раздели полученное число: запиши следующую цифру частного и найди остаток.'
];
function flow(e){
 const panel='list-style:none;padding:0;display:grid;justify-items:center;gap:.35rem;margin:.4rem auto;max-width:34rem;text-align:center;';
 const box='display:block;width:min(100%,32rem);padding:.32rem .55rem;border:1px solid currentColor;border-radius:.35rem;';
 const arrow=()=>e('span',{'aria-hidden':'true',style:'display:block;line-height:1;'},'↓');
 const children=flowBoxes.map((s,i)=>e('li',{style:'width:100%;display:grid;justify-items:center;gap:.27em;'},e('span',{style:box},s),arrow()));
 return e('ol',{'aria-label':'Схема алгоритма деления углом',style:panel},...children,
  e('li',{style:'width:100%;display:grid;justify-items:center;gap:.28em;'},
   e('strong',{style:box},'В частном записана последняя цифра?'),
   e('span',{},'Нет ↺ Снеси следующую цифру и повтори деление.'),
   e('span',{},'Да ↓'),
   e('span',{style:box},'Назови ответ.')));
}
export const verificationPart2_13={grouping,partShares,stages,quotient:134,proof:134*4,divisionSteps:[5,13,16],ruleAfter:1};
export const pagePart2_13={title:'Деление на однозначное число углом',lesson:6,first:1,ruleAfter:1,
 rule:'Дели слева направо. При каждом шаге записывай очередную цифру частного, вычитай произведение делителя на эту цифру и сноси следующий разряд к остатку. Заканчивай, когда использованы все цифры делимого.',
 ruleIllustration:flow,tasks:[
  {prompt:'В пачке 10 шариков, а в коробке 10 пачек. Есть 5 коробок, 3 пачки и ещё 6 отдельных шариков. Как поделить их поровну между четырьмя детьми? Рассмотри и поясни три показанных способа.',items:[],illustration:methods,
   work:['Всего 536 шариков.','I способ. Удобные группы: 400, 120 и 16.','400 : 4 = 100','120 : 4 = 30','16 : 4 = 4','100 + 30 = 130','130 + 4 = 134',
     'II способ. Каждый получает 1 сотню; оставшуюся сотню меняем на 10 десятков. Вместе с 3 десятками теперь их 13. Каждый получает 3 десятка, а оставшийся десяток меняем на 10 единиц. Вместе с 6 единицами их 16, по 4 на человека.',
     'III способ. Запись тех же шагов углом:','536 : 4 = 134','Проверка:','134 × 4 = 536','Ответ: по 134 шарика.'],
   steps:['Коробок пять, значит, в них 500 шариков. В трёх пачках ещё 30. Всего 536.','Для угла начни с 5: первая цифра частного 1, остаётся 1 сотня. Снеси 3: получишь 13 десятков. Цифра частного 3, останется 1 десяток. Снеси 6: получается 16 единиц, последняя цифра частного 4.','В каждом из трёх способов получаем 134. Умножение ответа на делитель возвращает 536.']}
]};
