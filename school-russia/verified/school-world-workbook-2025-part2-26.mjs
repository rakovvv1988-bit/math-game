function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const resources=[
 ['Воздух','Ветряные установки используют движение воздуха для выработки электричества.'],
 ['Вода','Вода нужна на фермах, предприятиях и в быту. По рекам перевозят грузы.'],
 ['Полезные ископаемые','Из руды получают металлы, а из нефти — топливо и другое сырьё.'],
 ['Почва','На плодородной почве выращивают зерно и овощи.'],
 ['Растения','Из древесины делают мебель и бумагу; из зерна — муку.'],
 ['Животные','От сельскохозяйственных животных получают продукты, например молоко, и сырьё, например шерсть.']
];
const scenes=[
 ['Природные богатства','<path d="M0 49 47 16l36 32 48-39 49 43v49H0z" fill="#86a4a0"/><path d="M91 39 131 9l21 24-19-6-12 9-7-11z" fill="#f3f4e7"/><path d="M0 65q64-26 180-9v45H0z" fill="#a9c88c"/><path d="M179 65q-34-4-43 8-7 12-39 13l-30 15h64l20-13 29-3z" fill="#72b4ce"/><path d="M30 78V49" stroke="#755e4a" stroke-width="6"/><path d="M11 54 31 25l19 29z" fill="#608b52"/><path d="M57 94 49 77l5-11 13 13 8 15zm17 0 4-23 13-10 4 24-7 9z" fill="#d9a3b2"/><path d="M72 33q7-7 14 0 7-6 14 0" fill="none" stroke="#fff9db" stroke-width="3"/>','Лес, горы, река и минералы'],
 ['Труд людей','<path d="M17 81h149v8H17z" fill="#8a6858"/><path d="M26 69V51h20l10 18zm84 0 10-19h32v19" fill="#af8270"/><circle cx="45" cy="35" r="10" fill="#d1a283"/><circle cx="88" cy="35" r="10" fill="#ce9d82"/><circle cx="134" cy="35" r="10" fill="#d5aa8b"/><path d="M34 33q3-15 21-7l2 5zm91-5q13-11 21 5h-24z" fill="#ecc15f"/><path d="M81 31v-9h13v9z" fill="#fff9e6"/><path d="M34 51q8-11 23-3l11 25H31zm43 4q12-19 25-4l8 24H72zm44-5q13-13 28 1l14 23h-45z" fill="#6d9097"/><path d="M108 64h21v6h-21z" fill="#d5ac71"/><path d="M26 64h22m41-10v18" stroke="#e9c2a0" stroke-width="4"/>','Люди разных профессий работают']
];
function scenesArt(e,done){return e('div',{style:figureGrid},...scenes.map(([name,shape,alt],i)=>e('figure',{style:'margin:0;text-align:center'},img(e,shape,alt,180,102),e('figcaption',{},done?name:'Рисунок '+(i+1)+' · __________'))));}
export const worldWorkbook2025Part2Page26={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:26,title:'Природные богатства и труд людей — основа экономики',lesson:8,lessonLabel:'§ 8. Природные богатства и труд людей — основа экономики',section:'Чему учит экономика',first:1,tasks:[
 {number:1,prompt:'Подпиши две иллюстрации по теме урока.',items:[],illustration:e=>scenesArt(e,false),workedIllustration:e=>scenesArt(e,true),work:['Слева — природные богатства. Справа — труд людей.'],steps:['Природа даёт ресурсы, а люди используют их, создавая товары и оказывая услуги.']},
 {number:2,prompt:'Выполняя задание №1 из учебника, добавь в таблицу, чем полезно каждое природное богатство. По записям расскажи об этом классу.',items:[],
 illustration:e=>table(e,['Природное богатство','Значение для экономики'],resources.map(([n])=>[n,'______']),'Значение природных богатств'),
 workedIllustration:e=>table(e,['Природное богатство','Значение для экономики'],resources,'Пример записей'),
 work:['Например, на почве вырастает зерно. Из него делают муку, а из муки пекут хлеб.'],steps:['Приведи по одному короткому примеру для каждого из шести ресурсов.']}
 ]};
