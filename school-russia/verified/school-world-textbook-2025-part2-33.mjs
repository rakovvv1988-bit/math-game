function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
function sign(e,type,mark,label){let frame=type==='warn'?'<path d="M50 8 88 76H12z" fill="#faf8ef" stroke="#b75e49" stroke-width="5" stroke-linejoin="round"/>':type==='red'?'<circle cx="50" cy="45" r="34" fill="#faf8ef" stroke="#b75e49" stroke-width="5"/>':type==='blue'?'<circle cx="50" cy="45" r="35" fill="#4d87a8"/>':type==='green'?'<rect x="17" y="12" width="66" height="66" rx="4" fill="#608b70"/>':type==='panel'?'<rect x="17" y="12" width="66" height="66" rx="4" fill="#4d87a8"/>':type==='service'?'<rect x="20" y="8" width="60" height="72" rx="4" fill="#4d87a8"/><rect x="26" y="14" width="48" height="44" rx="3" fill="#f3f4e3"/>':'';
return img(e,frame+mark,label,100,86);}
function signs(e,type,set){return e('div',{style:figureGrid},...set.map(([label,mark,override])=>e('figure',{style:'margin:0;text-align:center'},sign(e,override||type,mark,label),e('figcaption',{},label))));}
const ink='#4c5752',white='#eff5eb',red='#b75e49';
function char(x,color=ink,y=59,sz=29){return '<text x="50" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="system-ui,sans-serif" font-weight="700" font-size="'+sz+'">'+x+'</text>';}
const bike='<g fill="none" stroke="#344653" stroke-width="2"><circle cx="36" cy="57" r="9"/><circle cx="65" cy="57" r="9"/><path d="m36 57 10-17 9 17H36m19 0 7-21h7m-23 4h11m-14-4h8"/></g>';
const walk='<circle cx="50" cy="38" r="4" fill="#344653"/><path d="M50 44l-5 12m3-8-10 7m10-7 10 5m-13 3-8 12m8-12 8 11" fill="none" stroke="#344653" stroke-width="4" stroke-linecap="round"/>';
const car='<path d="M37 52l5-11h16l5 11v9H37z" fill="#344653"/><path d="M42 49h16l-2-5H44z" fill="#eeefdc"/><path d="M39 62v5m22-5v5" stroke="#344653" stroke-width="3"/>';
const straight='<path d="M50 19 39 36h7v30h8V36h7z" fill="#eff5eb"/>';
const left='<path d="M27 45l13-10v7h16v7H40v6z" fill="#eff5eb"/>';
const right='<path d="M73 45 60 35v7H44v7h16v6z" fill="#eff5eb"/>';
const prescribed=[
['Конец велосипедной дорожки',bike.replace('#344653','#eff5eb')+'<path d="M23 67l53-47" stroke="#ce765b" stroke-width="5"/>'],
['Круговое движение','<path d="M40 23q20-10 33 9l-7 5m9 8q1 23-19 26l-3-7M41 69q-19-9-17-25h8" fill="none" stroke="#eff5eb" stroke-width="5"/><path d="M72 24l2 14-14-2zM63 63l-11 10-4-13zm-36-5-5-15 12 3z" fill="#eff5eb"/>'],
['Движение прямо или налево',straight+left],['Движение прямо или направо',straight+right],
['Движение направо или налево','<path d="M46 66V46h8v20z" fill="#eff5eb"/>'+left+right]];
const special=[
['Место стоянки легковых такси',char('ТАКСИ',white,33,12)+car],
['Жилая зона','<path d="M30 33h14l4 9H27zm34-9h9v39h-9z" fill="#eff5eb"/><g transform="translate(-1 4) scale(.8)">'+walk.replaceAll('#344653','#eff5eb')+'</g>'],
['Автомагистраль','<path d="M30 67 43 23h4l-3 44zm26 0-3-44h4l13 44M27 39h47v5H27z" fill="#eff5eb"/>','green'],
['Дорога с односторонним движением',straight],
['Полоса для маршрутных транспортных средств','<path d="M50 20 41 34h6v9h6v-9h6z" fill="#eff5eb"/><rect x="38" y="46" width="24" height="14" rx="2" fill="#eff5eb"/><path d="M41 49h17v6H41z" fill="#4d87a8"/><circle cx="43" cy="61" r="2" fill="#eff5eb"/><circle cx="57" cy="61" r="2" fill="#eff5eb"/>']];
const bed='<path d="M32 38v14m0-7h34v8m0-6V34m-31 6h25" stroke="#4c5752" stroke-width="3"/>';
const service=[
['Гостиница или мотель',bed],['Туалет',char('WC',ink,44,18)],
['Мойка автомобилей',car.replace('M37 52','M37 48')+'<path d="M33 28h34m-32 4-4 12m14-12-2 8m13-8 2 8m6-8 4 12" stroke="#52605a" stroke-width="2"/>'],
['Больница',bed+'<path d="M49 22h7v5h5v7h-5v5h-7v-5h-5v-7h5z" fill="#bc7059"/>'],
['Бассейн или пляж','<circle cx="51" cy="28" r="7" fill="#4c5752"/><path d="M32 43q4-6 10 0t10 0 10 0 9 0m-39 7q4-6 10 0t10 0 10 0 9 0" fill="none" stroke="#4c5752" stroke-width="2.5"/>'],
['Техническое обслуживание автомобилей',char('⚒',ink,48,25)],
['Телефон экстренной связи','<path d="M36 28q8-11 15-3l11 12q8 8-2 13l-6-4 1-5-10-10-5 1z" fill="#4c5752"/>'],
['Огнетушитель','<path d="M44 34h14v18H44zM48 30h6v4h-6m1-5h12l-4-5h-7z" fill="#ba6956"/>'],
['Пост дорожно-патрульной службы',char('ДПС',ink,46,16)]];
export const worldTextbook2025Part2Page33={subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:33,volume:'world-textbook-2',title:"Маленький справочник дорожных знаков",section:'Наша безопасность',lesson:null,partial:true,readingOnly:true,tasks:[],
 companionOf:{page:32,label:'К первой странице справочника'},
 reading:[{title:'Предписывающие знаки',paragraphs:['Они могут показывать, в каком направлении разрешено двигаться, и отмечать начало или конец отдельных режимов движения.'],illustration:e=>signs(e,'blue',prescribed)},
 {title:'Знаки особых предписаний',paragraphs:['Такие знаки вводят или отменяют особый порядок движения на участке дороги.'],illustration:e=>signs(e,'panel',special)},
 {title:'Знаки сервиса',paragraphs:['Они подсказывают, какие услуги или места можно найти рядом с дорогой.'],illustration:e=>signs(e,'service',service)}]};
