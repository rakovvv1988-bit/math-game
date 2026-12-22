// Петерсон · учебник 3 класс · часть 3 · с. 63. Расчёты и рисунки свои.
const svg=(body,alt,width,height)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'">'+body+'</svg>'),alt,width,height});
const n=(x,y,v,color='#283749')=>'<text x="'+x+'" y="'+y+'" text-anchor="end" fill="'+color+'" font-family="monospace" font-size="15" letter-spacing="2.5">'+v+'</text>';
const line=(x,y,w)=>'<path d="M'+x+' '+y+'h'+w+'" stroke="#283749" stroke-width="1.5"/>';
const cards=[['2318','1011',0,[[2318,0],[2318,1],[2318,3]],'2343498',0],
 ['704500','1001',2,[[7045,0],[7045,3]],'705204500',2],
 ['44440','222200',1,[[8888,0],[8888,1],[8888,2],[8888,3]],'9874568000',3]];
const calc=(card,i)=>{
 const [a,b,shift,rows,result,zeros]=card;
 const x=i*165, edge=x+149, sig=edge-zeros*11;
 // The lower multiplier ends at the units of the nonzero part of the upper. Its own trailing zeros remain visible.
 const fixedUpper=n(sig,37,a.slice(0,a.length-shift))+(shift?n(sig+shift*11,37,a.slice(-shift),'#ad613c'):'');
 const bCut=(b.match(/0+$/)||[''])[0].length;
 const fixedLower=n(sig,58,b.slice(0,b.length-bCut))+(bCut?n(sig+bCut*11,58,b.slice(-bCut),'#ad613c'):'');
 const partial=rows.map(([num,offset],j)=>n(sig-offset*11,85+19*j,String(num))).join('');
 const outY=85+19*rows.length+3;
 return '<rect x="'+(x+2)+'" y="2" width="157" height="174" rx="14" fill="#f3f8fc"/><text x="'+(x+13)+'" y="20" font-family="sans-serif" font-size="11" fill="#386479">Образец '+(i+1)+'</text>'+
  fixedUpper+n(x+53,58,'×')+fixedLower+line(x+44,65,108)+partial+n(x+34,outY-20,'+')+line(x+29,outY-16,123)+
  n(edge-zeros*11,outY,result.slice(0,result.length-zeros))+(zeros?n(edge,outY,result.slice(-zeros),'#ad613c'):'');
};
const illustrated=[
 '<rect width="189" height="111" rx="17" fill="#e5f3f7"/><path d="M28 91h132" stroke="#bfd8d8" stroke-width="3"/><g transform="translate(52 17)"><path d="M17 7Q48-4 74 9M12 12 3 27m77-15 9 15M18 61l-7 11m57-11 9 11" fill="none" stroke="#b65d58" stroke-width="5" stroke-linecap="round"/><circle cx="45" cy="38" r="31" fill="#efb6a8" stroke="#b85d5b" stroke-width="3"/><circle cx="45" cy="38" r="23" fill="#fffdf5"/><path d="M45 20v4m0 28v4M27 38h4m28 0h4m-18 0 7-11m-7 11-11-3" stroke="#4d7382" stroke-width="2.5" stroke-linecap="round"/><circle cx="45" cy="38" r="2" fill="#b85d5b"/></g>',
 '<rect width="189" height="116" rx="17" fill="#f4f2e7"/><path d="M13 95h163" stroke="#ddd3b1" stroke-width="3"/><g transform="translate(68 15)"><path d="M-19 82h16l-2-26m18 26H0l-2-26" fill="none" stroke="#407b9a" stroke-width="8" stroke-linecap="round"/><path d="M-17 42q4-11 16-11t17 11l-3 20h-27Z" fill="#cb5965"/><path d="M-14 45h28m-28 8h27" stroke="#fff4e8" stroke-width="3"/><circle cx="0" cy="24" r="13" fill="#efbd91"/><path d="M-14 25Q-20 8-3 7 11 3 16 17L4 20l-5-3-7 5z" fill="#b4613d"/><path d="M14 44 31 52" stroke="#efbd91" stroke-width="6" stroke-linecap="round"/></g>'+
 '<g transform="translate(126 49) rotate(9)"><rect x="-18" y="-25" width="42" height="47" rx="4" fill="#fffdf5" stroke="#81a4ac" stroke-width="2"/><rect x="-17" y="-24" width="40" height="12" rx="3" fill="#83b5bc"/><text x="3" y="8" text-anchor="middle" fill="#a9454c" font-family="sans-serif" font-size="15" font-weight="700">1</text><rect x="-7" y="11" width="36" height="26" rx="4" fill="#fffdf5" stroke="#81a4ac" stroke-width="2"/><text x="11" y="30" text-anchor="middle" fill="#a9454c" font-family="sans-serif" font-size="15" font-weight="700">2</text></g>'
];
const sample=e=>e('section',{style:'border:1px solid currentColor;border-radius:.7rem;padding:.7rem .85rem;margin:.5rem 0','aria-label':'Календарный образец из учебника'},
 e('strong',{},'Образец. Коля Васечкин: 24 марта 2006 года — 20 октября 2015 года.'),
 e('p',{},'За девять полных лет прошло 3 287 дней, включая два дополнительных дня високосных 2008 и 2012 годов. Затем считаем ещё 211 дней: 184 за шесть месяцев и 27 по 20 октября включительно.'),
 e('p',{},'Всего 3 498 дней, 83 952 часа, 5 037 120 минут, 302 227 200 секунд.'),
 e('img',{src:svg(illustrated[1],'Мальчик листает отрывной календарь.',189,116).src,alt:'Мальчик листает отрывной календарь.',width:'189',height:'116',style:'display:block;max-width:100%;height:auto'}));
export const part3Page63Artwork={
 p3p63Multiplication:svg(cards.map(calc).join(''),'Три напечатанных примера столбиком: 2 318 × 1 011; 704 500 × 1 001; 44 440 × 222 200. Конечные нули выделены цветом.',495,179),
 p3p63Clock:svg(illustrated[0],'Будильник рядом с заданиями о времени.',189,111)
};
export const part3Page63={title:'Умножение многозначных чисел',lesson:28,first:1,
 art:{1:'p3p63Multiplication',2:'p3p63Clock'},
 tasks:[
  {prompt:'Умножение на число с четырьмя и более цифрами устроено так же, как умножение на трёхзначное. Объясни шаги в каждом из трёх столбиков.',
   work:['2 318 × 1 011 = 2 343 498','7 045 × 1 001 = 7 052 045','После возврата двух нулей: 704 500 × 1 001 = 705 204 500.','4 444 × 2 222 = 9 874 568','После возврата трёх нулей: 44 440 × 222 200 = 9 874 568 000.'],
   steps:['В 1 011 есть 1 единица, 1 десяток и 1 тысяча. Строки: 2 318, 23 180 и 2 318 000. Сотен нет. Складываем неполные произведения.','Для второго столбика сначала считаем 7 045 × 1 001. У 1 001 только единицы и тысячи, поэтому строки — 7 045 и 7 045 000. К полученным 7 052 045 возвращаем два нуля.','В третьем столбике сначала умножаем 4 444 на 2 222. Получаются четыре строки по 8 888, сдвинутые на 0, 1, 2 и 3 разряда. К результату 9 874 568 приписываем три нуля: один из первого числа и два из второго.']},
  {prompt:'Выполни три умножения столбиком.',
   items:['а) 7 032 × 2 102','б) 80 800 × 7 777','в) 12 340 × 5 609'],
   work:['7 032 × 2 102 = 14 781 264','808 × 7 777 = 6 283 816','После возврата двух нулей: 80 800 × 7 777 = 628 381 600.','1 234 × 5 609 = 6 921 506','После возврата одного нуля: 12 340 × 5 609 = 69 215 060.'],
   steps:['В а) пропускаем нулевые десятки. Складываем 14 064, 703 200 и 14 064 000.','В б) считаем 808 × 7 777 = 6 283 816 и приписываем два нуля.','В в) считаем 1 234 × 5 609 = 6 921 506 и возвращаем один ноль. Пустую строку десятков не пишем.']},
  {prompt:'Практическая работа № 1. Посчитай, сколько дней, часов, минут и секунд прошло от твоего рождения до сегодняшнего дня. Включи в подсчёт оба крайних дня как полные.',
   illustration:sample,
   work:['365 × 9 = 3 285','3 285 + 2 = 3 287','31 × 4 = 124','30 × 2 = 60','124 + 60 = 184','184 + 27 = 211','3 287 + 211 = 3 498','24 × 3 498 = 83 952','60 × 83 952 = 5 037 120','60 × 5 037 120 = 302 227 200'],
   steps:['Твой результат зависит от даты рождения и дня, когда ты выполняешь задание. Посчитай дни по календарю: сначала полные годы, затем полный остаток месяцев и дней. Учитывай только те 29 февраля, которые попали внутрь выбранного периода.','Не пропусти день рождения и сегодняшний день. Если считал, на сколько дней отличаются две даты, прибавь один день, чтобы учесть обе даты. Если даты совпали, получается один день.','Чтобы получить часы, умножь число дней на 24. Затем умножь часы на 60 для минут и минуты на 60 для секунд. Запись выше показывает вычисления для Коли.']}
 ]};
export const pagePart3_63=part3Page63;
