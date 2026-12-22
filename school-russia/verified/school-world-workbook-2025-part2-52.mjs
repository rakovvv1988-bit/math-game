function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const places=[
 ['Сергиев Посад','Троице-Сергиева лавра'],['Переславль-Залесский','Спасо-Преображенский собор'],['Ростов','Ростовский кремль'],['Углич','Угличский кремль и церковь Димитрия на Крови'],['Ярославль','Театр имени Волкова и церковь Ильи Пророка'],['Кострома','Ипатьевский монастырь и Торговые ряды'],['Плёс','Дом-музей Исаака Левитана'],['Иваново','Музей ивановского ситца'],['Суздаль','Суздальский кремль и Музей деревянного зодчества'],['Владимир','Золотые ворота и Успенский собор']
];
export const worldWorkbook2025Part2Page52={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:52,title:'Золотое кольцо России',lesson:17,lessonLabel:'§ 17. Золотое кольцо России',section:'Путешествие по городам и странам',first:3,tasks:[
 {number:3,prompt:'По тексту и рисункам учебника внеси в таблицу по одной или две достопримечательности каждого города. Если знаешь другие, можешь добавить их.',items:[],
 illustration:e=>table(e,['Город','Достопримечательности'],places.map(([name])=>[name,'______']),'Города учебного маршрута'),workedIllustration:e=>table(e,['Город','Достопримечательности'],places,'Пример заполнения'),
 work:['Например, во Владимире можно назвать Золотые ворота, в Плёсе — дом-музей Левитана, в Ярославле — театр Волкова. Остальные примеры — в таблице.'],
 steps:['Сначала найди название города в учебнике, затем выпиши название подходящего места.']},
 {number:4,prompt:'По плану одного из городов на с. 53 проведи воображаемую экскурсию. Покажи одноклассникам несколько мест и расскажи, чем они интересны.',items:[],
 work:['Пример экскурсии по Владимиру: начнём у Золотых ворот, бывшего въезда в древний город. Затем по Большой Московской улице дойдём до Соборной площади. Рядом находятся Успенский и Дмитриевский соборы — памятники белокаменной архитектуры.'],
 steps:['Выбери Владимир или Ярославль. На с. 53 отметь начало и две-три остановки, связывая их улицами схемы.']}
 ]};
