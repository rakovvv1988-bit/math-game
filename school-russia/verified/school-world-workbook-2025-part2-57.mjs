function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const gate='<path d="M32 79V44h15V31h63v13h14v35z" fill="#e1d7b6" stroke="#ab9d7f" stroke-width="2"/><path d="M58 78V63q20-35 40 0v15z" fill="#687076"/><path d="M67 31V19h20v12m-20-12q10-14 20 0m-10-12v7m-4-4h8" stroke="#8e7c56" stroke-width="2" fill="#c6a666"/><path d="M43 49h10m54 0h10" stroke="#a69c83" stroke-width="2"/>';
export const worldWorkbook2025Part2Page57={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:57,title:'Золотое кольцо России',lesson:17,lessonLabel:'§ 17. Золотое кольцо России',section:'Путешествие по городам и странам',readingOnly:true,tasks:[],
 continuationOf:{page:56,label:'К заданию №9 на стр. 56'},
 reading:[
 {title:'Материалы к сообщению',paragraphs:['На этом листе можно записать факты о выбранном городе и добавить рисунки или свои фотографии с разрешения взрослого.','Пример к рассказу о Владимире: Золотые ворота — сохранившийся памятник древних городских укреплений XII века. Вместе с другими белокаменными памятниками Владимира и Суздаля они входят в список ЮНЕСКО.'],
 illustration:e=>img(e,gate,'Учебный рисунок Золотых ворот Владимира',155,90)},
 {title:'Место для своих заметок и рисунков',paragraphs:['Подпиши выбранные места и добавь один факт к каждому рисунку. Если используешь фото из своей поездки, его можно показать в классе: загружать фото на сайт не нужно.'],
 illustration:e=>e('div',{'aria-label':'Свободное поле для заметок и рисунков',style:'min-height:10rem;border:1px dashed currentColor;border-radius:.5rem'})}
 ]};
