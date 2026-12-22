const inputs=[724,42,531,1022,738,63];
const dataA=['м','о','р','е'],dataD=['д','о','м'],dataE=['д','ы','м'];
const dataM=[1,3,5,7,9],dataK=[5,10],dataT=[3,6,9];
const members81=[['T',4],['△'],[3,'n'],[2,'□']];
const intersection=(a,b)=>a.filter(ch=>b.includes(ch));
const union=(a,b)=>[...new Set([...a,...b])];
const set=a=>'{'+a.join('; ')+'}';
const colors=['красный','синий','жёлтый','зелёный'];
const colorPairs=colors.flatMap((c,i)=>colors.slice(i+1).map(d=>c+' + '+d));
const repeatPairs=colors.map(c=>c+' + '+c);
const letterPairs86=[
 [['a',3,0,'XLV','45'],['b',0,1,'CDXVIII','418'],['c',2,1,'MCDXXVII','1427'],['d',4,1,'MMDCIX','2609'],['e',6,1,'CCCLIV','354'],['t',3,4,'XXI','21']],
 [['a',3,0,'IV','4'],['c',2,1,'CLII','152'],['k',0,2,'CXXXIV','134'],['m',4,2,'DCXV','615'],['n',2,4,'DCCXXIX','729']]
];
const letterPairs87=[
 [['a',1,0,'1710','MDCCX'],['b',2,0,'1211','MCCXI'],['c',3,0,'225','CCXXV'],['d',0,1,'1400','MCD'],['e',4,1,'151','CLI']],
 [['a',1,0,'2100','MMC'],['d',0,1,'1800','MDCCC'],['f',0,2,'340','CCCXL'],['k',0,3,'621','DCXXI'],['m',1,4,'14','XIV']]
];
function makeCellMap(groups,shaded){
 const cells=new Map(shaded.map(([x,y])=>[x+','+y,{x,y,shaded:true}]));
 for(const [keys,dx,dy] of [[groups[0],0,1],[groups[1],1,0]])for(const [a,x0,y0,_prompt,solution] of keys)for(const [i,digit] of [...solution].entries()){
  const x=x0+i*dx,y=y0+i*dy,k=x+','+y,old=cells.get(k);
  if(old&&(old.shaded||old.digit!==digit))throw new Error('Несовпадение знаков клетки '+k);
  cells.set(k,{x,y,digit,start:i===0?a:old?.start});
 }
 return [...cells.values()].sort((a,b)=>a.y-b.y||a.x-b.x);
}
const box86=makeCellMap(letterPairs86,[[3,2],[3,3]]);
const box87=makeCellMap(letterPairs87,[]);
const flex=(e,...children)=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem;'},...children);
function art(e,W,H,content,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="7" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
function puzzleBoard(e,cells,filled,roman){
 const u=24,d=5,W=(Math.max(...cells.map(c=>c.x))+1)*u+2*d,H=(Math.max(...cells.map(c=>c.y))+1)*u+2*d;
 const out=cells.map(({x,y,digit,start,shaded})=>{
  const X=d+x*u,Y=d+y*u;
  return '<rect x="'+X+'" y="'+Y+'" width="'+u+'" height="'+u+'" fill="'+(shaded?'#eec7dc':'#fffdf5')+'" stroke="#748891" stroke-width="1"/>'+
   (start?'<text x="'+(X+3)+'" y="'+(Y+8)+'" fill="#576c7b" font-size="8" font-family="sans-serif">'+start+'</text>':'')+
   (filled&&!shaded?'<text x="'+(X+u/2)+'" y="'+(Y+18)+'" text-anchor="middle" fill="#577c99" font-size="14" font-family="sans-serif">'+digit+'</text>':'');
 }).join('');
 const caption=filled?'Заполненный кроссворд.':roman?'Пустая сетка для римских цифр.':'Пустая сетка для арабских цифр. Две розовые клетки не заполняются.';
 return art(e,W,H,out,caption);
}
function puzzle(e,groups,arr,roman){
 const list=(label,data)=>e('div',{style:'min-width:110px;'},e('strong',{},label),
  e('ul',{style:'list-style:none;padding-inline-start:0;margin:.35rem 0;'},...data.map(([key,_x,_y,n])=>e('li',{},key+'. '+n))));
 return flex(e,list('По вертикали',groups[0]),list('По горизонтали',groups[1]),puzzleBoard(e,arr,false,roman));
}
function venn(e){
 const body='<ellipse cx="70" cy="51" rx="49" ry="40" fill="#dbece1" stroke="#709788" stroke-width="1.5"/><ellipse cx="122" cy="51" rx="47" ry="41" fill="#ede0ea" fill-opacity=".72" stroke="#9e7b97" stroke-width="1.5"/>'+
 '<g fill="#4a6971" font-family="sans-serif" font-size="12"><text x="23" y="12">A</text><text x="160" y="12">B</text><text x="41" y="42" font-style="italic">T</text><text x="53" y="72">4</text><text x="135" y="36">3</text><text x="127" y="79" font-style="italic">n</text><text x="95" y="106">2</text></g>'+
 '<g fill="#526f78"><circle cx="55" cy="34" r="1.6"/><circle cx="65" cy="71" r="1.6"/><circle cx="94" cy="38" r="1.6"/><circle cx="130" cy="32" r="1.6"/><circle cx="136" cy="78" r="1.6"/><circle cx="88" cy="103" r="1.6"/><circle cx="152" cy="102" r="1.6"/></g>'+
 '<path d="M88 61l7-13 7 13z" fill="none" stroke="#60877c" stroke-width="1.4"/><rect x="161" y="94" width="16" height="16" fill="none" stroke="#60877c" stroke-width="1.4"/>';
 return art(e,189,118,body,'Диаграмма двух овалов. Только в A находятся T и 4, только в B — 3 и n; в общей части треугольник. Число 2 и квадрат вне обоих овалов.');
}
const keyLines=groups=>groups.map((data,i)=>(i?'По горизонтали: ':'По вертикали: ')+data.map(([key,_x,_y,p,ans])=>key+'. '+p+' = '+ans).join('; ')+'.');
export const verificationPart3_77={inputs,members81,colorPairs,repeatPairs,groups86:letterPairs86,groups87:letterPairs87,box86,box87,poems:12};
export const pagePart3_77={title:'Повторение',lesson:null,lessonLabel:'Повторение',first:80,tasks:[
 {prompt:'В A входят все трёхзначные числа, в B — все числа с последней цифрой 2. Для каждого числа отметь, входит ли оно в A и входит ли оно в B. Пользуйся знаками ∈ и ∉.',items:[inputs.join(', ')],
  work:inputs.map(n=>n+(n>=100&&n<=999?' ∈ ':' ∉ ')+'A; '+n+(n%10===2?' ∈ ':' ∉ ')+'B.'),
  steps:['Для A смотрим, сколько в числе цифр. Для B смотрим только на цифру единиц. Поэтому 1022 входит в B, но не в A.']},
 {prompt:'По диаграмме Эйлера — Венна запиши элементы A и B. Найди A ∩ B и A ∪ B. Вставь ⊂ или ⊄ в три записи.',items:['{4; △} … A','{△; 2} … B','{△} … A ∩ B'],illustration:venn,
  work:['A = {T; 4; △}.','B = {△; 3; n}.','A ∩ B = {△}.','A ∪ B = {T; 4; △; 3; n}.','{4; △} ⊂ A.','{△; 2} ⊄ B.','{△} ⊂ A ∩ B.'],
  steps:['Треугольник лежит в обоих овалах. Число 2 и квадрат находятся за границами обоих, поэтому в объединение не входят. Символ ⊂ в этом учебнике допускает и совпадение множеств.']},
 {prompt:'Множества A, D и E состоят из букв слов «море», «дом» и «дым» соответственно. Выпиши элементы самих множеств и указанных пересечений.',items:['A; D; E; A ∩ D; D ∩ E; (A ∩ D) ∩ E; A ∩ (D ∩ E)'],
  work:['A = '+set(dataA)+'.','D = '+set(dataD)+'.','E = '+set(dataE)+'.','A ∩ D = '+set(intersection(dataA,dataD))+'.','D ∩ E = '+set(intersection(dataD,dataE))+'.',
   '(A ∩ D) ∩ E = '+set(intersection(intersection(dataA,dataD),dataE))+'.','A ∩ (D ∩ E) = '+set(intersection(dataA,intersection(dataD,dataE)))+'.'],
  steps:['Пересечение оставляет только общие буквы. Буква м встречается во всех трёх словах. В последней паре выражений порядок группировки не меняет ответ.']},
 {prompt:'Запиши элементы четырёх объединений для заданных множеств.',items:['M = {1; 3; 5; 7; 9}; K = {5; 10}; T = {3; 6; 9}.','M ∪ K; K ∪ T; (M ∪ K) ∪ T; M ∪ (K ∪ T).'],
  work:[
   ['M ∪ K',union(dataM,dataK)],['K ∪ T',union(dataK,dataT)],
   ['(M ∪ K) ∪ T',union(union(dataM,dataK),dataT)],['M ∪ (K ∪ T)',union(dataM,union(dataK,dataT))]
  ].map(([label,arr])=>label+' = '+set(arr.sort((a,b)=>a-b))+'.'),
  steps:['В объединении перечисляем каждый элемент один раз. В двух последних выражениях объединяются одни и те же три множества, поэтому расстановка скобок не меняет результат.']},
 {prompt:'В коробке есть красные, синие, жёлтые и зелёные карандаши. Сколькими способами можно выбрать два по цвету, если а) цвета различаются; б) цвета могут совпадать?',items:[],
  work:['а) '+colorPairs.join('; ')+'.','б) Те же шесть пар и ещё: '+repeatPairs.join('; ')+'.','6 + 4 = 10'],
  steps:['Порядок выбора не важен: красный и синий — та же пара, что синий и красный. В пункте а) получаем 6 пар, в пункте б), когда можно брать по два карандаша одного цвета, получаем 10 пар.']},
 {prompt:'Аня готовит три стихотворения разных авторов для конкурса. Она выбрала два стихотворения М. Ю. Лермонтова, два А. Блока и три А. С. Пушкина. Сколько программ она может составить, если порядок чтения не учитывается?',items:[],
  work:['2 × 2 = 4','4 × 3 = 12'],
  steps:['В каждую программу входит по одному стихотворению каждого автора. Для каждой пары «Лермонтов и Блок» есть три варианта стихотворения Пушкина. Итого 12 программ. Порядок чтения не даёт новых программ.']},
 {prompt:'Перенеси сетку в тетрадь. Переведи римские числа из подсказок в обычную запись и внеси арабские цифры, по одной в клетку.',items:[],illustration:e=>puzzle(e,letterPairs86,box86,false),workedIllustration:e=>puzzleBoard(e,box86,true,false),
  work:keyLines(letterPairs86),
  steps:['Розовые клетки остаются пустыми. Например, XLV = 50 − 10 + 5 = 45; CDXVIII = 500 − 100 + 18 = 418. На пересечениях цифры двух ответов должны совпасть.']},
 {prompt:'Начерти второй кроссворд и заполни клетки римскими цифрами: одна буква в каждой клетке.',items:[],illustration:e=>puzzle(e,letterPairs87,box87,true),workedIllustration:e=>puzzleBoard(e,box87,true,true),
  work:keyLines(letterPairs87),
  steps:['Разложи число на тысячи, сотни, десятки и единицы. Например, 1 400 — это M и CD, вместе MCD. Для 14 записываем X и IV: XIV.']}
]};
