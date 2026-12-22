// Peterson grade 3, 2022 page-linked edition, part 3, printed p.17.
const cipher=[
 [['Р','839 − 625'],['Л','325 − 43'],['Е','567 − 60 · 4']],
 [['У','247 + 53'],['Я','350 : 7 · 8'],['И','(320 : 40) · 8']],
 [['О','400 − 265'],['Ц','9 · 4 + 82'],['Т','900 : (25 · 6)']],
 [['Ь','218 + 26'],['К','172 − 72 : 4'],['М','90 · 2 : 30 · 70']]
];
const codes=[[64,282,244,400],[420,300,214,135,420,327,118]];
const outputs=[['И','Л','Ь','Я'],['М','У','Р','О','М','Е','Ц']];
const layouts=[
 {dividend:'71□84□',filled:'711842',d:9,quotient:'□□□□□',solq:'79093',lines:[
  {end:1,pair:['□□','63'],subtract:true},{end:2,pair:['□1','81']},{end:2,pair:['□□','81'],subtract:true},
  {end:4,pair:['□□','84']},{end:4,pair:['□□','81'],subtract:true},{end:5,pair:['□2','32']},{end:5,pair:['□□','27'],subtract:true},{end:5,pair:['□','5']}]},
 {dividend:'□07□5',filled:'40715',d:8,quotient:'5□□□',solq:'5089',lines:[
  {end:1,pair:['□□','40'],subtract:true},{end:3,pair:['□1','71']},{end:3,pair:['□□','64'],subtract:true},
  {end:4,pair:['□□','75']},{end:4,pair:['□□','72'],subtract:true},{end:4,pair:['□','3']}]}
];
function svg(w,h,body,alt){
 return {width:w,height:h,alt,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>')};
}
function angle(m,solved){
 const gap=20,left=30,topp=24;
 const issue=solved?'#356388':'#548c99', split=left+m.dividend.length*gap;
 const symbol=(ch,x,y)=>ch==='□'?'<rect x="'+(x-7)+'" y="'+(y-12)+'" width="14" height="14" rx="1" fill="#fffffb" stroke="'+issue+'" stroke-width="1.5"/>':
  '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#294e61" font-size="17" font-family="ui-monospace,monospace">'+ch+'</text>';
 const chars=(word,x,y)=>[...word].map((c,i)=>symbol(c,x+i*gap,y)).join('');
 let body=chars(solved?m.filled:m.dividend,left,topp)+symbol(String(m.d),split+18,topp)+
  '<path d="M'+split+' 9 v56m0-31h'+(m.solq.length*gap+12)+'" fill="none" stroke="#396074" stroke-width="1.8"/>'+
  chars(solved?m.solq:m.quotient,split+18,56);
 m.lines.forEach(({end,pair,subtract},i)=>{
  const word=pair[Number(solved)],x=left+(end-word.length+1)*gap, y=51+i*25;
  body+=chars(word,x,y);
  if(subtract)body+=symbol('−',x-17,y)+'<path d="M'+(x-8)+' '+(y+6)+'h'+(word.length*gap-2)+'" stroke="#396074" stroke-width="1.5"/>';
 });
 const alt=solved?m.filled+' разделить на '+m.d+', частное '+m.solq+'. Действия: '+m.lines.map(x=>x.pair[1]).join(', ')+'.':
   'Деление уголком: делимое '+m.dividend.replaceAll('□',' пропуск ')+' и делитель '+m.d+'; строки вычислений также содержат пропуски.';
 return svg(283,66+25*m.lines.length,'<rect x="4" y="4" width="276" height="'+(58+25*m.lines.length)+'" rx="11" fill="#f3faf9"/>'+body,alt);
}
function angles(e,solved){
 return e('div',{style:'display:flex;flex-wrap:wrap;gap:.45em;align-items:flex-start;'},...layouts.map(m=>{
  const a=angle(m,solved);return e('img',{src:a.src,alt:a.alt,width:a.width,height:a.height,loading:'lazy',style:'display:block;max-width:100%;height:auto;'});
 }));
}
function cipherUI(e,solved){
 const cell='border:1px solid currentColor;padding:.28em .43em;text-align:center;min-width:2ch;white-space:nowrap;';
 const maps=e('div',{style:'display:flex;flex-wrap:wrap;gap:.45em;margin:.4em 0;'},...[0,1,2].map(j=>
  e('table',{'aria-label':'Буквы и выражения, столбик '+(j+1),style:'border-collapse:collapse;'},e('tbody',{},
   ...cipher.map(row=>e('tr',{},e('th',{scope:'row',style:cell},row[j][0]),e('td',{style:cell},row[j][1])))))));
 const blanks=e('div',{style:'display:flex;flex-wrap:wrap;gap:.5em;max-width:100%;overflow-x:auto;'},...codes.map((values,i)=>
  e('table',{'aria-label':'Числовой шифр: слово '+(i+1),style:'border-collapse:collapse;'},
   e('thead',{},e('tr',{},...values.map(n=>e('th',{scope:'col',style:cell},String(n))))),
   e('tbody',{},e('tr',{},...values.map((_,j)=>e('td',solved?{style:cell}:{style:cell,'aria-label':'Пустая ячейка'},solved?outputs[i][j]:' ')))))));
 return e('div',{},...(solved?[]:[maps]),blanks);
}
const hero=svg(342,112,
 '<rect x="14" y="10" width="314" height="92" rx="24" fill="#eef5e5"/><g stroke="#3b5567" stroke-width="2" stroke-linejoin="round"><path d="M114 87q5-34 34-40 23 0 42 13l9 27z" fill="#a3bfca"/><circle cx="153" cy="40" r="15" fill="#efb68c"/><path d="M138 40q0-16 15-24 13 9 16 24l-10-6-16 6z" fill="#91a9b5"/><path d="M143 45q13 6 22 0l-3 15-11-3z" fill="#c8885c"/><path d="M114 53q16 4 25 3l-2 22q-5 12-18 17-11-7-16-18l1-20q7-1 10-4z" fill="#db9389"/><path d="M119 60v26m-8-16h16" stroke="#f6db98"/><path d="M183 66l51-33 10 2-4 9-51 26m-10-8 9 13m-8-5-7 6" fill="#bbd5dc" stroke-linecap="round"/>'+
 '<path d="M260 86V37m-13 48 13-27 14 27zm-10-7 10-19 10 19m6-4 11-27 11 27" fill="#94c2a8"/></g>',
 'Условная иллюстрация к заданию: былинный богатырь со щитом.');
export const part3Page17Artwork={p3p17Hero:hero};
export const part3Page17={
 title:'Задачи на движение',lesson:7,first:6,art:{9:'p3p17Hero'},tasks:[
 {prompt:'Разбери число 40 560 и переведи величины, записанные этим числом.',
  items:['1) Запиши сумму разрядных слагаемых.','2) Сколько единиц в разряде сотен и сколько в числе полных сотен? Вырази число в сотнях и единицах, затем в тысячах и единицах.',
   '3) 40 560 м = … км … м; 40 560 мм = … м … мм; 40 560 мм = … дм … мм; 40 560 кг = … т … кг; 40 560 кг = … ц … кг; 40 560 г = … кг … г.'],
  work:['1) 40 560 = 40 000 + 500 + 60.','2) Цифра сотен — 5, полных сотен — 405.','405 сотен 60 единиц; 40 тысяч 560 единиц.',
   '3) 40 560 м = 40 км 560 м.','40 560 мм = 40 м 560 мм.','40 560 мм = 405 дм 60 мм.','40 560 кг = 40 т 560 кг.','40 560 кг = 405 ц 60 кг.','40 560 г = 40 кг 560 г.'],
  steps:['Считай разряды справа: единицы, десятки, сотни. Цифра в разряде сотен не равна общему числу сотен.','Для тысяч возьми все цифры левее последних трёх, для сотен — левее последних двух.','В километре 1 000 м, в метре 1 000 мм, в дециметре 100 мм. В тонне 1 000 кг, в центнере 100 кг, в килограмме 1 000 г.']},
 {prompt:'Восстанови цифры в обоих делениях уголком. Проверь по формуле a = b · c + r, r < b.',
  illustration:e=>angles(e,false),workedIllustration:e=>angles(e,true),
  work:['711 842 : 9 = 79 093 (ост. 5)','79 093 · 9 = 711 837','711 837 + 5 = 711 842','40 715 : 8 = 5 089 (ост. 3)','5 089 · 8 = 40 712','40 712 + 3 = 40 715'],
  steps:['Слева полные шаги: 71 − 63, 81 − 81, 84 − 81 и 32 − 27. Перед 84 сносим 8: оно меньше 9, поэтому в частном на этом месте ноль.','Справа первые цифры дают 40, затем после вычитания 40 сносим 7. Семь меньше 8: записываем в частном 0. Далее 71 − 64 и 75 − 72.','Умножь делитель на частное и прибавь остаток. Оба остатка меньше своих делителей: 5 < 9 и 3 < 8.']},
 {prompt:'Запиши множества натуральных делителей и кратных числа 15.',
  work:['Делители: {1; 3; 5; 15}.','Кратные: {15; 30; 45; 60; 75; 90; …}.'],
  steps:['Пары множителей: 1 · 15 и 3 · 5. Каждое из этих четырёх чисел делит 15 нацело.','Кратные получаются, если умножать 15 на 1, 2, 3 и дальше. Многоточие показывает, что список не заканчивается.']},
 {prompt:'Вычисли значения, сопоставь числа с буквами и расшифруй имя защитника Руси. Что ты о нём знаешь?',
  illustration:e=>cipherUI(e,false),workedIllustration:e=>cipherUI(e,true),
  work:['839 − 625 = 214','247 + 53 = 300','400 − 265 = 135','218 + 26 = 244','325 − 43 = 282',
   '350 : 7 = 50','50 · 8 = 400','9 · 4 = 36','36 + 82 = 118','72 : 4 = 18','172 − 18 = 154','60 · 4 = 240','567 − 240 = 327',
   '320 : 40 = 8','8 · 8 = 64','25 · 6 = 150','900 : 150 = 6','90 · 2 = 180','180 : 30 = 6','6 · 70 = 420',
   'Илья Муромец — богатырь, герой русских былин. В сказаниях он защищает Русь; одна из известных былин рассказывает о его встрече с Соловьём-разбойником.'],
  steps:['Вычисли каждое выражение, соблюдая скобки и порядок действий. Под числом в шифре поставь букву вычисленного выражения.','Некоторые ответы служат отвлекающими: лишние буквы К и Т в имени не нужны.','Получается «ИЛЬЯ МУРОМЕЦ». Здесь имеется в виду герой былин, а не утверждение о конкретной исторической личности.']},
 {prompt:'* Определи самый короткий и самый длинный квартал; рассмотри обычный и високосный годы.',
  work:['Обычный год: I — 90, II — 91, III — 92, IV — 92 дня.','Високосный год: I — 91, II — 91, III — 92, IV — 92 дня.','Самые длинные в обоих случаях — III и IV.','Самый короткий в обычном — I; в високосном — I и II.'],
  steps:['В каждом квартале по три месяца. Сложи длины месяцев, начиная отсчёт с января.','Различие между обычным и високосным годами только в феврале, поэтому меняется только первый квартал.']}
 ]
};
export const pagePart3_17=part3Page17;
