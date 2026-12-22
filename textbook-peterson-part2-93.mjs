// Peterson grade 3, 2022 page-linked edition, part 2, printed p.93.
function svg(width,height,body,alt){
 const text='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'">'+body+'</svg>';
 return {width,height,alt,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(text)};
}
const pos=(x,y,n,colour='#365361',size=13)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+colour+'" font-size="'+size+'" font-family="system-ui,sans-serif">'+n+'</text>';
function numberRail(x,y,{d,q,r,limit,unit,values}){
 const used=q*d,total=used+r,at=n=>x+unit*n;
 const ticks=Array.from({length:limit+1},(_,i)=>'<path d="M'+at(i)+' '+(y-(values.includes(i)?5:3))+'v'+(values.includes(i)?10:6)+'" stroke="#718a9a" stroke-width="1"/>').join('');
 const arcs=Array.from({length:q},(_,i)=>'<path d="M'+at(i*d)+' '+y+'Q'+at(i*d+d/2)+' '+(y-28)+' '+at((i+1)*d)+' '+y+'" fill="none" stroke="#2f6d85" stroke-width="2.1"/>').join('');
 return '<path d="M'+x+' '+y+'H'+at(limit+0.38)+'m-6-4 6 4-6 4" fill="none" stroke="#334d5f" stroke-width="1.7" stroke-linecap="round"/>'+ticks+
  arcs+'<path d="M'+at(used)+' '+(y-4)+'v-14H'+at(total)+'v14" fill="none" stroke="#ad507c" stroke-width="1.8"/>'+
  '<circle cx="'+at(total)+'" cy="'+y+'" r="3" fill="#ad507c"/>'+values.map(v=>pos(at(v),y+23,v)).join('');
}
const given=svg(552,112,
 '<rect x="7" y="6" width="538" height="100" rx="14" fill="#eff8fb"/>'+
 numberRail(42,59,{d:6,q:3,r:2,limit:26,unit:17.5,values:[0,6,12,18,20,24]}),
 'Числовой луч: видны три одинаковые дуги от 0 до 6, от 6 до 12 и от 12 до 18, затем отрезок от 18 до 20.');
const givenAndNamed=svg(552,142,
 '<rect x="7" y="6" width="538" height="128" rx="14" fill="#eff8fb"/>'+
 numberRail(42,59,{d:6,q:3,r:2,limit:26,unit:17.5,values:[0,6,12,18,20,24]})+
 pos(272,112,'20 = 6 · 3 + 2','#2e667c',17),
 'Делимое 20, делитель 6, неполное частное 3, остаток 2.');
const examples=[[11,4,2,3],[17,6,2,5],[19,5,3,4]];
const examplesArt=svg(550,268,
 '<rect x="5" y="4" width="540" height="260" rx="15" fill="#fbf8ee"/>'+
 examples.map(([a,b,c,r],i)=>{
  const y=55+i*81;return pos(428,y+6,a+' = '+b+' · '+c+' + '+r,'#365361',15)+
   numberRail(30,y,{d:b,q:c,r,limit:a+1,unit:16,values:[0,...Array.from({length:c},(_,k)=>(k+1)*b),a]});
 }).join(''),
 'Три чертежа для проверенных делений: 11 на 4 с остатком 3; 17 на 6 с остатком 5; 19 на 5 с остатком 4.');
const rule=svg(550,166,
 '<rect x="5" y="6" width="540" height="154" rx="17" fill="#f1faf3"/>'+
 '<path d="M34 79H515m-7-5 7 5-7 5" fill="none" stroke="#355365" stroke-width="2"/>'+
 Array.from({length:6},(_,i)=>{
 const x=34+i*66;return '<path d="M'+x+' 79Q'+(x+33)+' 45 '+(x+66)+' 79" fill="none" stroke="#397583" stroke-width="2"/>';
 }).join('')+
 '<path d="M430 75V51H473V75" fill="none" stroke="#ad507c" stroke-width="2"/>'+
 '<path d="M34 107q0 12 12 12h415q12 0 12-12" fill="none" stroke="#678b89" stroke-width="1.6"/>'+
 [ [34,98,'0'],[100,98,'b · 1'],[166,98,'b · 2'],[232,98,'b · 3'],[337,98,'…'],[430,98,'b · c'],[473,98,'a'],[66,44,'делитель b'],[451,40,'остаток r'],[254,141,'делимое a'] ].map(([x,y,v])=>pos(x,y,v)).join(''),
 'Общая схема: от 0 откладывают c отрезков длиной b, затем остаток r доводит до делимого a. Остаток короче любого полного отрезка b.');
export const part2Page93Artwork={p2p93NumberRay:given,p2p93RuleRay:rule};
export const part2Page93SolutionArtwork={2:givenAndNamed,3:examplesArt};
export const part2Page93={
 title:'Формула деления с остатком',lesson:41,first:1,
 ruleAfter:3,rule:'При делении a на b в числе a помещается c полных групп по b. То, что осталось, обозначают r. Делимое равно произведению делителя и неполного частного плюс остаток: a = b · c + r. Остаток неотрицателен и меньше делителя: 0 ≤ r < b.',
 ruleArt:'p2p93RuleRay',art:{2:'p2p93NumberRay'},tasks:[
 {prompt:'Перечисли все возможные остатки при делении на 3, 5, 12 и x.',
  work:['На 3: 0, 1, 2.','На 5: 0, 1, 2, 3, 4.','На 12: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11.','На натуральное x > 0: 0, 1, 2, …, x − 1.'],
  steps:['Остаток всегда строго меньше делителя: иначе можно было бы выделить ещё одну полную группу.','Если число делится нацело, остаток равен 0. На x = 0 делить нельзя.']},
 {prompt:'Найди по числовому лучу делимое, делитель, частное и остаток. Запиши равенство с четырьмя числами.',
  items:['20 = □ · □ + □'],
  work:['20 : 6 = 3 (ост. 2)','6 · 3 = 18','18 + 2 = 20','20 = 6 · 3 + 2'],
  steps:['Конец отсчёта — 20, это делимое. Шаг полной дуги — 6, это делитель.','Три полных дуги дают неполное частное 3. После трёх шагов дошли до 18; осталось 2.']},
 {prompt:'Проверь равенства, изобрази их на числовых лучах и назови компоненты. Затем замени числа буквами a, b, c, r и сравни остаток с делителем.',
  items:['а) 11 = 4 · 2 + 3; 17 = 6 · 2 + 5; 19 = 5 · 3 + 4.','б) a — делимое, b — делитель, c — частное, r — остаток. Заполни: a = □ · □ + □; r □ b.'],
  work:[
   '4 · 2 = 8','8 + 3 = 11','11 : 4 = 2 (ост. 3)',
   '6 · 2 = 12','12 + 5 = 17','17 : 6 = 2 (ост. 5)',
   '5 · 3 = 15','15 + 4 = 19','19 : 5 = 3 (ост. 4)',
   'а) Делимое, делитель, частное, остаток по строкам: (11; 4; 2; 3), (17; 6; 2; 5), (19; 5; 3; 4).',
   'б) a = b · c + r; r < b.'],
  steps:['На первом луче отложи два раза по 4 и ещё 3; на втором — два раза по 6 и ещё 5; на третьем — три раза по 5 и ещё 4.','Сравни остаток с делителем в каждой строке: 3 < 4, 5 < 6, 4 < 5.','Если остаток был бы не меньше делителя, можно было бы сделать ещё один полный шаг.']}
 ]
};
export const pagePart2_93=part2Page93;
