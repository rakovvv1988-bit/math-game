const ink='#29425b',blue='#36738a';
const text=(x,y,n,s=14,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-family="system-ui,sans-serif" font-size="'+s+'">'+n+'</text>';
const svg=(w,h,alt,content)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="#faf7ef"/>'+content+'</svg>'),alt,width:w,height:h});
const tick=i=>58+62*i;
const rayContent=(steps,places)=>'<path d="M58 67h402m0 0-9-5m9 5-9 5" stroke="'+blue+'" stroke-width="1.7" fill="none"/>'+
 Array.from({length:7},(_,i)=>'<path d="M'+tick(i)+' 63v8" stroke="'+ink+'" stroke-width="1.3"/>'+text(tick(i),87,60*i)).join('')+
 Array.from({length:steps},(_,i)=>'<path d="M'+tick(i)+' 67q31-23 62 0" fill="none" stroke="#ad7159" stroke-width="1.6"/>').join('')+
 '<path d="M58 37h62m0 0-7-4m7 4-7 4" stroke="'+blue+'" stroke-width="1.3" fill="none"/>'+text(89,28,'60 км/ч',12,blue)+
 (places?'<path d="M17 53V38h8v15m3 0V33h8v20m3 0V27h8v26m-32 0h35" stroke="#778f74" stroke-width="2" fill="none"/><path d="M407 50v-9l9-7 9 7v9h-18m23 0v-8l7-6 7 6v8h-14" stroke="#778f74" stroke-width="2" fill="none"/>'+text(31,67,'Москва',11)+text(421,26,'Селижарово',13):'');
const blank=svg(480,99,'Москва на отметке 0 км, Селижарово на отметке 360 км. Скорость 60 км/ч, показаны первые два шага.',rayContent(2,true));
const full=svg(480,99,'Шесть шагов по 60 км от Москвы до Селижарова: от 0 до 360 км.',rayContent(6,true));
const example=svg(480,99,'Шесть равных шагов по 60 км на числовом луче от 0 до 360 км.',rayContent(6,false));
const cell='border:1px solid #8da7a9;padding:.27rem .32rem;text-align:center';
const table=(e,filled)=>e('table',{style:'max-width:100%;border-collapse:collapse;line-height:1.35','aria-label':filled?'Заполненная таблица движения автобуса':'Таблица движения автобуса с пропусками'},
 e('thead',{},e('tr',{},...['t, ч','1','2','3','4','5','6','t'].map(s=>e('th',{scope:'col',style:cell},s)))),
 e('tbody',{},e('tr',{},e('th',{scope:'row',style:cell},'s, км'),...(filled?['60','120','180','240','300','360','60 · t']:['□','□','□','□','□','□','□']).map(s=>e('td',{style:cell},s)))));
const img=(e,p)=>e('img',{...p,style:'display:block;max-width:100%;height:auto;margin:.4rem 0'});
const t1=(e,filled)=>e('div',{},img(e,filled?full:blank),
 ...(filled?[]:[e('p',{},'Сколько километров проедет автобус за 1, 2, 3, 4, 5, 6 и t часов? Через сколько часов он будет в Селижарове? Составь таблицу, заполни её и запиши формулу пути s через время t.')]),
 table(e,filled),e('p',{},filled?'v = 60 км/ч; s = 60 · t.':'v = 60 км/ч; s = … · t.'),
 ...(filled?[]:[e('p',{},'б) Разбери своё решение: объясни, как из него получилась формула и как вообще находят формулу связи двух величин.')]));
const rule=(e)=>e('div',{},e('ol',{},
 e('li',{},'Подбери пары значений и внеси их в таблицу. Если нужно, начни с рисунка или схемы.'),
 e('li',{},'Проследи, что происходит со второй величиной при изменении первой.'),
 e('li',{},'Найди общий способ вычисления и запиши его буквами как формулу.')),
 e('p',{},e('strong',{},'Пример при 60 км/ч')),img(e,example),table(e,true),e('p',{},e('strong',{},'s = 60 · t')));
export const part3Page09Artwork={p3p09ray:blank};
export const part3Page09={title:'Формулы зависимостей между величинами',lesson:4,first:1,ruleAfter:1,
 rule:'Как составить формулу связи между величинами',ruleIllustration:rule,tasks:[
 {prompt:'а) Автобус отправился из Москвы в Селижарово. Его скорость 60 км/ч. Изобрази движение на числовом луче.',items:[],illustration:e=>t1(e,false),workedIllustration:e=>t1(e,true),work:['Каждый следующий час даёт ещё один шаг на 60 км. Место назначения на отметке 360 км.'],steps:['Отметь путь за первые шесть часов: 60, 120, 180, 240, 300, 360 км.','До Селижарова 360 км, поэтому 360 : 60 = 6 ч. При делении 360 на 60 можно убрать по одному нулю: 36 : 6 = 6.','За t часов пройден путь s = 60 · t километров.','б) Сопоставь каждое значение времени с путём в таблице: при увеличении времени на один час путь возрастает на 60 км. Любое значение t нужно умножить на 60 — это и даёт формулу.']},
 {prompt:'Между двумя городами 180 км. Найди, с какой скоростью нужно ехать, чтобы преодолеть путь за 1 ч, 2 ч, 3 ч, 4 ч или t часов. Составь формулу скорости v через время t.',items:['s = 180 км','v = … : t'],work:['Путь известен и не изменяется. Чтобы найти скорость, раздели 180 км на время в часах.'],steps:['180 : 1 = 180 км/ч.','180 : 2 = 90 км/ч.','180 : 3 = 60 км/ч.','180 : 4 = 45 км/ч.','За t часов нужно ехать со скоростью v = 180 : t км/ч (t > 0).']}
]};

