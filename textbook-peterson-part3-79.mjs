// Петерсон · учебник 3 класс · часть 3 · с. 79. Продолжение №88* и №89.
const svg=(body,alt,width,height)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'">'+body+'</svg>'),alt,width,height});
const pane=(x,y,w,h,tone='#eef5f9')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+tone+'"/>';
const txt=(x,y,v,color='#2b465d',size=14)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="sans-serif" font-size="'+size+'">'+v+'</text>';
const globe=pane(0,0,202,134,'#ebf6f7')+
 '<circle cx="105" cy="68" r="44" fill="#68b7d1" stroke="#4292ae" stroke-width="2"/>'+
 '<path d="M75 41q15-13 33-15l8 13-9 10 5 10 17 2 12 13-10 15-6 2-2 17c-9 4-14 3-23 0l-11-18 7-11-12-10-11-2-9-13zM138 36l8 14-7 12-9-10-11-1 8-11z" fill="#b7c765"/>'+
 '<path d="M62 61q22 15 85 1m-83 18q32 20 79 4M105 25q-23 17-22 46 2 27 22 42m0-88q23 17 22 46-2 27-22 42" fill="none" stroke="#4d9eb2" stroke-width="1"/>'+
 '<path d="M32 58q10-14 17-7 9-11 20-3 15-2 18 10-9 8-42 8-13 0-13-8Zm108 38q6-10 13-5 7-9 15-3 11-2 14 8-6 5-28 5-14 0-14-5Z" fill="#fcfffa"/>'+
 '<g fill="#e1ae55">'+[[43,101],[48,110],[55,101],[61,108],[47,117],[58,120],[66,115]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="2.5" ry="4.3" transform="rotate(-25 '+x+' '+y+')"/>').join('')+'</g>'+
 '<circle cx="161" cy="30" r="9" fill="#efcb66"/>'+[0,45,90,135,180,225,270,315].map(a=>'<path d="M0-12v-4" transform="translate(161 30) rotate('+a+')" stroke="#eac25c" stroke-width="2"/>').join('');
const diagram=pane(0,0,294,210)+
 '<g fill="none" stroke="#376c7b" stroke-width="1.5" marker-end="url(#p79arrow)"><path d="M147 38v17"/><path d="M147 82v20"/><path d="M101 125H54v16"/><path d="M193 125h47v16"/><path d="M54 166v19h61"/><path d="M240 166v19h-60"/></g>'+
 '<defs><marker id="p79arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0 0l6 3-6 3Z" fill="#376c7b"/></marker></defs>'+
 '<rect x="114" y="12" width="66" height="26" rx="13" fill="#f3dc88" stroke="#7d7248"/>'+
 '<rect x="116" y="55" width="62" height="27" rx="4" fill="#fffdf5" stroke="#587585"/>'+
 '<path d="M147 101l49 24-49 24-49-24Z" fill="#fffdf5" stroke="#587585"/>'+
 '<rect x="23" y="141" width="63" height="26" rx="4" fill="#e1f2de" stroke="#5d8a71"/>'+
 '<rect x="208" y="141" width="63" height="26" rx="4" fill="#f7e6ea" stroke="#a27083"/>'+
 '<rect x="114" y="173" width="66" height="26" rx="13" fill="#f3dc88" stroke="#7d7248"/>'+
 txt(147,30,'a')+txt(147,73,'× 3')+txt(147,130,'Чётное?')+txt(66,119,'да')+txt(226,119,'нет')+txt(54,158,'+8')+txt(239,158,'−5')+txt(147,191,'x');
const kids=pane(0,0,254,97,'#faf3e6')+
 '<path d="M13 81h225" stroke="#d7ddbe" stroke-width="3"/>'+
 [['#6fa5ae',42,17,-16],['#da7981',104,15,12],['#d1a459',152,23,-12],['#778cb0',213,16,15]].map(([shirt,x,y,theta],i)=>
  '<g transform="translate('+x+' '+y+') rotate('+theta+' 0 34)"><path d="M-5 46-12 65m17-19 13 12" stroke="#486c8d" stroke-width="6" stroke-linecap="round"/><path d="M-11 34-23 22m33 12L24 20" stroke="#ebba94" stroke-width="5" stroke-linecap="round"/><path d="M-11 27h22l2 21h-26z" fill="'+shirt+'"/><circle cy="17" r="10" fill="#f4c49d"/><path d="M-10 14q-1-11 11-9 8-2 10 8l-9-3-4 5-4-3z" fill="'+(i%2?'#9b583e':'#c87849')+'"/><path d="M-3 20q4 4 7 0" fill="none" stroke="#9e553f" stroke-width="1.2"/></g>'
 ).join('');
const labels=['У','Ы','И','Л','А','К','К','Н'];
const source=labels.map((letter,i)=>{
 const a=12+i, triple=a*3,x=triple%2?triple-5:triple+8;
 return {a,letter,triple,x};
});
const sorted=source.slice().sort((a,b)=>b.x-a.x);
const fmt=x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const cell='border:1px solid currentColor;padding:.31rem .4rem;text-align:center;white-space:nowrap';
const table=(e,label,rows)=>e('div',{style:'overflow-x:auto;margin:.5rem 0'},
 e('table',{style:'border-collapse:collapse;min-width:16rem;font-variant-numeric:tabular-nums','aria-label':label},
   e('tbody',{},...rows.map(([head,...rest])=>e('tr',{},e('th',{scope:'row',style:cell},head),
    ...rest.map(v=>e('td',{style:cell},String(v))))))));
const decodeTable=(e,solved)=>table(e,'Таблица букв и значений',[
 ['a',...source.map(q=>q.a)],['x',...source.map(q=>solved?q.x:' ')],
 ['Буква',...labels]
]);
const sortedTable=e=>table(e,'Результаты по убыванию',[
 ['x',...sorted.map(q=>q.x)],['Буква',...sorted.map(q=>q.letter)]
]);
const values=Array.from({length:6},(_,i)=>1024n**BigInt(i+1));
const raw=values.at(-1)*16n, total=raw-1n;
const stack=(a,b)=>{
 const as=String(a),bs=String(b),body=bs.split('').reverse().map((digit,i)=>String(a*BigInt(digit))+' '.repeat(i)),result=String(a*b),width=result.length+1;
 const right=value=>value.padStart(width,' ');
 return [right(as),right('× '+bs),'─'.repeat(width),...body.map(right),'─'.repeat(width),right(result)].join('\n');
};
export const part3Page79Artwork={
 p3p79World:svg(globe,'Земной шар и пшеничные зёрна.',202,134),
 p3p79Algorithm:svg(diagram,'Алгоритм: берём a, умножаем на 3. Если результат чётный, прибавляем 8, иначе вычитаем 5. Так получаем x.',294,210),
 p3p79Kids:svg(kids,'Четверо детей радуются.',254,97)
};
const img=(e,a)=>e('img',{src:a.src,alt:a.alt,width:String(a.width),height:String(a.height),style:'display:block;max-width:100%;height:auto;margin:.5rem 0'});
export const part3Page79={title:'Повторение',lesson:null,lessonLabel:'Повторение',first:88,
 preludeReading:[
  {title:'Легенда о шахматной игре — продолжение',paragraphs:[
   'Старший математик объяснил Шераму, что запасов царства не хватит. Чтобы царь представил масштаб награды, старец сравнил её с урожаем со всей Земли.',
   'По легенде, счётчики назвали число: восемнадцать квинтильонов четыреста сорок шесть квадриллионов семьсот сорок четыре триллиона семьдесят три миллиарда семьсот девять миллионов пятьсот пятьдесят одна тысяча шестьсот пятнадцать.'
  ],illustration:e=>img(e,part3Page79Artwork.p3p79World)},
  {title:'Как проверить подсчёт',paragraphs:[
   'Сложи количества зёрен с первой по шестьдесят четвёртую клетку. Сумма равна произведению 64 двоек без единицы. Если разбить множители на группы по десять двоек, останутся шесть групп и ещё четыре двойки. Десять двоек дают 1 024, а четыре — 16.'
  ]}
 ],
 tasks:[
  {continued:true,displayNumber:'88* (продолжение)',prompt:'Продолжение легенды о шахматах со страницы 78. Мудрец объясняет царю, что Сете обещано больше пшеницы, чем можно собрать со всех земель царства. Определи точное число зёрен для всех 64 клеток.',
   items:['На доске было 1 зерно на первой клетке, 2 на второй, 4 на третьей, 8 на четвёртой, и дальше каждый раз вдвое больше.','Подсчитай: 1 024 × 1 024 × 1 024 × 1 024 × 1 024 × 1 024 × 16 − 1.'],
   work:['Число перед вычитанием единицы: '+fmt(raw)+'.','Ответ: '+fmt(total)+' зёрен.'],
   workedIllustration:e=>e('div',{style:'overflow-x:auto;margin:.5rem 0'},
    table(e,'Собираем группы по десять двоек',values.map((v,i)=>[String(i+1),fmt(v)])),
    e('p',{},'Умножаем произведение шести групп ещё на 16:'),
    e('pre',{style:'white-space:pre;overflow-x:auto;font-variant-numeric:tabular-nums','aria-label':'Точное умножение на 16 столбиком'},stack(values.at(-1),16n)),
    e('p',{},'Вычитаем 1: '+fmt(total)+'.')),
   steps:['1 + 2 = 4 − 1, 1 + 2 + 4 = 8 − 1. При каждом новом удвоении сумма всех клеток на 1 меньше числа, которое стояло бы на следующей клетке.','На 64-й клетке после 63 удвоений лежит 2⁶³ зёрен. Это число только для последней клетки. Сумма всех клеток равна 2⁶⁴ − 1.','Десять двоек дают 1 024. Из 64 двоек получаются шесть таких групп и ещё четыре двойки, то есть 16. Выполним умножение точно и вычтем 1.']},
  {prompt:'Для каждого a найди x по схеме и запиши его рядом с буквой. После этого расположи ответы от наибольшего к наименьшему и прочитай слово.',
   illustration:e=>e('div',{style:'display:flex;flex-wrap:wrap;gap:.45rem;align-items:center'},img(e,part3Page79Artwork.p3p79Algorithm),e('div',{},decodeTable(e,false),img(e,part3Page79Artwork.p3p79Kids))),
   workedIllustration:e=>e('div',{},decodeTable(e,true),sortedTable(e)),
   work:source.flatMap(({a,triple,x})=>[a+' × 3 = '+triple,triple+(triple%2?' − 5 = ':' + 8 = ')+x]),
   steps:['Сначала умножь a на 3. Получилось чётное — прибавь 8, нечётное — вычти 5.','Ответы по убыванию: 62, 56, 52, 50, 46, 44, 40, 34. Рядом с ними стоят буквы К, А, Н, И, К, У, Л, Ы. Слово «КАНИКУЛЫ».']}
 ]};
export const pagePart3_79=part3Page79;
