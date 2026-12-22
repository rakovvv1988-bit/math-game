import {wideTextbookColumn} from './textbook-peterson-part3-10.mjs?v=20261222-part3-p10';
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const V=[
 [1,1,0,'ЧЕТЫРЁХУГОЛЬНИК','Какой это многоугольник?'],
 [2,4,0,'ДВА','Натуральное число из одной цифры.'],
 [3,8,0,'УРАВНЕНИЕ','Равенство с неизвестным, которое требуется найти.'],
 [4,3,2,'ЧАС','Одна из единиц времени.'],
 [5,6,1,'ВЫСКАЗЫВАНИЕ','Предложение, которое может быть верным или неверным.'],
 [6,12,1,'НЕРАВЕНСТВО','Запись сравнения со знаком > либо <.'],
 [7,10,5,'СУММА','Что получается при сложении?'],
 [8,14,7,'РАЗНОСТЬ','Что получается при вычитании?'],
 [9,8,10,'ГОД','Ещё одна единица времени.'],
 [10,5,12,'ЛУЧ','Как называется эта часть прямой?']
];
const H=[
 [4,3,2,'ЧАСЫ','Прибор, показывающий время.'],
 [5,6,1,'ВЫРАЖЕНИЕ','Математическая запись из чисел, букв и знаков действий.'],
 [11,10,3,'КОРЕНЬ','Число, при котором после подстановки уравнение становится верным равенством.'],
 [12,5,5,'РАВЕНСТВО','Запись с математическим знаком =.'],
 [13,3,7,'ВЕСЫ','Прибор, которым определяют массу.'],
 [14,10,8,'МАССА','Одна из измеряемых величин.'],
 [15,0,9,'ФОРМУЛА','Равенство, выражающее связь величин.'],
 [16,3,12,'КАЛЕНДАРЬ','Способ вести счёт больших промежутков времени.'],
 [17,1,14,'КУБ','Прямоугольный параллелепипед, у которого все три измерения равны.'],
 [18,5,14,'ЧАСТНОЕ','Результат операции деления.'],
 [19,13,13,'СТО','Самое маленькое трёхзначное число.']
];
const cells=new Map();
for(const [list,dx,dy] of [[V,0,1],[H,1,0]])for(const [n,x0,y0,answer] of list)for(const [i,letter] of [...answer].entries()){
 const x=x0+i*dx,y=y0+i*dy,k=x+','+y,old=cells.get(k);
 if(old&&old.letter!==letter)throw new Error('Несовпадение букв в клетке '+k);
 cells.set(k,{x,y,letter,n:i===0?n:old?.n});
}
const mountain=Array.from({length:9},(_,i)=>Number('123456789'.slice(0,i+1)));
const mountainAnswers=mountain.map((n,i)=>n*9+i+2);
const flex=(e,...children)=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem;'},...children);
function art(e,W,H,content,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const telescope=e=>art(e,158,121,'<g stroke="#927c6d" stroke-width="1.25"><path d="M75 100q-2-26 10-40 23-11 38 16l-9 24-19-3-7 11z" fill="#8bb4c4"/><path d="M80 76h31m-32 8h33" stroke="#e9e9d4" stroke-width="3"/><circle cx="100" cy="51" r="15" fill="#ecc199"/><path d="M78 54q1-13 18-21l8-13 15 12 4 15-12 5-11-8z" fill="#9eba89"/><path d="M98 31l22 10" stroke="#d3939f" stroke-width="3"/><path d="M95 60q8 9 15-1l-5 11-7 2z" fill="#c48b7d"/><path d="M77 63l-15-17 1-13 7 3 2 12 14 8" fill="#eac195"/><path d="M65 36L40 25l4-7 36 13-4 9z" fill="#dfb67c"/><ellipse cx="42" cy="22" rx="4" ry="5" fill="#a5c7c8"/><path d="M23 101q-2-13 10-22 12-6 28 7l7 10-13 5-16-3-10 10z" fill="#e0b07b"/><circle cx="35" cy="77" r="9" fill="#efcb97"/><path d="M40 72q13-8 12 0l-4 11-7-3" fill="#ca9299"/><path d="M17 76l24-4 1 7-25 3z" fill="#b5c293"/><circle cx="17" cy="79" r="4" fill="#a9c7d0"/><path d="M131 88h13l6 10-5 13h-15l-5-13z" fill="#d3ae7d"/><path d="M127 96h22m-21 8h20" stroke="#a98867"/></g>','Герой и собака смотрят в подзорные трубы.');
function mountainView(e,filled){
 const rows=mountain.slice(0,8).map((n,i)=>{
  const left=String(n).padStart(8,' '),rhs=filled?String(mountainAnswers[i]):'. '.repeat(i+2).trimEnd();
  return left+' × 9 + '+(i+2)+' = '+rhs;
 });
 if(filled)rows.push('123456789 × 9 + 10 = '+mountainAnswers[8]);
 return e('div',{style:'max-width:100%;overflow-x:auto;'},
  e('pre',{class:'textbook-written-stack',style:'font-family:ui-monospace,monospace;white-space:pre;font-variant-numeric:tabular-nums;margin:.3rem auto;'},rows.join('\n')));
}
function board(e,filled){
 const u=22,x0=4,y0=4,W=16*u+x0*2,Hh=15*u+y0*2;
 const svg='<'+'svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+Hh+'" viewBox="0 0 '+W+' '+Hh+'">'+
 [...cells.values()].sort((a,b)=>a.y-b.y||a.x-b.x).map(({x,y,n,letter})=>{
  const X=x0+x*u,Y=y0+y*u;
  return '<rect x="'+X+'" y="'+Y+'" width="'+u+'" height="'+u+'" fill="#fffdf5" stroke="#748891" stroke-width="1"/>'+
  (n?'<text x="'+(X+2)+'" y="'+(Y+7)+'" fill="#576c7b" font-size="7" font-family="sans-serif">'+n+'</text>':'')+
  (filled?'<text x="'+(X+u/2)+'" y="'+(Y+16.9)+'" text-anchor="middle" fill="#577c99" font-size="14" font-family="sans-serif">'+letter+'</text>':'');
 }).join('')+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:filled?'Заполненная диаграмма с ответами.':'Пустая сетка кроссворда, 16 столбцов и 15 строк.',width:String(W),height:String(Hh),style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
function puzzle(e){
 const clues=(label,data)=>e('div',{style:'min-width:min(100%,160px);flex:1;'},e('strong',{},label),
  e('ul',{style:'list-style:none;padding-inline-start:0;margin:.35rem 0;'},...data.map(([n,_x,_y,_a,c])=>e('li',{},n+'. '+c))));
 return e('div',{},e('div',{style:'display:flex;flex-wrap:wrap;gap:.55rem;'},clues('По вертикали',V),clues('По горизонтали',H)),board(e,false));
}
export const verificationPart3_65={V,H,cells:[...cells.values()],mountain,mountainAnswers,truth:[false,true,false,true],area:700002400};
export const pagePart3_65={title:'Умножение многозначных чисел',lesson:28,first:13,tasks:[
 {prompt:'Определи, какие из четырёх утверждений верны.',items:['1) Один литр равен одному кубическому метру.','2) Арбуз может весить 5 кг.','3) Обычная скорость пешехода — около 30 км/ч.','4) 7 км² 24 м² больше 80 000 дм².'],
  work:['1) Неверно: 1 л = 1 дм³, а 1 м³ = 1 000 л.','2) Верно: арбуз может иметь массу 5 кг.','3) Неверно: это слишком большая скорость для обычной ходьбы.','4) Верно: 7 км² 24 м² = 700 002 400 дм², что больше 80 000 дм².'],
  steps:['Для последнего сравнения используем 1 м² = 100 дм² и 1 км² = 1 000 000 м²: 7 000 024 м² умножаем на 100.']},
 {prompt:'«Волшебная гора»: вычисли каждую строку, найди закономерность и проверь, сохраняется ли она в следующей строке.',items:[],illustration:e=>flex(e,mountainView(e,false),telescope(e)),workedIllustration:e=>e('div',{},mountainView(e,true),...mountain.slice(5).flatMap((n,i)=>[wideTextbookColumn(e,n,'×',9),...(n*9>99_999_999?[wideTextbookColumn(e,n*9,'+',i+7)]:[])])),
  work:mountain.flatMap((n,i)=>[fmt(n)+' × 9 = '+fmt(n*9),fmt(n*9)+' + '+(i+2)+' = '+fmt(mountainAnswers[i])]),
  steps:['Каждый ответ состоит только из единиц, причём в новой строке единиц на одну больше. Дальше дописываем 9 и прибавляем 10: 123 456 789 × 9 = 1 111 111 101. Плюс 10 — это 1 111 111 111, закономерность сохраняется.']},
 {prompt:'Перенеси сетку кроссворда в тетрадь и заполни её по подсказкам.',items:[],illustration:puzzle,workedIllustration:e=>board(e,true),
  work:['По вертикали: '+V.map(([n,_x,_y,s])=>n+' — '+s.toLowerCase()).join('; ')+'.','По горизонтали: '+H.map(([n,_x,_y,s])=>n+' — '+s.toLowerCase()).join('; ')+'.'],
  steps:['Сначала запиши ответы, в которых уверен. Подставляй буквы на пересечениях — они помогают выбрать точный ответ на короткие подсказки про число, единицу времени или фигуру.']}
]};
