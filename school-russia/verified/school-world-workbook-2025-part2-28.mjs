function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const stones=[
 ['Глина','#c58d6f','#9a6050','неровный коричневатый комок'],
 ['Каменный уголь','#35353c','#64656a','чёрный кусочек с серыми гранями'],
 ['Железная руда','#755451','#b1735c','тёмно-бурый кусочек с красноватыми пятнами'],
 ['Известняк','#e7d6a8','#a99674','светлый кусочек с мелкими точками'],
 ['Гранит','#aa7d79','#574955','пёстрый камень с различимыми зёрнами']
];
const forms=['M16 60 22 33 37 19 65 23 82 41 72 62 47 74 28 70z','M15 61 19 32 46 20 72 25 86 43 77 65 46 73 29 69z','M23 67 21 42 38 18 67 21 78 47 73 67 46 75z','M13 57 29 24 49 16 79 30 88 60 72 73 43 73z','M16 61 19 40 43 20 70 21 88 49 73 70 46 76 25 68z'];
function rock(e,done){return e('div',{style:figureGrid},...stones.map(([name,fill,accent,alt],i)=>{
 const flecks=[[31,47],[45,31],[60,36],[72,50],[51,56],[39,62],[62,61],[27,55]].map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(i===4?2+(j%3):1+(j%2))+'" fill="'+(j%3?accent:'#f2cea6')+'" opacity=".65"/>').join('');
 const shape='<path d="'+forms[i]+'" fill="'+fill+'" stroke="'+accent+'" stroke-width="2"/><path d="M25 51 39 40l13 8 16-15M30 60l17-7 17 10 12-9" fill="none" stroke="'+accent+'" opacity=".65"/>'+flecks;
 return e('figure',{style:'margin:0;text-align:center'},img(e,shape,alt),e('figcaption',{},done?name:'Образец '+(i+1)+' · ______'));}));}
const samples=[
 ['Глина','Тонкие частицы; после увлажнения легко принимает форму.'],
 ['Известняк','Твёрдая непрозрачная порода, часто светлая.'],
 ['Нефть','Маслянистая жидкость; бывает тёмной.'],
 ['Песок','Рыхлый материал из мелких зёрен.'],
 ['Природный газ','Бесцветный, горючий газ. Свойства узнаём из атласа, не проверяем опытом.'],
 ['Железная руда','Твёрдая порода, содержит железо. Некоторые разновидности притягиваются магнитом.'],
 ['Каменный уголь','Твёрдый, тёмный и непрозрачный; может оставлять чёрный след.']
];
export const worldWorkbook2025Part2Page28={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:28,title:'Полезные ископаемые',lesson:9,lessonLabel:'§ 9. Полезные ископаемые',section:'Чему учит экономика',first:1,tasks:[
 {number:1,prompt:'Узнай пять полезных ископаемых на изображениях и подпиши их.',items:[],illustration:e=>rock(e,false),workedIllustration:e=>rock(e,true),
 work:['По порядку слева направо: глина, каменный уголь, железная руда, известняк, гранит.'],steps:['Это учебные рисунки к образцам. Настоящие породы могут выглядеть по-разному; сверяйся с атласом.']},
 {number:2,prompt:'Практическая работа: определи выданные учителем образцы по атласу «От земли до неба» и запиши их свойства.',items:['Название образца','Цвет и прозрачность','Твёрдый, жидкий или газообразный','Плотный или рыхлый'],
 illustration:e=>table(e,['Название','Свойства'],Array.from({length:5},()=>['______','______']),'Наблюдения за образцами'),
 workedIllustration:e=>table(e,['Название','Свойства'],samples,'Примеры описаний'),
 work:['Выбери из примера только те образцы, которые выдал тебе учитель. Для остальных свойства можно узнать по атласу.'],steps:['Наблюдай учебные образцы вместе с учителем. Не пробуй, не нагревай и не поджигай материалы. Самооценка и выступление — на следующей странице.']}
 ]};
