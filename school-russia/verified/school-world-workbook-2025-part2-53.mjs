function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const maps=[
 {town:'Владимир',labels:['Золотые ворота','Троицкая церковь / Музей хрусталя','Смотровая площадка «Старый Владимир»','Соборная площадь','Парк имени Пушкина','Успенский собор','Дмитриевский собор','Музейный комплекс «Палаты»','Памятник Андрею Рублёву','Памятник в честь 850-летия основания','Парк «Липки»','Памятник князю Владимиру и святителю Фёдору'],
 pins:[[74,56],[39,65],[48,108],[198,62],[146,105],[198,138],[266,112],[247,144],[177,84],[212,82],[227,106],[155,132]],
 water:'<path d="M0 192q117-22 212-5t108-5v28H0z" fill="#8fbac9"/><text x="236" y="201">Клязьма</text>',
 street:'<path d="M0 48 73 46l51 10 69 25 127-9m-320 98 87-10 115 18 118-10m-232-156 39 61-16 45-42 61m111-179-9 33 31 44 14 84m74-168-28 86 43 73" fill="none" stroke="#fff9e0" stroke-width="6"/><path d="M74 56Q127 61 198 62l0 76 63-26" fill="none" stroke="#c27b68" stroke-dasharray="4 3" stroke-width="3"/>'},
 {town:'Ярославль',labels:['Театр имени Ф. Г. Волкова','Памятник Ф. Г. Волкову','Церковь Ильи Пророка','Памятник Ярославу Мудрому','Богоявленская площадь','Спасо-Преображенский монастырь','Памятник Святой Троице','Место основания города','Городской парк культуры и отдыха'],
 pins:[[112,41],[91,49],[216,49],[143,101],[146,121],[154,147],[250,111],[271,132],[227,174]],
 water:'<path d="M274 0h46v210h-42q19-59 5-110zM0 171q64 13 136-9 43 16 132-22l13 22q-112 29-134 24L0 210z" fill="#8fbac9"/><text x="286" y="65">Волга</text><text x="28" y="194">Которосль</text>',
 street:'<path d="M0 40 104 44l134 32 41 45M0 106l127 21 153-40m-246-87 30 68 64 42 7 70M159 0l-20 39-22 58-92 83m216-180-34 79 29 66" fill="none" stroke="#fff9e0" stroke-width="6"/><path d="M111 42l105 7-73 52 11 46" fill="none" stroke="#c27b68" stroke-dasharray="4 3" stroke-width="3"/>'}
];
function plan(e,m){const marks=m.pins.map(([x,y],i)=>'<g transform="translate('+x+' '+y+')"><circle r="8" fill="#4a7882"/><text y="3" text-anchor="middle" fill="#fff" font-size="9">'+(i+1)+'</text></g>').join('');
 const svg='<g font-family="system-ui,sans-serif" font-size="10" fill="#335b67"><rect x="3" y="4" width="314" height="204" rx="8" fill="#e1c4ad"/><path d="M120 97h110v58H120z" fill="#a8bd87"/>'+m.water+m.street+marks+'</g>';
 return e('figure',{style:'margin:0'},img(e,svg,'Схематический план центра: '+m.town,320,210),e('figcaption',{},'Номера на плане'),e('ol',{style:'columns:2'},...m.labels.map(x=>e('li',{},x))));}
export const worldWorkbook2025Part2Page53={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:53,title:'Золотое кольцо России',lesson:17,lessonLabel:'§ 17. Золотое кольцо России',section:'Путешествие по городам и странам',readingOnly:true,tasks:[],
 continuationOf:{page:52,label:'К заданию №4 на стр. 52'},
 reading:maps.map(m=>({title:'План города: '+m.town,paragraphs:['Учебный план для воображаемой экскурсии, не в масштабе. Штриховая линия показывает один возможный маршрут.'],
 illustration:e=>plan(e,m)}))};
