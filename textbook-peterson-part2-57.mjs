const input=[0,6,9,10,12,23,34,45];
const keyLetters=['Я','Х','Р','О','З','Й','А','М'];
const keyWords=[[2,72,50,36],[30,50,28,18,72]];
const apply=n=>{const twice=2*n;return twice<20?twice+18:twice-18;};
const outputs=input.map(apply);
const answerWord=keyWords.map(row=>row.map(n=>keyLetters[outputs.indexOf(n)]).join('')).join(' ');
const initial=Array.from({length:5},(_,x)=>[[x,0,x+1,0],[x,1,x+1,1]]).flat()
 .concat(Array.from({length:6},(_,x)=>[x,0,x,1]));
const remove=[[4,0,5,0],[1,1,2,1],[4,1,5,1],[5,0,5,1]];
const add=[[0,1,0,2],[2,1,2,2],[0,2,1,2],[1,2,2,2]];
const fixed=initial.filter(edge=>!remove.some(r=>String(r)===String(edge)));
const final=fixed.concat(add);
function art(e,W,H,body,alt){
 const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf8ef"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(source),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const fruit=e=>art(e,147,76,'<g stroke="#826c70" stroke-width="1.25">'+[[25,34],[42,37],[34,49]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="9" ry="12" fill="#b397bf"/><path d="M'+x+' '+(y-12)+'q5-7 11-7" fill="none" stroke="#71936c"/>').join('')+
 '<path d="M75 52q24-17 55 0l-11 13H88z" fill="#d9b677"/><path d="M87 52q4-17 13-16 7 3 6 13 3-14 12-10 7 5 1 11" fill="#cfa87f"/><path d="M89 59h28" fill="none"/></g>',
 'Сливы и орехи, о которых говорится в блицтурнире.');
const notes=e=>e('div',{'aria-hidden':'true',style:'display:grid;width:min(100%,9.5em);margin:.35em auto;gap:.45em;padding:.35em .6em;border-radius:.4em;background:var(--pt-accent-soft,#f1e8c3);'},...Array.from({length:6},()=>e('span',{style:'display:block;min-height:.78em;border-bottom:1px dashed #8297a4;'})));
function portrait(e){
 return art(e,100,154,'<g transform="translate(49 19)" stroke="#708895" stroke-width="1.45"><path d="M-23 96q5-20 19-28h14q13 7 18 28l10 14q-35 22-76-2z" fill="#a2c2a1"/><circle cy="50" r="13" fill="#eac29e"/><path d="M-15 45Q-25 34-13 22q6-13 18-12 16 1 21 17 2 9-7 19z" fill="#dbe5d2"/><path d="M-14 45q5-8 12-32m2 32q5-16 0-30m14 31q4-10-4-22" fill="none" stroke="#8ba493"/><path d="M-12 54q6 20 20 11l6-11q-5 5-13 6z" fill="#c3a78f"/><path d="M-25 91-4 84l29 6-16 18-12-10-18 7z" fill="#e4c384" stroke="#9e845c"/><path d="M-4 85l1 13" fill="none" stroke="#a88960"/></g>',
 'Стилизованный рисунок учёного с книгой, без имени в условии.');
}
function diagram(e){
 const body='<defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto" markerUnits="strokeWidth"><path d="m0 0 6 3-6 3z" fill="#59788d"/></marker></defs>'+
 '<g stroke="#59788d" stroke-width="1.3" fill="none" marker-end="url(#arrow)"><path d="M98 31v17"/><path d="M98 70v15"/><path d="M58 103H31v25"/><path d="M138 103h27v25"/><path d="M31 150v18h44"/><path d="M165 150v18h-44"/></g>'+
 '<g stroke="#6e8b99" stroke-width="1.35"><rect x="76" y="12" width="44" height="19" rx="9" fill="#ead497"/><rect x="75" y="49" width="46" height="21" rx="4" fill="#dbe9ef"/><path d="m58 103 40-19 40 19-40 19z" fill="#dbe9ef"/><rect x="10" y="129" width="42" height="21" rx="4" fill="#dbe9ef"/><rect x="144" y="129" width="42" height="21" rx="4" fill="#dbe9ef"/><rect x="76" y="158" width="44" height="20" rx="9" fill="#ead497"/></g>'+
 '<g text-anchor="middle" fill="#384e66" font-family="sans-serif" font-size="12"><text x="98" y="26">a</text><text x="98" y="64">· 2</text><text x="98" y="107">&lt; 20?</text><text x="39" y="98">да</text><text x="157" y="98">нет</text><text x="31" y="144">+ 18</text><text x="165" y="144">− 18</text><text x="98" y="172">x</text></g>';
 return art(e,196,186,body,'Алгоритм: взять a, умножить на 2. Если результат меньше 20, прибавить 18, иначе вычесть 18. Получится x.');
}
function puzzleTable(e,solved=false){
 const visual=(cells)=>e('tr',{},...cells.map(([k,value])=>e(k?'th':'td',{...(k?{scope:'row'}:{}),style:'border:1px solid #6f8998;min-width:1.55em;height:1.48em;text-align:center;padding:0 .22em;'},value)));
 const vals=e('table',{style:'border-collapse:collapse;font-variant-numeric:tabular-nums;'},e('tbody',{},
  visual([[true,'a'],...input.map(n=>[false,String(n)])]),
  visual([[true,'x'],...outputs.map(n=>[false,solved?String(n):''])]),
  visual([[true,'Буква'],...keyLetters.map(x=>[false,x])])));
 const code=e('div',{style:'display:flex;flex-wrap:wrap;gap:.5em;'},...keyWords.map(ns=>e('table',{style:'border-collapse:collapse;font-variant-numeric:tabular-nums;'},e('tbody',{},
  visual(ns.map(n=>[false,String(n)])),visual(ns.map(n=>[false,solved?keyLetters[outputs.indexOf(n)]:'']))))));
 return e('div',{style:'display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.55rem;'},...(solved?[]:[diagram(e)]),
  e('div',{style:'display:grid;max-width:100%;overflow:auto;gap:.4em;'},vals,code),...(solved?[]:[portrait(e)]));
}
function sticks(e,edges,accents=[],alt=''){
 const has=s=>accents.some(r=>String(r)===String(s));
 const paths=edges.map(([x,y,xx,yy])=>{
  const dx=xx-x,dy=yy-y,color=has([x,y,xx,yy])?'#4b7f9c':'#b77f49';
  return '<path d="M'+(13+37*x+1.3*dx)+' '+(13+37*y+1.3*dy)+'L'+(13+37*xx-1.3*dx)+' '+(13+37*yy-1.3*dy)+'" stroke="'+color+'" stroke-width="3.3" stroke-linecap="round"/>';
 }).join('');
 const h=edges.some(v=>v[1]===2||v[3]===2)?100:64;
 return art(e,211,h,paths,alt);
}
const puzzleSticks=e=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.65rem;align-items:flex-start;'},e('figure',{style:'margin:0;'},e('figcaption',{},'Какие четыре палочки перенести'),sticks(e,initial,remove,'Исходные пять квадратов. Выделены верхняя, нижняя и правая сторона пятого квадрата и нижняя сторона второго.')),
 e('figure',{style:'margin:0;'},e('figcaption',{},'Куда положить эти палочки'),sticks(e,final,add,'После переноса осталось три маленьких квадрата и появился один квадрат размером два на два.')));
export const verificationPart2_57={input,outputs,answerWord,initial,final,remove,add};
export const pagePart2_57={title:'Решение задач',lesson:23,first:9,tasks:[
 {prompt:'Игорь проболел a дней, Сергей — b дней. Объясни, что можно узнать из каждого выражения.',items:['a + b','b − a','b : a'],
  work:['a + b — суммарное число дней болезни у двух ребят, если сложить их длительности.','b − a — на сколько дней Сергей болел дольше Игоря, если b не меньше a.','b : a — во сколько раз длительность болезни Сергея больше длительности болезни Игоря, если b больше a и a не равно нулю.'],
  steps:['Сложение объединяет количества, разность показывает различие на сколько, деление сравнивает во сколько раз. Сумма длительностей не говорит, сколько дней мальчики болели одновременно.']},
 {prompt:'Блицтурнир. Для каждого вопроса запиши буквенное выражение.',items:[
  'а) Маша съела a слив, Миша — b слив. Сколько слив они съели вдвоём?',
  'б) Маша съела a слив, Миша — b слив. На сколько больше слив съела Маша?',
  'в) Маша съела a слив, Миша — b слив. Во сколько раз меньше слив съел Миша?',
  'г) У Тани a орехов, у Лены на b орехов больше. Сколько орехов у Лены?',
  'д) У Тани a орехов, у Лены на b орехов больше. Сколько орехов у девочек вместе?',
  'е) У Тани a орехов, это на b орехов меньше, чем у Лены. Во сколько раз орехов у Лены больше?'],illustration:e=>e('div',{},fruit(e),notes(e)),
  work:['а) a + b слив.','б) a − b слив.','в) a : b раз.','г) a + b орехов.','д) a + (a + b) орехов.','е) (a + b) : a раз.'],
  steps:['Вопросы «вместе», «на сколько больше» и «во сколько раз меньше» означают соответственно сложение, вычитание и деление.','У Лены a + b орехов. В д) прибавляем к этому орехи Тани, в е) делим на количество орехов Тани.']},
 {prompt:'Выполни команды схемы для всех чисел a и заполни таблицу в тетради. По числам внизу расшифруй имя математика и поэта, который участвовал в создании календаря. Найди сведения о нём.',items:[],illustration:e=>puzzleTable(e),workedIllustration:e=>puzzleTable(e,true),
  work:input.map((n,i)=>n+' × 2 = '+(n*2)+'; '+(n*2<20?'прибавляем':'вычитаем')+' 18 → '+outputs[i]+', буква '+keyLetters[i]+'.').concat([
   'Получилось: '+answerWord+'.',
   'Омар Хайям — персидский математик, астроном и поэт. Он участвовал в работе над солнечным календарём Джалали, введённым в 1079 году.']),
  steps:['Сравни с 20 число после умножения. Если получилось ровно 20, ответ на вопрос «меньше 20?» — нет, значит, нужно вычесть 18.','Заменяй числа в двух нижних таблицах соответствующими буквами сверху.']},
 {prompt:'Составь из 16 палочек пять квадратов в ряд по образцу. Переложи четыре палочки, чтобы получилось четыре квадрата.',items:[],
  illustration:e=>sticks(e,initial,[],'Пять одинаковых квадратов составлены в один ряд из шестнадцати палочек.'),workedIllustration:puzzleSticks,
  work:['Один вариант: перемести верхнюю, нижнюю и правую стороны пятого квадрата и нижнюю сторону второго квадрата.','Продли вниз левую сторону первого квадрата и правую сторону второго. Соедини концы двумя палочками.','Получилось четыре квадрата: три маленьких и один большой, со стороной в две палочки.'],
  steps:['Не убирай общую сторону между четвёртым и пятым квадратами. Цветом выделены одни и те же четыре палочки в начале и после перестановки.','Посчитай и маленькие, и большой квадрат.']}
 ]};
