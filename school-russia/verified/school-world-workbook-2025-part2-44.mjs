function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const cards=[
 ['Зарплата папы',true],['Стипендия сына',true],['Пенсия дедушки',true],['Покупка лекарств',false],['Покупка продуктов',false],['Зарплата мамы',true],['Оплата счёта в кафе',false],['Ремонт автомобиля',false],['Пенсия бабушки',true],['Покупка самоката для дочери',false],['Посещение цирка',false],['Покупка смартфона для сына',false]
];
function card(e,name){return e('span',{style:'border:1px solid currentColor;border-radius:.45rem;padding:.3rem .5rem;display:inline-block;margin:.17rem'},name);}
function art(e,done){return done?table(e,['Доходы →','Расходы →'],Array.from({length:7},(_,i)=>[cards.filter(x=>x[1])[i]?.[0]??'',cards.filter(x=>!x[1])[i]?.[0]??'']),'Две группы семейного бюджета'):
 e('div',{},e('p',{},'Куда направить карточки: доходы или расходы?'),e('div',{},...cards.map(([name])=>card(e,name))));}
export const worldWorkbook2025Part2Page44={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:44,title:'Семейный бюджет',lesson:15,lessonLabel:'§ 15. Семейный бюджет',section:'Чему учит экономика',first:1,tasks:[
 {number:1,prompt:'Дополни определения по учебнику. Сравни и обсуди ответы с одноклассниками.',items:['Доходы семьи — это …','Расходы семьи — это …','Семейный бюджет — это …'],
 work:['Доходы семьи — деньги, которые семья получает. Расходы — деньги, которые семья тратит. Семейный бюджет — план этих доходов и расходов на определённый срок.'],steps:['Например, зарплата пополняет бюджет, а покупка продуктов его расходует.']},
 {number:2,prompt:'Покажи стрелками, какие из двенадцати карточек обозначают доходы семьи, а какие — расходы.',items:[],illustration:e=>art(e,false),workedIllustration:e=>art(e,true),
 work:['Пять доходов: зарплаты папы и мамы, стипендия сына, пенсии дедушки и бабушки.','Семь расходов: лекарства, продукты, счёт в кафе, ремонт машины, самокат, цирк, смартфон.'],
 steps:['Если деньги поступают семье — доход; если семья платит — расход. Счёт в кафе — расход, пенсия бабушки — доход.']}
 ]};
