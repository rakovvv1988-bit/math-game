function art(e,W,H,content,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const bear=e=>art(e,114,82,'<g stroke="#aa8a6e" stroke-width="1.2"><path d="M37 67q-5-24 13-27 21-4 26 12l-2 17q-18 15-37-2z" fill="#c99573"/><circle cx="58" cy="40" r="13" fill="#d5a076"/><circle cx="47" cy="31" r="5" fill="#bd8a70"/><circle cx="68" cy="31" r="5" fill="#bd8a70"/><ellipse cx="57" cy="45" rx="8" ry="5" fill="#edd2a1"/><circle cx="54" cy="39" r="1.1" fill="#615656"/><circle cx="62" cy="39" r="1.1" fill="#615656"/><ellipse cx="57" cy="44" rx="2.2" ry="1.7" fill="#615656"/><path d="M46 10q8-11 20-3 15-4 20 9 2 9-10 11l-17-1-8 5 1-8q-8-2-6-13z" fill="#ece7d9"/><g fill="#e1c37a"><path d="M18 29q4-8 10-1 4 9-4 10-5 0-6-9z"/><path d="M89 33q-1-9 5-10 7-1 8 8-2 7-9 7z"/></g></g><text x="64" y="21" text-anchor="middle" fill="#a46980" font-size="12" font-family="sans-serif">a b</text>','Медвежонок думает о буквах a и b; рядом две пчёлы.');
const clown=e=>art(e,115,99,'<g stroke="#9e8d86" stroke-width="1.1"><circle cx="30" cy="20" r="10" fill="#e9dcc0"/><circle cx="58" cy="13" r="9" fill="#dbe9d8"/><circle cx="79" cy="26" r="10" fill="#dfdfea"/><path d="M39 80q-6-23 13-29 17-11 29 7l7 22-21 7z" fill="#94bac4"/><circle cx="60" cy="44" r="13" fill="#edc199"/><path d="M47 42l5-22 8 13 14-7-4 18z" fill="#ca96aa"/><circle cx="59" cy="46" r="3" fill="#cc8c85"/><path d="M36 77l21-9 39 5-19 18-38-4z" fill="#eee7d0"/></g><g fill="#86697e" text-anchor="middle" font-family="sans-serif"><text x="30" y="24" font-size="10">1</text><text x="58" y="17" font-size="10">3</text><text x="79" y="30" font-size="10">2</text><text x="65" y="83" font-size="12">264</text></g>','Клоун с карточками чисел.');
const digitRows=[[156,324],[1302,264],[248,536]];
const chunks=(a,b)=>Array.from(String(b),Number).reverse().map((digit,i)=>[a*digit,10**i]);
function stackRows(a,b,mode='shift'){
 const parts=chunks(a,b),W=String(a*b).length+2;
 const pad=x=>String(x).padStart(W,' ');
 const separator='─'.repeat(W);
 const bRow='×'+String(b).padStart(W-1,' ');
 const lines=parts.map(([n,s],i)=>{
  let row=mode==='shift'?pad(String(n)+' '.repeat(i)):pad(n*s);
  if(i===1)row='+'+row.slice(1);
  return row;
 });
 return [...(mode==='sum'?[]:[pad(a),bRow,separator]),...lines,separator,pad(a*b)];
}
const display=(e,rows,alt)=>e('pre',{class:'textbook-written-stack','aria-label':alt,style:'margin:.25rem;font-family:ui-monospace,monospace;white-space:pre;font-variant-numeric:tabular-nums;'},rows.join('\n'));
const flex=(e,...children)=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem;'},...children);
function grid(e,worked){
 const labels=worked?['4','20','300']:['b','c','d'];
 const values=['156 × 4 = 624','156 × 20 = 3 120','156 × 300 = 46 800'];
 const width=worked?144:82;
 const body='<rect x="28" y="25" width="'+width+'" height="78" fill="'+(worked?'#e4f0e2':'#fbfaee')+'" stroke="#748891" stroke-width="1.45"/>'+
 '<path d="M28 51h'+width+'m'+(-width)+' 26h'+width+'" stroke="#748891" stroke-width="1.45"/>'+
 '<g fill="#506776" font-size="12" font-family="sans-serif"><text x="'+(28+width/2)+'" y="17" text-anchor="middle">'+(worked?'156':'a')+'</text>'+
 labels.map((x,i)=>'<text x="23" y="'+(43+26*i)+'" text-anchor="end">'+x+'</text>').join('')+
 (worked?values.map((s,i)=>'<text x="'+(28+width/2)+'" y="'+(43+26*i)+'" text-anchor="middle">'+s+'</text>').join(''):'')+'</g>';
 return art(e,width+39,109,body,worked?'Ширина 156, высоты 4, 20 и 300. Площади 624, 3 120 и 46 800.':'Ширина прямоугольника a, высоты частей b, c и d.');
}
const method=e=>flex(e,grid(e,true),display(e,stackRows(156,324,'sum'),'Сложение 624, 3 120 и 46 800.'),e('span',{'aria-hidden':'true'},'→'),
 display(e,stackRows(156,324,'full'),'Письменное умножение на 324 с конечными нулями в частичных произведениях.'),e('span',{'aria-hidden':'true'},'→'),
 display(e,stackRows(156,324),'Письменное умножение на 324: десятки сдвинуты на один разряд, сотни на два.'));
function colorStack(e){
 const blue='#b9dbe5',pink='#e6b7cd',gold='#efcf86',white='#fffdf3';
 const rows=[[45,7,4,white],[59,25,1,gold],[73,25,1,pink],[87,25,1,blue],[45,44,4,blue],[31,62,4,pink],[17,80,4,gold],[17,100,6,white]];
 const svg=rows.flatMap(([x,y,n,c])=>Array.from({length:n},(_,i)=>'<rect x="'+(x+i*14)+'" y="'+y+'" width="11" height="13" rx="1" fill="'+c+'" stroke="#7f8e84"/>')).join('')+
 '<path d="M33 41h66M15 97h84" stroke="#718884" stroke-width="1.1"/><g fill="#75847f" font-family="sans-serif" font-size="12"><text x="29" y="37">×</text><text x="4" y="74">+</text></g>';
 return art(e,107,117,svg,'Цветовая схема умножения. Голубая строка без сдвига, розовая сдвинута на один разряд, жёлтая на два.');
}
const rule='Умножение многозначного числа на трёхзначное.\nУмножь первое число на цифру единиц второго, затем на цифры десятков и сотен. Частичное произведение для десятков запиши на один разряд левее, а для сотен — на два. Сложи три строки.';
const example=e=>e('div',{},e('strong',{},'Пример: 1 302 × 264'),flex(e,display(e,stackRows(1302,264),'Частичные произведения: 5 208, 78 120, 260 400. Итог 343 728.'),colorStack(e),clown(e)));
export const verificationPart3_38={digitRows,stacks:digitRows.map(([a,b])=>stackRows(a,b)),products:[50544,343728,132928],packageCounts:[6,30,500,536,5360]};
export const pagePart3_38={title:'Умножение на трёхзначное число',lesson:18,first:1,rule,ruleAfter:1,ruleIllustration:example,tasks:[
 {prompt:'Разбери, как умножение на сумму помогает умножать на трёхзначное число.',items:[],
  illustration:e=>e('div',{},e('p',{},'а) Объясни верхнюю схему и закончи вычисление.'),
   flex(e,grid(e,false),e('div',{},e('p',{},'a × (b + c + d) = a × b + a × c + a × d'),e('p',{},'156 × 324 = 156 × (300 + 20 + 4) = …')),bear(e)),
   e('p',{},'б) По нижней схеме объясни, как записать то же умножение столбиком.'),method(e)),
  work:['156 × 4 = 624','156 × 20 = 3 120','156 × 300 = 46 800','624 + 3 120 = 3 744','3 744 + 46 800 = 50 544','156 × 324 = 50 544'],
  steps:['а) Ширина у трёх частей одинакова. Умножаем её на каждую из трёх высот и складываем площади частей. Для 324 это 300, 20 и 4.','б) В первой строке 624 единицы. Вторая строка 312 десятков, поэтому её сдвигаем на один разряд. Третья строка 468 сотен, её сдвигаем на два разряда. После сложения получаем 50 544.']},
 {prompt:'В каждой упаковке 248 ластиков. Найди по готовой записи, сколько ластиков в 536 упаковках. Можно ли по ней определить числа для 6, 30, 500 и 5 360 упаковок?',items:[],
  illustration:e=>display(e,stackRows(248,536),'Запись умножения 248 на 536 в столбик с тремя частичными произведениями.'),
  work:['248 × 6 = 1 488 (ластиков)','248 × 30 = 7 440 (ластиков)','248 × 500 = 124 000 (ластиков)','1 488 + 7 440 = 8 928 (ластиков)','8 928 + 124 000 = 132 928 (ластиков)','132 928 × 10 = 1 329 280 (ластиков)'],
  steps:['Умножение на 6, 30 и 500 видно в трёх строках под чертой: 1 488 единиц, 744 десятка и 1 240 сотен. Сумма 132 928 — число ластиков в 536 упаковках. Для 5 360 упаковок увеличиваем это число в десять раз.']}
]};
