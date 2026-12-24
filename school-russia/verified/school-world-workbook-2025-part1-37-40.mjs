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
const greenTitle='Охрана растений', animalTitle='Разнообразие животных';
const growth=[
 ['Семя','<path d="M56 52q5-21 25-18 17 2 12 17-3 15-22 15-15-1-15-14Z" fill="#ae8058"/>','Семя фасоли ещё без корешка.'],
 ['Появляется корешок','<path d="M52 38q3-18 20-16 16 1 11 15-4 14-18 15-13-1-13-14Z" fill="#ae8058"/><path d="M71 45q24 6 13 27t-9 13" fill="none" stroke="#847b54" stroke-width="4" stroke-linecap="round"/>','Из семени первым выходит корешок.'],
 ['Появляется побег','<path d="M44 76q43-11 78 1" stroke="#a58665" stroke-width="3"/><path d="M83 47v31m0-7-10 20m10-13 9 14m-9-24Q58 63 58 47q17-1 25 21m0-11q2-18 25-19-4 16-25 19Z" fill="#79aa6b" stroke="#508059" stroke-width="3"/>','Проросток, у которого видны корень и стебелёк с первыми листьями.'],
 ['Растение подрастает','<path d="M28 80q44-12 87 1v25H28Z" fill="#caa37f"/><path d="M70 95V29m0 30Q44 54 41 36q22 1 29 23m0 8q9-22 36-19-9 17-36 19m0-25q2-21 22-24-4 17-22 24m0 48-15 11m15-11 14 12" fill="#76ac6d" stroke="#458052" stroke-width="3"/>','Молодое растение с несколькими листьями.']
];
function grow(e,solved){
 return e('div',{style:grid},...growth.map(([title,art,desc],i)=>e('div',{style:box},e('strong',{},solved?title:'Наблюдение '+(i+1)),
 svg(e,'<rect width="140" height="106" rx="13" fill="#eef5e5"/>'+(solved?art:''),solved?desc:'Место для зарисовки '+(i+1)))));
}
const harms=[
 [2,'💐','Букет из сорванных цветов','Сбор букетов'],
 [1,'🪵','Пень рядом с оставшимися деревьями','Вырубка лесов'],
 [4,'🌿','Пучок растений с выдернутыми корнями','Неумеренный сбор лекарственных растений'],
 [3,'👣','Следы поверх травы','Вытаптывание']
];
function harmCards(e,solved){return e('div',{style:grid},...harms.map(([n,s,clue,answer])=>e('div',{style:box},e('span',{role:'img','aria-label':clue,style:'font-size:1.75rem'},s),e('p',{style:'margin:.25rem 0;font-size:.88em'},clue),e('strong',{},solved?n+' · '+answer:'□'))));}
const rare=[
 ['Ятрышник','Верхушка с густой кистью светло-розовых и сиреневых цветков.','<path d="M70 96V21m0 70Q39 63 32 74q14 15 38 17m0-5q17-27 39-22-17 18-39 22" fill="#659f64" stroke="#417b55" stroke-width="3"/><g fill="#b791d0" stroke="#8865a5" stroke-width="1"><circle cx="71" cy="21" r="7"/><circle cx="64" cy="31" r="7"/><circle cx="77" cy="34" r="7"/><circle cx="62" cy="43" r="8"/><circle cx="79" cy="46" r="8"/><circle cx="64" cy="55" r="7"/><circle cx="76" cy="57" r="8"/></g>'],
 ['Подснежник','Поникающий белый цветок на изогнутом стебельке.','<path d="M62 88q-5-40 7-58 10-13 21 3M61 88Q46 48 36 57q0 26 25 31m1-2q13-34 28-28-8 22-28 28" fill="#78af78" stroke="#488457" stroke-width="3"/><path d="M80 34q11-8 18 2-2 17-10 26-10-12-8-28Z" fill="#fffdf3" stroke="#a2bcab" stroke-width="2"/><path d="M86 46q6 5 10 1" fill="none" stroke="#59a16c" stroke-width="2"/>']
];
function rareCards(e,solved){
 return e('div',{style:grid},...rare.map(([name,desc,art])=>e('div',{style:box},svg(e,'<rect width="140" height="106" rx="13" fill="#edf5e6"/>'+art,desc),e('strong',{},solved?name:'________________'))));
}
const protectedPlants=[
 [5,'Ландыш','Крупные широкие листья и белые колокольчики на одной стороне стебля.','<path d="M70 91Q36 65 34 31q31 3 36 60Zm0 0q1-49 32-65 9 38-32 65Zm0-43q13-26 35-27" fill="LEAF" stroke="#536955" stroke-width="2"/><path d="M77 36q12-7 15 8l-10 3zm9-11q12-7 15 7l-10 3zm11-8q10-6 13 6l-9 4z" fill="FLOWER" stroke="#747e72" stroke-width="1.6"/>','#fffdf0'],
 [2,'Купальница','Округлый цветок, лепестки почти закрывают серединку.','<path d="M70 90V42m0 38q-27-21-37-15 15 18 37 15m0-11q17-14 34-15-13 13-34 15" fill="LEAF" stroke="#536955" stroke-width="3"/><path d="M47 29q4-18 23-19 20 1 24 19 3 21-24 26-19 0-23-26Z" fill="FLOWER" stroke="#776f52" stroke-width="1.6"/><path d="M58 25q12 18 24 0m-29 10q16 11 34 0" fill="none" stroke="#776f52" stroke-width="1.4"/>','#f3bf43'],
 [3,'Волчье лыко','Розовые цветки сидят близко к ветке.','<path d="M30 90q32-27 75-62m-54 42Q37 45 63 36m1 22Q82 33 91 15m-4 32q26-25 38-20-20 21-38 20" fill="LEAF" stroke="#6b654f" stroke-width="3"/><g fill="FLOWER" stroke="#806179" stroke-width="1.5"><path d="M49 56l5-8 4 5 7 3-7 4-5 5z"/><path d="M68 45l5-8 4 5 7 3-7 4-5 5z"/><path d="M84 33l5-8 4 5 7 3-7 4-5 5z"/></g>','#d977a4'],
 [4,'Колокольчик','Поникающие цветки похожи на раскрытые колокола.','<path d="M70 93V30m0 60Q48 62 37 74q16 16 33 16m0-23q19-15 34-11-8 10-34 11m0-20q-8-10-19-8m19-8q8-11 22-8" fill="LEAF" stroke="#536955" stroke-width="2"/><path d="M80 26q18-9 24 10l5 8-11-1-5 4-4-7-10-1zm-40 14q16-10 23 10l4 7-11-2-5 5-3-7-10-1z" fill="FLOWER" stroke="#766f91" stroke-width="1.6"/>','#9389d4'],
 [1,'Кувшинка','Плоский лист с выемкой лежит на воде; над ним крупный цветок.','<path d="M25 67q13-27 47-18 22 3 33 17l-26 5 21 9Q48 105 25 67Z" fill="LEAF" stroke="#536955" stroke-width="2"/><path d="M78 42Q62 12 49 33q-18-8-17 6 14 24 46 12 25 0 32-18-2-13-20 0-4-20-12-19-9 4 0 28Z" fill="FLOWER" stroke="#888278" stroke-width="1.7"/><path d="M14 91q36 8 63 0t48-1" fill="none" stroke="#7eaabd" stroke-width="2"/>','#fff7ef']
];
function protectedCards(e,solved){
 return e('div',{style:grid3.replace('repeat(3','repeat(5')},...[5,2,4,1,3].map(id=>protectedPlants.find(([n])=>n===id)).map(([n,name,shape,art,flower])=>e('div',{style:box},svg(e,'<rect width="140" height="106" rx="13" fill="'+(solved?'#e7f2e7':'#f6f7f5')+'"/>'+art.replaceAll('LEAF',solved?'#79aa6c':'#fdfdfa').replaceAll('FLOWER',solved?flower:'#fdfdfa'),shape),e('strong',{},solved?n+' · '+name:'□'))));
}
const rules=[
 ['💐','Букет из полевых цветов','Не рви дикорастущие цветы для букетов. Выбирай садовые.'],
 ['🌱','Лекарственные растения на полянке','Не собирай лекарственные растения там, где их мало. Редкие и охраняемые растения не собирай совсем.'],
 ['👣','Следы рядом с тропой','Иди по тропинке, не вытаптывай растения.']
];
function symbols(e,solved){return e('div',{style:grid},...rules.map(([icon,alt,text],i)=>e('div',{style:box},e('span',{role:'img','aria-label':alt,style:'font-size:1.85rem'},icon),e('p',{style:'margin:.25rem 0'},solved?(i+1)+'. '+text:'________'))));}
const animalGroups=['Черви','Моллюски','Иглокожие','Ракообразные','Паукообразные','Насекомые','Рыбы','Земноводные','Пресмыкающиеся','Птицы','Звери'];
const animals=[
 [5,'🕷️','Паук','Восемь ходильных ног.'],
 [10,'🐦','Птица','Крылья, клюв и перья.'],
 [4,'🦀','Краб','Клешни, твёрдый внешний покров.'],
 [11,'🐿️🐇','Белка и заяц','Тело покрыто шерстью; детёнышей кормят молоком.'],
 [2,'🐌','Улитка','Мягкое тело, у этой улитки есть раковина.'],
 [7,'🐟','Рыба','Плавники и жабры.'],
 [1,'🪱','Дождевой червь','Вытянутое мягкое тело, нет ног.'],
 [9,'🦎','Ящерица','Удлинённое тело с чешуйчатой кожей.'],
 [6,'🦋','Бабочка','Три пары ног, усики и две пары крыльев.'],
 [3,'','Морская звезда','Пять лучей расходятся от середины тела.'],
 [8,'🐸','Лягушка','Гладкая влажная кожа; из икры обычно развиваются головастики.']
];
const forms={
 insect:'M20 13q-2-9-6-5l1 7-7 7 11-2 2 8 3-10 10 3-7-8 3-8-7 7z',
 beetle:'M15 12q-1-8 6-7l3 5q11 5 5 14-7 9-14-2-4-4 0-10zm-1 2-6-4m6 8-7 1m8 3-5 5m15-14 7-2m-5 6 7 2m-7 3 6 4',
 fly:'M19 11q-5-7-1-8 5-1 6 7l4 14q-1 7-6 2l-4-13q-3 12-11 9-5-3 12-11 14-7 15-1 1 5-12 5',
 dragon:'M13 25 25 8l2-4 2 1-3 6-11 17zm10-13Q5-1 7 9q2 4 14 6Q4 14 9 19q3 3 12-3 9 15 11 8 0-5-8-11 13 5 13 0-1-3-13-1',
 slug:'M4 23q4-5 12-5l10-6 3-8 1 7 5-4-2 7q3 5-5 8-9 5-24 1z',
 shell:'M4 20Q7 7 26 7q12 2 9 12-2 9-14 7-13 0-17-6z',
 spiral:'M4 23q6 0 9-3-5-14 7-14 11-1 10 11l4 1 2-6v8q2 7-15 6z',
 squid:'M20 14q5-7 14-5-1 10-13 10-2 7-13 9 7-4 10-10-6 8-14 6 7-1 13-9-6 4-13 3 9-2 13-7z',
 octo:'M15 16Q9 3 21 3q11 0 6 13 8 13 11 2 3 18-12 3 6 17-5 6l-1-5q-5 16-9 5l5-8Q3 30 3 18q3 7 12-2z',
 spider:'M15 15q0-6 7-6 7 0 7 7 0 6-6 6-7 0-8-5zm1-1L8 6 3 7m13 8-9-4-5 6m14 0-9 2-4 6m15-7-6 5-1 6m14-16 7-8 6 1m-13 10 9-5 5 2m-14 5 9 2 4 6m-15-6 6 5 1 6',
 scorpion:'M9 21q0-6 7-6l7 3q12-1 9-11-3-6-6-1l1 4-5-2q0-13 10-7 14 15-5 23l-13 1-4-2-4 4-4-2 6-5-5-6 2-4 3 5z',
 crab:'M9 16q8-11 20-2l3-6 1-4 3 3 2-2q3 7-5 12l-2 5-7 2-11-2-7 3 4-6-7-2 6-2-5-6 1-4 3 3 1-4 2 9z',
 shrimp:'M4 13q15-13 27 0 11 12-4 14l-2-4 5-4q-5-9-19-4l-3 9 1-10-5 3zm6-1L2 6m9 6-7-8',
 cray:'M12 14q8-9 15 0l-3 8-3 5 4 2-11-1 4-5-4-6-7-3-3-6 1-5 4 6 3-6 2 7zm14-1 5-6 1-6 4 4 2-3q3 12-12 14z',
 fish:'M3 16q9-9 22-4l9-5-2 8 3 7-11-4Q10 25 3 16z',
 worm:'M3 23q2-9 12-5t12-3q-2-9 8-10l1 3q-7 3-6 8 1 9-9 8-13-6-15 1z',
 lizard:'M3 16q7-6 12-4l5-6 4 1-3 5q8 6 16 1-4 9-17 5l-4 8-3-1 2-8-5-1-4 4-2-2 3-3z',
 turtle:'M6 17q1-12 13-12 11 1 12 11l4-3 3 3-2 4-7 1-3 4-3-1 1-4H13l-2 5-4-1 1-5-5 1z',
 croc:'M2 19l11-6 6 1 6-4 2 3 5-2 1 2 5-1q-5 9-15 8l-1 6-3-1 1-6-6 1-4 4-2-1 2-4z',
 bird:'M2 9q10-2 16 9l2-10 4-5 3 1-1 5 10 2-10 2-5 12q-2 4-6 4l1-8Q7 21 2 9z',
 frog:'M7 23q4-8 13-9 0-6 6-7l6 4 2 3-5 3-4-1 2 6 7 3H21l-3-3-8 4H4z',
 star:'M20 2l4 9 11-2-7 10 4 10-11-6-12 6 4-11-9-7 12 1z',
 urchin:'M20 3l2 5 4-4v5l5-3-2 5 6-1-4 5 6 2-6 2 4 4-6-1 1 5-5-3v6l-4-5-3 6-1-6-5 4 2-6-6 2 3-5-6-1 6-3-5-3 6 1-2-5 5 3 1-6 3 5z',
 cucumber:'M8 16q4-8 12-4l5 4-1 5q-8 9-17 2-4-4 1-7zm13-1 3-10 1 7 5-9-3 10 9-7-7 9 9-3-9 6',
 bunny:'M4 21q0-4 4-4 2-7 12-5l3-4-1-7 4 7 4-7-2 11 6 4-4 4-6-1-3 4 7 2H7l1-3z',
 squirrel:'M15 20Q3 23 3 12 1 3 9 5q6 2 1 8 4 2 7 3 1-5 8-7l2-6 2 6 6 4-4 4-5-1-1 5 5 4H13z'
};
const groups={
 1:[['Дождевой червь','worm','#995147'],['Пиявка','worm','#405437']],2:[['Слизень','slug','#b77b51'],['Улитка','spiral','#bc832f'],['Двустворчатый моллюск','shell','#766246'],['Кальмар','squid','#b36a64'],['Осьминог','octo','#9c6256']],
 3:[['Морской огурец','cucumber','#659556'],['Морской ёж','urchin','#5b6744'],['Морская звезда','star','#c86342']],4:[['Краб','crab','#458660'],['Креветка','shrimp','#ce7b97'],['Речной рак','cray','#586c43']],
 5:[['Сенокосец','spider','#ae9466'],['Скорпион','scorpion','#b9823c'],['Паук','spider','#705442']],6:[['Бабочка','insect','#e1aa3a'],['Жук','beetle','#ae5046'],['Стрекоза','dragon','#53939d'],['Муха','fly','#676d72'],['Пчела','fly','#c49844']],
 7:[['Щука','fish','#668c54'],['Мелкая рыба','fish','#a2905e']],8:[['Тритон','lizard','#996b54'],['Лягушка','frog','#65a261'],['Жаба','frog','#7c8250']],
 9:[['Змея','worm','#a15e52'],['Ящерица','lizard','#647c4d'],['Черепаха','turtle','#82754b'],['Крокодил','croc','#60794f']],10:[['Хищная птица','bird','#7d6045'],['Цапля','bird','#87939b']],11:[['Белка','squirrel','#b87040'],['Заяц','bunny','#97a4ad']]
};
function animalSet(e,id){
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:.22rem'},...groups[id].map(([label,form,fill])=>e('figure',{style:'margin:0;max-width:5.2rem;display:grid;justify-items:center'},svg(e,'<path d="'+forms[form]+'" fill="'+fill+'" stroke="#354247" stroke-width=".85" stroke-linecap="round" stroke-linejoin="round"/>',label,40,32),e('figcaption',{style:'font-size:.72rem;line-height:1.15'},label))));
}
function animalCards(e,solved){
 const panels=[[[6,1,1],[2,1,2],[5,2,1],[4,3,1],[7,3,2]],[[9,1,2],[1,2,1],[8,2,2],[10,3,1],[3,4,1],[11,4,2]]];
 return e('div',{style:grid},...panels.map((slots,i)=>e('div',{role:'group','aria-label':'Рисунок '+(i+1),style:'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.3rem'},...slots.map(([id,row,col])=>{
 const [n,emoji,desc,hint]=animals.find(([group])=>group===id);
 return e('div',{style:box+';grid-row:'+row+';grid-column:'+col},
 animalSet(e,n),e('strong',{style:'font-size:.85em'},solved?n+' · '+animalGroups[n-1]:'□'),
 solved?e('div',{style:'font-size:.76em;line-height:1.25'},hint):null);}))))}
export const worldWorkbook2025Part1Page37=phase(37,'Размножение и развитие растений',16,3,[
 {number:3,prompt:'Зарисуй, как в вашем опыте развивается растение из семени.',
  items:['Расположи рисунки по времени: что изменилось сначала и что появилось позже? Подпиши то, что видел.'],
  work:'Образец для фасоли: семя набухло → показался корешок → появился побег с первыми листочками → листьев стало больше.',
  steps:['Для прорастания фасоли нужны влага, доступ воздуха и подходящее тепло.','Начни с первого наблюдения и добавляй только появившиеся части. Стадии не обязаны укладываться в одинаковое число дней.','Если в вашем опыте росток остановился раньше, оставь только реальные наблюдения.'],
  illustration:e=>grow(e,false),workedIllustration:e=>grow(e,true)}
]);
export const worldWorkbook2025Part1Page38={
 ...phase(38,greenTitle,17,1,[
 {number:1,prompt:'Устно расскажи, что для тебя значат растения. Напиши, какие растения тебе особенно нравятся.',
  items:['В устном ответе поясни выбор.'],
  work:'Пример: мне нравятся сосна и сирень. Под соснами интересно рассматривать шишки, а цветущая сирень напоминает, что началось лето.',
  steps:['Назови свои любимые растения; вместо общего «они красивые» вспомни одну деталь: запах, листья, цветы или место, где их встречаешь.'],
  illustration:e=>fields(e,2,'Мои любимые растения')},
 {number:2,prompt:'Пронумеруй четыре знака, показывающих, как человек может навредить растениям.',
  items:['1 — вырубка лесов; 2 — сбор букетов; 3 — вытаптывание; 4 — неумеренный сбор лекарственных растений.','Расскажи по картинкам, отчего дикорастущие виды иногда становятся редкими.'],
  work:'Слева направо на этих карточках: 2, 1, 4, 3.',
  steps:['Вырубка меняет место обитания растений. Если цветы срывают до образования семян, новых растений может стать меньше.','От вытаптывания ломаются стебли и уплотняется земля. Сбор с корнем не даёт растению расти дальше.'],
  illustration:e=>harmCards(e,false),workedIllustration:e=>harmCards(e,true)},
 {number:3,prompt:'Подпиши растения Красной книги России, показанные на карточках.',
  items:['В печатной тетради это фотографии. Здесь смотри, чем отличаются кисть со многими цветками и одиночный белый цветок.'],
  work:'Слева — ятрышник, справа — подснежник. Это подписи на уровне названий, которые нужно сравнить с фотографиями своего листа.',
  steps:['У ятрышника много небольших цветков на одном стебле. У подснежника белый цветок обращён вниз.','В федеральном перечне есть, например, ятрышник шлемоносный и подснежник широколистный. Точный вид конкретного растения без подходящей фотографии не определяем.'],
  illustration:e=>rareCards(e,false),workedIllustration:e=>rareCards(e,true),
  coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'}
 ]),
 coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'
};
export const worldWorkbook2025Part1Page39={
 ...phase(39,greenTitle,17,4,[
 {number:4,prompt:'Сверься с рисунками учебника: пронумеруй и раскрась пять охраняемых растений.',
  items:['1 — кувшинка; 2 — купальница; 3 — волчье лыко; 4 — колокольчик; 5 — ландыш.'],
  work:'На наших рисунках номера: 5, 2, 4, 1, 3. Ландыш и кувшинка — белые цветки, купальница — жёлтые, волчье лыко — розовые, колокольчик — сине-фиолетовые.',
  steps:['На листе ищи признаки каждого растения, не считай места по памяти: у кувшинки лист лежит на воде, а у ландыша несколько белых колокольчиков на одной стороне цветоноса.','Подбирай окраску по рисунку в учебнике. Не срывай и не пробуй неизвестные растения.'],
  illustration:e=>protectedCards(e,false),workedIllustration:e=>protectedCards(e,true),
  coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'},
 {number:5,prompt:'Расшифруй три условных знака. Запиши каждое правило короткой фразой.',
  items:['Вспомни, как собирать букет, как беречь лекарственные растения и где идти, чтобы не вытаптывать траву.'],
  work:'Для букетов не рви дикие цветы. Не собирай лекарственные растения там, где их мало; редкие не трогай. Ходи по тропинкам.',
  steps:['Знак с букетом напоминает о садовых цветах. Знак с травой просит оставить растения расти. Следы у тропы напоминают не сходить на растения.'],
  illustration:e=>symbols(e,false),workedIllustration:e=>symbols(e,true)}
 ]),
 coverageNote:'Сверено по материалам издания 2025 года; иллюстрации перерисованы.'
};
export const worldWorkbook2025Part1Page40={
 ...phase(40,animalTitle,18,1,[
 {number:1,prompt:'Поставь у каждого рисунка номер группы животных. Потом расскажи, чем группы отличаются.',
  items:['Папа Серёжи и Нади нарисовал представителей разных групп. Используй школьный список: '+animalGroups.map((s,i)=>(i+1)+' — '+s.toLowerCase()).join('; ')+'.'],
  work:'Первый рисунок: сверху 6 и 2, посередине слева 5, снизу 4 и 7. Второй: сверху 9, ниже 1 и 8, затем слева 10, внизу 3 и 11.',
  steps:['Паук отличается от бабочки числом ног: 8 и 6. У морской звезды лучи, у улитки мягкое тело и раковина, у краба клешни.','Сравни покровы: у птиц перья, у белки и зайца шерсть, у ящерицы кожа покрыта чешуйками.','По одному признаку легко ошибиться: рыба и лягушка могут жить у воды, но это разные группы. Сверяйся по особенностям тела и развития.'],
  illustration:e=>animalCards(e,false),workedIllustration:e=>animalCards(e,true),
  coverageNote:'Состав групп и их положение проверены по двум рисункам выбранного источника 2025 года. Рисунки на листе схематические.'}
 ]),
 coverageNote:'Состав и расположение всех 11 групп на двух схемах сверены по выбранному источнику 2025 года.'
};
export const worldWorkbook2025Part1Pages37to40={37:worldWorkbook2025Part1Page37,38:worldWorkbook2025Part1Page38,39:worldWorkbook2025Part1Page39,40:worldWorkbook2025Part1Page40};
