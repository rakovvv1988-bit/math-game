function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const keys=[
 ['В','Оля: экономика помогает удовлетворять потребности и товарами, и услугами.'],
 ['Б','Маша: природные ресурсы дают сырьё и энергию.'],
 ['В','Петя: в его списке только отрасли промышленности. Растениеводство и животноводство относятся к сельскому хозяйству.'],
 ['А','Таня: на фото продукция машиностроения, лёгкой и пищевой промышленности.'],
 ['В','Полина: с помощью денег покупают и продают товары и услуги.'],
 ['В','Нужна купюра с наименьшим числом среди изображённых.'],
 ['А','Витя: государственный бюджет — план доходов и расходов государства.'],
 ['Б','Семья Никиты: часть доходов остаётся после расходов.'],
 ['А','По условиям школьной задачи — район семьи Даши. В жизни место выбирают по фактическим данным о состоянии среды.'],
 ['Б','Мама и Надя: загрязняющие вещества из почвы могут попадать в пищевую цепь.']
];
function chart(e,done){return e('div',{},table(e,['№','Мой ответ','По ключу','Верно / неверно'],keys.map(([letter],i)=>[String(i+1),'______',done?letter:'______','______']),'Десять заданий учебника, страницы 80–84'),
 e('p',{},'Верных ответов: ______ из 10. Выбери значок по шкале учебника: 🙂 · 😐 · 🙁.'));}
export const worldWorkbook2025Part2Page50={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:50,title:'Проверим себя и оценим свои достижения',lesson:null,lessonLabel:'Самопроверка',section:'Чему учит экономика',first:1,tasks:[
 {number:1,unnumbered:true,displayNumber:'',label:'Самопроверка',prompt:'Выполни десять заданий из учебника на с. 80–84. Запиши свои буквы, затем сверь их и поставь «+» или «−». Посчитай верные ответы и отметь значок самооценки.',
 items:[],illustration:e=>chart(e,false),workedIllustration:e=>chart(e,true),work:keys.map(([a,b],i)=>'№'+(i+1)+': '+a+'. '+b),
 steps:['Не заглядывай в ключ до выполнения. После сверки посчитай плюсы и воспользуйся шкалой самооценки в учебнике.']}
 ]};
