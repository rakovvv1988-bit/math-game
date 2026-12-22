// Peterson grade 3 (2022), part 3, p.46. Indexed by printed numbers.
const ink='#29425b',sea='#2c756c',amber='#9d613c';
const path=(d,fill='none',stroke=ink,w=1.6)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const ellipse=(x,y,rx,ry,c,stroke='none')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+stroke+'"/>';
const rect=(x,y,w,h,c,stroke='none',r=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+stroke+'"/>';
const svg=(w,h,alt,child)=>({width:w,height:h,alt,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="11" fill="#faf7ef"/>'+child+'</svg>')});
const img=(e,data)=>e('img',{...data,style:'width:100%;max-width:'+data.width+'px;height:auto;display:block;margin:.4rem 0'});
const kitchen=svg(156,96,'На кухонном столе тарелка с пельменями; рядом кот в фартуке.',ellipse(76,84,66,7,'#e1e9d8')+
 rect(74,54,8,31,'#c38c61',amber)+rect(131,54,7,31,'#c38c61',amber)+rect(68,47,78,11,'#e8c486',amber,4)+
 ellipse(105,44,31,9,'#b8dcd5',sea)+[84,98,111,125].map((x,i)=>path('M'+(x-6)+' '+(44+(i%2)*2)+' q6 -11 12 0 q-6 7 -12 0z','#f3e5bd',amber,1.3)).join('')+
 path('M53 62q-17 1-13 12 6 8 18 2m4-6q1-17-10-25-10-6-21 2-6 8-5 24z','#84b9b2',sea)+
 path('M25 42q-3-7 0-17l8 6q6-3 13-1l8-6q5 18-3 22-13 8-26-4z','#e3ad75',amber)+
 path('M29 37h3m12 0h3m-12 5h4m-13-1-8-2m10 5-9 2m34-5 8-2m-9 5 9 2'));
const factory=svg(177,83,'Автомобиль и две банки рядом с установкой для закрывания.',ellipse(91,70,80,5,'#dfebe1')+
 path('M56 59v-13l18-6 14-16h41l15 16 15 5v15z','#c98974','#8d544b',2)+
 path('M84 40l8-12h34l10 12z','#d7eced','#658b91')+path('M109 28v12', '#d7eced','#658b91')+
 ellipse(80,60,10,9,ink)+ellipse(139,60,10,9,ink)+ellipse(80,60,4,4,'#c0d3d5')+ellipse(139,60,4,4,'#c0d3d5')+
 path('M16 49v-24h24v13m-11-16h20', 'none',sea,4)+
 rect(12,52,17,15,'#cbdfeb','#628694',3)+rect(32,52,17,15,'#cbdfeb','#628694',3)+
 rect(11,49,19,4,'#f3d9a5',amber,2)+rect(31,49,19,4,'#f3d9a5',amber,2));
const cell='border:1px solid currentColor;padding:.25rem .4rem;text-align:center;white-space:nowrap';
const table=(e,label,headers,rows,marked=false)=>e('div',{style:'overflow:auto;max-width:100%'},e('table',{style:'border-collapse:collapse','aria-label':label},
 e('caption',{},label),
 e('thead',{},e('tr',{},...headers.map(h=>e('th',{scope:'col',style:cell},h)))),
 e('tbody',{},...rows.map(row=>e('tr',{},...row.map((v,i)=>e(marked&&i===0?'th':'td',{...(marked&&i===0?{scope:'row'}:{}),style:cell},v)))))));
const workTables=[
 [['60 шт.','4 шт./ч','15 ч'],['160 л','8 л/мин','20 мин'],['450 шт.','30 шт./с','15 с']],
 [['240 зн.','30 зн./мин','8 мин'],['48 шт.','12 шт./с','4 с'],['480 т','80 т/ч','6 ч']]
];
const blanks=[[2,0,1],[1,0,2]];
const known=(e,filled)=>e('div',{style:'display:flex;flex-wrap:wrap;gap:.55rem'},
 ...workTables.map((t,i)=>table(e,(i?'б) ':'а) ')+(filled?'Решение':'Данные'),['A','w','t'],
  t.map((row,j)=>row.map((v,k)=>(filled||blanks[i][j]!==k)?v:'?')))));
const hours=[2,4,6,7,9];
const parts=(e,filled)=>e('div',{},e('p',{},'w = 8 дет./ч'),table(e,filled?'Заполненная таблица':'Таблица работы мастера',['t, ч',...hours.map(String),'t'],
 [['A, дет.',...hours.map(t=>filled?String(t*8):' '),filled?'8 · t':' ']],true),e('p',{},filled?'A = 8 · t':'A = …'));
export const part3Page46={title:'Формула работы',lesson:21,first:2,ruleAfter:1,
 rule:'Объём работы A равен произведению производительности w и времени t. Чтобы получить один неизвестный множитель, делим A на другой: w = A : t, t = A : w.',
 ruleIllustration:e=>e('ul',{},e('li',{},'Производительность показывает, сколько сделано за одну единицу времени.'),e('li',{},'Продолжительность работы показывает, сколько таких единиц времени потребовалось.')),
 tasks:[
 {prompt:'Объясни каждое высказывание обычными словами. Как по формуле работы выразить производительность и как выразить время?',items:['а) Производительность Оли при лепке пельменей — 2 шт./мин.','б) Денис изготавливает табуретки: 4 шт./день.','в) Гена выкапывает картофель: 3 ведра/ч.','г) Скорость печати текста у Иры — 120 знаков/мин.'],
  illustration:e=>img(e,kitchen),
  work:['а) За минуту Оля лепит 2 пельменя.','б) За день Денис делает 4 табуретки.','в) За час Гена выкапывает 3 ведра картофеля.','г) За минуту Ира печатает 120 знаков.','w = A : t; t = A : w.'],
  steps:['Производительность измеряет объём за одну единицу времени. Если объём известен за несколько одинаковых промежутков, раздели его на число промежутков. Чтобы узнать время, раздели весь объём на объём за один промежуток.']},
 {prompt:'Заполни пропуски в двух таблицах, используя A = w · t.',items:[],illustration:e=>known(e,false),workedIllustration:e=>known(e,true),
  work:['а) 60 : 4 = 15 (ч).','8 · 20 = 160 (л).','450 : 15 = 30 (шт/с).','б) 240 : 8 = 30 (зн/мин).','12 · 4 = 48 (шт).','480 : 80 = 6 (ч).'],
  steps:['В каждой строке найди пустую колонку. A получаем умножением. Если нет w или t, раздели A на известную величину. В последней строке можно сократить одинаковые нули: 48 : 8 = 6.']},
 {prompt:'Реши две задачи о производительности.',items:['а) Завод собирает 208 автомобилей за рабочий день. Сколько он соберёт за год, если в году 256 рабочих дней?','б) За 6 часов автомат закрыл 10 800 банок. Сколько банок он закрывает за час?'],
  illustration:e=>img(e,factory),
  work:['а) 208 · 256 = 53 248.','Ответ: 53 248 автомобилей за год.','б) 10 800 : 6 = 1 800.','Ответ: 1 800 банок в час.'],
  steps:['В первой задаче известны производительность и число рабочих дней. Умножь 208 на единицы, десятки и сотни числа 256. Получишь 1 248, 10 400 и 41 600; сложи три строки.','Во второй задаче весь объём известен. Раздели его на 6. Когда остаток равен нулю, но у делимого остаются два нуля, запиши оба в частном.']},
 {prompt:'За час мастер вытачивает 8 деталей. Сколько получится за 2, 4, 6, 7 и 9 часов? Заполни таблицу, а затем запиши формулу объёма A за произвольное время t.',items:[],illustration:e=>parts(e,false),workedIllustration:e=>parts(e,true),
  work:['8 · 2 = 16.','8 · 4 = 32.','8 · 6 = 48.','8 · 7 = 56.','8 · 9 = 72.','A = 8 · t деталей.'],
  steps:['Для каждого столбца умножай 8 деталей за час на число часов. В последнем столбце число часов обозначено буквой t; правило вычисления не меняется.']}
 ]};

