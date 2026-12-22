function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
const stem='<path d="M50 72V24m0 32-19-9m19 12 19-9" stroke="#607e49" stroke-width="3"/><path d="M50 54q-18-27-27-13 3 19 27 13zm0 7q16-26 27-15-1 18-27 15z" fill="#639952"/>';
const signs=[
 ['Не укрывайся под одиноким деревом','<path d="M43 69h11V36H43z" fill="#8f674d"/><path d="M25 47q-9-11 6-16-3-19 16-21 17 0 17 17 16 8 7 20z" fill="#648d5c"/>'],
 ['Не купайся во время грозы','<path d="M17 56q8-10 16 0 8-10 16 0 8-10 16 0 8-10 16 0m-64 14q8-10 16 0 8-10 16 0 8-10 16 0 8-10 16 0" fill="none" stroke="#559fb5" stroke-width="3.5"/><circle cx="45" cy="39" r="6" fill="#4a5765"/><path d="m52 49 14-7 12 4" stroke="#4a5765" fill="none" stroke-width="4"/>'],
 ['Отойди от металлической ограды','<path d="M26 26v43m17-43v43m17-43v43m17-43v43M21 39h60M21 53h60" stroke="#627382" stroke-width="4"/>'],
 ['Уйди с открытого места','<path d="M10 72q29-26 82 0" fill="none" stroke="#779b63" stroke-width="4"/><circle cx="50" cy="30" r="6" fill="#4e6370"/><path d="M50 38v14m-12-9 12-3 11 4m-11 8-9 14m9-14 8 13" fill="none" stroke="#4e6370" stroke-width="4" stroke-linecap="round"/>']
 ];
 function posters(e,done){return e('div',{style:figureGrid},...signs.map(([caption,shape],i)=>e('figure',{style:'margin:0;text-align:center'},done?img(e,shape+'<circle cx="50" cy="44" r="35" stroke="#bf5255" stroke-width="4" fill="none"/><path d="M25 19 75 69" stroke="#bf5255" stroke-width="4"/>',caption):e('div',{style:'border:1px dashed currentColor;min-height:76px;border-radius:.5rem','aria-label':'Место для рисунка '+(i+1)}),e('figcaption',{},done?caption:'Знак '+(i+1)))));}
 export const worldWorkbook2025Part2Page16={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:16,title:'Природа и наша безопасность',lesson:5,lessonLabel:'§ 5. Природа и наша безопасность',section:'Наша безопасность',first:4,tasks:[
 {number:4,prompt:'Придумай условные знаки к правилам безопасности из урока и нарисуй их.',items:[],illustration:e=>posters(e,false),workedIllustration:e=>posters(e,true),
 work:['Четыре примера: зачёркнутое дерево, купание, металлическая ограда и человек на открытом месте.'],steps:['В каждом знаке нарисуй один легко узнаваемый предмет или поступок. Красная черта помогает показать запрет.']},
 {number:5,prompt:'Выбери одно ядовитое растение или гриб. С атласом «От земли до неба» подготовь небольшое сообщение и запиши его план.',items:[],
 work:['План: 1. Как называется растение. 2. Как оно выглядит. 3. Почему его нельзя трогать и пробовать.','Пример сообщения: «Волчье лыко, или волчеягодник, — кустарник. Весной на его ветках можно увидеть розовые цветки, позже — красные плоды. Все части растения ядовиты. Нельзя срывать или пробовать незнакомые ягоды».'],
 steps:['Для сообщения возьми рисунок из атласа. Искать или срывать растение не нужно.']}
 ]};
