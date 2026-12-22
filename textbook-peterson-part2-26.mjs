const masks=[
 {a:'83?4?579',b:'6536?4?',c:'??2?84?3',minus:false},
 {a:'31?85?5?6?',b:'?6?4289?3',c:'?561?9?845',minus:true}
];
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
function art(e,w,h,body,alt){
 const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#f3f5ef"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(source),width:String(w),height:String(h),alt,style:'display:block;max-width:100%;height:auto;margin:.45rem auto;'});
}
function buying(e){
 const treat='<g transform="translate(293 11)" stroke="#967753" stroke-width="1.5"><path d="M12 30h25l-12 25Z" fill="#d2a15d"/><circle cx="24" cy="24" r="13" fill="#e1a1b1"/><path d="M50 32h28l-5 18H55Z" fill="#d9a06a"/><path d="M49 32q1-12 9-12 5-7 11 0 8 2 9 12Z" fill="#f2d89d"/></g>';
 return art(e,392,80,'<path d="M14 54v-9q0-12 11-12h246q11 0 11 12v9ZM102 52v6m116-6v6" fill="#f2dfb6" stroke="#8a6c4a" stroke-width="1.5"/><g text-anchor="middle" fill="#526172" font-family="sans-serif" font-size="12"><text x="58" y="46">мороженое</text><text x="160" y="46">кекс</text><text x="249" y="46">сдача</text></g>'+treat,
 'Три части уплаченных 200 рублей: мороженое, кекс и сдача.');
}
const rectangle=e=>art(e,223,174,'<rect x="34" y="30" width="154" height="115" fill="#cfe4eb" stroke="#4b728c" stroke-width="2"/><g text-anchor="middle" fill="#33566c" font-family="sans-serif" font-size="14"><text x="111" y="20">4 см</text><text x="111" y="160">4 см</text><text x="16" y="90">3 см</text><text x="207" y="90">3 см</text></g>',
 'Пример четырёхугольника: прямоугольник со сторонами 4, 3, 4 и 3 сантиметра. Размеры на рисунке подписаны.');
function farm(e){
 const goat='<g transform="translate(99 30)" stroke="#716d53" stroke-width="1.5"><ellipse cx="22" cy="29" rx="26" ry="15" fill="#d7ddbe"/><path d="M26 39v17m13-17v17m-30-18v18m-9-17v17m43-35 6-7" fill="none" stroke-width="3"/><ellipse cx="-5" cy="16" rx="9" ry="13" fill="#e3e3ce"/><path d="M-9 5-15-6m12 11 5-12m-13 31 1 8" fill="none" stroke-width="2"/><circle cx="-8" cy="14" r="1" fill="#4a5861"/></g>';
 const turkey='<g transform="translate(26 39)" stroke="#756c67" stroke-width="1.4"><path d="M21 33C5 32-16 12-10 5q5-6 14 2Q3-4 12-5q10 0 11 11 4-9 11-6 6 3 1 14 10-5 14 0 6 9-20 23Z" fill="#a5b5cd"/><ellipse cx="26" cy="31" rx="17" ry="10" fill="#90aabe"/><path d="M25 35v14m7-12v12" fill="none" stroke-width="2"/><path d="M11 31q2-9-1-15" fill="none" stroke="#8e546b" stroke-width="4"/><circle cx="8" cy="15" r="5" fill="#cd8291"/><path d="M3 16h-5l5 3" fill="#dab176"/></g>';
 return art(e,172,99,'<path d="M7 88q26-5 50 0t45 0t60 0" fill="none" stroke="#85a974" stroke-width="2"/>'+turkey+goat,'Индюк и коза на ферме.');
}
function oneMask(e,{a,b,c,minus},i){
 const width=a.length;
 const row=(marker,s,style,kind)=>e('div',{style:'display:grid;grid-template-columns:repeat('+(width+1)+',1.04em);justify-content:end;align-items:center;text-align:center;'+style},
  ...[marker,...s.padStart(width,' ')].map(ch=>e('span',{style:'width:.94em;height:1.04em;justify-self:center;line-height:1.04;'+
   (ch==='?'?'border:1px solid #639caf;border-radius:.12em;box-sizing:border-box;':'')},ch==='?'||ch===' '?'':ch)));
 const access=s=>[...s].map(ch=>ch==='?'?'пропуск':ch).join(' ');
 return e('figure',{style:'margin:0;'},e('figcaption',{},['а','б'][i]+')'),
  e('div',{role:'img','aria-label':access(a)+(minus?' минус ':' плюс ')+access(b)+', равно '+access(c),style:'font-family:ui-monospace,monospace;font-variant-numeric:tabular-nums;padding:.38em;'},
   row(' ',a,''),row(minus?'−':'+',b,''),row(' ',c,'border-top:1px solid currentColor;')));
}
const fill=e=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.55rem;margin:.5rem 0;'},...masks.map((x,i)=>oneMask(e,x,i)));
const blitzPaper=e=>e('div',{'aria-hidden':'true',style:'display:grid;width:min(100%,9.5em);margin:.35em auto;gap:.37em;padding:.35em .6em;border-radius:.4em;background:var(--pt-accent-soft,#f1e8c3);'},...Array.from({length:5},()=>e('span',{style:'display:block;min-height:.7em;border-bottom:1px dashed #8297a4;'})));
export const verificationPart2_26={change:25,masks,solutions:[[83741579,6536844,90278423],[3128525768,567428923,2561096845]],quadrilateral:[4,3,4,3],correctChoice:54};
export const pagePart2_26={title:'Деление круглых чисел углом',lesson:11,first:5,tasks:[
 {prompt:'Андрей заплатил 200 рублей за три порции мороженого по 16 рублей и кекс за 127 рублей. Какую сдачу он получил?',items:[],illustration:buying,
  work:['16 × 3 = 48 (руб.)','Стоимость мороженого.','48 + 127 = 175 (руб.)','Стоимость всей покупки.','200 − 175 = 25 (руб.)','Ответ: Андрей получил 25 рублей сдачи.'],
  steps:['Сначала узнай стоимость трёх порций мороженого, потом прибавь цену кекса. Чтобы найти сдачу, вычти стоимость покупки из 200 рублей.']},
 {prompt:'Блицтурнир. Запиши по одному выражению для ответа на каждый вопрос.',items:[
  'а) Три одинаковые тетради стоят a рублей. Какова цена семи таких тетрадей?',
  'б) За две одинаковые пачки печенья платят b рублей. Сколько таких пачек можно купить за c рублей?',
  'в) В комнате n стульев, а в коридоре — вчетверо меньше. Сколько стульев в обоих местах?',
  'г) В двух банках c литров молока. В первой банке на d литров больше, чем во второй. Сколько литров в первой банке?',
  'д) Верёвку длиной x дм разрезали на две части. Одна короче другой на y дм. Сколько дециметров в меньшей части?'],illustration:blitzPaper,
  work:['а) (a : 3) · 7 рублей.','б) c : (b : 2) пачек.','в) n + n : 4 стульев.','г) (c + d) : 2 литров в первой банке.','д) (x − y) : 2 дм.'],
  steps:['В а) и б) сначала вычисли цену одной штуки. В б) по смыслу задачи покупаем целые пачки: если деньги делятся не нацело, берём только целые пачки.','В в) раздели число стульев в комнате на четыре и сложи две величины.','В г) прибавь разницу к общему объёму: тогда обе части станут как большая, поэтому раздели на два.','В д) наоборот: вычти лишнюю длину большей части, чтобы остались две равные меньшие.']},
 {prompt:'Вырази величины в требуемых единицах измерения.',items:[
  'а) В метрах: 24 км; 3 км 720 м; 2 км 50 м.',
  'б) В километрах и метрах: 6 478 м; 19 003 м; 634 560 м.',
  'в) В сантиметрах: 4 дм 6 см; 8 м 35 см; 4 м 7 см; 210 мм.',
  'г) В сантиметрах и миллиметрах: 92 мм; 485 мм; 3 644 мм.'],
  work:['а) 24 000 м; 3 720 м; 2 050 м.','б) 6 км 478 м; 19 км 3 м; 634 км 560 м.','в) 46 см; 835 см; 407 см; 21 см.','г) 9 см 2 мм; 48 см 5 мм; 364 см 4 мм.'],
  steps:['В километре 1 000 м, в метре 100 см, в дециметре 10 см, в сантиметре 10 мм.','Чтобы выразить 19 003 м в километрах и метрах, отдели три цифры справа: 19 полных километров и ещё 3 м. Для миллиметров и сантиметров отдели одну цифру справа.']},
 {prompt:'Начерти четырёхугольник. Измерь и запиши его стороны, затем найди периметр.',items:[],workedIllustration:rectangle,
  work:['Один пример: стороны 4 см, 3 см, 4 см и 3 см.','4 + 3 + 4 + 3 = 14 (см)','Ответ для этого чертежа: 14 см.'],
  steps:['Можно выбрать другой четырёхугольник; тогда его периметр может быть другим. Измеряй стороны линейкой на своём листе, не на экране. Периметр — сумма длин четырёх сторон.']},
 {prompt:'Восстанови цифры в двух столбиках. Проверь получившиеся равенства на калькуляторе.',items:[],illustration:fill,
  work:['а) 83 741 579 + 6 536 844 = 90 278 423','б) 3 128 525 768 − 567 428 923 = 2 561 096 845'],
  steps:['Иди справа налево. В первом столбике 9 и неизвестная цифра дают последнюю цифру 3, поэтому в слагаемом здесь 4 и перенос 1.','Во втором столбике из неизвестной цифры вычли 3 и получили 5: справа в уменьшаемом стоит 8. Дальше учитывай, из какого разряда приходится занимать.','В конце введи на калькуляторе полностью восстановленные исходные числа, чтобы сверить результат.']},
 {prompt:'На ферме Антона поровну индюков и коз. Какое число подходит для общего количества ног всех этих животных?',items:['А. 14','Б. 25','В. 32','Г. 54','Д. 80'],illustration:farm,
  work:['В паре из козы и индюка 4 + 2 = 6 ног.','54 : 6 = 9','Подходит только 54: это 9 коз и 9 индюков.','Ответ: Г. 54.'],
  steps:['Раз животных поровну, собери их мысленно в пары: одна коза и один индюк. Значит, число ног делится на шесть без остатка. Из предложенных чисел подходит только 54.']}
]};
