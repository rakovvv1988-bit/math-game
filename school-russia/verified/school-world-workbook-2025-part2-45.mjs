function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const month=[['Поступления','Две зарплаты: 55 000 ₽ и 40 000 ₽','95 000 ₽'],['Траты','Еда — 28 000 ₽; жильё и счета — 16 000 ₽; транспорт — 6 000 ₽; одежда, школа и досуг — 20 000 ₽','70 000 ₽'],['Остаток','95 000 ₽ − 70 000 ₽','25 000 ₽']];
const proverbs=[
 ['Деньги счётом крепки','Учёт помогает понять, сколько денег осталось.'],
 ['Нелегко деньги нажить, а легко прожить','Заработать трудно, а потратить можно быстро.'],
 ['Денежка без ног, а весь свет обойдёт','Деньги переходят от одного человека к другому при покупках.'],
 ['Уговор дороже денег','Обещания важно выполнять, а договорённостями нельзя пренебрегать.'],
 ['Кто до денег охоч, тот не спит и ночь','Если думать только о деньгах, можно потерять покой.'],
 ['Береги денежку на чёрный день','Небольшой запас пригодится, когда появятся непредвиденные траты.']
];
export const worldWorkbook2025Part2Page45={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:45,title:'Семейный бюджет',lesson:15,lessonLabel:'§ 15. Семейный бюджет',section:'Чему учит экономика',first:3,tasks:[
 {number:3,prompt:'Составьте в команде бюджет для семьи Серёжи и Нади. Сравните его с предложениями других команд.',items:[],
 illustration:e=>e('div',{'aria-label':'Поле для семейного бюджета',style:'min-height:8rem;border:1px dashed currentColor;border-radius:.5rem'}),
 workedIllustration:e=>table(e,['Раздел','Статьи','Сумма'],month,'Вымышленный пример на месяц'),
 work:['Доходы — 95 000 ₽. Расходы — 70 000 ₽. Остаётся 25 000 ₽. Суммы условные, реальные семейные доходы не нужны.'],
 steps:['Сложите поступления и траты отдельно. Вычтите расходы из доходов и проверьте, укладывается ли план в имеющиеся деньги.']},
 {number:4,prompt:'Объясни устно смысл шести пословиц о деньгах. Подчеркни те, которые кажутся особенно важными. Подбери ещё одну или две народные пословицы.',items:proverbs.map(([p])=>p),
 workedIllustration:e=>table(e,['Пословица','Что она значит'],proverbs,'Как понять пословицы'),
 work:['Пример выбора: «Деньги счётом крепки» и «Береги денежку на чёрный день» — одна об учёте, другая о запасе.','Другие пословицы: «Копейка рубль бережёт» и «Не имей сто рублей, а имей сто друзей».'],
 steps:['Скажи своими словами, чему учит пословица. Объясни, почему выбрал именно эту.']}
 ]};
