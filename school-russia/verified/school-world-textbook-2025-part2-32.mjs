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
const warn=[
['Дети','<g transform="translate(-8 9) scale(.9)">'+walk+'</g><g transform="translate(23 22) scale(.65)">'+walk+'</g>'],
['Светофорное регулирование','<path d="M42 29h16v38H42z" fill="#495450"/><circle cx="50" cy="37" r="4" fill="#d67057"/><circle cx="50" cy="48" r="4" fill="#e5ba62"/><circle cx="50" cy="59" r="4" fill="#80ac75"/>'],
['Тоннель','<path d="M30 67V58q20-38 40 0v9zm12 0h16V58q-8-15-16 0z" fill="#52605a" fill-rule="evenodd"/>'],
['Разводной мост','<path d="M28 65h18V53l18-18 4 5-15 19v6h18m-44 4q6-5 12 0t12 0 12 0h7" fill="none" stroke="#52605a" stroke-width="3"/>'],
['Падение камней','<path d="M44 69l22-27 13 27z" fill="#657365"/><g fill="#657365"><circle cx="42" cy="62" r="3"/><circle cx="37" cy="68" r="3"/><circle cx="48" cy="54" r="3"/><circle cx="56" cy="48" r="2"/></g>'],
['Железнодорожный переезд со шлагбаумом','<path d="M31 58h38m-38 8h38m-31-12v15m8-15v15m8-15v15m8-15v15" stroke="#4c5752" stroke-width="3"/>'],
['Железнодорожный переезд без шлагбаума','<path d="M31 60h36v7H31zm16-13h16v12H47zm-12 6h12v7H35z" fill="#536057"/><circle cx="39" cy="67" r="3"/><circle cx="59" cy="67" r="3"/><path d="M41 54q-4-7 1-13 2-4 5-5" fill="none" stroke="#536057" stroke-width="2"/>'],
['Неровная дорога','<path d="M27 68q11-14 21-4 10-13 24 4z" fill="#536057"/>'],
['Перегон скота','<path d="M31 51q9 7 29 1l8-5 3 7-5 9-6-1-2 8m-17-12-2 11m19-12H38l-4-7" fill="#536057" stroke="#536057" stroke-width="3"/>'],
['Опасный поворот', '<path d="M52 68V57q0-12-15-18" fill="none" stroke="#4e5e56" stroke-width="6"/>'],
['Опасный поворот', '<path d="M48 68V57q0-12 15-18" fill="none" stroke="#4e5e56" stroke-width="6"/>'],
['Опасные повороты','<path d="M40 69V52h17q5 0 5-12" fill="none" stroke="#4e5e56" stroke-width="6"/>'],
['Опасные повороты','<path d="M60 69V52H43q-5 0-5-12" fill="none" stroke="#4e5e56" stroke-width="6"/>']];
const stop='<circle cx="50" cy="45" r="31" fill="#4b88aa"/><path d="M29 24l42 42" stroke="#c36b56" stroke-width="4"/>';
const prohib=[
['Движение мотоциклов запрещено','<g transform="translate(0 -8)">'+bike+'</g><path d="M43 40h16l4 5H43z" fill="#344653"/>'],
['Движение на велосипедах запрещено','<g transform="translate(0 -8)">'+bike+'</g>'],
['Движение пешеходов запрещено','<g transform="translate(3 -13)">'+walk+'</g><path d="M26 21l48 48" stroke="#bb604d" stroke-width="4"/>'],
['Остановка запрещена',stop+'<path d="M27 67l46-46" stroke="#c36b56" stroke-width="4"/>'],
['Стоянка запрещена',stop]];
export const worldTextbook2025Part2Page32={subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:32,volume:'world-textbook-2',title:"Маленький справочник дорожных знаков",section:'Наша безопасность',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[{title:'Предупреждающие знаки',paragraphs:['Эти знаки заранее обращают внимание на опасность или особенность участка. Здесь 13 изображений, в том числе по два варианта для поворота и нескольких поворотов.'],illustration:e=>signs(e,'warn',warn)},
 {title:'Запрещающие знаки',paragraphs:['Они указывают, какие действия на участке ограничены. Остановка и стоянка обозначаются разными знаками.'],illustration:e=>signs(e,'red',prohib)}]};
