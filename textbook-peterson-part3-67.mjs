const line='#426e77';
const art=(w,h,alt,content)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="#faf7ef"/>'+content+'</svg>'),alt,width:w,height:h});
const toy=art(100,65,'Игрушечный зверёк и горшочек.', '<path d="M66 31q2-16 12-15 10 5 5 15m-25 2q-10-12-17-4 0 7 11 12" fill="#9fcacc" stroke="'+line+'"/><ellipse cx="67" cy="43" rx="19" ry="15" fill="#c6dedd"/><circle cx="65" cy="40" r="2" fill="'+line+'"/><circle cx="75" cy="40" r="2" fill="'+line+'"/><path d="M62 47q6 5 12 0" fill="none" stroke="'+line+'"/><path d="M17 37h21l3 13q0 8-14 8t-13-8z" fill="#c78d65" stroke="#ad7159"/><ellipse cx="27" cy="37" rx="11" ry="3" fill="#ead0ab"/>');
const music=art(138,76,'Клавиши и нотный лист.', '<rect x="14" y="12" width="104" height="31" rx="5" fill="#ead0ab" stroke="'+line+'" stroke-width="2"/><path d="M21 25h90v14H21z" fill="#fffdf7" stroke="'+line+'"/><path d="M31 25v14m10-14v14m10-14v14m10-14v14m10-14v14m10-14v14m10-14v14m10-14v14" stroke="'+line+'"/><path d="M27 29v-7m10 7v-7m20 7v-7m10 7v-7m10 7v-7m20 7v-7m10 7v-7" stroke="'+line+'" stroke-width="3"/><path d="M52 48h69l-10 19H42z" fill="#fffdf7" stroke="'+line+'"/><path d="M52 54h62m-64 4h62m-64 4h62" stroke="#7ea7a4" stroke-width="1"/><circle cx="79" cy="58" r="2.5" fill="'+line+'"/><path d="M81 58v-11l7 3" stroke="'+line+'" fill="none"/>');
export const part3Page67Artwork={p3p67toy:toy,p3p67music:music};
export const part3Page67Chains=[
 ['Т',17,['+8',':5','·13','−9',':7']],['И',64,[':8','·20','−90',':14','+129']],['Р',40,['·6',':30','·50','−80',':10']],
 ['Ц',37,['·2','−20',':9','·80','−350']],['А',50,['−14',':6','+194',':40','·9']],['С',18,['+12',':5','·7','−26',':4']],
 ['К',62,['+19',':9','·70','−30',':200']],['Ч',352,['+8',':4','−75','·7','−7']],['Й',100,[':25','+76','−48','·10',':2']],
 ['М',3,['·39','+3',':4','−6','·4']],['О',249,['−127','+58',':30','·7','−32']],['В',40,['·80',':100','+76',':4','·3']]
];
export const part3Page67Codes=[[96,10,130,45,32,8],[98,45,160,3,10,81,4,3,134,160]];
function chain(start,ops){let val=start;return ops.map(s=>{const n=Number(s.slice(1));switch(s[0]){case '+':val+=n;break;case '−':val-=n;break;case ':':val/=n;break;case '·':val*=n;}return val;});}
const key=Object.fromEntries(part3Page67Chains.map(([l,s,ops])=>[chain(s,ops).at(-1),l]));
const cell='border:1px solid #8da7a9;padding:.16rem .25rem;text-align:center;min-width:1.55rem;font-variant-numeric:tabular-nums';
const word=(e,nums,filled)=>e('table',{style:'border-collapse:collapse;line-height:1.2','aria-label':'Числа: '+nums.join(', ')},
 e('thead',{},e('tr',{},...nums.map(n=>e('th',{scope:'col',style:cell},String(n))))),
 e('tbody',{},e('tr',{},...nums.map(n=>e('td',{style:cell},filled?key[n]:' ')))));
const layout=(e,filled)=>e('div',{},
 e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(4.5rem,1fr));gap:.35rem'},...part3Page67Chains.map(([l,n,ops])=>{
 const values=filled?chain(n,ops):[];
 return e('table',{style:'border-collapse:collapse;line-height:1.2','aria-label':'Цепочка '+l},
 e('thead',{},e('tr',{},e('th',{style:cell,colspan:2},String(n)))),
 e('tbody',{},...ops.map((s,i)=>e('tr',{},e('td',{style:cell},s),e('td',{style:cell},filled?String(values[i]):' ')))),
 e('tfoot',{},e('tr',{},e('th',{style:cell,colspan:2},l))));
 })),
 e('div',{style:'margin-top:.65rem;overflow:auto;max-width:100%'},...part3Page67Codes.map(nums=>e('div',{style:'margin:.25rem 0'},word(e,nums,filled)))),
 ...(filled?[]:[e('img',{...music,style:'display:block;max-width:100%;height:auto;margin:.4rem 0'})]));
export const part3Page67={title:'Повторение',lesson:null,lessonLabel:'Повторение',first:7,art:{7:'p3p67toy'},tasks:[
 {prompt:'Подставь известные значения букв и вычисли.',items:['а) 6 · x, если x = 17','б) 90 − y : 8, если y = 64','в) (75 + a) − (94 + b), если a = 25, b = 3'],work:['После подстановки начни со скобок, затем выполни умножение и деление, а после них сложение и вычитание.'],steps:['а) 6 · 17 = 102.','б) 64 : 8 = 8; 90 − 8 = 82.','в) (75 + 25) − (94 + 3) = 100 − 97 = 3.']},
 {prompt:'Викторина «В мире музыки». Выполни вычисления в каждой цепочке и впиши буквы в клетки по получившимся числам. Расшифруй фамилии композиторов. Когда и в какой стране они жили? Слушаешь ли ты их музыку?',items:[],illustration:e=>layout(e,false),workedIllustration:e=>layout(e,true),work:['Считай сверху вниз. Каждую операцию выполняй над тем числом, которое получилось в предыдущей строке. Например, цепочка М начинается с 3 · 39 = 117.'],steps:['Первый шифр: МОЦАРТ. Вольфганг Амадей Моцарт (1756–1791) — композитор XVIII века из Зальцбурга, работал и в Вене. Сегодня оба города в Австрии.','Второй шифр: ЧАЙКОВСКИЙ. Пётр Ильич Чайковский (1840–1893) жил в Российской империи в XIX веке.','Если хочешь послушать по одному произведению, попробуй «Маленькую ночную серенаду» Моцарта и «Танец феи Драже» из «Щелкунчика» Чайковского.']},
 {prompt:'Раздели числа на классы справа налево и прочитай их.',items:['3609','92820','720053','9113004','50886999','45012870','5380024597','12345678910','376000000200'],work:['По три цифры образуют класс. Начиная справа: единицы, тысячи, миллионы, миллиарды. Нулевой класс не произноси.'],steps:['3 | 609 — три тысячи шестьсот девять.','92 | 820 — девяносто две тысячи восемьсот двадцать.','720 | 053 — семьсот двадцать тысяч пятьдесят три.','9 | 113 | 004 — девять миллионов сто тринадцать тысяч четыре.','50 | 886 | 999 — пятьдесят миллионов восемьсот восемьдесят шесть тысяч девятьсот девяносто девять.','45 | 012 | 870 — сорок пять миллионов двенадцать тысяч восемьсот семьдесят.','5 | 380 | 024 | 597 — пять миллиардов триста восемьдесят миллионов двадцать четыре тысячи пятьсот девяносто семь.','12 | 345 | 678 | 910 — двенадцать миллиардов триста сорок пять миллионов шестьсот семьдесят восемь тысяч девятьсот десять.','376 | 000 | 000 | 200 — триста семьдесят шесть миллиардов двести.']},
 {prompt:'а) Запиши числа, которые идут сразу после 82 355 и 739 999. б) Запиши числа, которые стоят прямо перед 3 480 и 26 000.',items:[],work:['Следующее число на единицу больше, предыдущее — на единицу меньше.'],steps:['а) 82 356 и 740 000.','б) 3 479 и 25 999.']},
 {prompt:'Представь числа 817, 3 029, 53 082 и 706 480 как суммы разрядных слагаемых.',items:[],work:['Каждая цифра показывает количество единиц своего разряда. Нулевые разрядные слагаемые можно пропустить.'],steps:['817 = 800 + 10 + 7.','3 029 = 3 000 + 20 + 9.','53 082 = 50 000 + 3 000 + 80 + 2.','706 480 = 700 000 + 6 000 + 400 + 80.']}
 ]};

