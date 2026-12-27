import {renderWorkbookIllustration as drawGeometry} from './independent-plates-geometry.mjs?v=20261228-geometry1';
import {renderWorkbookIllustration as drawBranches} from './independent-plates-p3-branches.mjs?v=20261228-branches1';
// Original supplementary diagrams for the geometry exercises; never imply original layout.
const cases=new Map([["peterson-ref2025-workbook-3-017-1-3","9e7acb7f"],["peterson-ref2025-workbook-3-019-1-3","85a28ab0"],["peterson-ref2025-workbook-3-020-2-3","80e0ab07"],["peterson-ref2025-workbook-3-024-1b","7875234"],["peterson-ref2025-workbook-3-031-1-4-star","42ecbc6c"],["peterson-ref2025-workbook-3-032-3","bcad6d4e"],["peterson-ref2025-workbook-3-044-3","7996668c"],["peterson-ref2025-workbook-3-057-19","b8977e7f"],["peterson-ref2025-workbook-3-057-20","e0bbc058"],["peterson-ref2025-workbook-3-058-21","14f09390"]]);
function fingerprint(text){let h=2166136261;for(const c of text){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return (h>>>0).toString(16)}
export function renderWorkbookIllustration(card,{E,revealed=false}={}){
 if(!cases.has(card?.id))return drawBranches(card,{E,revealed})??drawGeometry(card,{E,revealed});if(!Array.isArray(card.steps)||typeof E!=='function')return null;
 const sum=fingerprint(JSON.stringify([card.prompt_summary,card.answer,card.steps.map(s=>s?.action)]));
 if(cases.get(card.id)!==sum)return null;
 const key=card.id.slice('peterson-ref2025-workbook-3-'.length),doc=typeof document==='undefined'?null:document;
 if(!doc?.createElementNS)return null;
 const ns='http://www.w3.org/2000/svg', ink='#244257', edge='#386879',sea='#d5eff0',sun='#ffe4a3',white='#fffdf9';
 const node=(name,attrs,children=[])=>{const el=doc.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));for(const c of children)el.append(c);return el};
 const svg=node('svg',{viewBox:'0 0 360 160',preserveAspectRatio:'xMidYMid meet',style:'display:block;width:100%;height:auto;max-width:460px;margin:auto;background:#fffdf9;border-radius:10px',role:'img','aria-label':'Наглядная схема к заданию '+card.exercise});
 const add=(name,props)=>{svg.append(node(name,props))};
 const label=(x,y,t,size=13,align='middle')=>svg.append(node('text',{x,y,fill:ink,'text-anchor':align,'font-family':'system-ui,sans-serif','font-weight':600,'font-size':size},[String(t)]));
 const rect=(x,y,w,h,fill=sea)=>add('rect',{x,y,width:w,height:h,fill,stroke:edge,'stroke-width':1.6});
 const line=(x1,y1,x2,y2)=>add('line',{x1,y1,x2,y2,stroke:edge,'stroke-width':1});
 const poly=(points,fill)=>add('polygon',{points,fill,stroke:edge,'stroke-width':1.6,'stroke-linejoin':'round'});
 const grid=(x,y,w,h,n,m)=>{for(let i=1;i<n;i++)line(x+w*i/n,y,x+w*i/n,y+h);for(let i=1;i<m;i++)line(x,y+h*i/m,x+w,y+h*i/m)};
 const prism=(x,y,w,h,d)=>{rect(x,y,w,h);poly([[x,y],[x+d,y-d],[x+w+d,y-d],[x+w,y]].map(a=>a.join(',')).join(' '),'#f4dea0');poly([[x+w,y],[x+w+d,y-d],[x+w+d,y+h-d],[x+w,y+h]].map(a=>a.join(',')).join(' '),'#abd7d9')};
 let cap='';
 switch(key){
 case '017-1-3':{
 const items=[['а','7 м','сторона','49 м² · 28 м'],['б','8 дм','периметр','2 дм · 4 дм²'],['в','9 см','S = 36 см²','4 см · 26 см'],['г','3 м','P = 18 м','6 м · 18 м²']];
 items.forEach(([n,val,note,sol],i)=>{const x=9+i*88,wide=i<2?48:64;label(x+34,22,n+')');rect(x+(70-wide)/2,42,wide,48,i%2?sun:sea);label(x+34,71,val,12);label(x+34,112,note,11);if(revealed)label(x+34,138,sol,10)});cap='Четыре фигуры: что известно о каждой?';break}
 case '019-1-3':case '020-2-3':{const a=key[1]==='1', vol=a?'9 × 2 × 3 м':'7 × 5 × 4 см',areas=a?['12 × 5 дм','6 × 2 дм']:['15 × 8 м','6 × 3 м'];
 prism(39,66,79,43,20);label(85,139,vol);rect(191,59,132,60);rect(191,59,a?66:53,a?24:23,white);label(259,141,areas[0]);label(251,39,'вырез: '+areas[1],12);
 cap=revealed?(a?'Объём: 54 м³. Оставшаяся площадь: 48 дм².':'Объём: 140 см³. Оставшаяся площадь: 102 м².'):'Два разных измерения: объём коробки и площадь после выреза. Положение выреза условное.';break}
 case '024-1b':rect(70,43,185,74);grid(70,43,185,74,5,2);label(161,30,'5 дм');label(283,85,'2 дм');cap=revealed?'5 столбцов по 2 квадратных дециметра: 10 дм².':'Один маленький квадрат занимает 1 дм².';break;
 case '031-1-4-star':rect(56,87,20,20,sun);label(66,130,'a');rect(180,23,100,100,sea);label(230,146,'5a');if(revealed){grid(180,23,100,100,5,5);rect(180,103,20,20,sun)}cap=revealed?'5 рядов по 5 исходных квадратов. Площадь стала в 25 раз больше.':'Одинаковый масштаб. Сравни, сколько малых квадратов поместится в большом.';break;
 case '032-3':rect(80,30,160,120,sun);rect(80,78,120,72,sea);label(137,118,'15 × 9 м');label(219,18,'+5 м',12);label(266,56,'+6 м',12);cap=revealed?'Добавленная площадь: 20 × 15 − 15 × 9 = 165 м².':'Голубая часть была раньше. Золотая добавилась при расширении.';break;
 case '044-3':rect(31,49,92,69,sea);rect(183,61,138,46,sun);label(77,35,'4 см');label(252,47,'6 см');label(77,89,'12 см²');label(251,88,'12 см²');if(revealed){grid(31,49,92,69,4,3);grid(183,61,138,46,6,2);label(77,141,'ширина 3 см');label(251,141,'ширина 2 см')}cap=revealed?'При равной площади первый прямоугольник шире на 1 см.':'Прямоугольники показаны в одном масштабе.';break;
 case '057-19':rect(93,39,106,101);label(146,25,revealed?'21 м':'? м');label(228,92,'20 м');label(145,91,'420 м²');cap=revealed?'Длина: 420 : 20 = 21 м. Разница сторон: 1 м.':'Площадь известна. Как по ней и ширине восстановить длину?';break;
 case '057-20':{const bars=[18,9,15];bars.forEach((v,i)=>{label(21,46+i*38,['I','II','III'][i]);if(i===2&&!revealed){label(61,46+i*38,'? см');return}rect(43,27+i*38,12*v,25,i===1?sun:sea);label(51,45+i*38,i===1&&!revealed?'половина первой':v+' см',12,'start')});cap=revealed?'Периметр 42 см. Третья сторона 15 см, вторая 9 см. Разница 6 см.':'Периметр 42 см. Вторая сторона вдвое короче первой.';break}
 case '058-21':prism(77,64,126,60,35);label(133,146,'6 дм');label(245,52,'8 дм');label(50,97,'3 дм');cap=revealed?'В основании 48 дм². Три слоя по 48 дм³ дают 144 л.':'Сначала найди площадь дна, затем учти высоту ёмкости.';break;
 default:return null;
 }
 return E('figure',{class:'vw-independent-diagram',style:'margin:8px 0 12px;min-width:0'},svg,E('figcaption',{style:'font-size:.84em;line-height:1.35;margin:5px 0;color:inherit'},cap));
}
