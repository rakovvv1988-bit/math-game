function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
function coinArt(e,val,color,mark,alt){
 const text=val?'<text x="50" y="46" font-size="21" font-family="system-ui,sans-serif" text-anchor="middle" fill="#534d42">'+val+'</text>':'';
 return img(e,'<circle cx="50" cy="40" r="31" fill="'+color+'" stroke="#8c7b65" stroke-width="2"/><circle cx="50" cy="40" r="26" fill="none" stroke="#a79574" stroke-width="1"/>'+text+mark,alt);
}
const face='<path d="m50 30-10-6 2 10-13-7 4 14 9 2-4 9 12-4 12 4-4-9 10-2 4-14-14 7 3-10z" fill="#796f63"/><path d="M30 54q19 11 40 0" fill="none" stroke="#796f63" stroke-width="2"/>';
const reverse='<text x="50" y="57" font-size="8" font-family="system-ui,sans-serif" text-anchor="middle" fill="#5b5146">РУБЛЕЙ</text><path d="m65 36 7-5m-6 11 8-2" stroke="#8a7a63" stroke-width="2"/>';
function art(e,done){return e('div',{},e('div',{style:figureGrid},
 e('figure',{style:'margin:0;text-align:center'},coinArt(e,'','#c7c6bb',face,'Сторона монеты с гербом, условный рисунок'),e('figcaption',{},done?'Аверс, или лицевая сторона':'Сторона А')),
 e('figure',{style:'margin:0;text-align:center'},coinArt(e,'5','#c7c6bb',reverse,'Сторона монеты с цифрой пять, условный рисунок'),e('figcaption',{},done?'Реверс, или оборотная сторона':'Сторона Б'))),
 e('p',{},done?'Номинал — «5 рублей» на реверсе. Легенда — надписи на монете; они есть на обеих сторонах.':'Подписи для сопоставления: лицевая сторона, оборотная сторона, номинал, легенда.'));}
function collection(e){return e('div',{'aria-label':'Учебный набор монет разных лет',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(52px,1fr));gap:.15rem;max-width:500px'},...[['1','#c7c6bb'],['5','#b78e58'],['','#9e755a'],['10','#d6b46f'],['50','#c2ad84'],['3','#b49469']].map(([value,color],i)=>coinArt(e,value,color,value?'':face,'Условный рисунок монеты '+(i+1))));}
const choices=['Экономисты','Банкиры','Нумизматы','Кассиры'];
export const worldWorkbook2025Part2Page41={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:41,title:'Что такое деньги',lesson:13,lessonLabel:'§ 13. Что такое деньги',section:'Чему учит экономика',first:2,tasks:[
 {number:2,prompt:'Практическая работа с российскими монетами и лупой. Запиши номиналы рассмотренных монет, обозначь их части и оцени, достигнута ли цель.',items:['1) Рассмотренные монеты: ______','2) Покажи стрелками части монеты.','Расскажи классу о результате.'],
 illustration:e=>art(e,false),workedIllustration:e=>art(e,true),
 work:['Пример номиналов: 1 рубль, 5 рублей, 10 рублей. Запиши те, которые посмотрел сам.','У показанного образца с гербом сторона с гербом — лицевая (аверс), а с крупной цифрой — оборотная (реверс). Номинал — 5 рублей. Легенда — надписи на монете.','Пример самооценки: я смог найти герб, номинал и надписи и назвать обе стороны.'],
 steps:['Сначала найди крупную цифру, потом прочитай надписи. У памятных монет оформление может отличаться.']},
 {number:3,prompt:'Кто собирает и изучает такие монеты? Отметь правильный вариант.',items:choices.map((x,i)=>(i+1)+') '+x),illustration:collection,
 work:['3) Нумизматы. Они изучают монеты, в том числе старинные, и могут собирать коллекции.'],steps:['Отличай историю и коллекционирование монет от работы кассира с оплатой.']}
 ]};
