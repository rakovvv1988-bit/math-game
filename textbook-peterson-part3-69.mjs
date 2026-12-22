// Петерсон · учебник 3 класс · часть 3 · с. 69. Геометрия и иллюстрации перерисованы.
const svg=(body,alt,width,height)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'">'+body+'</svg>'),alt,width,height});
const txt=(x,y,v,color='#26404c',size=13)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="sans-serif" font-size="'+size+'">'+v+'</text>';
const capsule=(x,y,w,h,tone='#f0f7fb')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="'+tone+'"/>';
const unknown='#a93f5a';
const series=solved=>[[0,'−72',solved?'97 930':'?','98 002',true],[258,'+98','5 347',solved?'5 445':'?',false]].map(([x,op,a,b,left])=>{
 const l=x+58,r=x+189,ym=62,body='<path d="M'+l+' '+ym+'q'+((r-l)/2)+' -45 '+(r-l)+' 0" fill="none" stroke="#347883" stroke-width="2"/>';
 const tip=left?l:r;
 return capsule(x,0,248,99)+body+'<path d="M'+(tip+(left?8:-8))+' '+(ym-3)+'l'+(left?-8:8)+' 3 '+(left?5:-5)+' -7" fill="none" stroke="#347883" stroke-width="2" stroke-linecap="round"/>'+
  '<path d="M'+(l-28)+' '+ym+'h'+(r-l+56)+'m-'+(r-l+28)+' -4v8m'+(r-l)+' -8v8" fill="none" stroke="#2b4853" stroke-width="1.5"/>'+
  txt((l+r)/2,34,op,'#347883',15)+txt(l,83,a,a==='?'?unknown:undefined)+txt(r,83,b,b==='?'?unknown:undefined);
}).join('');
const bracket=(a,b,y,up,color)=>'<path d="M'+a+' '+y+'q0 '+(up?-18:18)+' 15 '+(up?-18:18)+'h'+(b-a-30)+'q15 0 15 '+(up?18:-18)+'" fill="none" stroke="'+color+'" stroke-width="1.5"/>';
const arc=(a,b,y,color)=>'<path d="M'+a+' '+y+'q'+((b-a)/2)+' 37 '+(b-a)+' 0" fill="none" stroke="'+color+'" stroke-width="1.5"/>';
const segment=(x,y,name,places,labels,total,bottom=[],words=['A','B','C','D'])=>{
 const at=places.map(n=>x+n), base=y+43;
 return capsule(x,y,246,116)+txt(x+14,y+16,name,'#415b7b')+
 bracket(at[0],at[3],base,true,'#368090')+txt((at[0]+at[3])/2,y+20,total,total.includes('?')?unknown:'#226b79')+
 '<path d="M'+at[0]+' '+base+'H'+at[3]+'" stroke="#2b4853" stroke-width="1.5"/>'+
 at.map((a,i)=>'<path d="M'+a+' '+(base-4)+'v8" stroke="#2b4853" stroke-width="1.4"/>'+txt(a,base+17,words[i])).join('')+
 labels.map((v,i)=>v?txt((at[i]+at[i+1])/2,base+(bottom.length?-5:17),v,v.includes('?')?unknown:undefined,12):'').join('')+
 bottom.map(([first,last,txtX,gap,value,col])=>arc(at[first],at[last],base,col)+txt(x+txtX,base+gap,value,value.includes('?')?unknown:col,12)).join('');
};
const figures=solved=>
 segment(0,0,'а)',[25,90,153,220],['6 см',solved?'3 см':'?','9 см'],'18 см')+
 segment(258,0,'в)',[24,82,150,223],['7 дм','14 дм','16 дм'],solved?'37 дм':'? дм')+
 segment(0,126,'б)',[25,94,152,221],['',solved?'16 мм':'?',''],'36 мм',[[0,2,71,55,'23 мм','#775184'],[1,3,179,55,'29 мм','#43887d']])+
 segment(258,126,'г)',[24,95,148,223],['','6 м',''],'48 м',[[0,2,66,55,'34 м','#775184'],[1,3,176,55,solved?'20 м':'? м','#43887d']]);
const meal=solved=>{
 const y=114;
 const dish=capsule(0,0,438,158,'#fef5e8')+
  '<ellipse cx="273" cy="85" rx="38" ry="12" fill="#e8e4d7"/><path d="M244 83q6-19 29-20 23 0 28 20-6 7-28 7-23-1-29-7Z" fill="#c98142"/>'+
  '<path d="M187 58h25l-4 30h-17z" fill="#b77437" stroke="#6b8c8a" stroke-width="2"/><path d="M211 62q17-1 12 9l-13 4" fill="none" stroke="#6b8c8a" stroke-width="3"/><path d="M194 55q-5-8 1-13m7 13q6-7 0-13" fill="none" stroke="#ac9a84" stroke-width="1.5"/>'+
  '<circle cx="337" cy="75" r="13" fill="#ef9b3d"/><path d="M335 62q4-6 12-4-1 6-12 5" fill="#6ba759"/>'+
  '<g transform="translate(112 45)"><path d="M-21 45q0-22 20-22 18 2 22 22" fill="#5f92ae"/><circle cx="-1" cy="12" r="15" fill="#efb892"/><path d="M-17 12q-4-15 10-17 17-5 23 11l-8 6-4-5-9 4z" fill="#a34f39"/><circle cx="-4" cy="12" r="1.5" fill="#3c3540"/><circle cx="4" cy="11" r="1.5" fill="#3c3540"/></g>';
 return dish+bracket(24,414,y,true,'#397a82')+
 '<path d="M24 114H414m-390-4v8m90-8v8m130-8v8m170-8v8" stroke="#28444c" stroke-width="1.5"/>'+
 txt(69,136,solved?'чай: 5 р.':'чай')+txt(177,136,solved?'булочка: 17 р.':'булочка')+txt(327,136,solved?'апельсин: 22 р.':'апельсин')+
 txt(219,109,solved?'всего: 44 р.':'вместе','#276e80');
};
const flower='<rect width="175" height="90" rx="14" fill="#f3f5ff"/><path d="M82 81q0-26 20-44M100 78q10-15 27-19" fill="none" stroke="#679364" stroke-width="2.5"/><g transform="translate(101 28)"><ellipse rx="23" ry="9" fill="#cf6671"/><ellipse rx="9" ry="23" fill="#e68b78"/><circle r="8" fill="#ecba5f"/></g><g transform="translate(132 58)"><ellipse rx="13" ry="6" fill="#e89c53"/><ellipse rx="6" ry="13" fill="#e4b85c"/><circle r="4" fill="#c98747"/></g><g transform="translate(53 23)"><ellipse rx="10" ry="6" fill="#eab45a"/><path d="M-3-5v10m5-9v8" stroke="#674a3e" stroke-width="2"/><path d="M-5-5Q-14-17-2-9M3-6q1-13 6-6" fill="none" stroke="#78b8c4" stroke-width="3"/></g>';
export const part3Page69Artwork={
 p3p69Flower:svg(flower,'Пчела у ярких цветов.',175,90),
 p3p69Rays:svg(series(false),'Слева движение от 98 002 влево на 72; справа от 5 347 вправо на 98. Конечные числа не подписаны.',506,99),
 p3p69Segments:svg(figures(false),'Четыре отрезка ABCD. а: AD 18 см, AB 6 см, CD 9 см, BC неизвестен. б: AD 36 мм, AC 23 мм, BD 29 мм, BC неизвестен. в: AB 7 дм, BC 14 дм, CD 16 дм, AD неизвестен. г: AD 48 м, BC 6 м, AC 34 м, BD неизвестен.',506,242),
 p3p69Meal:svg(meal(false),'Мальчик и схема покупки из трёх частей: чай, булочка, апельсин.',438,158)
};
export const part3Page69SolutionArtwork={
 19:svg(series(true),'На числовых прямых найдены числа 97 930 и 5 445.',506,99),
 20:svg(figures(true),'Найдены длины: 3 см, 16 мм, 37 дм и 20 м.',506,242),
 21:svg('<rect width="426" height="97" rx="14" fill="#e9f6f7"/><path d="M27 48h372" stroke="#2a4c55" stroke-width="2"/><path d="M27 43v10m200-10v10m72-10v10m100-10v10" stroke="#2a4c55" stroke-width="2"/>'+
  txt(27,71,'M')+txt(227,71,'B')+txt(299,71,'A')+txt(399,71,'K')+txt(260,42,'5 см','#a93f5a'),'На отрезке точки идут M, B, A, K; между B и A 5 см.',426,97),
 25:svg(meal(true),'Чай 5 рублей, булочка 17 рублей, апельсин 22 рубля. Всего 44 рубля.',438,158)
};
export const part3Page69={title:'Повторение',lesson:null,lessonLabel:'Повторение',first:18,
 art:{18:'p3p69Flower',19:'p3p69Rays',20:'p3p69Segments',25:'p3p69Meal'},
 tasks:[
  {prompt:'Найди разность двух чисел в каждом вопросе.',
   items:['а) На сколько 32 856 меньше 40 912?','б) На сколько 51 045 больше 6 387?'],
   work:['40 912 − 32 856 = 8 056','51 045 − 6 387 = 44 658'],
   steps:['Чтобы узнать, на сколько одно число отличается от другого, вычитаем меньшее из большего. Ответы: на 8 056 и на 44 658.']},
  {prompt:'По двум рисункам на числовых прямых найди числа вместо вопросительных знаков.',
   work:['98 002 − 72 = 97 930','5 347 + 98 = 5 445'],
   steps:['Левая стрелка начинается в точке 98 002 и идёт на 72 влево: вычитаем. Правая начинается в точке 5 347 и идёт на 98 вправо: прибавляем.']},
  {prompt:'На каждой схеме вычисли длину участка со знаком вопроса. Вспомни связь части и целого.',
   work:['6 + 9 = 15','18 − 15 = 3','36 − 29 = 7','23 − 7 = 16','7 + 14 = 21','21 + 16 = 37','34 − 6 = 28','48 − 28 = 20'],
   steps:['а) Из всего AD вычитаем крайние части AB и CD. Получаем BC = 3 см.','б) Из AD = 36 мм вычитаем BD = 29 мм, получаем AB = 7 мм. Находим BC: AC − AB = 23 − 7 = 16 мм.','в) Складываем все три части AD: 7 дм, 14 дм и 16 дм. AD = 37 дм.','г) AC = 34 м включает AB и BC = 6 м. Значит, AB = 28 м. Из AD = 48 м вычитаем AB. BD = 20 м.']},
  {prompt:'На отрезке MK длиной 26 см отметили точки A и B. Расстояние AM равно 19 см, а BK — 12 см. Какова длина AB?',
   work:['26 − 12 = 14','19 − 14 = 5'],
   steps:['От M до B — 14 см. От M до A — 19 см, значит, B расположен ближе к M. Чтобы найти расстояние между B и A, вычитаем 14 см из 19 см. Ответ: 5 см.']},
  {prompt:'Составь все равенства на сложение и вычитание с числами 3 409, 596 и 4 005. Объясни, как получить целое и как найти часть.',
   work:['3 409 + 596 = 4 005','596 + 3 409 = 4 005','4 005 − 596 = 3 409','4 005 − 3 409 = 596'],
   steps:['Две части складываем и получаем целое. Чтобы найти недостающую часть, из целого вычитаем известную часть.']},
  {prompt:'Реши три уравнения, поясни свой выбор действия и проверь корни подстановкой.',
   items:['а) x − 18 910 = 3 459','б) 6 207 + y = 50 000','в) 45 180 − z = 7 652'],
   work:['18 910 + 3 459 = 22 369','22 369 − 18 910 = 3 459','50 000 − 6 207 = 43 793','6 207 + 43 793 = 50 000','45 180 − 7 652 = 37 528','45 180 − 37 528 = 7 652'],
   steps:['а) Уменьшаемое равно сумме вычитаемого и разности, поэтому x = 22 369.','б) Неизвестное слагаемое находим вычитанием известного из суммы: y = 43 793.','в) Чтобы найти вычитаемое, вычитаем разность из уменьшаемого: z = 37 528. В каждом столбике после вычисления показана проверка.']},
  {prompt:'В гонках участвовали три команды — всего 80 машин. У первой было 24 автомобиля, на 3 больше, чем у второй. Сколько машин у третьей команды?',
   work:['24 − 3 = 21','24 + 21 = 45','80 − 45 = 35'],
   steps:['У второй команды 21 автомобиль. У первых двух вместе 45 машин. Вычитаем 45 из общего количества. Ответ: 35 автомобилей.']},
  {prompt:'Стакан чая стоит 5 р. и на 12 р. дешевле булочки. Апельсин стоит столько же, сколько чай вместе с булочкой. Сколько стоят все три покупки?',
   work:['5 + 12 = 17','5 + 17 = 22','22 + 22 = 44'],
   steps:['Булочка стоит 17 р. Чай с булочкой стоят 22 р., столько же стоит апельсин. Складываем 22 и 22. Ответ: 44 р.']}
 ]};
export const pagePart3_69=part3Page69;
