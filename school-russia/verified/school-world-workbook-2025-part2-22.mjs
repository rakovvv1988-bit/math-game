function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const queries=[
 [34,'Б','Таня: её карточки показывают меры при запахе газа.'],
 [34,'Б','Олег: ждёт зелёного сигнала не у самого края тротуара.'],
 [35,'В','Витя: на платформе не бегают, не играют и не ездят на велосипеде.'],
 [35,'В','Денис: не трогает оставленную сумку, сообщает сотруднику.'],
 [35,'А','Руслан: его карточки относятся к предупреждающим знакам.'],
 [36,'Б','Ира: отличает предупреждение о переходе впереди от знака, обозначающего место перехода.'],
 [37,'Б','Тимур: выбирает пологую горку. Для катания нужна площадка вдали от дороги.'],
 [37,'А','Серёжа: из предложенных вариантов не выбирает высокое одинокое дерево. Если доступно капитальное здание, укройся в нём.'],
 [37,'Б','Ира: незнакомые ягоды не трогает и не пробует.'],
 [38,'В','Коля: говорит о защите человека от вредного влияния загрязнённой среды.']
];
function chart(e,done){return e('div',{},
 table(e,['№','Мой ответ','По ключу','Верно / неверно'],queries.map(([,answer],i)=>[String(i+1),'______',done?answer:'______','______']),'Задания учебника, страницы 34–38'),
 e('p',{},'Верных ответов: ______ из 10. Выбери значок по шкале учебника: 🙂 · 😐 · 🙁.'));}
export const worldWorkbook2025Part2Page22={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:22,title:'Проверим себя и оценим свои достижения',lesson:null,lessonLabel:'Самопроверка',section:'Наша безопасность',first:1,tasks:[
 {number:1,unnumbered:true,displayNumber:'',label:'Самопроверка',prompt:'Реши десять заданий учебника со страниц 34–38. Внеси буквы в таблицу, сверь с ключом, отметь плюс или минус и посчитай верные ответы.',items:[],illustration:e=>chart(e,false),workedIllustration:e=>chart(e,true),
 work:queries.map(([page,key,reason],i)=>'№'+(i+1)+' (учебник, с. '+page+'): '+key+'. '+reason),steps:['Сначала запиши свой ответ. Сравни его с ключом и поставь «+» при совпадении или «−», если ответы разные.','Сложи плюсы. Выбери значок самооценки по шкале своего учебника.']}
 ]};
