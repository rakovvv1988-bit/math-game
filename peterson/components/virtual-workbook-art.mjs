/* Original diagrams for the interactive sheet. Never render a worked diagram or the solutions dataset. */
export const pageTitles={
 '1/6':'Умножение, время и числовой ряд',
 '2/3':'Прямоугольники и умножение столбиком',
 '2/9':'Площадь, выражения и множества',
 '2/11':'Умножение, единицы и логика',
 '2/14':'Деление уголком и величины',
 '2/15':'Остатки, величины и стоимость',
 '2/16':'Первые шаги деления уголком',
 '2/17':'Уравнения и возраст',
 '2/18':'Как делить по разрядам',
 '2/19':'Деление, уравнения и массы',
 '2/20':'Порядок действий и множества',
 '2/21':'Выражения, множества и задача о кроликах',
 '2/22':'Круглые числа и упрощение деления',
 '2/23':'Деление уголком, уравнения и звери',
 '2/24':'Два варианта · Деление, корзины и отрезки',
 '2/25':'Продолжение · Величины, цифры и треугольники',
 '2/26':'Деление с остатком и числовой ряд',
};
const node=(tag,attrs,text)=>{const a=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [k,v] of Object.entries(attrs))a.setAttribute(k,String(v));if(text)a.textContent=text;return a;};
const line=(x1,y1,x2,y2,ext={})=>node('line',{x1,y1,x2,y2,stroke:'currentColor','stroke-width':2.4,'stroke-linecap':'round',...ext});
const circle=(cx,cy,r,ext={})=>node('circle',{cx,cy,r,...ext});
const rect=(x,y,width,height,ext={})=>node('rect',{x,y,width,height,rx:4,stroke:'currentColor','stroke-width':1.3,...ext});
const label=(x,y,text,attrs={})=>node('text',{x,y,'text-anchor':'middle','font-size':14,'font-family':'system-ui','font-weight':750,'class':'vw-label',...attrs},text);
const art=(viewBox,children,decoration=true)=>{
 const box=document.createElement('span');box.className='vw-figure';
 const graphic=node('svg',{viewBox,focusable:'false','aria-hidden':'true'});
 if(decoration)box.setAttribute('aria-hidden','true');
 graphic.append(...children);box.append(graphic);return box;
};
const accent=(color)=>({fill:'var(--vp-'+color+')'});
const segment=()=>art('0 0 310 66',[
 line(27,30,283,30),...[...('АБВГДЕ')].flatMap((t,i)=>{
  const x=27+i*51.2;return [circle(x,30,4.6,{class:'vw-point'}),label(x,55,t)];
 })
]);
const triangle=()=>art('0 0 300 139',[
 ...[35,111,189,265].map(x=>line(150,10,x,115)),
 line(96,60,204,60,{class:'vw-diagram-stroke'}),line(35,115,265,115,{class:'vw-diagram-stroke'}),
 circle(150,10,3,{class:'vw-point'})
]);
const blockPlace=()=>art('0 0 320 95',[
 ...[22,80,138,196].flatMap(x=>[rect(x,16,43,43,accent('blue')),...[1,2,3].flatMap(i=>[
  line(x,16+i*10.75,x+43,16+i*10.75,{'stroke-width':.45}),line(x+i*10.75,16,x+i*10.75,59,{'stroke-width':.45})
 ])]),
 ...[24,56,88,120,152,184].map(x=>rect(x,71,22,10,accent('gold'))),
 label(268,38,'сотни'),label(263,81,'десятки')
]);
const venn=()=>art('0 0 250 110',[
 circle(104,48,34,{fill:'none',stroke:'var(--vp-action)','stroke-width':2,'stroke-dasharray':'5 3'}),
 circle(145,48,34,{fill:'none',stroke:'currentColor','stroke-width':2,'stroke-dasharray':'5 3'}),
 circle(126,72,34,{fill:'none',stroke:'currentColor','stroke-width':2,'stroke-dasharray':'5 3'}),
 label(83,38,'A'),label(168,38,'B'),label(126,98,'C')
]);
const ruler=()=>art('0 0 320 62',[
 rect(32,13,256,33,accent('gold')),
 ...Array.from({length:25},(_,i)=>line(40+i*10,13,40+i*10,i%4===0?36:24,{'stroke-width':1.3}))
]);
const bar=(kind,which='first')=>{
 const kids=[];
 if(kind==='fish'){
  [76,104,144].forEach((w,i)=>{
   const y=22+i*33;kids.push(rect(26,y,w,17,accent(['blue','green','gold'][i])));
   const x=211+16*i;kids.push(node('path',{d:`M ${x} ${y+8} q 19 -15 34 0 q -15 15 -34 0 l -10 -7 v 14 z`,...accent('blue'),stroke:'currentColor','stroke-width':1.2}),circle(x+24,y+7,1.9,{class:'vw-point'}));
  });
 } else{
  const w1=which==='first'?142:95,w2=which==='first'?95:142;
  kids.push(rect(24,16,w1,20,accent('blue')),rect(24,49,w2,20,accent('green')));
  if(kind==='basket'){
   kids.push(node('path',{d:'M218 45 C216 16 258 16 254 45 M206 43 L266 43 L257 75 L215 75 Z',stroke:'currentColor','stroke-width':2,fill:'var(--vp-gold)'}));
   for(const [x,y] of [[221,35],[236,29],[250,36]])kids.push(circle(x,y,6,{...accent('green'),stroke:'currentColor','stroke-width':1.1}));
  }else if(kind==='pen'){
   kids.push(node('path',{d:'M211 23 L259 71 L251 79 L203 31 L201 21 Z',...accent('gold'),stroke:'currentColor','stroke-width':2}));
   kids.push(line(209,36,217,28));
  }else if(kind==='beds'){
   kids.push(rect(202,22,76,21,accent('green')),rect(202,51,76,21,accent('gold')));
   for(const x of [214,232,250,266])kids.push(circle(x,32,3.8,{class:'vw-point'}),circle(x,61,3.8,{class:'vw-point'}));
  }else if(kind==='rectangle'){
   kids.push(rect(206,13,62,55,{fill:'none','stroke-dasharray':'4 3'}));
  }
 }
 return art(kind==='fish'?'0 0 300 117':'0 0 300 89',kids);
};
const rabbit=()=>art('0 0 315 91',[
 ...[18,88,158,228].flatMap((x,i)=>[rect(x,52,61,27,accent(i%2?'gold':'blue')),...[1,2,3].map(n=>line(x+n*15,53,x+n*15,78,{'stroke-width':.8}))]),
 node('path',{d:'M128 32 Q126 26 134 22 Q133 1 140 3 Q145 3 146 16 Q151 1 156 5 Q158 10 151 23 Q164 29 159 38 Q154 49 139 43 Z',fill:'var(--vp-green)',stroke:'currentColor','stroke-width':1.5}),
 circle(149,29,1.6,{class:'vw-point'})
]);
const comparisons=()=>art('0 0 330 79',[
 ...[35,114,193,272].flatMap((x,i)=>[
  circle(x,25,17,{...accent(['blue','green','gold','blue'][i]),stroke:'currentColor','stroke-width':1.1}),
  label(x,30,'?',{'font-size':16})
 ]),line(26,59,289,59,{class:'vw-diagram-stroke','stroke-dasharray':'4 5'})
]);
const blanks=()=>art('0 0 295 75',Array.from({length:8},(_,i)=>rect(15+i*33,16,25,25,{fill:'none','stroke-dasharray':'3 3'})));
const inAlt='Схема для задания. Размеры условны.';
const data={
 '2-009-4':{prompt:'У прямоугольника сумма длин соседних сторон 17 см. Одна сторона длиннее другой на 5 см. Найди площадь и периметр.',figure:()=>bar('rectangle','second'),aside:inAlt},
 '2-009-6-star':{prompt:'Назови выделенные области на трёх рисунках.',figure:venn,aside:'Здесь условные контуры без закраски. Закраску возьми с рисунков в своей тетради.'},
 '2-014-1-2':{prompt:'Проверь частные и остатки в исходных записях. Исправь неверные.'},
 '2-014-1-3a':{prompt:'Сложи и вычти длины. Ответ запиши в метрах и сантиметрах.'},
 '2-014-1-3b':{prompt:'Сложи и вычти массы. Ответ запиши в тоннах и килограммах.'},
 '2-014-1-4-star':{prompt:'Для каждого равенства укажи допустимые значения x, при которых оно верно. Если таких значений нет, объясни почему.'},
 '2-015-2-3a':{prompt:'Вычисли длину и запиши её в километрах и метрах.',formula:['54 км 50 м − 9 км 708 м + 67 000 см'],aside:'Среднее число показано с исправлением опечатки.'},
 '2-015-4':{prompt:'Ручка вместе с подарочной упаковкой стоит 240 ₽. Ручка на 20 ₽ дороже упаковки. Сколько стоит ручка без упаковки?',figure:()=>bar('pen'),aside:inAlt},
 '2-017-5':{figure:()=>bar('pairs','second'),aside:inAlt},
 '2-017-6-star':{prompt:'Андрею и Сергею вместе 11 лет, Лене и Вере вместе 15. Сергей на год старше Лены, а вместе им 13. Сколько лет каждому?',figure:comparisons},
 '2-018-1a':{prompt:'Раздели 460 на 2 четырьмя способами: по разрядам на рисунке, делением суммы, через десятки и уголком. Запиши свою цель и план.',figure:blockPlace,aside:'Это авторская схема исходного числа, а не рисунок из тетради.'},
 '2-019-5-star':{prompt:'Три медведя весят на 240 кг больше трёх тигров, но на 80 кг меньше четырёх тигров. Найди массу одного тигра.',figure:comparisons},
 '2-021-3':{prompt:'Всего 44 кролика. Пять чёрных, серых втрое больше, а остальных белых рассадили поровну в четыре клетки. Сколько белых кроликов в одной клетке?',figure:rabbit},
 '2-022-1':{figure:ruler,aside:'Заполни разряды без подсказки готовых чисел.'},
 '2-022-2b':{angle:[371000,700]},
 '2-022-3a':{formula:['187 500 : 500 = □ : □ = □']},
 '2-022-3b':{formula:['528 000 : 300 = □ : □ = □']},
 '2-023-4a':{prompt:'Раздели уголком, затем проверь умножением.',angle:[1449000,70]},
 '2-023-4b':{prompt:'Раздели уголком, затем проверь умножением.',angle:[72855000,900]},
 '2-023-6-star':{prompt:'Лось тяжелее собаки. Кролик легче зайца. Собака тяжелее зайца. Назови самого лёгкого и самого тяжёлого зверя.',figure:comparisons},
 '2-024-1-3':{prompt:'В двух корзинах всего 75 груш. Во второй на 9 меньше, чем в первой. Сколько груш в каждой корзине?',figure:()=>bar('basket'),aside:inAlt},
 '2-024-1-4-star':{figure:segment,aside:'Шесть отметок слева направо: А, Б, В, Г, Д, Е.'},
 '2-025-2-3':{prompt:'С двух грядок собрали 56 ягод клубники. С первой грядки на 12 ягод больше, чем со второй. Сколько ягод собрали с каждой грядки?',figure:()=>bar('beds'),aside:inAlt},
 '2-025-2-4-star':{figure:triangle,aside:'Из общей вершины выходят четыре луча. Две перекладины соединяют крайние лучи.'},
 '2-025-6-star':{prompt:'Саша, Паша и Антон поймали 29 карасей. Саша поймал на 4 больше Антона, Паша на 1 больше Антона. Сколько поймал каждый?',figure:()=>bar('fish')},
 '2-026-2a':{prompt:'Раздели уголком с исходными числами. Запиши проверку, свой вопрос о делении круглых чисел и план.',angle:[58000,700]},
 '2-026-4-star':{prompt:'Найди правило ряда и запиши три следующих числа.',formula:['2, 5, 7, 12, 19, 31, □, □, □']},
};
export function exerciseArt(fullId){
 const raw=data[fullId.replace(/^peterson-workbook-/,'')];return raw?.figure?{...raw,figure:raw.figure()}:raw;
}
export function tasksOnPaper(card){
 if(['peterson-workbook-1-006-8-1','peterson-workbook-1-006-8-2','peterson-workbook-1-006-8-3-star','peterson-workbook-1-006-9-1','peterson-workbook-2-011-4-star'].includes(card.id))return 'Исходные данные посмотри в своей печатной тетради.';
 return null;
}

// Decorative sketch only. It never gives a dimension, time, count, or answer.
export function workbookMarginArt(cards){
 const types=cards.map(x=>String(x.type??x.visualization?.kind??'')).join(' ');
 if(/clock|time|calendar|duration/.test(types)){
  return art('0 0 124 86',[
   circle(62,45,36,{fill:'var(--vp-gold)',stroke:'currentColor','stroke-width':2}),
   circle(62,45,26,{fill:'var(--vp-paper)',stroke:'currentColor','stroke-width':1}),
   ...[[62,20,62,27],[62,63,62,70],[36,45,43,45],[82,45,89,45]].map(coords=>line(...coords)),
   circle(62,45,3,{class:'vw-point'})
  ]);
 }
 if(/geometry|reflection|perimeter|measure|area|conversion/.test(types)){
  return art('0 0 124 86',[
   node('path',{d:'M22 69 L22 18 L74 69 Z',fill:'var(--vp-blue)',stroke:'currentColor','stroke-width':'2','stroke-linejoin':'round'}),
   node('path',{d:'M32 59 L32 40 L51 59 Z',fill:'var(--vp-paper)',stroke:'currentColor','stroke-width':'1.4','stroke-linejoin':'round'}),
   rect(66,39,26,35,accent('gold')),
   ...[45,51,57,63,69].map(y=>line(67,y,73,y,{'stroke-width':.85}))
  ]);
 }
 return art('0 0 124 86',[
  rect(16,12,74,59,accent('blue')),rect(20,15,66,55,{fill:'var(--vp-paper)'}),
  ...[27,37,48,59].map(y=>line(25,y,83,y,{'stroke-width':.7})),... [33,44,55,66,77].map(x=>line(x,17,x,69,{'stroke-width':.7})),
  node('path',{d:'M81 63 L104 14 L112 18 L89 67 L81 74 Z',fill:'var(--vp-gold)',stroke:'currentColor','stroke-width':'2','stroke-linejoin':'round'})
 ]);
}
