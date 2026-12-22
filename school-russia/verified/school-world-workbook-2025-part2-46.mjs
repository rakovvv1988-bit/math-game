function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const spending=[['Книга','600 ₽'],['Материалы для рисования','450 ₽'],['Билет в музей','350 ₽'],['В копилку','600 ₽']];
export const worldWorkbook2025Part2Page46={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:46,title:'Семейный бюджет',lesson:15,lessonLabel:'§ 15. Семейный бюджет',section:'Чему учит экономика',first:5,tasks:[
 {number:5,prompt:'Сверься с учебником и заполни пропуски в четырёх правилах безопасной покупки.',items:[
 '1. Во время выбора товара или оплаты не оставляй без ______ свои вещи.',
 '2. В толпе не доставай кошелёк без необходимости и не пересчитывай деньги ______.',
 '3. При оплате картой не называй вслух ______.',
 '4. В интернете покупай только вместе с ______. Поддельный сайт может выглядеть ______. Сначала взрослый проверяет подлинность ______.'
 ],
 work:['1. Без присмотра. 2. У всех на виду. 3. ПИН-код. 4. Со взрослым; как настоящий; сайта.'],
 steps:['Никому не сообщай ПИН-код или коды подтверждения. Не переходи по незнакомой ссылке, чтобы оплатить товар: покажи её взрослому.']},
 {number:6,prompt:'Представь, что тебе подарили деньги на день рождения. Запиши сумму и составь план покупок или накоплений.',items:['Сумма подарка: ______','План расходов: ______'],
 workedIllustration:e=>table(e,['На что запланировано','Сумма'],spending,'Учебный пример: подарок 2 000 ₽'),
 work:['На покупки 600 + 450 + 350 = 1 400 ₽. Остаётся 2 000 − 1 400 = 600 ₽, которые можно отложить.'],steps:['Начни с суммы подарка. Сложи покупки и проверь, что они не дороже этой суммы. Суммы можно взять вымышленные.']}
 ]};
