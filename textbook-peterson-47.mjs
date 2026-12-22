const labels=(xs)=>'<g fill="#283f5b" font-family="system-ui,sans-serif" font-size="15" font-weight="650" text-anchor="middle">'+xs.map(([v,x,y])=>'<text x="'+x+'" y="'+y+'">'+v+'</text>').join('')+'</g>';
const image=(e,c,alt,w,h)=>e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#faf7ec"/>'+c+'</svg>'),alt,width:String(w),height:String(h),style:'display:block;max-width:100%;height:auto;margin:.45rem auto;'});
const ellipse=(cx,cy,rx,ry)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" stroke="#34526a" stroke-width="1.6" fill="none"/>';
const tri=(x,y,n,color)=>'<path d="M'+x+' '+(y-n)+'l'+n+' '+(2*n)+'h-'+(2*n)+'Z" stroke="#30495c" stroke-width="1.2" fill="'+color+'"/>';
const sq=(x,y,n,color)=>'<rect x="'+(x-n)+'" y="'+(y-n)+'" width="'+2*n+'" height="'+2*n+'" rx="1" stroke="#30495c" stroke-width="1.2" fill="'+color+'"/>';
const ring=(x,y,n,color)=>'<circle cx="'+x+'" cy="'+y+'" r="'+n+'" stroke="#30495c" stroke-width="1.2" fill="'+color+'"/>';
const blue='#58bde5', pink='#e469a5', yellow='#f3cb5f', green='#84c8a9';
function task1(e){
 const left=ellipse(119,65,112,54)+ellipse(70,69,50,31)+ellipse(176,63,38,28)+labels([['A',197,29],['B',62,32],['C',207,42]])+
 tri(50,56,6,pink)+tri(68,59,6,pink)+tri(54,75,6,pink)+tri(90,72,10,blue)+sq(159,58,8,blue)+sq(188,68,8,blue);
 const right=ellipse(119,65,112,54)+ellipse(91,67,61,32)+ellipse(151,67,57,32)+labels([['A',197,29],['B',47,40],['D',192,41]])+
 tri(60,73,6,pink)+tri(79,54,6,pink)+tri(79,80,6,pink)+tri(121,66,10,blue)+sq(167,52,8,blue)+sq(177,78,8,blue);
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;'},...[
  ['а)',left,'На первой схеме в B три маленьких розовых и один большой синий треугольник; в C два синих квадрата. Обе области внутри A и не пересекаются.'],
  ['б)',right,'На второй схеме три маленьких розовых треугольника только в B, два синих квадрата только в D, большой синий треугольник в общей области B и D. Обе области внутри A.']
 ].map(([label,svg,alt])=>e('figure',{style:'margin:0;max-width:240px;'},e('figcaption',{},label),image(e,svg,alt,238,123))));
}
const art={
 butterfly:'<path d="M0 0 Q-13-18-15-5Q-19 2-3 3Q-14 3-10 10Q-4 14 0 4Q6 16 11 8Q16 3 3 3Q17 2 14-7Q13-16 0 0Z" fill="#eed291"/><path d="M0-1v9m0-7-5-7m5 7 5-7" stroke="#604f41" fill="none"/>',
 dragonfly:'<path d="M0 0Q-16-16-19-7Q-18 1-3 3Q-17 1-15 7Q-12 9 0 3Q11 12 16 6Q14 2 3 3Q20 0 17-8Q12-14 0 0Z" fill="#cfe0e0"/><path d="M1-7 0 15" stroke="#626e47" stroke-width="2.8"/>',
 amanita:'<path d="M-3-2h6l1 14h-8z" fill="#f2e7c7"/><path d="M-15-2Q0-25 15-2Q0 3-15-2Z" fill="#e36159"/><g fill="#fff2e3"><circle cx="-6" cy="-7" r="1.5"/><circle cx="7" cy="-6" r="1.5"/><circle cx="0" cy="-11" r="1.5"/></g>',
 bolete:'<path d="M-10-2h6l1 13h-8zM6 0h4l2 10H5z" fill="#f0d7a1"/><path d="M-17-2Q-8-19 2-4Q-4 2-17-2ZM1 1Q7-13 15-1Q10 4 1 1Z" fill="#aa5b42"/>',
 chanterelle:'<path d="M-18-3 Q-15-13-5-9Q1-15 7-7Q14-8 17-3Q12 1 7 4L5 12H-5L-6 4Q-12 3-18-3Z" fill="#e9a23e"/><path d="M-11-3-3 6m14-7L4 6" stroke="#926430" fill="none"/>',
 pear:'<path d="M-3-10Q-7-9-6-3Q-17 8-7 12Q4 17 10 8Q13 3 6-4Q4-11-3-10Z" fill="#b9d56d"/><path d="M-2-9q0-5 5-7" fill="none" stroke="#724c38"/>',
 cucumber:'<ellipse rx="15" ry="7" transform="rotate(-18)" fill="#8fbb5e"/><path d="M-10 2 9-4" stroke="#507c47" stroke-dasharray="2 3"/>',
 apple:'<path d="M0-6Q-13-13-12 0Q-8 15 0 9Q11 14 13 0Q13-12 0-6Z" fill="#ed956e"/><path d="M0-6v-8q6-3 9-1" stroke="#6b8250" fill="none"/>',
 tomato:'<path d="M0-6Q-13-10-13 1Q-11 13 0 11Q12 12 14 2Q14-7 0-6Z" fill="#ed7160"/><path d="M0-4l-6-4m6 4 6-4m-6 4v-8" stroke="#68834d" fill="none"/>'
};
const names={butterfly:'бабочка',dragonfly:'стрекоза',amanita:'мухомор',bolete:'две шляпки съедобных грибов на одном рисунке',chanterelle:'лисички на одном рисунке',pear:'груша',cucumber:'огурец',apple:'яблоко',tomato:'помидор'};
const sets=[['A',['butterfly','dragonfly','bolete','amanita','chanterelle']],['B',['butterfly','dragonfly','pear','apple','cucumber','tomato']]];
function task2(e){return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;'},...sets.map(([label,keys])=>{
 const content='<rect x="7" y="12" width="211" height="93" rx="14" fill="none" stroke="#34526a" stroke-width="1.6"/>'+labels([[label,236,27]])+keys.map((k,i)=>'<g transform="translate('+[47,113,179][i%3]+' '+(36+44*Math.floor(i/3))+')" stroke-width="1.05" stroke="#604f41">'+art[k]+'</g>').join('');
 return image(e,content,'Множество '+label+': '+keys.map(k=>names[k]).join('; ')+'. Каждый рисунок считается одним элементом.',248,113);
}));}
const ruleImage=e=>image(e,ellipse(132,70,119,56)+'<path d="M96 16 65 116m108-99-31 108" stroke="#34526a" stroke-width="2" fill="none"/>'+
 ring(55,53,8,green)+tri(47,77,11,green)+tri(130,38,9,yellow)+sq(116,65,11,yellow)+ring(98,95,8,yellow)+ring(206,54,13,blue)+sq(185,88,9,blue)+labels([['A',248,27]]),
 'Фигуры разбиты по цвету: зелёные круг и треугольник; жёлтые треугольник, квадрат и круг; синие круг и квадрат.',263,133);
export const page47={title:'Разбиение множества на части',lesson:18,first:1,ruleAfter:2,
 rule:'Разбиение покрывает всё множество: каждый элемент входит в одну и только одну часть. Разбиение по общему признаку называют классификацией, а выбранный признак — её основанием. Например, на рисунке признаки зелёный, жёлтый и синий задают три непересекающиеся группы; основание здесь — цвет.',
 ruleIllustration:ruleImage,tasks:[
 {prompt:'Для схем а) и б) сосчитай фигуры во всём A и в каждом его показанном подмножестве. Сравни результаты и объясни разницу.',items:[],illustration:task1,
 work:['а) A — 6 фигур, B — 4, C — 2. Подмножества не пересекаются, поэтому 4 + 2 = 6.','б) A — 6 фигур, B — 4, D — 3. Синий треугольник входит в обе группы; сумма 4 + 3 считает его дважды.','4 + 3 = 7','7 − 1 = 6'],steps:['Отметь фигуры внутри каждой границы. Если один элемент оказался сразу в двух областях, при суммировании убери его повтор.']},
 {prompt:'Раздели рисунки в A и B на съедобные и несъедобные. Сосчитай элементы каждой части и всего множества; сравни числа. Затем проверь ещё два разбиения.',items:['а) Для A: несъедобное и грибы.','б) Для B: овощи и фрукты.'],illustration:task2,
 work:['В A: 2 рисунка со съедобными грибами и 3 остальные (мухомор и два насекомых); всего 5.','В B: 4 рисунка с едой и 2 с насекомыми; всего 6. В бытовой классификации здесь овощи — огурец и помидор, фрукты — яблоко и груша.','В обоих случаях сумма размеров непересекающихся частей равна размеру всего множества.','а) Нет: мухомор одновременно гриб и несъедобный предмет, его пришлось бы включить дважды.','б) Нет: бабочка и стрекоза не попадут ни в овощи, ни во фрукты.'],steps:['Для разбиения проверь два условия: никто не пропущен и никто не входит в две части одновременно.']}
 ]};
