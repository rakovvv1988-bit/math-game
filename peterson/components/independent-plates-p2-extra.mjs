// Independent area and volume teaching models; no printed-page geometry or field dimensions asserted.
const prefix='peterson-ref2025-workbook-2-';
const dark='#253750',blue='#315e98',orange='#a25c19',back='#fffdf4',front='#e9f4f9',side='#bedee8',top='#d9ecf2';
function svg(tag,attrs={},...children){const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));for(const child of children.flat(Infinity))if(child!=null)el.append(child);return el}
const line=(x1,y1,x2,y2,stroke=dark,more={})=>svg('line',{x1,y1,x2,y2,stroke,'stroke-width':1.6,'stroke-linecap':'round',...more});
const poly=(points,fill)=>svg('polygon',{points,fill,stroke:blue,'stroke-width':1.6,'stroke-linejoin':'round'});
const txt=(x,y,t,opts={})=>svg('text',{x,y,fill:dark,'text-anchor':'middle','font-size':14,'font-family':'system-ui, sans-serif',...opts},t);
const note=(x,y,t)=>txt(x,y,t,{'font-size':10,fill:blue});
const frame=(w,h,label,children)=>svg('svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':label,style:'width:100%;height:auto;display:block;background:'+back+';border-radius:12px'},children);
function rectangle(a,b,result,revealed){
 const x=40,y=32,w=196,h=84;
 return frame(280,176,'Прямоугольник '+a+' на '+b+' метров'+(revealed?', площадь '+result+' квадратных метров':''),[
 poly('40,32 236,32 236,116 40,116',front),
 Array.from({length:6},(_,i)=>line(x+(i+1)*28,y,x+(i+1)*28,y+h,blue,{'stroke-width':.85})),
 Array.from({length:2},(_,i)=>line(x,y+(i+1)*28,x+w,y+(i+1)*28,blue,{'stroke-width':.85})),
 txt(138,22,b+' м'),txt(27,78,a+' м',{'text-anchor':'end'}),
 txt(138,140,revealed?'S = '+a+' × '+b+' = '+result+' м²':'S = ?'),note(138,159,revealed?'S = a × b':'Каждая клетка — один квадратный метр')
 ]);
}
function box(name, a,b,c,detail,{layer=false,cube=false,fill=false,revealed=false}={}){
 const x=48,y=70,w=cube?90:152,h=cube?90:68,dx=40,dy=-30;
 const p0=[x,y],p1=[x+w,y],p2=[x+w,y+h],p3=[x,y+h],p4=[x+dx,y+dy],p5=[x+w+dx,y+dy],p6=[x+w+dx,y+h+dy];
 const points=(...p)=>p.map(a=>a.join(',')).join(' ');
 const floor=poly(points([x,y+h],[x+w,y+h],[x+w+dx,y+h+dy],[x+dx,y+h+dy]),'#f7e3ba');
 const sides=[poly(points(p0,p1,p2,p3),fill?'#b8e4f0':front),poly(points(p1,p5,p6,p2),side),poly(points(p0,p4,p5,p1),top)];
 // Dashed section is an independently chosen horizontal teaching layer.
 const layerMarks=layer?[poly(points([x,y+h-14],[x+w,y+h-14],p2,p3),'#f7e3ba'),poly(points([x+w,y+h-14],[x+w+dx,y+h-14+dy],p6,p2),'#f0d7a2'),line(x,y+h-14,x+w,y+h-14,orange,{'stroke-width':2,'stroke-dasharray':'4 3'}),line(x+w,y+h-14,x+w+dx,y+h-14+dy,orange,{'stroke-width':2,'stroke-dasharray':'4 3'})]:[];
 const y0=y+h+20;
 return frame(280,218,[name,a,b,c,detail].filter(Boolean).join('. '),[
 txt(140,24,name,{'font-weight':'600'}),floor,sides,layerMarks,
 txt(x+w/2,y0,a),txt(x+w+dx/2+10,y+dy/2-9,b),txt(x-8,y+h/2,c,{'text-anchor':'end','font-size':13}),
 txt(140,185,detail,{'font-size':13,fill:revealed?blue:dark,'font-weight':revealed?'600':'400'}),
 note(140,204,'Схема, не в масштабе')
 ]);
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export function renderWorkbookIllustration(card,{E,revealed=false}={}){
 if(!card||card.book!=='workbook'||card.part!==2||card.reference_year!==2025||card.mode!=='reference-2025'||typeof card.id!=='string'||!card.id.startsWith(prefix)||typeof E!=='function')return null;
 const key=card.id.slice(prefix.length),page=Number(key.slice(0,3)), ans=card.answer, v=card.visualization||{}, prompt=card.prompt_summary||'';
 if(card.page!==page||v.kind!=='equations')return null;
 let parts=[];
 switch(key){
  case '058-1': if(ans!==21||!same(v.problems,['3 × 7 = 21 м²','S = a × b'])||!prompt.includes('3 м и 7 м'))return null;
   parts=[rectangle(3,7,21,revealed)];break;
  case '059-2a': if(ans?.type!=='open'||!same(v.problems,['Первый слой: a × b','V = (a × b) × c'])||!prompt.includes('длина a, ширина b и высота c'))return null;
   parts=[box('Коробка','a','b','c',revealed?'V = a × b × c':'Слой и высота: V = ?',{layer:true,revealed})];break;
  case '059-4': if(!same(ans,[160,27])||!prompt.includes('8 × 5 × 4 метра')||!prompt.includes('3 см'))return null;
   parts=[box('а) Коробка','8 м','5 м','4 м',revealed?'8 × 5 × 4 = 160 м³':'V = ?',{revealed}),box('б) Куб','3 см','3 см','3 см',revealed?'3 × 3 × 3 = 27 см³':'V = ?',{cube:true,revealed})];break;
  case '059-5': if(ans!==9||!prompt.includes('729 м³')||!v.problems?.includes('9 × 9 × 9 = 729'))return null;
   parts=[box('Куб · V = 729 м³',revealed?'9 м':'? м',revealed?'9 м':'? м',revealed?'9 м':'? м',revealed?'9 × 9 × 9 = 729':'Одинаковые рёбра',{cube:true,revealed})];break;
  case '060-1-3': if(!same(ans,[30,90])||!prompt.includes('6 м, 5 м, 3 м высота'))return null;
   parts=[box('Комната','6 м','5 м','3 м',revealed?'S = 30 м²; V = 90 м³':'Площадь пола и объём?',{layer:true,revealed})];break;
  case '061-2-3': if(!same(ans,[80,320])||!prompt.includes('10 м, шириной 8 м и глубиной 4 м'))return null;
   parts=[box('Бассейн','10 м','8 м','4 м',revealed?'S = 80 м²; V = 320 м³':'Площадь дна и объём?',{fill:true,layer:true,revealed})];break;
  case '061-4': if(!same(ans,[315,28])||!prompt.includes('343 м³')||!prompt.includes('увеличили на 2 м')||!prompt.includes('уменьшили на 2 м'))return null;
   parts=[box('Было · V = 343 м³',revealed?'7 м':'a',revealed?'7 м':'a',revealed?'7 м':'a',revealed?'7 × 7 × 7 = 343':'Рёбра равны',{cube:true,revealed}),box('Стало',revealed?'9 м':'a + 2',revealed?'5 м':'a − 2',revealed?'7 м':'a',revealed?'V = 315 м³; разность 28 м³':'Новый объём и разность?',{revealed})];break;
  default:return null;
 }
 return E('span',{'data-independent-volume':key,style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:7px;align-items:start;max-width:'+(parts.length===1?'360':'680')+'px;margin:6px auto;'},...parts);
}
