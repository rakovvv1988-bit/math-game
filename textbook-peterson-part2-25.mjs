const ink='#29425b',blue='#36738a',accent='#a04b61';
const label=(x,y,n,s=15,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-family="ui-monospace,monospace" font-size="'+s+'">'+n+'</text>';
const svg=(w,h,alt,content)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="#faf7ef"/>'+content+'</svg>'),alt,width:w,height:h});
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const divState=(a,d)=>{
 const digits=[...String(a)].map(Number), idx=digits[0]<d?1:0;
 let remaining=0;
 for(let i=0;i<idx;i++)remaining=remaining*10+digits[i];
 const stages=digits.slice(idx).map((digit,j)=>{
  const p=remaining*10+digit, q=Math.floor(p/d), m=q*d;
  remaining=p-m;
  return {at:idx+j,p,q,m,r:remaining};
 });
 return {digits,stages,quotient:stages.map(s=>s.q).join(''),remaining};
};
const drawDiv=(a,d,x,y)=>{
 const {digits,stages,quotient}=divState(a,d), xp=(i)=>x+14+i*14, pos=xp(digits.length-1)+10;
 const draw=(text,i,Y,c=ink)=>[...String(text)].reverse().map((n,k)=>label(xp(i-k),Y,n,15,c)).join('');
 let body=draw(a,digits.length-1,y)+label(pos+17,y,d,15)+'<path d="M'+pos+' '+(y-14)+'v21h65" stroke="'+blue+'" stroke-width="1.5" fill="none"/>';
 body+=[...quotient].map((n,i)=>label(pos+15+i*13,y+24,n,15,n==='0'?accent:ink)).join('');
 stages.forEach(({at,p,m},j)=>{
  const Y=y+30+j*42,L=Math.max(String(p).length,String(m).length);
  if(j>0)body+=draw(p,at,Y-20);
  body+=label(xp(at-L)-1,Y,'−',13,blue)+draw(m,at,Y);
  body+='<path d="M'+(xp(at-L+1)-7)+' '+(Y+4)+'h'+(L*14+1)+'" stroke="'+blue+'" stroke-width="1.1"/>';
 });
 const last=stages.at(-1);
 body+=draw(last.r,last.at,y+46+(stages.length-1)*42);
 return body;
};
const values=[[6950,50],[272000,800],[185400,600],[181200,30],[340160,40],[457200,90],[8154000,90],[6230000,700],[15035000,5000]];
const reduce=(a,b)=>{let n=0;while(a%10===0&&b%10===0){a/=10;b/=10;n++;}return [a,b,n];};
const col25=svg(382,1204,'Проверяем деление углом после сокращения одинаковых конечных нулей. На схемах показаны уменьшенные делимые и делители для всех девяти примеров.',
 values.map(([a,b],i)=>{
  const [x,y]=reduce(a,b),L=12+190*(i%2),T=23+240*Math.floor(i/2);
  return label(L+76,T,'абвгдежзи'[i]+') '+fmt(x)+' : '+y,13)+drawDiv(x,y,L,T+25);
 }).join(''));
export const part2Page25Artwork={
 p2p25rule:svg(396,225,'Образец: 371 000 : 700 = 3 710 : 7 = 530. У обоих чисел зачёркнуто по два нуля. Письменное деление и проверка 530 на 700.',
  [...'371 000 : 700 = 3 710 : 7 = 530'].map((n,i)=>n===' '?'':label(42+i*10,24,n,17)).join('')+
  [5,6,11,12].map(i=>'<path d="M'+(38+i*10)+' 26l8-15" stroke="#a04b61" stroke-width="1.7"/>').join('')+
  label(108,54,'Деление углом',13,blue)+drawDiv(3710,7,30,78)+
  label(284,55,'Проверка',13,blue)+label(292,86,'530',18)+label(274,110,'× 700',18)+
  '<path d="M246 118h82" stroke="#36738a" stroke-width="1.5"/>'+label(284,140,'371 000',18)),
 p2p25bar:svg(320,108,'Две полоски для Кати и Наташи: первая короче, чем вторая, под ней общая часть совпадает. Фигурная скобка охватывает обе полоски.',
  '<path d="M55 32h133q8 0 8 8v10H55Z M55 66h215v10q0 8-8 8H55Z M196 50v17 M55 50v17" fill="#ecf1e7" stroke="#36738a" stroke-width="1.8"/>'+
  '<path d="M283 30q5 0 5 7v17q0 5 6 6q-6 1-6 6v17q0 7-5 7" fill="none" stroke="#36738a" stroke-width="1.8"/>'+
  label(30,46,'К.',14)+label(30,80,'Н.',14))
};
export const part2Page25={title:'Деление круглых чисел углом',lesson:11,first:1,ruleAfter:1,rule:'При делении без остатка можно убрать справа одинаковое число нулей в делимом и делителе. Получится равносильный пример, который удобнее записать углом.',ruleArt:'p2p25rule',art:{4:'p2p25bar'},tasks:[
 {prompt:'Вычисли устно, вспомни правила деления круглых чисел и объясни, как упростить письменное деление без остатка.',items:['810 : 90','2 800 : 400','6 400 : 80','490 000 : 700'],work:['Переход к десяткам или сотням одновременно в обоих числах не меняет частное.'],steps:['810 : 90 = 81 : 9 = 9.','2 800 : 400 = 28 : 4 = 7.','6 400 : 80 = 640 : 8 = 80.','490 000 : 700 = 4 900 : 7 = 700.','Конечные нули можно убрать парами. Если после этого остаются нули только в делимом, переноси их к частному лишь тогда, когда число без этих нулей делится на делитель без остатка.']},
 {prompt:'Выполни деление углом. Проверь каждое частное умножением исходного делителя на ответ.',items:values.map(([a,b],i)=>'абвгдежзи'[i]+') '+fmt(a)+' : '+fmt(b)),solutionArt:col25,work:['Перед делением сократи пары нулей справа. В проверке используй делитель из исходного примера, до сокращения.'],steps:values.flatMap(([a,b],i)=>{
  const [x,y,n]=reduce(a,b);return ['абвгдежзи'[i]+') Убираем в обоих числах '+n+' '+(n===1?'нуль':'нуля')+': '+fmt(x)+' : '+y+'.',fmt(x)+' : '+y+' = '+fmt(a/b)+'.','Проверка: '+fmt(a/b)+' · '+fmt(b)+' = '+fmt(a)+'.'];
 })},
 {prompt:'Для каждого вопроса запиши уравнение и реши его.',items:['а) Какое число надо умножить на 80, чтобы получить 68 800?','б) Что нужно разделить на 500, чтобы получить 8 560?','в) На какое число надо разделить 720 630, чтобы получить 90?'],work:['Назови неизвестный компонент: множитель, делимое или делитель.'],steps:['а) x · 80 = 68 800. От произведения переходим к множителю делением.','68 800 : 80 = 860.','Проверка: 860 · 80 = 68 800.','б) x : 500 = 8 560. Делимое равно частному, умноженному на делитель.','8 560 · 500 = 4 280 000.','Проверка: 4 280 000 : 500 = 8 560.','в) 720 630 : x = 90. Делимое делим на частное.','720 630 : 90 = 8 007.','Проверка: 720 630 : 8 007 = 90.']},
 {prompt:'Реши две задачи по сумме и разности.',segments:['а) У Наташи и Кати вместе 27 рублей. У Кати на 3 рубля меньше, чем у Наташи. Сколько рублей у Кати?','б) Серёжа поймал на 5 раков больше, чем Дима. Вместе они поймали 19 раков. Сколько раков поймал Серёжа?',''],items:[],work:['Если отнять от общей суммы разницу двух количеств, останутся два одинаковых меньших количества.'],steps:['а) 27 − 3 = 24.','24 : 2 = 12.','У Кати 12 рублей.','б) 19 − 5 = 14.','14 : 2 = 7.','У Димы 7 раков.','7 + 5 = 12.','Серёжа поймал 12 раков.']}
]};
