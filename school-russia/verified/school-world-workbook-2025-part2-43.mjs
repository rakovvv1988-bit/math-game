function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const rows=[
 ['Образование','Учитель государственной школы, воспитатель муниципального детского сада'],
 ['Здравоохранение','Врач и медсестра государственной больницы'],
 ['Содержание армии и полиции','Военнослужащий, полицейский'],
 ['Наука и культура','Сотрудник государственного музея, исследователь государственного института'],
 ['Охрана природы','Инспектор государственного заповедника, лесничий']
];
const fairy=[['Доходы','Налог с ярмарки — 50 звёзд; плата за переправу — 20 звёзд. Всего 70 звёзд.'],['Расходы','Школа — 25 звёзд; ремонт моста — 20; лекарня — 15; охрана леса — 10. Всего 70 звёзд.']];
export const worldWorkbook2025Part2Page43={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:43,title:'Государственный бюджет',lesson:14,lessonLabel:'§ 14. Государственный бюджет',section:'Чему учит экономика',first:2,tasks:[
 {number:2,prompt:'Укажи профессии людей, чья работа в государственных и муниципальных учреждениях может оплачиваться из бюджета. Представь таблицу классу и дополни её после обсуждения.',items:[],
 illustration:e=>table(e,['На что идут расходы','Профессии'],rows.map(([name])=>[name,'______']),'Расходы бюджета'),
 workedIllustration:e=>table(e,['На что идут расходы','Профессии'],rows,'Возможные примеры'),
 work:['Образование — учителя; здравоохранение — врачи и медсёстры; армия и полиция — военнослужащие и полицейские; наука и культура — исследователи и музейные работники; охрана природы — инспекторы заповедников.'],
 steps:['Не все люди одной профессии получают зарплату из бюджета. Речь об этих работниках в государственных и муниципальных учреждениях.']},
 {number:3,prompt:'Командой придумайте сказочную страну и составьте её бюджет. Сравните с предложениями других команд.',items:[],
 illustration:e=>e('div',{'aria-label':'Поле для бюджета сказочной страны',style:'min-height:8rem;border:1px dashed currentColor;border-radius:.5rem'}),
 workedIllustration:e=>table(e,['Часть бюджета','План Звёздолесья'],fairy,'Сказочный бюджет в звёздах'),
 work:['У Звёздолесья 70 звёзд дохода и столько же запланированных расходов. Страна может оплатить все четыре пункта плана.'],
 steps:['Назовите страну, выпишите источники доходов и на что уйдут деньги. Сложите суммы и сравните итоги.']}
 ]};
