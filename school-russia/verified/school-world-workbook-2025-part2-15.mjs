function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
const stem='<path d="M50 72V24m0 32-19-9m19 12 19-9" stroke="#607e49" stroke-width="3"/><path d="M50 54q-18-27-27-13 3 19 27 13zm0 7q16-26 27-15-1 18-27 15z" fill="#639952"/>';
function diagram(e,done){
 const shapes=[
 ['<path d="M22 65Q67 17 96 53T169 50q10-8-4-15l-9-6" fill="none" stroke="#766954" stroke-width="15" stroke-linecap="round"/><path d="m24 62 12-10 9 2 7-11 13 3 9-5 12 9 8-5 12 11 11-2 12 10 12-5 10 4 9-8" fill="none" stroke="#413d37" stroke-width="3"/><path d="M150 31q9-19 31-4 3 5-7 12l-18 1z" fill="#766954"/><circle cx="173" cy="29" r="1.7" fill="#2d2b24"/>','На первом рисунке змея с тёмным зигзагом','Гадюка'],
 ['<path d="M45 75q-6-24 29-20 66 8 67-10 0-19-41-22-29-2-36 17-11 32 12 43 23 11 74-8" fill="none" stroke="#425b59" stroke-width="13" stroke-linecap="round"/><path d="M62 43q12 11-3 15" fill="none" stroke="#f4da80" stroke-width="9"/><path d="M59 37q-26-10-25 7 3 11 24 6z" fill="#425b59"/><circle cx="45" cy="38" r="1.7" fill="#161c22"/>','На втором рисунке змея со светлой отметиной у головы','Уж']
 ];
 return e('div',{'aria-label':'Две змеи для сравнения',style:figureGrid},...shapes.map(([shape,alt,name],i)=>
 e('figure',{style:'margin:0;text-align:center'},img(e,shape,alt,197,101),e('figcaption',{},done?(i===0?'🔴 ':'○ ')+name:'○ Рисунок '+(i+1)+' · __________'))));
}
export const worldWorkbook2025Part2Page15={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:15,title:'Природа и наша безопасность',lesson:5,lessonLabel:'§ 5. Природа и наша безопасность',section:'Наша безопасность',first:3,tasks:[{number:3,
 prompt:'Отметь кружок у рисунка с гадюкой. Подпиши обеих змей, сравни их по рисункам и атласу «От земли до неба» и запиши сходство и различия.',items:[],illustration:e=>diagram(e,false),workedIllustration:e=>diagram(e,true),
 work:['Слева гадюка: закрась этот кружок. Справа обыкновенный уж.','Сходство: обе змеи ползают, у обеих длинное тело, покрытое чешуёй.','Различия: на рисунке у гадюки тёмный зигзаг на спине, у ужа светлые отметины у головы. Гадюка ядовита; обыкновенный уж неядовит.'],
 steps:['Расцветка у змей может отличаться. На прогулке не пытайся определить змею вблизи: спокойно отойди и скажи взрослому. Не трогай её.']}]};
