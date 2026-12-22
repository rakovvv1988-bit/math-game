function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
const stem='<path d="M50 72V24m0 32-19-9m19 12 19-9" stroke="#607e49" stroke-width="3"/><path d="M50 54q-18-27-27-13 3 19 27 13zm0 7q16-26 27-15-1 18-27 15z" fill="#639952"/>';
const plants=[
 ['Волчье лыко',stem+'<g fill="#c44763"><circle cx="49" cy="33" r="6"/><circle cx="55" cy="43" r="5"/><circle cx="46" cy="48" r="5"/></g>','ветка с красными плодами'],
 ['Дурман',stem+'<path d="M47 48 53 24 68 13q6 17-11 20l-5 18z" fill="#fffdf3" stroke="#a9b5b2"/><circle cx="42" cy="32" r="8" fill="#93a759" stroke="#59703d" stroke-dasharray="2 2"/>','белый воронковидный цветок и колючий плод'],
 ['Ландыш',stem+'<path d="M48 53q19-39 29-20" fill="none" stroke="#64884a" stroke-width="3"/><g fill="#fffdf8" stroke="#acb6a4"><path d="M58 31q0 12 8 10v-9z"/><path d="M66 27q1 14 9 10v-9z"/><path d="M73 33q1 11 8 9v-9z"/></g>','кисть белых цветков-колокольчиков'],
 ['Белена',stem+'<path d="M50 36c-28 0-19-20-10-17 1-13 15-12 17 1 11-2 16 15-7 16z" fill="#e2c47d" stroke="#8c6980" stroke-width="2"/><circle cx="49" cy="27" r="5" fill="#79507f"/>','светлый цветок с тёмной серединою'],
 ['Вороний глаз','<path d="M50 25q-32-14-27 5 5 14 27 11-21 25-2 30 18-3 10-28 26 10 29-7 2-17-26-10 2-23-8-22-12 0-3 21" fill="#6c984c"/><circle cx="54" cy="34" r="9" fill="#343a65"/>','один тёмный плод среди четырёх листьев']
];
const fungus=(x,y,c,dots=false)=>'<g transform="translate('+x+' '+y+')"><path d="M-4 0h8l2 31H-6z" fill="#fff3cd" stroke="#9e8a62"/><path d="M-21 0q1-18 20-20 19 1 22 20z" fill="'+c+'" stroke="#745c48" stroke-width="1.5"/>'+(dots?'<g fill="#fff5df"><circle cx="-10" cy="-6" r="2"/><circle cx="-1" cy="-14" r="3"/><circle cx="8" cy="-9" r="2"/><circle cx="15" cy="-5" r="2"/></g>':'')+'</g>';
const mushrooms=[
 ['Бледная поганка',fungus(48,38,'#a5ac6c')+'<path d="M38 65q10 9 20 0l-2 10H40z" fill="#fff7db" stroke="#a49b64"/>','светлая зеленоватая шляпка и утолщённое основание'],
 ['Мухомор красный',fungus(48,37,'#c95143',true),'красная шляпка со светлыми точками'],
 ['Ложноопёнок серно-жёлтый',fungus(31,43,'#deb552')+fungus(53,34,'#e1ba54')+fungus(72,49,'#c69c39'),'группа грибов с жёлтыми шляпками'],
 ['Ложнодождевик','<circle cx="39" cy="47" r="19" fill="#63564a" stroke="#b48b59" stroke-width="6"/><circle cx="69" cy="56" r="17" fill="#ac844e" stroke="#80653d" stroke-dasharray="2 3" stroke-width="3"/>','круглые грибы, один показан в разрезе'],
 ['Ложноопёнок кирпично-красный',fungus(30,46,'#9b5543')+fungus(54,34,'#ab5c41')+fungus(72,46,'#935745'),'группа грибов с красно-коричневыми шляпками']
];
function render(e,done){
 return e('div',{},e('h4',{},'Вариант 1. Растения'),
  e('div',{style:figureGrid},...plants.map(([name,shape,alt])=>e('figure',{style:'margin:0;text-align:center'},
   done?img(e,shape,alt):e('div',{'aria-label':'Место для наклейки',style:'min-height:76px;border:1px dashed currentColor;border-radius:.5rem'}),e('figcaption',{},name)))),
  ...(done?[]:[e('p',{},'Карточки для окошек'),e('div',{style:figureGrid},...[3,0,4,1,2].map(n=>img(e,plants[n][1],plants[n][2])))]),
  e('h4',{},'Вариант 2. Грибы'),
  e('div',{style:figureGrid},...mushrooms.map(([name,shape,alt],i)=>e('figure',{style:'margin:0;text-align:center'},img(e,shape,alt),e('figcaption',{},done?name:'Рисунок '+(i+1))))),
  ...(done?[]:[e('ul',{},...[1,0,3,4,2].map(n=>e('li',{},mushrooms[n][0])))]));
}
export const worldWorkbook2025Part2Page14={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:14,title:'Природа и наша безопасность',lesson:5,lessonLabel:'§ 5. Природа и наша безопасность',section:'Наша безопасность',first:1,
 tasks:[
 {number:1,prompt:'Дополни четыре правила поведения в грозу.',items:['Не укрывайся под …','Не стой у металлического …','На открытом месте не пользуйся зонтом с …','Не оставайся на … и не купайся в …'],
  work:['Не укрывайся под высоким деревом, которое стоит отдельно.','Не стой у металлической ограды и не трогай её.','Не прячься под зонтом с металлическим каркасом на открытом месте: зонт не защищает от молнии.','Уйди с открытого места или возвышенности. Если ты в воде, выйди из неё.'],steps:['Если рядом есть капитальное здание, пережди грозу внутри.']},
 {number:2,prompt:'Выбери один вариант: помести изображения растений в подписанные окошки или соедини изображения грибов с названиями. Сверь по учебнику, затем закрепи ответ.',items:[],illustration:e=>render(e,false),workedIllustration:e=>render(e,true),
  work:['Растения по порядку окошек: волчье лыко, дурман, ландыш, белена, вороний глаз.','Грибы по рисункам 1–5: бледная поганка, мухомор красный, ложноопёнок серно-жёлтый, ложнодождевик, ложноопёнок кирпично-красный.'],steps:['Сравниваем только учебные рисунки. В природе незнакомые растения и грибы не трогай и не пробуй.']}
 ]};
