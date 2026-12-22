function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const riddles=[
 ['а','Город назван в честь Сергия Радонежского; в нём Троице-Сергиева лавра.','СЕРГИЕВ ПОСАД'],
 ['б','Улицы расходятся веером от центра со старинными Торговыми рядами.','КОСТРОМА'],
 ['в','Самый крупный город этого маршрута называют родиной русского театра.','ЯРОСЛАВЛЬ'],
 ['г','Город-музей со старинными церквями и Музеем деревянного зодчества.','СУЗДАЛЬ']
];
const pairs=[['Плёс','Исаак Левитан'],['Сергиев Посад','Сергий Радонежский'],['Ярославль','Ярослав Мудрый']];
function grid(e,done){return e('div',{},...riddles.map(([letter,clue,answer])=>e('div',{style:'margin:.4rem 0'},
 e('p',{style:'margin:.15rem 0'},letter+') '+clue),e('div',{style:'display:flex;flex-wrap:wrap;gap:.45rem','aria-label':done?answer:answer.split(' ').map(w=>w.length).join(' и ')+' клеток'},
 ...answer.split(' ').map(w=>e('span',{style:'display:inline-flex'},...Array.from(w,ch=>e('span',{'aria-hidden':'true',style:'display:grid;place-items:center;min-width:1.35em;height:1.35em;border:1px solid currentColor'},done?ch:' '))))))));}
function connection(e,done){return done?table(e,['Город','Связанное имя'],pairs,'Города и люди'):
 e('div',{style:figureGrid},e('ul',{'aria-label':'Города'},...pairs.map(([x])=>e('li',{},x))),e('ul',{'aria-label':'Имена'},...[2,0,1].map(i=>e('li',{},pairs[i][1]))));}
export const worldWorkbook2025Part2Page54={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:54,title:'Золотое кольцо России',lesson:17,lessonLabel:'§ 17. Золотое кольцо России',section:'Путешествие по городам и странам',first:5,tasks:[
 {number:5,prompt:'Узнай четыре города Золотого кольца по описаниям и впиши названия в клетки.',items:[],illustration:e=>grid(e,false),workedIllustration:e=>grid(e,true),
 work:['а) Сергиев Посад. б) Кострома. в) Ярославль. г) Суздаль.'],steps:['Отметь самый надёжный признак в описании: монастырь, торговые ряды, театр или музей. Проверь число букв.']},
 {number:6,prompt:'Соотнеси города с людьми, чьи имена с ними связаны.',items:[],illustration:e=>connection(e,false),workedIllustration:e=>connection(e,true),
 work:['Плёс — Исаак Левитан; Сергиев Посад — Сергий Радонежский; Ярославль — Ярослав Мудрый.'],
 steps:['Связь бывает разной: имя основателя, имя святого или место, где художник жил и работал. Город Плёс не назван в честь Левитана.']}
 ]};
