function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
function drawings(e,list,done,label){return e('div',{style:figureGrid,'aria-label':label},...list.map(([name,shape,alt],i)=>e('figure',{style:'margin:0;text-align:center'},img(e,shape,alt),e('figcaption',{},(i+1)+'. '+(done?name:'__________')))));}
const hints=[
 ['Петух','<path d="M67 63q12-43-23-44-31-5-33 22 21-13 30 13l9-4q-4-17-13-18 25-2 22 26z" fill="#426d65"/><path d="M34 31q31-3 31 33m-23-38q29 8 29 34" stroke="#8a6964" stroke-width="4" fill="none"/>','длинные разноцветные перья хвоста'],
 ['Корова','<path d="M19 19q-17 42 21 41l-3 8h26l-3-8q39 0 20-41 5 31-23 30H43q-24 0-24-30z" fill="#ae835f"/>','два расходящихся рога'],
 ['Козёл','<path d="M19 29h49l5-8 9 10-13 11-17-2-1 35-8-12-5-23-19-3z" fill="#baafa0"/><path d="m42 45 4 23m2-18 3 14" stroke="#756957" stroke-width="2"/>','нижняя челюсть с бородкой'],
 ['Свинья','<path d="M63 63q-35-9-33-29 1-16 18-13 16 6 1 20-11 7-14-2 0-6 7-7" fill="none" stroke="#c37d87" stroke-width="7" stroke-linecap="round"/>','хвост, закрученный колечком'],
 ['Пчела','<ellipse cx="51" cy="43" rx="19" ry="12" fill="#e4b75a"/><path d="M40 34v18m12-20v22m11-18v14" stroke="#6a5343" stroke-width="4"/><path d="m36 43-25-10m54 14 22 11" stroke="#6a5343" stroke-width="5"/>','полосатое брюшко с крыльями'],
 ['Утка','<path d="M15 54q17-15 39-22l13-12 11 17-11 15-49 10z" fill="#e6ac58"/><path d="M18 55q25 1 48-15" stroke="#ad714d" stroke-width="2" fill="none"/>','широкий плоский жёлтый клюв'],
 ['Рыба','<path d="M71 38h16v16H69L28 65V23z" fill="#819484"/><path d="m36 30 40 14m-39 9 37-6" stroke="#576f66" stroke-width="2"/>','плавник хвоста'],
 ['Гусь','<path d="M43 32q23-19 35 0l-2 26q-18 7-34-4l-23-3 6-13z" fill="#c57955"/><path d="M18 49q11 0 22-8" stroke="#db9b63" stroke-width="3"/>','клюв гуся']
];
const wrong=['В рассказе животноводство названо промышленностью.','Автор перечисляет млекопитающих, птиц, земноводных и насекомых.','Он считает наиболее разнообразными домашних насекомых.','Попугай говорит, что именно их содержат на фермах.','Карпа разводят в прудах.','В ульях на пасеке, по его словам, живут домашние птицы.'];
export const worldWorkbook2025Part2Page35={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:35,title:'Животноводство',lesson:11,lessonLabel:'§ 11. Животноводство',section:'Чему учит экономика',first:4,tasks:[
 {number:4,prompt:'Угадай животных по подсказкам пса Рыжика и подпиши восемь рисунков.',items:[],illustration:e=>drawings(e,hints,false,'Узнай животное по детали'),workedIllustration:e=>drawings(e,hints,true,'Ответы к восьми рисункам'),
 work:['1. Петух. 2. Корова. 3. Козёл. 4. Свинья. 5. Пчела. 6. Утка. 7. Рыба. 8. Гусь.'],steps:['Отметь характерную деталь: у козла бородка, у свиньи закрученный хвост, у рыбы плавник.']},
 {number:5,prompt:'Найди ошибки в рассказе Попугая. Зачеркни неверные слова и замени их правильными; верные сведения оставь.',items:wrong,
 work:['Промышленность → сельское хозяйство. Земноводные → рыбы.','Среди домашних животных особенно много разных млекопитающих и птиц; именно их содержат на фермах.','Карпа действительно разводят в прудах. В ульях живут медоносные пчёлы, а не птицы.'],
 steps:['Исправляй только неверную часть. Фразу про карпа менять не надо.']}
 ]};
