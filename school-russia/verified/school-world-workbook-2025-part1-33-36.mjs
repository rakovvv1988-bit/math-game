const phase=(page,title,lesson,first,tasks)=>({subject:'world',kind:'workbook',year:2025,editionYear:2025,part:1,page,title,lesson,lessonLabel:'§ '+lesson+'. '+title,section:'Эта удивительная природа',first,tasks});
const partial=coverageNote=>({partial:true,coverage:'partial-reference',coverageNote});
const br='1px solid currentColor', box='border:'+br+';border-radius:.7rem;padding:.42rem;text-align:center;min-width:0;overflow-wrap:anywhere';
const grid='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8.6rem),1fr));gap:.5rem;max-width:680px';
const grid3='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.4rem;max-width:680px';
function svg(e,body,alt,w=140,h=106){
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:100%;height:auto;max-width:'+w+'px;display:block;margin:.25rem auto'});
}
function table(e,headers,rows,aria){
 return e('table',{style:'border-collapse:collapse;width:100%;max-width:730px;table-layout:fixed','aria-label':aria},
  e('thead',{},e('tr',{},...headers.map(h=>e('th',{scope:'col',style:'text-align:left;padding:.38rem;border:'+br+';overflow-wrap:anywhere'},h)))),
  e('tbody',{},...rows.map(row=>e('tr',{},...row.map((cell,i)=>e(i===0?'th':'td',{...(i===0?{scope:'row'}:{}),style:'padding:.35rem;text-align:left;border:'+br+';overflow-wrap:anywhere;font-weight:'+(i===0?600:400)},cell||' '))))));
}
const fields=(e,n,label)=>e('div',{'aria-label':label,style:'max-width:630px'},...Array.from({length:n},()=>e('div',{style:'border-bottom:'+br+';min-height:1.55rem;opacity:.62'},' ')));
const topic='Солнце, растения и мы с вами';
const greens=[
 ['Пролеска сибирская','Невысокое растение с узкими листьями и синими поникающими цветками.','<path d="M66 92V37m0 54Q31 51 24 63q12 23 42 28m1-1q18-36 35-30-13 25-35 30" fill="#6ba66a" stroke="#468558" stroke-width="2"/><path d="M66 59Q53 37 41 37m25 15q12-19 25-18m-25 8q-8-16-2-22" fill="none" stroke="#4b8d5d" stroke-width="2"/><path d="M33 38q12-7 15 9l-7 5-9-6zm51-8q11-2 14 8l-5 9-10-8zm-24-9q8-11 13-1l-1 11-11 1z" fill="#5284d4"/>'],
 ['Нивяник обыкновенный','Белые лепестки вокруг жёлтой середины.','<path d="M70 92V50q-28 25-38 15m38 15q16-14 36-12" fill="none" stroke="#478353" stroke-width="4"/><g fill="#fffdf3" stroke="#aac6ab"><ellipse cx="70" cy="27" rx="8" ry="15"/><ellipse cx="70" cy="57" rx="8" ry="15"/><ellipse cx="53" cy="42" rx="15" ry="8"/><ellipse cx="87" cy="42" rx="15" ry="8"/><ellipse cx="58" cy="31" rx="8" ry="13" transform="rotate(-49 58 31)"/><ellipse cx="83" cy="52" rx="8" ry="13" transform="rotate(-49 83 52)"/></g><circle cx="70" cy="42" r="13" fill="#edb748"/>'],
 ['Кипрей узколистный','Высокий стебель с узкими листьями и кистью розовых цветков.','<path d="M70 92V13m0 75Q41 58 28 62q17 19 42 26m0-14q27-30 47-27-19 23-47 27m0-18Q50 34 31 37q14 15 39 19" fill="#62995e" stroke="#447c55" stroke-width="2"/><g fill="#db73aa"><circle cx="64" cy="19" r="6"/><circle cx="77" cy="24" r="8"/><circle cx="60" cy="32" r="8"/><circle cx="81" cy="39" r="8"/><circle cx="59" cy="45" r="8"/></g>'],
 ['Бересклет европейский','Листья попарно, яркие розовые коробочки на ветке.','<path d="M32 79Q65 62 108 31m-60 39 11 14m23-34 7 28" fill="none" stroke="#806047" stroke-width="3"/><g fill="#659d61"><ellipse cx="56" cy="48" rx="12" ry="23" transform="rotate(-37 56 48)"/><ellipse cx="92" cy="24" rx="11" ry="19" transform="rotate(45 92 24)"/><ellipse cx="109" cy="45" rx="10" ry="20" transform="rotate(61 109 45)"/></g><path d="M49 85q-2-10 9-7 9-7 10 5 7 11-8 12-10 2-11-10Zm31-6q1-11 12-7 10-5 12 6 3 12-11 14-13 0-13-13Z" fill="#cd5474"/><circle cx="61" cy="91" r="3" fill="#eaa64e"/><circle cx="94" cy="88" r="4" fill="#eaa64e"/>'],
 ['Лиственница Кемпфера','Веточка с мягкой хвоей в пучках и небольшой шишкой.','<path d="M22 83q49-42 96-45" fill="none" stroke="#84684b" stroke-width="5"/><path d="M45 67 29 36m16 31-4-38m4 38 11-36m16 19-4-34m4 34 11-32m-11 32 21-26m5 17 10-25m-10 25 25-14m-25 14 28 4" stroke="#4c9566" stroke-width="3" stroke-linecap="round"/><ellipse cx="81" cy="68" rx="15" ry="18" fill="#996541"/><path d="m68 65 13 5 13-7m-24 13 11 4 11-5" fill="none" stroke="#d0a276" stroke-width="2"/>'],
 ['Шиповник майский','Розовый цветок с золотистыми тычинками на колючей ветке.','<path d="M70 88V52m0 27q-36-26-42-10 16 15 42 10m0-5q24-18 40-14-14 17-40 14" fill="#6a9c5e" stroke="#498358" stroke-width="2"/><path d="m69 77-8 6m10-15 9-7" stroke="#8c6550" stroke-width="2"/><g fill="#e577a5"><circle cx="63" cy="25" r="11"/><circle cx="77" cy="25" r="11"/><circle cx="81" cy="39" r="11"/><circle cx="59" cy="39" r="11"/><circle cx="70" cy="45" r="11"/></g><circle cx="70" cy="35" r="8" fill="#eeb953"/>']
];
const bank=[4,5,2,0,1,3].map(i=>greens[i][0]);
const flowerGrid=(e,solved)=>e('div',{style:grid3},...[0,1,5,3,4,2].map(i=>greens[i]).map(([name,desc,art])=>e('div',{style:box},svg(e,'<rect width="140" height="106" rx="13" fill="#e7f2e7"/>'+art,desc),e('strong',{style:'font-size:.92em'},solved?name:'________'))));
// Own vector diagrams. Labels occupy biological locations in both worksheet modes;
 // the sun is an illustration, not a cut-out slot or a substance.
function models(e,solved){
 const W=440,H=218;
 const tree='<rect width="440" height="218" rx="14" fill="#e1f4f4"/><path d="M0 142q108-8 221 1t219-3v78H0Z" fill="#e4c3a2"/><path d="M224 83v70m0-7-27 30m27-30 27 30m-26-26v38" fill="none" stroke="#805438" stroke-width="7" stroke-linecap="round"/><path d="M224 112c-68 0-67-88-22-81 19-30 51-18 55 5 41 2 44 71-33 76Z" fill="#76b779" stroke="#417b55" stroke-width="3"/>';
 const box=(x,y,w,lines)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="37" rx="6" fill="#fffdf7" stroke="#617c75"/>'+(solved?lines.map((l,i)=>'<text fill="#17382e" x="'+(x+w/2)+'" y="'+(y+(lines.length===1?23:16+i*14))+'" text-anchor="middle" font-family="sans-serif" font-size="13">'+l+'</text>').join(''):'');
 const a=(path,head,col)=>'<path d="'+path+'" stroke="'+col+'" stroke-width="4" fill="none" stroke-linecap="round"/><path d="'+head+'" fill="'+col+'"/>';
 const resp=tree+a('M114 57l57 11','m171 62 12 9-14 3Z','#af4336')+a('M274 68l47-10','m318 53 13 3-10 9Z','#af4336')+a('M114 177h66','m178 171 13 6-13 6Z','#af4336')+a('M257 177h65','m321 171 13 6-13 6Z','#af4336')+box(6,35,108,['кислород'])+box(330,35,104,['углекислый','газ'])+box(6,158,108,['кислород'])+box(330,158,104,['углекислый','газ']);
 const nutr=tree+'<circle cx="356" cy="33" r="20" fill="#f3c35f"/>'+a('M119 49l53 11','m170 54 13 8-14 4Z','#af4336')+a('M177 86l-52 8','m127 87-13 9 15 3Z','#af4336')+a('M118 177q93 12 100-53','m211 126 8-14 5 15Z','#287892')+box(6,24,112,['углекислый','газ'])+box(6,79,112,['кислород'])+box(187,49,81,['сахар','крахмал'])+box(9,136,104,['растворённые','соли'])+box(27,178,88,['вода']);
 return e('div',{style:'display:grid;gap:.65rem;max-width:620px'},...[['Дыхание',resp,'Две пары стрелок: к кроне и из кроны, к корням и от корней.'],['Питание на свету',nutr,'К листьям и от листьев ведут газовые стрелки; от почвы вверх ведёт стрелка воды с солями. Отдельное окошко в кроне.']].map(([name,art,alt],i)=>e('div',{style:'border:'+br+';border-radius:.7rem;padding:.45rem'},e('strong',{},name),svg(e,art,alt+(solved?(i===0?' Листья и корни используют кислород и выделяют углекислый газ.':' В листья поступает углекислый газ, из них выходит кислород; вода с растворёнными солями поступает из почвы. В кроне образуются сахар и крахмал.') : ''),W,H))));
}
const gasText=(e,solved)=>table(e,['Процесс','Что поглощает','Что выделяет'],[['Дыхание',solved?'Кислород':'',solved?'Углекислый газ':''],['Питание на свету',solved?'Углекислый газ':'',solved?'Кислород':'']],'Впиши названия газов');
const gloss=[
 ['Нектар','Сладкая жидкость, которую выделяет цветок.'],
 ['Пыльца','Мелкие зёрнышки, которые образуются в тычинках.'],
 ['Опыление','Перенос пыльцы на рыльце цветка.'],
 ['Насекомые-опылители','Насекомые, которые переносят пыльцу между цветками.']
];
function glossary(e,solved){
 return e('div',{},!solved?e('ol',{type:'А'},...[1,3,0,2].map(j=>e('li',{},gloss[j][1]))):null,
 table(e,['Слово','Пояснение'],gloss.map(([t,d])=>[t,solved?'→ '+d:'']),'Соедини термины и пояснения'));
}
const fruits=[
 ['Клён','Ветер','#3776bc','Два соединённых плода с длинными плоскими крылышками.','<path d="M67 52Q28 21 17 20q11 24 39 39l11 8m5-15q34-36 54-34-12 30-45 44l-9 7" fill="#99ba6b" stroke="#5d8849" stroke-width="2"/><ellipse cx="64" cy="65" rx="9" ry="7" fill="#a87d4c"/><ellipse cx="77" cy="65" rx="9" ry="7" fill="#a87d4c"/>'],
 ['Одуванчик','Ветер','#3776bc','Небольшой плод с пушистым хохолком.','<path d="M70 70V33m0 0-35-13m35 13L46 8m24 25-5-29m5 29 14-27m-14 27 33-21m-33 21 39-4" stroke="#a48b6d" stroke-width="2" fill="none"/><ellipse cx="70" cy="76" rx="5" ry="9" fill="#8f6344"/>'],
 ['Репейник','Животные и человек','#b7474e','Округлая головка с многочисленными крючками.','<circle cx="70" cy="47" r="25" fill="#82966a"/><path d="M53 28q-16-15-21-9m25 7q-6-21-12-19m20 16q0-24 8-20m2 20q8-21 15-14m-5 20q16-15 20-7m-13 18q20-9 22-1m-20 11q22 0 17 9m-19 2q17 10 11 17m-18-9q11 21 2 22m-13-18q1 23-7 20m-10-22q-9 18-16 13m7-21q-17 9-22 2m17-12q-19-3-18-11m18 2q-21-12-19-17" fill="none" stroke="#55724e" stroke-width="2.6" stroke-linecap="round"/>'],
 ['Череда','Животные и человек','#b7474e','Удлинённый плод с двумя зацепками на конце.','<path d="M58 34q12-5 23 0l-4 37-6 13-9-13Z" fill="#87744b" stroke="#63573f" stroke-width="2"/><path d="M61 35V13l-6-5m25 27V13l6-5m-26 13-7-4m28 4 7-4" stroke="#63573f" stroke-width="2.5" fill="none" stroke-linecap="round"/>']
];
function fruitTable(e,solved){
 return table(e,['Растение','Плод (рисунок)','Способ'],fruits.map(([name,method,color,alt,art])=>[solved?name:'',solved?svg(e,'<rect width="140" height="92" rx="11" fill="#eff6e7"/>'+art,alt,140,92):'',e('span',{style:'display:inline-block;width:1em;height:1em;border:'+br+';border-radius:50%;background:'+(solved?color:'transparent'),'aria-label':solved?method:'Кружок для цвета'}),].map((x,i)=>i===2?e('div',{},x,solved?e('div',{},method):null):x)),'Плоды и способы распространения');
}
export const worldWorkbook2025Part1Page33={
 ...phase(33,'Разнообразие растений',14,3,[
 {number:3,prompt:'Узнай шесть растений из ботанического сада и подпиши их названия.',
  items:['Серёжа и Надя могут свериться с фотографиями мамы. На виртуальных карточках смотри на форму листьев, цветков, хвои и плодов.','Слова для справок: '+bank.join(', ')+'.'],
  work:'Сверху слева направо: пролеска сибирская, нивяник обыкновенный, шиповник майский. Снизу: бересклет европейский, лиственница Кемпфера, кипрей узколистный.',
  steps:['Белые лепестки вокруг жёлтой середины принадлежат нивянику. Синие поникшие цветки — пролеске, высокая розовая кисть — кипрею.','Бересклет узнаётся по розовым плодам-коробочкам. Лиственница — по пучкам хвои, шиповник — по розовому цветку на колючей ветке.'],
  illustration:e=>flowerGrid(e,false),workedIllustration:e=>flowerGrid(e,true),
  coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'},
 {number:4,prompt:'По заданию учебника определи несколько растений родного края. Запиши названия.',
  items:['Ориентируйся на признаки растений, которые действительно встретились во время наблюдения.'],
  work:'Пример для леса в новосибирском Академгородке: сосна обыкновенная, берёза повислая, берёза пушистая и осина.',
  steps:['Две берёзы — разные виды, поэтому не записывай просто «дерево». Если сомневаешься, сверь листья и кору с атласом.','Используй этот список как местный пример, а в тетрадь запиши свои находки.'],
  illustration:e=>fields(e,5,'Названия растений родного края')}
 ]),
 coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'
};
export const worldWorkbook2025Part1Page34={
 ...phase(34,topic,15,1,[
 {number:1,prompt:'Дострой аппликацию о дыхании и питании растений по схемам учебника.',
  items:['Вырежи таблички приложения и разложи по окошкам, но не приклеивай сразу. Попробуй перемешать их и собрать заново без книги.','Предложи соседу исправить 2–3 ошибки в твоей раскладке. Затем поменяйтесь ролями. Когда всё проверено, приклейте таблички.'],
  work:'При дыхании растение использует кислород и выделяет углекислый газ. На свету при фотосинтезе оно из воды и углекислого газа образует сахара и выделяет кислород.',
  steps:['Дыхание идёт днём и ночью. У корней тоже есть дыхание: кислород поступает из воздуха в почве.','Свет даёт энергию для фотосинтеза. Сахара остаются в растении, часть превращается в запасной крахмал; растение не выпускает сахар в воздух.','По учебнику проверь направление каждой стрелки перед тем, как закреплять таблички.'],
  illustration:e=>models(e,false),workedIllustration:e=>models(e,true),
  coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'}
 ]),
 coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'
};
export const worldWorkbook2025Part1Page35=phase(35,topic,15,2,[
 {number:2,prompt:'Впиши четыре названия газов в предложения о дыхании и питании растения.',
  items:['При дыхании растение поглощает ___, а выделяет ___.','При питании на свету растение поглощает ___, а выделяет ___.'],
  work:'Дыхание: кислород → углекислый газ. Питание на свету: углекислый газ → кислород.',
  steps:['Сравни два процесса: пары газов обратные. «Питание» в этой строке означает образование веществ в зелёных частях растения на свету.'],
  workedIllustration:e=>gasText(e,true)},
 {number:3,prompt:'Напиши от своей семьи короткое письмо с благодарностью растениям за их вклад в жизнь на Земле.',
  items:['Обратись к растениям, назови, за что благодаришь, и подпишись от имени семьи.'],
  work:'Дорогие растения! Наша семья благодарит вас за кислород, который вы выделяете на свету, и за плоды и зёрна, из которых получается наша еда. Ваши листья и ветви ещё дают птицам и насекомым укрытие. Спасибо, что делаете возможной жизнь вокруг нас! С благодарностью, наша семья.',
  steps:['Это образец, а не единственный верный текст. Можно назвать своё любимое дерево или растение, которое даёт семье пищу, и добавить дома свою подпись.'],
  illustration:e=>fields(e,5,'Письмо растениям')}
]);
export const worldWorkbook2025Part1Page36=phase(36,'Размножение и развитие растений',16,1,[
 {number:1,prompt:'Составь маленький словарик по опылению: соедини стрелками термины и пояснения.',
  items:['Если нужно, проверь значения по учебнику.'],
  work:'Нектар — сладкая жидкость цветка; пыльца — мелкие зёрнышки; опыление — перенос пыльцы на рыльце; насекомые-опылители переносят пыльцу.',
  steps:['Пчела летит за нектаром. К её телу прилипают зёрнышки пыльцы. При посещении другого цветка часть пыльцы может попасть на его рыльце.','У некоторых растений пыльцу переносит ветер, а не насекомое.'],
  illustration:e=>glossary(e,false),workedIllustration:e=>glossary(e,true)},
 {number:2,prompt:'Практическая работа: узнай, как форма плода помогает ему распространяться.',
  items:['Рассмотрите под лупой плоды, которые дал учитель. Запишите растения, зарисуйте плоды и отметьте способ распространения.','Синий кружок — переносит ветер. Красный — уносят животные или человек. Запишите вывод и представьте результаты.'],
  work:'Клён и одуванчик — синие кружки: переносятся ветром. Репейник и череда — красные: цепляются за шерсть животных или одежду.',
  steps:['У клёна плод-крылатка, у одуванчика лёгкий плод с хохолком. Крылышко и хохолок замедляют падение, поэтому ветер успевает подхватить плод.','У репейника цепляются колючие обёртки соплодий, у череды — зубчатые зацепки на плодах.','Пример вывода: «Цель достигнута: по форме можно понять, какой способ переноса подходит каждому из образцов». Если учитель дал другие плоды, запиши результаты по ним.'],
  illustration:e=>e('div',{},fruitTable(e,false),e('p',{},'Достигнута ли цель?'),fields(e,2,'Оценка практической работы')),
  workedIllustration:e=>fruitTable(e,true)}
]);
export const worldWorkbook2025Part1Pages33to36={33:worldWorkbook2025Part1Page33,34:worldWorkbook2025Part1Page34,35:worldWorkbook2025Part1Page35,36:worldWorkbook2025Part1Page36};
