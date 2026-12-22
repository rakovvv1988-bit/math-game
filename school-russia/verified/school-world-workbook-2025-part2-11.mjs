// Pleshakov, workbook 2025, part 2 p.11.
const places=[
 {id:'balcony',n:'Балкон',mark:true,x:80,y:56},
 {id:'power',n:'Трансформаторная будка',mark:true,x:213,y:85},
 {id:'slabs',n:'Плиты на стройке',mark:true,x:307,y:47},
 {id:'digger',n:'Работающий экскаватор',mark:true,x:435,y:67},
 {id:'dogs',n:'Незнакомые собаки',mark:true,x:528,y:163},
 {id:'open',n:'Открытый люк',mark:true,x:280,y:202},
 {id:'roof',n:'Крыша дома',mark:true,x:410,y:255},
 {id:'traffic',n:'Дорога с транспортом',mark:true,x:513,y:386},
 {id:'bin',n:'Урна у подъезда',mark:false,x:47,y:260},
 {id:'bench',n:'Скамейка и взрослый с кошкой',mark:false,x:167,y:203},
 {id:'play',n:'Площадка для игр',mark:false,x:140,y:291},
 {id:'closed',n:'Закрытый люк на дорожке',mark:false,x:286,y:303},
 {id:'kiosk',n:'Киоск',mark:false,x:340,y:327},
 {id:'zebra',n:'Пешеходный переход',mark:false,x:326,y:370}
];
function city(e,solved){
 const house=(x,y,w,h,body,roof)=>'<g transform="translate('+x+','+y+')"><rect x="1" y="12" width="'+w+'" height="'+h+'" rx="2" fill="'+body+'"/><path d="M-5 14 12 0h'+(w-22)+'l17 14z" fill="'+roof+'"/>'+
  Array.from({length:Math.floor(w/25)},(_,i)=>'<path d="M'+(10+i*25)+' 27h13v17h-13z" fill="#9ad0df"/>').join('')+'</g>';
 const scene=
  '<rect width="570" height="410" rx="18" fill="#dff1d9"/><path d="M0 341h570v69H0z" fill="#6d8190"/><path d="M291 0h37v343h-37zM0 223h306v39H0z" fill="#ece3ce"/>'+
  [0,1,2,3,4].map(i=>'<path d="M303 '+(347+i*12)+'h42v6h-42z" fill="#fdfcf8"/>').join('')+
  house(23,33,90,178,'#e6a78e','#b86a63')+'<path d="M72 87h30v14H72z" fill="#875c6a"/><path d="M76 90h22m-19 0v10m7-10v10m8-10v10" stroke="#f7decf" stroke-width="1.6"/>'+
  house(183,109,62,47,'#d7c272','#7a7b65')+'<path d="M207 127l-8 12h8l-3 9 10-13h-7l4-8z" fill="#3c545a"/>'+
  '<path d="M314 88h217" stroke="#af9270" stroke-width="7" stroke-dasharray="8 3"/><g fill="#c1c7ce" stroke="#687786" stroke-width="2"><path d="M327 51l46-15 9 22-46 15zM325 64l47-10 5 18-47 10z"/></g>'+
  '<path d="M419 83h45v-18h-19v-12h-14v19h-12z" fill="#dc9957" stroke="#98684d" stroke-width="2"/><path d="M431 56l-26-21-26 20m1 0-5 9h15" stroke="#98684d" stroke-width="4" fill="none"/>'+
  '<path d="M510 130l16 5 9-9 12 5-6 10-12 5v9h-5v-10h-13l-6-10-5 3" fill="#9b735c"/><ellipse cx="311" cy="204" rx="13" ry="6" fill="#566876"/>'+
  '<ellipse cx="307" cy="284" rx="12" ry="5" fill="#8a979a" stroke="#566876"/><path d="M89 207h47m-40 0v9m34-9v9" stroke="#80694f" stroke-width="4"/><path d="M75 310h75m-58 0 15-38 17 38m-27-13h21" fill="none" stroke="#679996" stroke-width="4"/>'+
  '<path d="M28 247h14l-2 14h-10z" fill="#6a8b99"/>'+house(365,270,99,66,'#bb938e','#776580')+house(332,301,29,25,'#f1bc8c','#9e596c')+
  '<path d="M415 376h57l8 14h-73l3-14 8-7h29zM102 357h39l9 15H89z" fill="#e1ae61"/>'+
  '<g fill="#465666"><circle cx="418" cy="393" r="4"/><circle cx="467" cy="393" r="4"/><circle cx="98" cy="375" r="4"/><circle cx="138" cy="375" r="4"/></g>';
 const dots=places.map((p,i)=>'<g transform="translate('+p.x+' '+p.y+')"><circle r="10" fill="'+(solved&&p.mark?'#bc3f4a':'#fffdf9')+'" stroke="#4c5d6e" stroke-width="1.3"/><text y="3.9" text-anchor="middle" fill="'+(solved&&p.mark?'#fff':'#293a53')+'" font-family="system-ui,sans-serif" font-weight="650" font-size="9.5">'+(i+1)+'</text></g>').join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="570" height="410" viewBox="0 0 570 410">'+scene+dots+'</svg>';
 return e('figure',{style:'margin:0;max-width:570px'},
  e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:'Двор, дома, стройка и дорога. На схеме четырнадцать пронумерованных кружков.',width:'570',height:'410',style:'display:block;max-width:100%;height:auto'}),
  e('figcaption',{},'Метки на схеме:'),
  e('ol',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:.15rem .5rem;margin:.25rem 0'},...places.map(p=>e('li',{},p.n+(solved&&p.mark?' — отмечено красным':'')))));
}
export const worldWorkbook2025Part2Page11={
 subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:11,title:'Опасные места',lesson:4,lessonLabel:'§ 4. Опасные места',section:'Наша безопасность',first:1,
 tasks:[
  {number:1,prompt:'Обсудите и запишите примеры опасных мест дома, во дворе и по соседству.',items:['а) Квартира и дом.','б) Двор.','в) Ближайшие окрестности.'],
   work:['а) Открытое окно, балкон или незнакомый технический этаж.','б) Парковка, стройплощадка, открытый люк или электроподстанция.','в) Оживлённая дорога, железнодорожные пути или обледенелый участок.'],
   steps:['Приведи свои примеры. Для каждого назови конкретную причину: например, рядом с машиной водитель может не увидеть ребёнка.']},
  {number:2,prompt:'Рассмотри двор на рисунке. Отметь красным кружки у опасных мест. Сравните отметки в классе и объясните выбор.',items:[],
   illustration:e=>city(e,false),workedIllustration:e=>city(e,true),
   work:['На образце красным отмечены балкон, трансформаторная будка, плиты и экскаватор на стройке, незнакомые собаки, открытый люк, крыша и проезжая часть.'],
   steps:['Не подходи к открытому люку, стройке и электрическому оборудованию. На открытом балконе и на крыше можно упасть.',
    'Белый кружок на образце не значит «всегда безопасно»: у закрытого люка и на переходе тоже нужно быть внимательным. Задание предлагает обсудить такие случаи.']}
 ]};
