function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const uses=[['Глина',0],['Известняк',0],['Нефть',1],['Песок',0],['Природный газ',1],['Железная руда',2],['Каменный уголь',1]];
function usageTable(e,done){return table(e,['Полезное ископаемое','Для строительства','Топливо или сырьё для топлива','Для получения металлов'],uses.map(([name,col])=>[name,...[0,1,2].map(j=>done?(j===col?'+':''):'')]),'Применение полезных ископаемых');}
export const worldWorkbook2025Part2Page29={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:29,title:'Полезные ископаемые',lesson:9,lessonLabel:'§ 9. Полезные ископаемые',section:'Чему учит экономика',first:3,
 continuationOf:{page:28,label:'К заданию №2 на стр. 28'},
 introParagraphs:['Продолжение задания №2. Оцени, удалось ли определить образцы и их свойства. Представь наблюдения классу, выслушай других и обсуди, по каким признакам можно различить образцы.'],
 tasks:[
 {number:3,prompt:'Отметь знаком «+», в какой из трёх групп применения находится каждое ископаемое в таблице.',items:[],
 illustration:e=>usageTable(e,false),workedIllustration:e=>usageTable(e,true),work:['Для строительства: глина, известняк, песок.','Топливо или сырьё для получения топлива: нефть, природный газ, каменный уголь.','Для получения металлов: железная руда.'],
 steps:['Например, из глины делают кирпичи, из нефти получают бензин, а из железной руды — железо. Здесь отмечаем основные примеры применения, а не все возможные.']}
 ]};
