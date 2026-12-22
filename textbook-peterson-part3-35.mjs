function art(e,W,H,content,alt){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf6ea"/>'+content+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
const dog=e=>art(e,114,86,'<g stroke="#a3978a" stroke-width="1"><path d="M11 8h23v21H11zM40 8h23v21H40zM69 8h23v21H69z" fill="#f3ede1"/><path d="M32 57q3-14 21-16 20-2 23 13l8 3 8-11 5 5-6 15-15-1-4 9H54l-14-4z" fill="#e1ae76"/><ellipse cx="46" cy="48" rx="14" ry="15" fill="#edc58b"/><path d="M35 41q5-14 15-9l7 7z" fill="#c68583"/><path d="M53 41q11-5 12 3l-5 15-8-4z" fill="#bd916f"/><path d="M34 53h13l-6 8z" fill="#eddbab"/><circle cx="40" cy="46" r="1.45" fill="#5a676b"/><path d="M37 67l-5 6 13 3" fill="none" stroke-width="2"/></g><g fill="#a66477" font-family="sans-serif" font-size="16"><text x="16" y="24">+</text><text x="45" y="24">−</text><text x="76" y="24">×</text></g>','Щенок и три карточки со знаками действий.');
const renov=e=>art(e,130,100,'<rect x="11" y="8" width="81" height="74" rx="3" fill="#efcfcb" stroke="#ad8c88"/><path d="M22 13v63m13-63v63m13-63v63m13-63v63m13-63v63" stroke="#eadbd1" stroke-width="5"/><path d="M88 88l4-45 16 1 4 43z" fill="#8bb2c3" stroke="#7e98a3"/><circle cx="99" cy="32" r="10" fill="#edc297"/><path d="M88 30q1-13 11-13l9 8-3 5-10-4z" fill="#d69774"/><path d="M94 51l-17-12-8-18" fill="none" stroke="#aa8a72" stroke-width="4"/><path d="M70 18h14v5H70z" fill="#d79ca2"/><path d="M18 71l9 1-1 16H15z" fill="#91b8bd"/><path d="M33 87l7-21 7 3-3 20m2-2 10-19 6 4-6 19" fill="none" stroke="#b98390" stroke-width="5"/>','Мальчик красит стену; рядом банка краски и рулоны.');
const divisionData=[[76,17,4,8,85],[81,26,3,3,104]];
function numberLine(e,[a,b,q,r,max],i){
 const X=k=>13+Math.round(274*k/max),Y=49;
 let body='<path d="M12 '+Y+'H299" stroke="#627e87" stroke-width="1.5"/>';
 for(let n=0;n<q;n++){const x=X(n*b),x2=X((n+1)*b);body+='<path d="M'+x+' '+Y+'Q'+(x+x2)/2+' 27 '+x2+' '+Y+'" fill="none" stroke="#718f80" stroke-width="1.5"/>';}
 body+='<path d="M'+X(b*q)+' '+Y+'V25H'+X(a)+'V'+Y+'" fill="none" stroke="#ae7d90" stroke-width="1.5"/>';
 const values=Array.from({length:q+1},(_,n)=>n*b).concat(a,max);
 for(const k of values){
  body+='<path d="M'+X(k)+' 46v7" stroke="#627e87"/><text x="'+X(k)+'" y="'+(k===a&&r<7?74:64)+'" text-anchor="middle" fill="#506776" font-family="sans-serif" font-size="10">'+k+'</text>';
 }
 body+='<circle cx="'+X(a)+'" cy="'+Y+'" r="2.7" fill="#ae7d90"/>';
 return e('figure',{style:'margin:0;text-align:center;'},e('figcaption',{},i?'б)':'а)'),art(e,310,80,body,'Ось с отметками '+values.join(', ')+'. Дуги одинаковой длины, последний отрезок короче.'),e('span',{},a+' = … × … + …'));
}
const boxes=[
 ['A',1,1,0,false],['B',0,0,1,false],['C',0,1,1,true],['D',0,0,0,false],['E',0,1,0,true]
];
function poly(points,fill){return '<polygon points="'+points+'" fill="'+fill+'" stroke="#748891" stroke-width="1.25" stroke-linejoin="round"/>';}
function boxArt(e,[tag,top,end,side,flip]){
 const white='#fbfaf1',green='#85c876';
 const topFace=poly('8,33 55,8 81,21 34,46',top?green:white);
 const small=poly('8,33 34,46 34,60 8,47',end?green:white);
 const long=poly('34,46 81,21 81,35 34,60',side?green:white);
 return e('figure',{style:'margin:0;text-align:center;'},e('figcaption',{},tag),art(e,89,65,'<g'+(flip?' transform="translate(89 0) scale(-1 1)"':'')+'>'+topFace+small+long+'</g>','Параллелепипед '+tag+': широкая грань '+(top?'зелёная':'белая')+', короткий торец '+(end?'зелёный':'белый')+', длинная боковая грань '+(side?'зелёная.':'белая.')));
}
function net(e){
 const draw=[
 [26,35,74,40,1],[100,35,13,40,1],[13,35,13,40,0],[26,22,74,13,0],[26,75,74,13,0],[26,88,74,40,0]
 ].map(([x,y,w,h,k])=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(k?'#85c876':'#fbfaf1')+'" stroke="#748891" stroke-width="1.25"/>').join('');
 return art(e,126,136,draw,'Развёртка: зелёные широкая грань и примыкающий короткий торец справа; четыре остальные грани белые.');
}
const boxTask=(e,solved)=>e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem;'},...(solved?boxes.filter(b=>['A','D','E'].includes(b[0])):boxes).map(b=>boxArt(e,b)),...(!solved?[net(e)]:[]));
export const verificationPart3_35={divisionData,boxes,mental:[225,434,14200,7300,452000,500,756,4],products:[3420000,272600000,19532000,20755200],walls:160};
export const pagePart3_35={title:'Задачи на стоимость',lesson:16,first:5,tasks:[
 {prompt:'Вычисли устно, группируя числа так, чтобы было проще считать.',items:['а) 126 + 99','б) 532 − 98','в) 20 × 142 × 5','г) 73 × 25 × 4','д) 997 × 452 + 3 × 452','е) 284 + 98 + 116 + 2','ж) (939 + 56) − 239','з) 721 − 96 − 621'],illustration:dog,
  work:['а) 126 + 100 − 1 = 225','б) 532 − 100 + 2 = 434','в) (20 × 5) × 142 = 14 200','г) 73 × (25 × 4) = 7 300','д) (997 + 3) × 452 = 452 000','е) (284 + 116) + (98 + 2) = 500','ж) (939 − 239) + 56 = 756','з) (721 − 621) − 96 = 4'],
  steps:['Ищи круглые числа для удобного объединения. Если при вычитании 98 сначала вычесть 100, то лишние 2 надо вернуть, а не отнять ещё раз.']},
 {prompt:'Посчитай произведения.',items:['а) 450 × 7 600','б) 58 000 × 4 700','в) 20 560 × 950','г) 69 × 300 800'],
  work:['45 × 76 = 3 420','450 × 7 600 = 3 420 000','58 × 47 = 2 726','58 000 × 4 700 = 272 600 000','2 056 × 95 = 195 320','20 560 × 950 = 19 532 000','69 × 3 008 = 207 552','69 × 300 800 = 20 755 200'],
  steps:['Временно убираем только нули на концах множителей: соответственно 3, 5, 2 и 2 нуля. Умножаем оставшиеся числа, затем возвращаем все убранные нули в произведение.']},
 {prompt:'Поясни шаги решения двух уравнений и проверь ответы подстановкой.',items:['а) (980 : n) × 18 − 84 = 276','б) 96 + (80 − x) : 14 = 100'],
  work:['276 + 84 = 360','360 : 18 = 20','980 : 20 = 49','100 − 96 = 4','14 × 4 = 56','80 − 56 = 24'],
  steps:['а) Уменьшаемое равно 360, значит 980 : n = 20 и n = 49. Проверка: (980 : 49) × 18 − 84 = 276.','б) Второе слагаемое равно 4, значит 80 − x = 56 и x = 24. Проверка: 96 + (80 − 24) : 14 = 100.']},
 {prompt:'На каждой схеме найди делимое, делитель, частное и остаток. Запиши их связь формулой a = b × c + r, где r < b, и проверь вычислениями.',items:[],illustration:e=>e('div',{},...divisionData.map((d,i)=>numberLine(e,d,i))),
  work:['а) 76 : 17 = 4 (ост. 8)','17 × 4 = 68','68 + 8 = 76','б) 81 : 26 = 3 (ост. 3)','26 × 3 = 78','78 + 3 = 81'],
  steps:['Длина каждого полного прыжка — делитель, число прыжков — частное. Короткий последний отрезок — остаток. а) 76 = 17 × 4 + 8 и 8 < 17. б) 81 = 26 × 3 + 3 и 3 < 26.']},
 {prompt:'Запиши множество делителей 24 и множество чисел, кратных 24.',items:[],
  work:['Делители: {1; 2; 3; 4; 6; 8; 12; 24}.','Положительные кратные: {24; 48; 72; 96; 120; …}.'],
  steps:['Ищем пары множителей 1 × 24, 2 × 12, 3 × 8 и 4 × 6. Положительные кратные получаем, умножая 24 на 1, 2, 3 и дальше. Если рассматривается и ноль, он тоже кратен 24.']},
 {prompt:'В каждом равенстве сравни числа, обозначенные буквами: какое больше и на сколько?',items:['n = m × 3','c × 10 = d','k : t = 2','a : b = 6','p : 5 = r','y = x : 8'],
  work:['n больше m в 3 раза, на 2 × m.','d больше c в 10 раз, на 9 × c.','k больше t в 2 раза, на t.','a больше b в 6 раз, на 5 × b.','p больше r в 5 раз, на 4 × r.','x больше y в 8 раз, на 7 × y.'],
  steps:['Сравнения выше даны для положительных значений букв. Чтобы ответить «на сколько», отнимаем меньшее от большего: например, 3 × m − m = 2 × m. Если разрешён ноль и обе части равны нулю, соответствующие числа равны.']},
 {prompt:'Класс имеет форму прямоугольного параллелепипеда: длина 12 м, ширина 8 м, высота 4 м. Найди объём класса и площади пола, потолка и всех стен вместе.',items:[],illustration:renov,
  work:['12 × 8 = 96 (м²)','96 × 4 = 384 (м³)','12 × 4 = 48 (м²)','8 × 4 = 32 (м²)','48 + 32 = 80 (м²)','80 × 2 = 160 (м²)'],
  steps:['Пол и потолок одинаковы: по 96 м². Объём равен 384 м³. Две длинные стены имеют по 48 м², две короткие — по 32 м². Все четыре стены вместе занимают 160 м².']},
 {prompt:'Какие из параллелепипедов A, B, C, D и E можно получить из показанной развёртки? Учитывай цвет каждой видимой грани.',items:[],illustration:e=>boxTask(e,false),workedIllustration:e=>boxTask(e,true),
  work:['Подходят A, D и E.'],steps:['После сгибания зелёными будут только одна широкая грань и один короткий торец. Длинные узкие боковые грани всегда белые, поэтому B и C не подходят. У D обе зелёные грани с обратной стороны и их не видно.']}
]};
