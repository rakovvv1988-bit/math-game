function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const quiz=[
 ['В каком городе в 1750 году появился общедоступный профессиональный театр Фёдора Волкова?','Ярославль'],
 ['В каком городе находится дом-музей Исаака Левитана?','Плёс'],
 ['В каком городе находятся Золотые ворота?','Владимир'],
 ['Где расположена Троице-Сергиева лавра?','Сергиев Посад']
];
export const worldWorkbook2025Part2Page56={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:56,title:'Золотое кольцо России',lesson:17,lessonLabel:'§ 17. Золотое кольцо России',section:'Путешествие по городам и странам',first:8,tasks:[
 {number:8,prompt:'Подготовь вопросы для викторины о городах Золотого кольца. Задай их одноклассникам и оцени ответы.',items:[],
 workedIllustration:e=>table(e,['Вопрос','Ответ'],quiz,'Четыре примера вопросов'),work:quiz.map(([a,b])=>a+' — '+b+'.'),
 steps:['Выбери факты, которые можно проверить по учебнику или сайту музея. Не называй ответ, пока ребята думают.']},
 {number:9,prompt:'Подготовь сообщение об одном городе Золотого кольца по энциклопедии или музейным источникам. Если уже бывал в этом городе, добавь свои впечатления.',items:['Тема: ______','План: ______','Источники: ______'],
 work:['Пример темы: «Владимир: Золотые ворота и белокаменные соборы».','План: 1. Где находится город. 2. Золотые ворота. 3. Успенский и Дмитриевский соборы. 4. Что я хотел бы рассмотреть на экскурсии.','Источники: Владимиро-Суздальский музей-заповедник и список Всемирного наследия ЮНЕСКО.'],
 steps:['Возьми два-три проверяемых факта. Материалы и рисунки для выступления можно добавить на с. 57. Не выдавай образец за рассказ о собственной поездке.']}
 ]};
