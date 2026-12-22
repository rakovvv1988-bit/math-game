// Петерсон · учебник 3 класс · часть 3 · с. 48. Независимые схемы и разбор.
const svg=(body,alt,width=218,height=110)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'">'+body+'</svg>'),alt,width,height});
const base='<rect width="218" height="110" rx="18" fill="#ecf8f3"/>';
const shadow='<ellipse cx="109" cy="93" rx="85" ry="7" fill="#cfe4d9"/>';
const pirate=(x,y)=>'<g transform="translate('+x+' '+y+')"><path d="M-23 6q12-6 22 3Q10-6 24 6L20 16h-40z" fill="#263e6b"/><circle cx="0" cy="20" r="13" fill="#f3b990"/><path d="M-14 43q2-12 14-13 12 1 14 13l4 14h-36z" fill="#fffaf1"/><path d="M-12 37h24m-26 8h28m-31 8h34" stroke="#cf574f" stroke-width="4"/><circle cx="-4" cy="20" r="1.5" fill="#263449"/><circle cx="6" cy="20" r="1.5" fill="#263449"/><path d="M-5 25q5 4 9 0" fill="none" stroke="#9e553f" stroke-width="1.5"/></g>';
const computer=base+shadow+pirate(145,15)+'<path d="M39 46h72l8 34H45z" fill="#4a86a9" stroke="#2f5877" stroke-width="3"/><path d="M48 51h57l5 23H53z" fill="#9cd5e0"/><path d="M45 80h102l9 7H42z" fill="#446882"/><path d="M64 60h24m-23 6h12" stroke="#ecf6f7" stroke-width="2"/>';
const produce=base+shadow+
 '<g transform="translate(0 1)"><path d="M21 77h74v8H20z" fill="#657f93"/><path d="M32 43h53v15H64l-1 18H48V57H32Z" fill="#de91a3" stroke="#985e74" stroke-width="2"/><circle cx="80" cy="50" r="4" fill="#f5d7de"/><path d="M35 55v17m-3 0h19" stroke="#666380" stroke-width="2"/><path d="M24 72q17-7 32 0v5H24z" fill="#61a99a"/><circle cx="77" cy="32" r="12" fill="#ecb487"/><path d="M62 30q4-14 25-8l1 8Z" fill="#d55c79"/><path d="M66 33q-5 8-7 10" stroke="#904c42" stroke-width="3"/></g>'+
 '<g transform="translate(104 4)"><path d="M30 69h59a9 9 0 0 1 0 18H30a9 9 0 0 1 0-18Z" fill="#426d7b"/>'+[31,44,57,70,83].map(x=>'<circle cx="'+x+'" cy="78" r="4" fill="#a2c6cb"/>').join('')+'<path d="M49 32h28l12 28H50Z" fill="#edb347" stroke="#9d642d" stroke-width="2"/><path d="M55 38h17l8 16H55Z" fill="#b9e4e6"/><path d="M50 64 29 44 14 68" fill="none" stroke="#d09238" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="m9 66 11 3-4 12H3Z" fill="#567f8b"/></g>';
const painter=base+shadow+
 '<g fill="#eaba73" stroke="#cb9858">'+Array.from({length:11},(_,i)=>'<path d="M'+(21+i*15)+' 84V40l7-7 8 7v44z"/>').join('')+'</g>'+
 '<g fill="#c65c52">'+Array.from({length:5},(_,i)=>'<path d="M'+(23+i*15)+' 82V45l11-3v40z"/>').join('')+'</g>'+
 pirate(141,40)+'<path d="m134 82-14-17-13 8" fill="none" stroke="#efbc91" stroke-width="5" stroke-linecap="round"/><path d="m111 69-11-8m-7 2 7-10 8 5-7 10z" stroke="#394a64" stroke-width="3" fill="#d16252"/><path d="M165 74h18l-3 16h-13z" fill="#8bbecb" stroke="#456a7d" stroke-width="2"/>';
export const part3Page48Artwork={
 p3p48Operator:svg(computer,'Персонаж набирает текст на ноутбуке.'),
 p3p48WorkRate:svg(produce,'Два сюжета: шитьё на машинке и экскаватор, который копает канаву.'),
 p3p48Painter:svg(painter,'Маляр красит дощатый забор.')
};
const rowCell='border:1px solid currentColor;padding:.32rem .48rem;text-align:center;white-space:nowrap';
const table=(e,label,rows,note)=>e('div',{style:'overflow-x:auto;margin:.65rem 0'},
 e('table',{style:'border-collapse:collapse;min-width:16rem;font-variant-numeric:tabular-nums','aria-label':label},
   e('caption',{style:'text-align:left;padding:.3rem 0;font-weight:650'},label),
   e('thead',{},e('tr',{},...['','A','w','t'].map((h,i)=>e('th',{scope:'col',style:rowCell,'aria-label':['Этап','Объём работы','Производительность','Время'][i]},h||' ')))),
   e('tbody',{},...rows.map((row,i)=>e('tr',{},e('th',{scope:'row',style:rowCell+';font-weight:750'},i?'II':'I'),...row.map(value=>value==null?'':e('td',{style:rowCell,...(Array.isArray(value)?{rowspan:'2'}:{})},Array.isArray(value)?value[0]:value))))),
   ...(note?[e('tfoot',{},e('tr',{},e('td',{colspan:'4',style:'padding:.35rem 0;text-align:left'},note)))]:[])));
const opsTable=(e,solved)=>table(e,'Два оператора',[
 ['90 стр.',solved?'18 стр./ч':'? стр./ч','5 ч'],['98 стр.',solved?'14 стр./ч':'? стр./ч','7 ч']
],solved?'Разница: 4 стр./ч.':'Разница: ? стр./ч.');
const pairs=(e,solved)=>e('div',{},
 table(e,'а) Швейная фабрика',[
  ['1 926 кост.',['Одинаковая: '+(solved?'321':'?')+' кост./дн.'],'6 дн.'],
  [solved?'82 176 кост.':'? кост.',null,'256 дн.']
 ]),
 table(e,'б) Экскаватор',[
  [solved?'126 м':'? м',['Одинаковая: 18 м/ч'],'7 ч'],
  [solved?'342 м':'? м',null,'19 ч']
 ],solved?'Всего: 468 м.':'Всего: ? м.'));
export const part3Page48={title:'Задачи на работу',lesson:22,first:1,
 art:{1:'p3p48Operator',2:'p3p48WorkRate',4:'p3p48Painter'},
 tasks:[
  {prompt:'Первый оператор набрал на компьютере 90 страниц рукописи за 5 часов, второй — 98 страниц за 7 часов. Объясни, откуда взялись данные в таблице, наметь план и выясни, кто печатал больше страниц за час и на сколько.',
   illustration:e=>opsTable(e,false),workedIllustration:e=>opsTable(e,true),
   work:['90 : 5 = 18','98 : 7 = 14','18 − 14 = 4'],
   steps:['В строчке I данные первого оператора, в строчке II — второго. A — число страниц, t — время, w — число страниц за один час.','Делим число страниц каждого оператора на его время. Получаем 18 стр./ч и 14 стр./ч.','Вычитаем меньшую производительность из большей. Первый оператор набирал на 4 страницы в час больше.']},
  {prompt:'Реши обе задачи, пользуясь таблицами.',
   items:['а) За 6 дней на фабрике изготовили 1 926 костюмов. Сколько костюмов сошьют за год, если в нём 256 рабочих дней и темп не изменится?','б) Экскаватор выкапывает по 18 м канавы за час. На одну канаву ушло 7 ч, на вторую — 19 ч. Какова общая длина двух канав?'],
   illustration:e=>pairs(e,false),workedIllustration:e=>pairs(e,true),
   work:['1 926 : 6 = 321','321 × 256 = 82 176','18 × 7 = 126','18 × 19 = 342','126 + 342 = 468'],
   steps:['а) Определяем, сколько костюмов шьют за день: делим 1 926 на 6. Умножаем 321 на 256. Ответ: 82 176 костюмов.','б) Считаем длину каждой канавы. Получаем 126 м и 342 м. Вместе 468 м.','Проверка вторым способом: 7 + 19 = 26 (ч), 18 × 26 = 468 (м).']},
  {prompt:'Реши задачи о чтении и о работе мастера.',
   items:['а) Двое друзей взяли в библиотеке одинаковые книги по 360 страниц. Первый читает по 3 страницы в день, второй — по 9. Кто закончит раньше и на сколько дней?','б) За 3 часа мастер изготовил на станке 72 детали. Сколько он изготовит за 8 часов, если темп останется прежним?'],
   work:['360 : 3 = 120','360 : 9 = 40','120 − 40 = 80','72 : 3 = 24','24 × 8 = 192'],
   steps:['а) Делим 360 страниц на количество страниц в день. Первый прочитает книгу за 120 дней, второй — за 40. Второй закончит на 80 дней раньше.','б) Мастер делает 24 детали за час. За 8 часов он сделает 192 детали.']},
  {prompt:'Маляр красил заводской забор длиной 243 м. Первые три дня он красил по 18 м в день, затем стал красить на 3 м в день больше. Сколько дней заняла вся работа?',
   work:['18 × 3 = 54','243 − 54 = 189','18 + 3 = 21','189 : 21 = 9','3 + 9 = 12'],
   steps:['За первые 3 дня маляр покрасил 54 м. Осталось 189 м.','После этого он красил по 21 м в день. Чтобы покрасить 189 м, понадобилось ещё 9 дней.','Прибавляем первые 3 дня. Ответ: 12 дней.']}
 ]
};
export const pagePart3_48=part3Page48;
