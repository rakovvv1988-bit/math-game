function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const branch='<path d="M50 72V24m0 29-20-10m20 1 17-11m-17 28 20-10" fill="none" stroke="#688d57" stroke-width="3"/><path d="M46 49q-18-24-24-11 0 11 24 11zm7 0q13-20 23-19-1 13-23 19zm-4 14q-15-17-24-13 9 14 24 13zm5 2q20-22 26-15-2 12-26 15" fill="#6ba35c"/>';
function spike(c,long){return '<path d="M49 73 54 18" fill="none" stroke="#997a4b" stroke-width="3"/>'+[25,32,39,46,53].map((y,i)=>'<ellipse cx="'+(i%2?54:51)+'" cy="'+y+'" rx="'+(long?3:5)+'" ry="6" fill="'+c+'" transform="rotate('+(i%2?-26:26)+' 53 '+y+')"/><path d="m53 '+y+' '+(i%2?'12':'-9')+' -'+(long?15:7)+'" stroke="#b48b53" stroke-width="1"/>').join('');}
const plants=[
 ['Люцерна',branch+'<g fill="#8160a7"><circle cx="48" cy="21" r="5"/><circle cx="55" cy="16" r="5"/><circle cx="60" cy="22" r="4"/><circle cx="56" cy="28" r="4"/></g>','зелёные листочки по три и кисть фиолетовых цветков'],
 ['Лён',branch+'<path d="M50 34 31 22m20 5 17-8" stroke="#6e9467" fill="none"/><g fill="#719bcf"><circle cx="30" cy="20" r="7"/><circle cx="51" cy="14" r="8"/><circle cx="69" cy="20" r="7"/></g><g fill="#e8cb6f"><circle cx="30" cy="20" r="2"/><circle cx="51" cy="14" r="2"/><circle cx="69" cy="20" r="2"/></g>','тонкие стебли с голубыми цветками'],
 ['Кормовая свёкла','<path d="M31 38q18-17 41 2-1 17-20 36-19-5-21-38z" fill="#d2c49a" stroke="#9e8b6a"/><path d="M50 38Q24 16 33 12q14 6 18 25-2-31 13-28 1 14-9 30 14-28 27-16-9 16-27 21" fill="#7ea65e"/>','крупный корнеплод со светло-зелёной ботвой'],
 ['Пшеница',spike('#d5a255',false),'золотой плотный колос'],
 ['Хлопчатник',branch+'<path d="m48 41-15-16 20 7 11-12-5 24z" fill="#aa744d"/><g fill="#fffdf3" stroke="#c6bc9d"><circle cx="42" cy="28" r="8"/><circle cx="51" cy="21" r="9"/><circle cx="59" cy="28" r="8"/></g>','пушистое белое волокно в раскрытой коробочке'],
 ['Рожь',spike('#bfa47b',true),'длинный узкий колос с остями']
];
const more=[
 ['Овощные культуры','Огурец','<path d="M21 58q21-24 47-31 10-1 12 6 2 18-40 34-17 7-19-9" fill="#6d9a51" stroke="#45774c" stroke-width="2"/><path d="M63 37q12-21 24-19M27 58l37-21" fill="none" stroke="#b1c184" stroke-width="2"/>'],
 ['Плодовые культуры','Груша','<path d="M53 28q-8 7-11 17-17 12-12 25 6 16 24 13 21-4 21-18-1-8-12-19-1-16-10-18" fill="#dcc66b" stroke="#9a9654" stroke-width="2"/><path d="M52 31q2-15 12-19m-5 7q11-10 21-6-4 12-22 7" fill="#79a25f" stroke="#688352" stroke-width="2"/>'],
 ['Декоративные растения','Роза','<path d="M51 74V38m0 22-18-7m18 13 18-10" fill="none" stroke="#628c54" stroke-width="3"/><path d="M49 62q-10-19-18-9 4 12 18 9zm7 3q13-18 20-12-5 12-20 12" fill="#639761"/><path d="M29 36q-9-17 13-18 9-11 23-1 18 3 12 18-2 14-24 17-18-3-24-16" fill="#cf6888"/><path d="M40 23q18 5 21 14m-11-11q-5 7 9 8m-23 0q6 12 32 6" fill="none" stroke="#a65273" stroke-width="2"/>']
];
function cutouts(e,done){return e('div',{},
 e('div',{style:figureGrid},...plants.map(([name,shape,alt])=>e('figure',{style:'margin:0;text-align:center'},
 done?img(e,shape,alt):e('div',{style:'min-height:77px;border:1px dashed currentColor;border-radius:.45rem','aria-label':'Окошко для культуры: '+name}),e('figcaption',{},name)))),
 ...(done?[]:[e('p',{},'Карточки для окошек'),e('div',{style:figureGrid},...[3,1,5,0,4,2].map(n=>img(e,plants[n][1],plants[n][2])))]));}
function groups(e,done){return e('div',{style:figureGrid},...more.map(([name,example,shape],i)=>
 e('figure',{style:'margin:0;text-align:center'},img(e,shape,example),e('figcaption',{},(i+1)+'. '+(done?name:'__________')))));}
export const worldWorkbook2025Part2Page32={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:32,title:'Растениеводство',lesson:10,lessonLabel:'§ 10. Растениеводство',section:'Чему учит экономика',first:5,
 continuationOf:{page:31,label:'К заданию №4 на стр. 31'},
 introParagraphs:['Продолжение задания №4: впиши примеры культур из учебника в три столбца.'],
 introIllustration:e=>table(e,['Зерновые культуры','Кормовые культуры','Прядильные культуры'],[['______','______','______']],'Разнообразие культурных растений'),
 tasks:[
 {number:5,prompt:'Подбери рисунок из приложения к каждому окошку. Попроси соседа по парте проверить соответствия, затем наклей рисунки в тетрадь.',items:[],illustration:e=>cutouts(e,false),workedIllustration:e=>cutouts(e,true),work:['Слева направо: люцерна, лён, кормовая свёкла, пшеница, хлопчатник, рожь.'],steps:['Отличай лён с голубыми цветками от люцерны с фиолетовой кистью. У хлопчатника белое волокно, у свёклы хорошо виден корнеплод.']},
 {number:6,prompt:'По трём рисункам вспомни и назови ещё три группы культурных растений.',items:[],illustration:e=>groups(e,false),workedIllustration:e=>groups(e,true),work:['1. Огурец — овощная культура. 2. Груша — плодовая культура. 3. Роза — декоративное растение.'],steps:['Назови не только то, что нарисовано, но и группу, к которой относится растение.']}
 ]};
