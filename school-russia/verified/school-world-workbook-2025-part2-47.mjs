function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const stations=[
 ['Тепловая электростанция','<path d="M0 68h100v17H0z" fill="#aac0b4"/><path d="M11 68 20 34h17l8 34zm34 0 9-44h15l8 44zm35 0 3-54h7l4 54z" fill="#96988f"/><path d="M28 30q-12-10 5-11-3-7 14-7m15 8q-8-10 7-11m17 4q-3-9 10-8" stroke="#adae9c" stroke-width="5" fill="none"/>'],
 ['Солнечная электростанция','<path d="M0 67h100v18H0z" fill="#b5c888"/><circle cx="78" cy="21" r="11" fill="#e7bc65"/><path d="M16 38h45l-6 22H10zm45 9h30l-5 15H57z" fill="#577c9b" stroke="#344f72" stroke-width="2"/><path d="M16 47h42m-23-8-5 20m45-10-4 12M29 58v10m41-8v10" stroke="#a8c0ce" stroke-width="2"/>']
];
const bags=[
 ['Многоразовая авоська','<path d="M22 35q27 12 55 0l-7 41H29z" fill="#74a2a3" stroke="#4d797e" stroke-width="2"/><path d="M28 37q4-35 15-12l3 15m9 0q1-34 11-21l8 20M29 51l37 23m-37-11 20 12m-9-33 30 18m0-14L32 71m20-29L30 58m42 3L47 76" fill="none" stroke="#527c7e" stroke-width="2"/>'],
 ['Одноразовый пакет','<path d="M26 30 29 12h10l4 21h15l4-21h11l3 18 2 26q0 17-28 22Q29 73 21 59z" fill="#d2879d" stroke="#a96582" stroke-width="2"/><path d="M28 43q21 13 44 0M33 59q14 11 32 5" fill="none" stroke="#bd728e" stroke-width="2"/>']
];
function pair(e,rows,correct,done){return e('div',{style:figureGrid},...rows.map(([name,shape],i)=>e('figure',{style:'margin:0;text-align:center'},
 img(e,shape,name),e('figcaption',{},(done&&correct===i?'● ':'○ ')+name))));}
export const worldWorkbook2025Part2Page47={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:47,title:'Экономика и экология',lesson:16,lessonLabel:'§ 16. Экономика и экология',section:'Чему учит экономика',first:1,tasks:[
 {number:1,prompt:'Найди на с. 73 учебника, кто может пострадать от разлива нефти при аварии танкера. Запиши примеры и устно объясни, какой ущерб это наносит людям.',items:['Кто может пострадать?','Как это скажется на людях?'],
 work:['Могут пострадать морские птицы, рыбы, моллюски, ракообразные и другие обитатели моря. Нефть на перьях мешает птицам сохранять тепло.','Людям приходится очищать берег; могут временно закрыться пляжи или районы рыболовства.'],steps:['Сначала назови вред для живых существ, потом приведи один пример последствий для человека.']},
 {number:2,prompt:'Отметь кружком, какая из двух электростанций не загрязняет воздух при выработке электричества.',items:[],illustration:e=>pair(e,stations,1,false),workedIllustration:e=>pair(e,stations,1,true),
 work:['Отметь правый рисунок: солнечные панели при работе не выбрасывают загрязняющие вещества в воздух.'],steps:['На рисунке слева станция, где для получения энергии сжигают топливо.']},
 {number:3,prompt:'Выбери более экологичный вариант для регулярных покупок.',items:[],illustration:e=>pair(e,bags,0,false),workedIllustration:e=>pair(e,bags,0,true),
 work:['Отметь левый рисунок: авоську можно брать в магазин много раз, вместо того чтобы каждый раз покупать новый пакет.'],steps:['Пользуйся уже имеющейся сумкой, пока она служит.']},
 {number:4,prompt:'Предложи, чем дома заменить пластиковые пакеты и контейнеры для хранения продуктов.',items:[],
 work:['Подойдут стеклянные банки с крышками, многоразовые ёмкости из нержавеющей стали или тканевые мешочки для сухих продуктов.'],steps:['Выбирай чистые ёмкости для пищевых продуктов. Для разных продуктов нужны подходящие условия хранения.']}
 ]};
