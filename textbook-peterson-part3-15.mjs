const ink='#29425b';
const svg=(w,h,alt,content)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="#faf7ef"/>'+content+'</svg>'),alt,width:w,height:h});
const txt=(x,y,n,s=13)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+ink+'" font-family="system-ui,sans-serif" font-size="'+s+'">'+n+'</text>';
const formulas=['a = b · q + r, r &lt; b','P = a · 2 + b · 2','S = a · b','P = (a + b) · 2','V = a · b · c','s = v · t'];
const names=[['Площадь','прямоугольника'],['Деление','с остатком'],['Периметр','прямоугольника'],['Формула пути'],['Объём прямоугольного','параллелепипеда']];
const left=i=>29+42*i;
const right=i=>32+47*i;
export const part3Page15Links=[1,2,0,2,4,3];
const routes=[
 'M145 29C204 26 229 99 199 161S284 232 270 142S273 78 342 79',
 'M145 71C192 69 171 119 224 101S294 107 342 122',
 'M145 113C212 103 184 173 250 95S318 39 342 32',
 'M145 155C187 152 184 57 231 63S254 168 302 143S321 131 342 130',
 'M145 197C187 199 181 166 221 162S261 195 280 186S287 221 342 220',
 'M145 239C187 238 192 208 173 194S205 120 249 141S315 179 342 173'
];
const match=svg(525,273,'Схема пчелы Майи: шесть формул слева соединены перепутанными линиями с пятью карточками справа.',routes.map(d=>'<path d="'+d+'" stroke="#567e81" stroke-width="2.1" fill="none"/>').join('')+
 formulas.map((f,i)=>'<rect x="10" y="'+(left(i)-14)+'" width="135" height="28" rx="5" fill="#f3e8cc" stroke="#a48465"/>'+txt(77,left(i)+4,f,12)).join('')+
 names.map((a,i)=>'<rect x="342" y="'+(right(i)-18)+'" width="173" height="36" rx="5" fill="#e1efea" stroke="#739997"/>'+a.map((s,j)=>txt(428,right(i)+(a.length===1?4:j*13-2),s,12)).join('')).join(''));
const bee=svg(80,51,'Стилизованная пчела Майя.','<ellipse cx="34" cy="14" rx="11" ry="7" fill="#b9dddc"/><ellipse cx="49" cy="13" rx="10" ry="7" fill="#b9dddc"/><ellipse cx="39" cy="30" rx="20" ry="12" fill="#efc264"/><path d="M37 20v20m8-20v20" stroke="#654f3e" stroke-width="3"/><circle cx="53" cy="28" r="8" fill="#efc264"/><circle cx="56" cy="26" r="1.5" fill="#654f3e"/>');
const rabbit=svg(115,84,'Стилизованные заяц и велосипед.','<ellipse cx="31" cy="30" rx="18" ry="14" fill="#bad5d8"/><ellipse cx="22" cy="14" rx="5" ry="13" transform="rotate(-18 22 14)" fill="#bad5d8"/><ellipse cx="34" cy="13" rx="5" ry="12" transform="rotate(12 34 13)" fill="#bad5d8"/><circle cx="34" cy="28" r="2" fill="#29425b"/><circle cx="45" cy="33" r="2" fill="#29425b"/><circle cx="35" cy="62" r="13" fill="none" stroke="#4b777f" stroke-width="3"/><circle cx="84" cy="62" r="13" fill="none" stroke="#4b777f" stroke-width="3"/><path d="M35 62l19-21 12 21H35l30-7 11-18 8 25m-11-25h10m-33 4h9" fill="none" stroke="#b65c51" stroke-width="3" stroke-linejoin="round"/>');
export const part3Page15Artwork={p3p15match:match,p3p15bee:bee,p3p15hare:rabbit};
const cell='border:1px solid #8da7a9;padding:.27rem .32rem;text-align:center';
const table=(e,filled)=>e('table',{style:'max-width:100%;border-collapse:collapse;line-height:1.35','aria-label':filled?'Заполненная таблица движения зайца':'Таблица движения зайца: всего 357 км'},
 e('thead',{},e('tr',{},...['Участок','Путь s','Скорость v','Время t'].map(v=>e('th',{scope:'col',style:cell},v)))),
 e('tbody',{},...[[ 'Бег',filled?'48 км':'? км','24 км/ч','2 ч'],['Велосипед',filled?'69 км':'? км',filled?'23 км/ч':'? км/ч','3 ч'],['Поезд',filled?'240 км':'? км','48 км/ч','5 ч']].map(([label,...row])=>e('tr',{},e('th',{scope:'row',style:cell},label),...row.map(v=>e('td',{style:cell},v))))),
 e('tfoot',{},e('tr',{},e('th',{scope:'row',style:cell},'Весь путь'),e('td',{style:cell},'357 км'),e('td',{style:cell,colspan:'2'},'—'))));
const image=(e,a)=>e('img',{...a,style:'display:block;max-width:100%;height:auto;margin:.4rem 0'});
const t2=(e,filled)=>e('div',{},e('div',{style:'display:flex;align-items:center;gap:.45rem;flex-wrap:wrap'},table(e,filled),...(filled?[]:[image(e,rabbit)])),...(filled?[]:[e('p',{},'Ответь по таблице:'),
 e('ul',{},...['а) Сколько километров заяц пробежал за первые 2 ч?','б) Сколько он проехал на поезде за последние 5 ч?','в) Сколько он проехал на велосипеде за 3 ч?','г) Какова его скорость на велосипеде?'].map(q=>e('li',{},q))),
 e('p',{},'Составь план, запиши решение в тетради и объясни, как таблица помогает найти ответ.')]));
export const part3Page15={title:'Задачи на движение',lesson:7,first:1,tasks:[
 {prompt:'Пчела Майя соединила формулы с названиями, но линии пересеклись. Проверь, сделано ли задание правильно.',items:[],illustration:e=>e('div',{},image(e,bee),image(e,match),e('p',{},'Какие другие формулы ты можешь назвать?')),work:['Веди пальцем по одной линии, не перескакивая на соседнюю. У одной карточки могут оказаться две подходящие записи.'],steps:['Все шесть соединений верны. a = b · q + r при r < b — деление с остатком.','P = a · 2 + b · 2 и P = (a + b) · 2 выражают один и тот же периметр прямоугольника.','S = a · b — площадь прямоугольника, V = a · b · c — объём прямоугольного параллелепипеда, s = v · t — путь.','Другой пример: P = a · 4 — периметр квадрата.']},
 {prompt:'Прочитай задачу и разберись, откуда взялись данные в каждой строке таблицы. Заяц бежал 2 ч со скоростью 24 км/ч, потом 3 ч ехал на велосипеде, а после этого 5 ч ехал на поезде со скоростью 48 км/ч. За все три участка он преодолел 357 км. Найди скорость на велосипеде.',items:[],illustration:e=>t2(e,false),workedIllustration:e=>t2(e,true),work:['Три строки — три участка. В каждой строке отдельно видны время, скорость и путь. Из 357 км вычти два известных расстояния, а остаток раздели на время поездки на велосипеде.'],steps:['а) Бег: путь получаем, умножив 24 км/ч на 2 ч.','24 · 2 = 48.','б) Поезд: умножаем 48 км/ч на 5 ч.','48 · 5 = 240.','в) Складываем два известных участка и вычитаем их из всего пути.','48 + 240 = 288.','357 − 288 = 69.','г) Делим 69 км на 3 ч.','69 : 3 = 23.','Ответ: скорость зайца на велосипеде 23 км/ч. Таблица помогает увидеть, какие две величины уже есть в каждой строке, а какую нужно найти по формуле.']}
]};

