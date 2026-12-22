const inputs=[0,6,8,16,18,20,36,42,54,70,92,200];
const letters=[...'ЧУМОЛНВЮЩЕПЬ'];
const code=[[61,23],[177,105,15,115,201,19,105],[33,201,123,201,25,115,159]];
const midpoint=a=>(a+64)/2;
const value=a=>{const n=midpoint(a);return n%2?n*3:n-17;};
const values=inputs.map(value);
const decoded=Object.fromEntries(values.map((x,i)=>[x,letters[i]]));
const title=code.map(row=>row.map(x=>decoded[x]).join('')).join(' ');
const fig=(width,height,alt,xml)=>({width,height,alt,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'"><rect width="'+width+'" height="'+height+'" rx="10" fill="#faf7ec"/><g fill="#203841" font-family="system-ui,sans-serif">'+xml+'</g></svg>')});
const label=(x,y,t,size=13,mod='')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" '+mod+'>'+t+'</text>';
const shift=(x,y,s)=>'<g transform="translate('+x+' '+y+')">'+s+'</g>';
const img=(e,a)=>e('img',{...a,style:'display:block;max-width:100%;height:auto'});
const tile=(x,y,w,h,t,fill='#dceae2',font=13)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+fill+'" stroke="#64867d"/>'+label(x+w/2,y+h/2+4,t,font);
const path=(d,mod='')=>'<path d="'+d+'" stroke="#426d77" fill="none" stroke-width="1.5" '+mod+'/>';
const river=(solved=false)=>{
 const boat='<path d="M1 22h68l-12 13H14z" fill="#527e8b" stroke="#315965"/><path d="M21 21l8-10h22l12 10" fill="#dbece1" stroke="#567f75"/><circle cx="43" cy="12" r="6" fill="#e1af77"/>';
 return fig(355,118,solved?'Общая пристань между катерами. Один прошёл 56 км, второй 28 км. Между катерами 84 км.':'Два катера расходятся в противоположных направлениях от одной пристани.', 
 '<rect x="10" y="52" width="335" height="43" rx="15" fill="#ceeaeb"/>'+
 ['M17 69q13-9 26 0t26 0t26 0t26 0','M204 82q13-9 26 0t26 0t26 0t26 0t26 0'].map(x=>path(x)).join('')+
 '<path d="M159 56l17-18 17 18Z" fill="#d79955"/><rect x="162" y="56" width="28" height="10" rx="2" fill="#9d6340"/>'+
 shift(23,43,boat)+shift(332,43,'<g transform="scale(-1 1)">'+boat+'</g>')+
 path('M159 36H53l8-5m-8 5 8 5M194 36h106l-8-5m8 5-8 5')+
 label(94,24,solved?'Первый: 56 км':'Первый катер',12)+label(265,24,solved?'Второй: 28 км':'Второй катер',12)+label(177,111,solved?'Между ними 84 км':'Пристань',12));
};
const line=(d)=>path(d,'marker-end="url(#p22arrow)"');
const algorithm=fig(355,196,'Начни с a. Прибавь 64 и раздели на 2. Если получилось чётное, вычти 17; если нечётное, умножь на 3. Запиши x.',
 '<defs><marker id="p22arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0 0L6 3L0 6Z" fill="#426d77"/></marker></defs>'+
 line('M177 31v10')+line('M177 62v10')+line('M177 93v9')+line('M116 117H87v24')+line('M238 117h29v24')+line('M87 162v16h55')+line('M267 162v16h-55')+
 tile(145,8,64,23,'a','#efd6a4')+tile(139,42,77,21,'+ 64')+tile(139,73,77,21,': 2')+
 '<path d="M177 102l61 15-61 16-61-16z" fill="#f3e4c4" stroke="#64867d"/>'+label(177,121,'Чётное?')+label(99,113,'да',11)+label(254,113,'нет',11)+tile(51,142,72,21,'− 17')+tile(231,142,72,21,'· 3')+tile(143,168,69,21,'x','#efd6a4'));
const table=(done=false)=>fig(355,158,inputs.map((a,i)=>'a '+a+', буква '+letters[i]+(done?', x '+values[i]:'')).join('; '),
  [0,6].map((start,j)=>[['a',...inputs.slice(start,start+6)],['x',...(done?values.slice(start,start+6):Array(6).fill('□'))],['Буква',...letters.slice(start,start+6)]].map((row,r)=>row.map((v,i)=>tile(7+i*49,8+(j*3+r)*24+j*5,45,22,v,i===0?'#ead6a9':r===2?'#f2e7d0':'#eef4ee',12)).join('')).join('')).join(''));
const blocks=(done=false)=>fig(355,151,(done?title+'. ':'Заполни буквами три слова. ')+code.map(row=>row.join(', ')).join('; '),
 code.map((row,j)=>row.map((n,i)=>tile(12+i*48,7+j*48,43,20,n,'#dceae2',12)+tile(12+i*48,28+j*48,43,20,done?decoded[n]:'□','#f3e4c4',13)).join('')).join(''));
const cards=fig(237,57,'Четыре отдельные карточки с цифрами 0, 2, 5 и 9.',[0,2,5,9].map((d,i)=>tile(8+i*57,10,49,35,d,i===0?'#efd6a4':'#dceae2',17)).join(''));
export const pagePart2_22={title:'Деление на однозначное число углом: 460 : 2',lesson:9,first:7,tasks:[
{prompt:'От одной пристани два катера пошли в разные стороны. Первый прошёл 56 км, второй — вдвое меньше. Как далеко они теперь друг от друга? На сколько километров первый прошёл больше?',items:[],illustration:e=>img(e,river()),solutionArt:river(true),
 work:['56 : 2 = 28','56 + 28 = 84','56 − 28 = 28','Ответ: между катерами 84 км; первый прошёл на 28 км больше.'],
 steps:['Для расстояния между катерами сложи пути: каждый удалялся от пристани в свою сторону.','Для вопроса «на сколько больше» сравни пути вычитанием.']},
{prompt:'Придумай задачу для каждого выражения.',items:['а) (240 : 6) · 9','б) 560 : (350 : 5)'],
 work:['а) Шесть одинаковых корзин вмещают 240 яблок. Сколько таких яблок поместится в девять корзин?','240 : 6 = 40','40 · 9 = 360','Ответ: 360 яблок.','б) Пять одинаковых мешков вмещают 350 кг зерна. Сколько таких мешков нужно для 560 кг?','350 : 5 = 70','560 : 70 = 8','Ответ: восемь мешков.'],
 steps:['В первом выражении узнаём, сколько в одной группе, затем умножаем на число групп.','Во втором делим общее количество на размер одной группы. Сократи по одному конечному нулю: 560 : 70 = 56 : 7.']},
{prompt:'Найди «лишнее» число несколькими способами. Объясни признак для каждого ответа.',items:['35, 44, 56, 80, 71, 125, 26'],
 work:['44 — единственное число с одинаковыми цифрами.','80 — единственное, которое оканчивается нулём.','125 — единственное трёхзначное.','56 — у него сумма цифр 11, у всех остальных она равна 8.'],
 steps:['Сравни числа по количеству цифр, по последней цифре и по сумме цифр. Одного общего ответа здесь нет.']},
{prompt:'Викторина «Волшебные слова». Для каждого a вычисли x по схеме и заполни таблицу. По парам число–буква прочитай название сказки, назови героя и его волшебные слова.',items:[],
 illustration:e=>e('figure',{style:'margin:0;display:grid;gap:8px'},img(e,algorithm),img(e,table()),img(e,blocks())),
 workedIllustration:e=>e('figure',{style:'margin:0;display:grid;gap:8px'},img(e,table(true)),img(e,blocks(true))),
 work:inputs.map((a,i)=>'a = '+a+' → '+(a+64)+' → '+midpoint(a)+(midpoint(a)%2?' · 3':' − 17')+' → x = '+values[i]+' ('+letters[i]+').').concat(['Сказка: «По щучьему веленью».','Герой — Емеля. Он говорил: «По щучьему веленью, по моему хотенью!»']),
 steps:['Проверяй чётность после сложения и деления. Например, для a = 0 выходит 32: это чётное число, значит, из 32 вычитаем 17.','Для каждого x запомни соответствующую букву. Затем подставляй буквы на места чисел именно в том порядке, как идут три слова.']},
{prompt:'Сколько нулей в числе, которое получается, если сложить триллион, миллиард, миллион, тысячу и единицу?',items:[],
 work:['1 000 000 000 000 + 1 000 000 000 + 1 000 000 + 1 000 + 1 = 1 001 001 001 001.','Ответ: 8 нулей.'],
 steps:['Каждое из пяти слагаемых даёт одну единицу в своём классе. После первой единицы идут четыре тройки 001; в каждой по два нуля.']},
{prompt:'Из четырёх карточек с цифрами 0, 2, 5 и 9 составь все возможные двузначные числа. Сколько их?',items:[],illustration:e=>img(e,cards),
 work:['С 2 в десятках: 20, 25, 29.','С 5 в десятках: 50, 52, 59.','С 9 в десятках: 90, 92, 95.','3 · 3 = 9','Ответ: 9 чисел.'],
 steps:['Ноль не берём в десятки: запись вроде 02 — это не двузначное число.','Для каждого из трёх вариантов десятков остаются три карточки для единиц. Одну карточку нельзя использовать дважды.']}
]};
