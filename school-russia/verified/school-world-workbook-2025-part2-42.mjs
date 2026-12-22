function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const words=[
 ['Налоги','Обязательные платежи граждан и организаций, установленные законом.'],
 ['Доходы','Деньги, поступающие в бюджет.'],
 ['Бюджет','План поступлений и трат.'],
 ['Расходы','Деньги, потраченные из бюджета.']
];
function glossary(e,done){return done?table(e,['Слово','Объяснение'],words,'Словарик о бюджете'):
 e('div',{style:figureGrid},e('ul',{'aria-label':'Термины'},...words.map(([w])=>e('li',{},w))),
 e('ol',{'aria-label':'Определения для сопоставления'},...[2,1,3,0].map(i=>e('li',{},words[i][1]))));}
export const worldWorkbook2025Part2Page42={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:42,title:'Что такое деньги',lesson:13,lessonLabel:'§ 13. Что такое деньги',section:'Чему учит экономика',title:'Деньги и государственный бюджет',first:4,
 sections:[{id:'money',title:'Что такое деньги',technicalNumbers:[4]},{id:'state',title:'Государственный бюджет',technicalNumbers:[1]}],
 tasks:[
 {number:4,sectionId:'money',prompt:'Прочитай заметку Мудрой Черепахи. Найди ещё один необычный факт о деньгах, кратко запиши его и назови источник.',items:['В заметке рассказывается, что когда-то на Руси отдельные денежные знаки можно было делить на части.','Новый факт: ______','Источник: ______'],
 workedIllustration:e=>img(e,'<path d="M43 13h14v22l19 11 8 24-19-4-15-6-15 6-16 4 6-25 18-10z" fill="#ad9c68" stroke="#887454" stroke-width="2"/><path d="M45 37l-9 24m14-24v23m5-23 10 24" fill="none" stroke="#7f785f" stroke-width="2"/>','Условный рисунок бронзовой китайской монеты в форме лопатки'),
 work:['В древнем Китае существовали бронзовые деньги, по форме напоминавшие небольшую лопатку. В коллекции музея хранится такой денежный знак IV века до нашей эры.','Источник: Национальный музей американской истории, каталог Смитсоновского института, «Spade Money, China, 400–340 BCE».'],
 steps:['Запиши сам факт одним-двумя предложениями и добавь название музея или книги. Не нужно придумывать, зачем монете дали именно такую форму.']},
 {number:1,sectionId:'state',prompt:'Составь словарик о бюджете: соедини стрелками четыре понятия с подходящими определениями.',items:[],illustration:e=>glossary(e,false),workedIllustration:e=>glossary(e,true),
 work:['Налоги — обязательные платежи, установленные законом. Доходы — поступления. Бюджет — план доходов и расходов. Расходы — траты.'],steps:['Отличай сам план от того, что по нему поступает и тратится.']}
 ]};
