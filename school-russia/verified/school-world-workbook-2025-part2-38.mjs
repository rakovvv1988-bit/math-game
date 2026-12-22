function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const shapes={
 mine:['Добывающая','Качалка на нефтепромысле','<path d="M22 73h56m-43 0 11-43 13 43m-9-39 27 9m-29-8-28-7-10 15m65 0 5 26" fill="none" stroke="#636c72" stroke-width="5"/><circle cx="47" cy="32" r="5" fill="#bb7757"/><path d="M0 73h100v12H0z" fill="#b5ac89"/>'],
 metal:['Металлургия','Цех с ковшом раскалённого металла','<path d="M14 24h72m-37 0v12m-18 4h35l-5 25H39z" fill="#7e6a65" stroke="#635a58" stroke-width="3"/><path d="m61 55 18 13m-4-10 8 9m-12 1 11 5" stroke="#da9651" stroke-width="4"/><path d="M8 75h85" stroke="#ab8065" stroke-width="5"/>'],
 energy:['Электроэнергетика','Здание станции у воды и линия электропередачи','<path d="M0 62h100v23H0z" fill="#79b4bf"/><path d="M12 38h45v25H12z" fill="#a8a195"/><path d="M65 64 74 25h5l11 39m-20-20h15m-17 8h19m-24-14h28" fill="none" stroke="#687681" stroke-width="3"/>'],
 eng:['Машиностроение','Конвейер сборки автомобилей','<path d="M13 47h9l12-16h32l14 16h8v13H13z" fill="#789aaa" stroke="#536779" stroke-width="2.5"/><circle cx="31" cy="62" r="7" fill="#414c56"/><circle cx="72" cy="62" r="7" fill="#414c56"/><path d="M11 72h78m-73 7h68" stroke="#b28568" stroke-width="3"/>'],
 elect:['Электронная','Рабочее место сборки электронных плат','<rect x="14" y="23" width="72" height="48" rx="6" fill="#6ba07d"/><path d="M21 35h24v10m-22 16h21v-9m14-13h21m-20 13h20m-27 4v11" stroke="#e1c277" stroke-width="2.5" fill="none"/><rect x="43" y="36" width="19" height="20" rx="3" fill="#4a5863"/>'],
 chem:['Химическая','Флаконы бытовой химии','<path d="M19 48h23v27H19zm7-15h9v16h-9zm23-4h18l7 14v32H46V43zm28 20h15v26H77z" fill="#a9b5b2"/><path d="M53 28v-8h14v8m-43 28h13m16-12h13m17 14h6" stroke="#be8560" stroke-width="3"/>'],
 light:['Лёгкая','Швейная машина и рулон ткани','<path d="M16 65h70v9H16zm14-1V26h14v13h19l5-12h12v36H30z" fill="#957b98"/><path d="M38 52h18v7H38z" fill="#f1ca7e"/><path d="M49 40v10" stroke="#5d5462" stroke-width="3"/>'],
 food:['Пищевая','Банка, бутылка и коробка пищевых продуктов','<path d="M19 44h19v30H19zm30-17h11v12l6 8v27H43V46l6-8zm26 12h17v35H75z" fill="#bb8c65"/><path d="M20 49h17m8 12h20m11-10h15" stroke="#ede2a9" stroke-width="4"/>']
};
function industries(e,keys,done){return e('div',{style:figureGrid},...keys.map(k=>{
 const [word,alt,shape]=shapes[k];return e('figure',{style:'margin:0;text-align:center'},img(e,shape,alt),
 e('figcaption',{},e('span',{'aria-label':done?word:'Первая буква '+word[0]+', всего '+word.length+' клеток',style:'display:inline-flex;flex-wrap:wrap;justify-content:center'},...Array.from(word,(ch,i)=>e('span',{'aria-hidden':'true',style:'display:grid;place-items:center;min-width:1.04em;height:1.25em;border:1px solid currentColor;font-size:.85em'},done||!i?ch.toUpperCase():' '))),
 ...(['mine','elect','chem','light','food'].includes(k)?[e('div',{},'промышленность')]:[])));}));}
export const worldWorkbook2025Part2Page38={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:38,title:'Какая бывает промышленность',lesson:12,lessonLabel:'§ 12. Какая бывает промышленность',section:'Чему учит экономика',first:3,
 continuationOf:{page:37,label:'К заданию №2 на стр. 37'},
 introParagraphs:['Продолжение задания №2: назови пять отраслей по рисункам и запиши названия в клетки.'],
 introIllustration:e=>industries(e,['eng','elect','chem','light','food'],false),
 tasks:[{number:3,prompt:'С помощью учебника запиши полные названия трёх видов электростанций.',items:['ГЭС — ______','ТЭС — ______','АЭС — ______'],
 work:['ГЭС — гидроэлектростанция. ТЭС — тепловая электростанция. АЭС — атомная электростанция.'],
 steps:['ГЭС использует движение воды. На ТЭС электричество получают с помощью тепла, на АЭС источник тепла — ядерное топливо.']}]};
