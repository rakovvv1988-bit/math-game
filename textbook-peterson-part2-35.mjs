const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const divisions=[[8325,9],[2530,5],[9440,4],[31806,6],[91490,7],[150160,2],[200520,8],[2775,3]];
const quotients=divisions.map(([a,b])=>a/b);
const points=[
 [631,159,505,13,3],[5301,291,515,16,-3],[7225,441,503,9,13],[25650,108,528,18,14],
 [506,194,544,0,-8],[9025,238,533,0,-8],[758,330,540,16,5],[75080,394,532,0,-8],
 [70580,414,562,27,5],[2036,113,568,7,14],[56,284,564,3,14],[2360,251,591,0,14],
 [13070,335,587,0,14],[9250,408,599,18,4],[137,151,606,0,14],[1370,281,623,18,4],
 [925,229,635,0,14],[25065,362,635,0,14],[5006,441,636,7,14],[75008,101,650,24,4],
 [6310,161,679,0,-8],[75800,233,667,0,14],[7580,309,679,20,4],[560,409,671,17,5]
].map(([n,x,y,dx,dy])=>[n,x-72,y-490,dx,dy]);
function art(e,w,h,body,alt){
 const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#f3f5ef"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(source),width:String(w),height:String(h),alt,style:'display:block;max-width:100%;height:auto;margin:.45rem auto;'});
}
function crown(e,solved=false){
 const coords=new Map(points.map(([n,x,y])=>[n,[x,y]]));
 const route=solved?'<polyline points="'+quotients.map(n=>coords.get(n).join(',')).join(' ')+'" fill="none" stroke="#326e91" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>':'';
 const labels=points.map(([n,x,y,dx,dy])=>'<circle cx="'+x+'" cy="'+y+'" r="2.25" fill="#3c5165"/><text x="'+(x+dx)+'" y="'+(y+dy)+'">'+fmt(n)+'</text>').join('');
 return art(e,438,205,route+'<g text-anchor="middle" fill="#2f4d65" font-family="sans-serif" font-size="12">'+labels+'</g>',
  solved?'На поле чисел ответы последовательно соединены в корону.':'Поле из 24 точек с числовыми подписями. Между точками нет линий.');
}
const child=(x,y,col)=>'<g transform="translate('+x+' '+y+')"><rect x="-11" y="13" width="22" height="24" rx="6" fill="'+col+'" stroke="#74879a"/><circle r="11" cy="12" fill="#edc5a0" stroke="#9a7a5e"/><path d="M-11 12q-2-11 7-14 10-3 15 11-10-1-12-5-3 5-10 8Z" fill="#b28358"/><circle cx="-3" cy="13" r="1" fill="#40556a"/><circle cx="4" cy="13" r="1" fill="#40556a"/></g>';
const group=e=>art(e,191,82,child(29,30,'#a5cfa5')+child(55,20,'#a4cedd')+child(141,20,'#e5af9c')+child(167,30,'#b4a9cf')+
 '<g transform="translate(98 44)" stroke="#ad8053" stroke-width="1.5"><circle cy="3" r="26" fill="#dfa86a"/><circle cx="-12" cy="-13" r="7" fill="#ecd191"/><circle cx="12" cy="-13" r="7" fill="#ecd191"/><circle r="16" fill="#efcb83"/><path d="M-4 3 Q0 8 4 3" fill="none"/><circle cx="-6" cy="-3" r="2" fill="#6a5347"/><circle cx="6" cy="-3" r="2" fill="#6a5347"/></g>',
 'Группа детей рядом с игрушечным львом.');
const scratch=e=>e('div',{'aria-hidden':'true',style:'display:grid;width:min(100%,10em);margin:.35em auto;gap:.45em;padding:.35em .6em;border-radius:.4em;background:var(--pt-accent-soft,#f1e8c3);'},...Array.from({length:4},()=>e('span',{style:'display:block;min-height:.78em;border-bottom:1px dashed #8297a4;'})));
const illustrator=e=>art(e,146,101,'<g stroke="#6b8496" stroke-width="1.5" transform="translate(77 20)"><path d="M-32 58 8 47l32 24-45 5z" fill="#f5e7b5"/><rect x="-19" y="27" width="36" height="29" rx="8" fill="#9fc6dc"/><circle r="15" cy="13" fill="#eec59e"/><path d="M-14 11Q-9-11 4-5l22 10-13 9q-13-6-27-3Z" fill="#dd8990"/><circle cx="24" cy="6" r="3" fill="#efd393"/><path d="M-13 22Q1 39 13 24q-6 15-14 10z" fill="#f6eee0"/><path d="M-18 37-30 47m45-10 12 13" fill="none" stroke-width="4"/><path d="M25 51l-9 12" stroke="#bf9558" stroke-width="3"/></g><path d="M25 31q9-9 18 2-4 10-14 11l-9-5z" fill="#85a6bf"/>',
 'Сказочный рисовальщик и маленькая птица рядом с полем точек.');
export const verificationPart2_35={divisions,quotients,pointCount:points.length};
export const pagePart2_35={title:'Решение задач',lesson:14,first:8,tasks:[
 {prompt:'Придумай по одной задаче, которую можно решить каждым из трёх выражений.',items:['a + 2','a · 2','a + a · 2'],illustration:group,
  work:[
   'a + 2. У Сони было a открыток, ей подарили ещё 2. Сколько открыток у неё стало?',
   'a · 2. В одной коробке a мячей. Сколько мячей в двух таких коробках?',
   'a + a · 2. На верхней полке a книг, на нижней — вдвое больше. Сколько книг на обеих полках?'],
  steps:['Для a + 2 нужно добавить именно 2 предмета. Для a · 2 нужно взять две одинаковые группы. В третьем примере складываются одна исходная группа и ещё одна, которая вдвое больше.']},
 {prompt:'Блицтурнир. Составь выражение для ответа на каждый вопрос.',items:[
  'а) В классе a мальчиков и b девочек. Все встали по двое. Сколько образовалось пар?',
  'б) c конфет разложили по новогодним подаркам: в каждом по 3 шоколадные конфеты и d леденцов. Сколько собрали подарков?',
  'в) Расчёска стоит x рублей, а заколка — вдвое дороже. Сколькими пятирублёвыми монетами можно оплатить обе покупки?',
  'г) В книге y страниц. Каждое утро Оля читала n страниц, а вечером — втрое меньше. За сколько дней она прочитала книгу?'],illustration:scratch,
  work:['а) (a + b) : 2 пары.','б) c : (3 + d) подарков.','в) (x + 2 · x) : 5 монет.','г) y : (n + n : 3) дней при указанном темпе.'],
  steps:['В а) сначала найди число учеников, в б) — число конфет в одном подарке. После этого раздели на размер группы.','В в) прибавь к цене расчёски удвоенную цену расчёски и раздели на 5.','В г) сложи утренние и вечерние страницы, чтобы узнать, сколько Оля читает за день. Раздели объём книги на эту величину.']},
 {prompt:'Выполни деления, наложи на поле прозрачную плёнку и соедини точки с найденными ответами в порядке номеров. Какая фигура получилась?',items:
  divisions.map(([a,b],i)=>(i+1)+') '+fmt(a)+' : '+b),illustration:e=>e('div',{},illustrator(e),crown(e)),workedIllustration:e=>crown(e,true),
  work:divisions.flatMap(([a,b],i)=>[(i+1)+')',''+fmt(a)+' : '+b+' = '+fmt(quotients[i])]).concat(['Порядок точек: '+quotients.map(fmt).join(' → ')+'.','Получилась корона.']),
  steps:['В каждом примере выполняй письменное деление слева направо. После первой цифры частного не пропускай нули: если очередное неполное делимое меньше делителя, запиши в этом разряде частного 0 и снеси следующую цифру.','Начни в точке 925 и вернись к ней после восьмого примера.']}
]};
