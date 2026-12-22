function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const works=[
 ['Автомобильный завод','Машиностроение'],['Кондитерская фабрика','Пищевая промышленность'],['Угольная шахта','Добывающая промышленность'],['Электростанция','Электроэнергетика'],
 ['Сахарный завод','Пищевая промышленность'],['Мясокомбинат','Пищевая промышленность'],['Консервный завод','Пищевая промышленность'],['Ткацкая фабрика','Лёгкая промышленность'],['Металлургический завод','Металлургия'],['Завод бытовой химии','Химическая промышленность'],['Хлебозавод','Пищевая промышленность'],['Обувная фабрика','Лёгкая промышленность'],['Молочный комбинат','Пищевая промышленность']
];
const examples=[
 ['Пищевая промышленность','#47844d','Консервы и сахар','<path d="M17 29h29v39H17z" fill="#719250"/><ellipse cx="32" cy="29" rx="14" ry="5" fill="#b0ad75"/><path d="M53 39h24l10 11v22H54z" fill="#d2dfdb"/><path d="M57 55h25" stroke="#7189aa" stroke-width="4"/>'],
 ['Машиностроение','#307eaf','Трактор и мотоцикл','<path d="M13 57h35l-7-16h-9v-12H22v19H13z" fill="#749cac"/><circle cx="23" cy="58" r="10" fill="#4a5963"/><circle cx="43" cy="59" r="7" fill="#4a5963"/><g stroke="#667b80" stroke-width="3" fill="none"><circle cx="63" cy="57" r="8"/><circle cx="87" cy="57" r="8"/><path d="M62 57l10-16 7 16h-16m15 0 6-20h7"/></g>'],
 ['Лёгкая промышленность','#c54c88','Куртка, обувь и ткань','<path d="m18 25 13-9 13 9 10 17-11 5-6-12v25H24V35l-6 12-11-5z" fill="#83a86c"/><path d="M53 38h9l5 8 10 3v7H52z" fill="#af7079"/><rect x="49" y="61" width="40" height="11" rx="4" fill="#b4bdb4"/>'],
 ['Химическая промышленность','#d48744','Краска и стиральный порошок','<path d="M18 37h30v32H18z" fill="#869eb8"/><ellipse cx="33" cy="37" rx="15" ry="4" fill="#e2bc78"/><path d="M57 27h26v44H57z" fill="#d3ae70"/><path d="M60 34h18m-16 8h14" stroke="#ae695b" stroke-width="3"/>']
];
function painted(e,done){return e('div',{},
 e('div',{style:figureGrid},...examples.map(([name,color,alt,shape],i)=>e('figure',{style:'margin:0;text-align:center'},img(e,shape,alt),e('figcaption',{},e('span',{'aria-hidden':'true',style:'display:inline-block;width:.8em;height:.8em;border:1px solid currentColor;border-radius:50%;background:'+(done?color:'transparent')}),' '+(done?name:'Группа '+(i+1)))))),
 e('p',{},'Цвета: розовый — лёгкая промышленность; синий — машиностроение; зелёный — пищевая; оранжевый — химическая.'));
}
export const worldWorkbook2025Part2Page39={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:39,title:'Какая бывает промышленность',lesson:12,lessonLabel:'§ 12. Какая бывает промышленность',section:'Чему учит экономика',first:4,tasks:[
 {number:4,prompt:'Подчеркни только предприятия пищевой промышленности. Устно назови отрасли остальных предприятий.',items:works.map(([name])=>name),
 workedIllustration:e=>e('p',{},...works.flatMap(([n,d],i)=>[i?', ':'',d==='Пищевая промышленность'?e('u',{},n):n])),
 work:['Подчеркни: кондитерская фабрика, сахарный завод, мясокомбинат, консервный завод, хлебозавод и молочный комбинат.',
 'Остальные: автомобильный завод — машиностроение; угольная шахта — добыча; электростанция — электроэнергетика; ткацкая и обувная фабрики — лёгкая промышленность; металлургический завод — металлургия; завод бытовой химии — химическая промышленность.'],steps:['Отбирай те предприятия, которые выпускают продукты питания.']},
 {number:5,prompt:'Отметь каждую группу товаров цветом отрасли из легенды.',items:[],illustration:e=>painted(e,false),workedIllustration:e=>painted(e,true),
 work:['Консервы и сахар — зелёный. Трактор и мотоцикл — синий. Куртка, обувь и ткань — розовый. Краска и стиральный порошок — оранжевый.'],steps:['Определи, какая отрасль выпускает товары, и только потом выбирай цвет.']},
 {number:6,prompt:'Запиши несколько промышленных предприятий своего края.',items:[],work:['Примеры для Новосибирска: Новосибирская ГЭС вырабатывает электроэнергию; хлебообъединение «Восход» выпускает хлеб; шоколадная фабрика «Новосибирская» производит кондитерские изделия.'],steps:['Проверь название на сайте предприятия, региона или в краеведческом справочнике.']}
 ]};
