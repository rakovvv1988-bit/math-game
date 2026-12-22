// Pleshakov, workbook 2025, part 2 p.13.
const warning=[
 {key:'flame',pos:'Слева сверху',alt:'Чёрное пламя в жёлтом треугольнике',text:'Пожароопасно: легковоспламеняющиеся вещества.',
  shape:'<path d="M37 18q3 10-1 16 6-1 9-9 12 13 8 22-4 9-16 9-14 0-17-10-2-9 7-17-2 8 3 11 2-8 7-22z" fill="#222c35"/><path d="M22 58h31" stroke="#222c35" stroke-width="2"/>'},
 {key:'alert',pos:'Слева снизу',alt:'Чёрный восклицательный знак в жёлтом треугольнике',text:'Внимание: опасность.',
  shape:'<path d="M36 22h7l-2 21h-3z" fill="#222c35"/><circle cx="39" cy="50" r="3.5" fill="#222c35"/>'},
 {key:'current',pos:'Справа сверху',alt:'Чёрная молния в жёлтом треугольнике',text:'Опасность поражения электрическим током.',
  shape:'<path d="M41 19 29 40h10l-6 15 19-25h-12l5-11z" fill="#222c35"/>'},
 {key:'slip',pos:'Справа снизу',alt:'Поскользнувшийся человек в жёлтом треугольнике',text:'Осторожно: скользко.',
  shape:'<circle cx="34" cy="30" r="4" fill="#222c35"/><path d="m36 36 7 11 11 1m-11-1 4 8m-11-19-9 4m9-4 9 2m-14 17q-7 4 4 4m9-2q-7 4 6 4" stroke="#222c35" stroke-width="2.7" fill="none" stroke-linecap="round"/>'}
];
const printedLabelOrder=[2,1,0,3];
function sign(e,w){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="79" height="73" viewBox="0 0 79 73"><path d="M39 7 73 64H6z" fill="#f3d16b" stroke="#2d3440" stroke-width="3.5" stroke-linejoin="round"/>'+w.shape+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:w.alt,width:'79',height:'73'});
}
function warningDiagram(e,done){
 return e('div',{'aria-label':'Четыре предупреждающих знака',style:'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem'},
  ...warning.map((w,i)=>e('figure',{style:'margin:0;grid-column:'+(i<2?'1':'2')+';grid-row:'+(i%2+1)+';text-align:center;'},sign(e,w),
   e('figcaption',{},w.pos+(done?' — '+w.text:'')))),
  ...(done?[]:[e('ul',{style:'grid-column:1/-1;margin:.2rem 0'},...printedLabelOrder.map(i=>e('li',{},warning[i].text)))]));
}
const routeDots=[
 [139,135,'Стоянка'],[267,52,'Подстанция'],[350,142,'Стройка'],[277,230,'Люк'],[403,224,'Дорога']
];
function map(e){
 const marks=routeDots.map(([x,y,name],i)=>'<g transform="translate('+x+' '+y+')"><circle r="10" fill="#bc414d"/><text y="3.5" text-anchor="middle" fill="#fffdf7">'+(i+1)+'</text></g>').join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="464" height="273" viewBox="0 0 464 273"><rect width="464" height="273" rx="18" fill="#e1efd8"/>'+
  '<path d="M0 208h464v65H0zM366 0h44v273h-44z" fill="#6c7d8c"/><path d="M0 199h366v10H0zM355 0h11v205h-11zM97 53h21v146H97zM118 175h237v17H118z" fill="#eadfc5"/>'+
  '<path d="M205 222h60m-60 12h60m-60 12h60m-60 12h60" stroke="#fffdf8" stroke-width="5"/>'+
  '<rect x="30" y="46" width="62" height="84" rx="5" fill="#d5aa9a"/><path d="M24 50 61 29l36 21z" fill="#9a6871"/><path d="M43 69h12v17H43zm26 0h12v17H69z" fill="#b1d5e0"/>'+
  '<rect x="122" y="86" width="74" height="38" rx="5" fill="#9faeaa"/><path d="M129 96h18v13h-18zm24 0h18v13h-18z" fill="#e6c376"/>'+
  '<rect x="223" y="90" width="69" height="61" rx="10" fill="#b8d5af"/><path d="m235 133 12-29 12 29m-19-13h16m10 11h20" fill="none" stroke="#5d9592" stroke-width="3"/>'+
  '<rect x="220" y="24" width="39" height="39" rx="4" fill="#d5c480"/><path d="m240 30-7 13h7l-4 9 12-15h-7l4-7z" fill="#344751"/>'+
  '<path d="M293 74h49v52h-49z" fill="#e7c49d" stroke="#b4815f" stroke-width="4" stroke-dasharray="6 3"/><path d="M311 111V86h20m-10 0v15" fill="none" stroke="#906b56" stroke-width="3"/>'+
  '<ellipse cx="288" cy="179" rx="10" ry="5" fill="#566675"/><path d="M285 180 277 220" stroke="#bc414d" stroke-width="1.6" stroke-dasharray="4 3"/>'+
  '<g fill="#283a47" font-family="system-ui,sans-serif" font-size="12"><text x="40" y="147">Дом</text><text x="218" y="169">Детская площадка</text></g>'+
  '<g fill="#fff" font-family="system-ui,sans-serif" font-size="10" font-weight="700">'+marks+'</g></svg>';
 return e('figure',{style:'margin:0;max-width:464px'},e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:'Пример схемы двора. Дом, дорожки и игровая площадка; пять опасных мест пронумерованы.',width:'464',height:'273',style:'display:block;max-width:100%;height:auto'}),
  e('figcaption',{},'Условный пример, не реальный адрес.'),e('ol',{style:'margin:.25rem 0'},...routeDots.map(([, ,name])=>e('li',{},name))));
}
export const worldWorkbook2025Part2Page13={
 subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:13,title:'Опасные места',lesson:4,lessonLabel:'§ 4. Опасные места',section:'Наша безопасность',first:4,
 tasks:[
  {number:4,prompt:'Соедини каждый из четырёх знаков безопасности с его значением.',items:[],illustration:e=>warningDiagram(e,false),workedIllustration:e=>warningDiagram(e,true),
   work:['Пламя предупреждает о легко воспламеняющихся веществах; восклицательный знак — об опасности.','Молния обозначает опасность поражения током; падающий человек предупреждает о скользком месте.'],
   steps:['Посмотри на рисунок внутри треугольника: он подсказывает, какой именно опасности надо остерегаться.']},
  {number:5,prompt:'Нарисуй схему своего двора и ближайших окрестностей. Отметь места, где нужно соблюдать особую осторожность.',items:[],
   workedIllustration:map,work:['На примере обозначены стоянка, подстанция, стройка, люк и дорога. Подпиши условные знаки под своей схемой.'],
   steps:['Расположи на схеме дом, знакомые пути и места для игр. Отдельно отметь места, которые стоит обходить, или где нужна внимательность.','Для урока не нужны фамилия, номер квартиры и точный адрес. Пользуйся тем, что уже знаешь о дворе, или наблюдай вместе со взрослым с безопасного места.']}
 ]};
