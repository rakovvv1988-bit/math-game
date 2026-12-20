import {evaluateReply} from './core.mjs?v=20261220-r27';
const m=(n,p)=>Number.isInteger(n)&&n>=0&&n<=p;
const bounded=(x,n=120)=>String(x??'').slice(0,n);
const qr=x=>x&&typeof x==='object'&&Object.hasOwn(x,'quotient')&&Object.hasOwn(x,'remainder');
export function answerShape(answer,meta={}){
 let cursor=0;
 const make=(a,label)=>{
  if(Array.isArray(a))return {kind:'list',children:a.slice(0,40).map((x,i)=>make(x,typeof meta?.labels?.[i]==='string'?bounded(meta.labels[i]):'Ответ '+(i+1)))};
  if(a?.type==='steps'||a?.type==='table')return {kind:'list',children:(a.values??[]).slice(0,40).map((x,i)=>make(x,'Значение '+(i+1)))};
  if(qr(a))return {kind:'remainder',label,children:[make(a.quotient,label+' · Частное'),make(a.remainder,label+' · Остаток')]};
  return {kind:'field',label,index:cursor++,answer:a,manual:a?.type==='open'};
 };
 return make(answer,'Ответ');
}
export function fieldsOf(node){return node.kind==='field'?[node]:node.children.flatMap(fieldsOf)}
export function gradeFields(shape,values){
 const answers=fieldsOf(shape);
 if(!answers.length||answers.some(a=>a.manual))return null;
 return answers.every(a=>evaluateReply(values[a.index],a.answer)===true);
}
export function criteriaOf(answer){
 if(answer?.type==='open')return (Array.isArray(answer.criteria)?answer.criteria:[answer.criteria]).filter(x=>typeof x==='string'&&x.trim()).slice(0,12).map(x=>bounded(x,500));
 return [];
}
export function divisionArchetype(dividend,divisor){
 if(!m(dividend,99999999)||!m(divisor,99999)||divisor===0)throw new RangeError('division-input');
 const digits=String(dividend).split('').map(Number);let remainder=0,q='',rows=[];
 for(let i=0;i<digits.length;i++){
  const partial=remainder*10+digits[i],digit=Math.floor(partial/divisor),product=digit*divisor;
  remainder=partial-product;
  if(q||digit>0||i===digits.length-1){
   q+=digit;rows.push({digitIndex:i,partial,digit,product,remainder,nextDigit:digits[i+1]??null});
  }
 }
 return {dividend,divisor,quotient:+q,remainder,rows};
}
function numericDivision(o){
 const a=o?.dividend??o?.numerator??o?.a,b=o?.divisor??o?.denominator??o?.b;
 try{return divisionArchetype(a,b)}catch{return null}
}

const REFLECTION_LIMIT=12;
const coordinate=value=>Number.isSafeInteger(value)&&Math.abs(value)<=REFLECTION_LIMIT;
export function reflectionData(raw){
 const {axis,vertices,closed=false,reveal_at_step=1}=raw??{};
 const orientation=axis?.orientation, at=axis?.at===0?0:axis?.at;
 if(!['vertical','horizontal'].includes(orientation)||!coordinate(at)||typeof closed!=='boolean'
  ||!Number.isSafeInteger(reveal_at_step)||reveal_at_step<1||reveal_at_step>120
  ||!Array.isArray(vertices)||vertices.length<(closed?3:1)||vertices.length>12)return null;
 const originals=[];
 for(const point of vertices){
  if(!Array.isArray(point)||point.length!==2||!coordinate(point[0])||!coordinate(point[1]))return null;
  if(originals.some(([x,y])=>x===point[0]&&y===point[1]))return null;
  originals.push(point.map(v=>v===0?0:v));
 }
 const reflected=originals.map(([x,y])=>orientation==='vertical'?[2*at-x,y]:[x,2*at-y]);
 if(reflected.some(([x,y])=>!coordinate(x)||!coordinate(y)))return null;
 return {kind:'line_reflection',orientation,at,originals,reflected,closed,revealAt:reveal_at_step};
}
const reflectionSVG=(d,show,doc)=>{
 const scale=24, left=28, top=13, right=13, bottom=28;
 const visible=show?d.originals.concat(d.reflected):d.originals;
 // With the solution hidden, scale depends only on the given data, never on a hidden point.
 const windowFor=(points,axisHere)=>{
  const values=axisHere==null?[0,...points]:[0,axisHere,...points];
  return [Math.max(-REFLECTION_LIMIT,Math.min(...values)-2),Math.min(REFLECTION_LIMIT,Math.max(...values)+2)];
 };
 const [loX,hiX]=windowFor(visible.map(p=>p[0]),d.orientation==='vertical'?d.at:null);
 const [loY,hiY]=windowFor(visible.map(p=>p[1]),d.orientation==='horizontal'?d.at:null);
 const x=v=>left+(v-loX)*scale,y=v=>top+(hiY-v)*scale;
 const svg=(tag,attrs={},children=[])=>{
  const n=doc.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));
  for(const c of children)n.append(c);
  return n;
 };
 const line=(x1,y1,x2,y2,cls)=>svg('line',{x1,y1,x2,y2,class:cls});
 const tick=(px,py,n,anchor)=>svg('text',{x:px,y:py,'text-anchor':anchor,class:'refl-tick'},[String(n)]);
 const ticks=[],grid=[];
 const strideX=Math.max(1,Math.ceil((hiX-loX)/8)),strideY=Math.max(1,Math.ceil((hiY-loY)/8));
 for(let i=loX;i<=hiX;i++){
  grid.push(line(x(i),y(loY),x(i),y(hiY),i===0?'refl-grid refl-zero':'refl-grid'));
  if(i%strideX===0)ticks.push(tick(x(i),y(loY)+16,i,'middle'));
 }
 for(let i=loY;i<=hiY;i++){
  grid.push(line(x(loX),y(i),x(hiX),y(i),i===0?'refl-grid refl-zero':'refl-grid'));
  if(i%strideY===0)ticks.push(tick(x(loX)-5,y(i)+4,i,'end'));
 }
 const axis=d.orientation==='vertical'?line(x(d.at),y(loY),x(d.at),y(hiY),'refl-axis')
  :line(x(loX),y(d.at),x(hiX),y(d.at),'refl-axis');
 const path=(points,cls)=>{
  const coords=points.map(([a,b])=>x(a)+','+y(b)).join(' ');
  return points.length>1?svg(d.closed?'polygon':'polyline',{points:coords,class:cls}):null;
 };
 const shapes=[path(d.originals,'refl-original')];
 if(show)shapes.push(path(d.reflected,'refl-reflected'));
 const originals=d.originals.map(([a,b])=>svg('circle',{cx:x(a),cy:y(b),r:3.3,class:'refl-dot'}));
 const copies=show?d.reflected.map(([a,b])=>svg('rect',{x:x(a)-5,y:y(b)-5,width:10,height:10,class:'refl-square'})):[];
 return svg('svg',{class:'refl-plot',viewBox:'0 0 '+(x(hiX)+right)+' '+(y(loY)+bottom),'aria-hidden':'true',focusable:'false'},[
  svg('rect',{x:x(loX),y:y(hiY),width:(hiX-loX)*scale,height:(hiY-loY)*scale,class:'refl-background'}),
  ...grid,axis,...shapes.filter(Boolean),...originals,...copies,...ticks,
 ]);
};

function markedSegmentData(raw){
 const labels=raw?.labels;
 if(!Array.isArray(labels)||labels.length<2||labels.length>12)return null;
 const names=[];
 for(const rawLabel of labels){
  if(typeof rawLabel!=='string')return null;
  const label=rawLabel.trim();
  if(!/^[a-zа-яё0-9]{1,3}$/iu.test(label)||names.includes(label.toUpperCase()))return null;
  names.push(label.toUpperCase());
 }
 return {kind:'marked_segment',labels:names};
}
function markedSegmentSvg(labels,doc){
 const width=340,left=24,right=316,y=21;
 const x=i=>left+(right-left)*i/(labels.length-1);
 const node=(name,attrs,children=[])=>{
  const n=doc.createElementNS('http://www.w3.org/2000/svg',name);
  for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));
  for(const v of children)n.append(v);
  return n;
 };
 return node('svg',{viewBox:'0 0 '+width+' 58',class:'marked-segment-svg','aria-hidden':'true',focusable:'false'},[
  node('line',{x1:left,y1:y,x2:right,y2:y,class:'marked-segment-stroke'}),
  ...labels.flatMap((label,i)=>[
   node('circle',{cx:x(i),cy:y,r:4.2,class:'marked-segment-dot'}),
   node('text',{x:x(i),y:46,'text-anchor':'middle',class:'marked-segment-label'},[label]),
  ]),
 ]);
}

export function triangleFanData(raw){
 const {rays,bases}=raw??{};
 if(!Number.isInteger(rays)||rays<2||rays>6||!Number.isInteger(bases)||bases<1||bases>3)return null;
 const pairs=[];
 for(let a=1;a<rays;a++)for(let b=a+1;b<=rays;b++)pairs.push([a,b]);
 return {kind:'triangle_fan',rays,bases,pairs,perBase:pairs.length,total:pairs.length*bases};
}
function triangleFanSvg(d,base,pair,doc){
 const apex={x:170,y:16}, bottom=176,left=24,right=316;
 const ray=i=>left+(right-left)*(i-1)/(d.rays-1);
 const fraction=i=>d.bases===1?1:.56+.44*i/(d.bases-1);
 const point=(rayIndex,baseIndex)=>{
  const t=fraction(baseIndex);
  return {x:apex.x+(ray(rayIndex)-apex.x)*t,y:apex.y+(bottom-apex.y)*t};
 };
 const svg=(tag,attrs,children=[])=>{
  const n=doc.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));
  for(const c of children)n.append(c);
  return n;
 };
 const line=(p,q,cls)=>svg('line',{x1:p.x,y1:p.y,x2:q.x,y2:q.y,class:cls});
 const rays=Array.from({length:d.rays},(_,i)=>i+1);
 const isActive=base!==null&&pair!==null;
 const triangle=isActive?[apex,...pair.map(i=>point(i,base))]:[];
 const join=triangle.map(p=>p.x+','+p.y).join(' ');
 return svg('svg',{viewBox:'0 0 340 201',class:'fan-plot','aria-hidden':'true',focusable:'false'},[
  ...(isActive?[svg('polygon',{points:join,class:'fan-fill'})]:[]),
  ...rays.map(i=>line(apex,point(i,d.bases-1),'fan-ray')),
  ...Array.from({length:d.bases},(_,i)=>line(point(1,i),point(d.rays,i),'fan-base')),
  ...(isActive?[svg('polygon',{points:join,class:'fan-triangle'})]:[]),
  svg('circle',{cx:apex.x,cy:apex.y,r:3.4,class:'fan-point'}),
  ...rays.map(i=>svg('text',{x:ray(i),y:196,'text-anchor':'middle',class:'fan-label'},[String(i)])),
 ]);
}
function triangleFanLesson(d,shown,make,doc){
 const names=d.bases===1?['Перекладина']:d.bases===2?['Верхняя перекладина','Нижняя перекладина']:['Верхняя перекладина','Средняя перекладина','Нижняя перекладина'];
 const geometry='Из одной вершины выходят лучи '+Array.from({length:d.rays},(_,i)=>i+1).join(', ')+'. Каждая перекладина пересекает все лучи.';
 const picture=(base,pair)=>doc?.createElementNS?triangleFanSvg(d,base,pair,doc):null;
 if(!Number.isSafeInteger(shown)||shown<1)return make('figure',{class:'triangle-fan'},make('figcaption',{},'Схема к задаче'),picture(null,null),make('p',{class:'muted'},geometry));
 const hasBoth=shown>=2, available=hasBoth?d.bases:1;
 let base=shown===2?Math.min(1,d.bases-1):0, pairIndex=0;
 const display=make('div',{}),message=make('p',{class:'fan-selection','aria-live':'polite'});
 const tabBase=names.slice(0,available).map((name,i)=>make('button',{type:'button',class:'button fan-choice','aria-pressed':String(i===base),onclick:()=>{base=i;refresh()}},name));
 const tabPair=d.pairs.map(([a,b],i)=>make('button',{type:'button',class:'button fan-choice','aria-label':'Лучи '+a+' и '+b,'aria-pressed':String(i===pairIndex),onclick:()=>{pairIndex=i;refresh()}},a+'–'+b));
 function refresh(){
  const [a,b]=d.pairs[pairIndex],visual=picture(base,[a,b]);
  display.replaceChildren(...(visual?[visual]:[]));
  tabBase.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===base)));
  tabPair.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===pairIndex)));
  message.textContent=names[base]+': лучи '+a+' и '+b+' образуют стороны выделенного треугольника. Вариант '+(pairIndex+1)+' из '+d.perBase+'.';
 }
 refresh();
 const summary=shown>=3?make('p',{class:'fan-total'},d.bases===1?'Всего треугольников: '+d.total:'Всего треугольников: '+Array(d.bases).fill(d.perBase).join(' + ')+' = '+d.total):null;
 return make('figure',{class:'triangle-fan'},
  make('figcaption',{},'Треугольники с общей вершиной'),make('p',{class:'muted'},geometry),display,
  make('div',{class:'row fan-actions',role:'group','aria-label':'Выбор основания'},tabBase),
  make('div',{class:'row fan-actions',role:'group','aria-label':'Выбор двух лучей'},tabPair),message,summary);
}

function diagramData(raw){
 if(!raw||typeof raw!=='object')return null;
 if(raw.kind==='line_reflection')return reflectionData(raw);
 if(raw.kind==='marked_segment')return markedSegmentData(raw);
 if(raw.kind==='triangle_fan')return triangleFanData(raw);
 if(['division','division_column','long_division','division_sequence'].includes(raw.kind)){
  let one=numericDivision(raw);if(one)return {kind:'division',items:[one]};
  let sub=(Array.isArray(raw.problems)?raw.problems:raw.examples??[]);if(!Array.isArray(sub))return null;
  let items=sub.slice(0,12).map(o=>Array.isArray(o)?numericDivision({a:o[0],b:o[1]}):numericDivision(o)).filter(Boolean);
  return items.length?{kind:'division',items}:null;
 }
 if(['equations','remainders'].includes(raw.kind)){
  let problems=(Array.isArray(raw.problems)?raw.problems:[]).slice(0,12).map(x=>Array.isArray(x)&&x.length>=2&&m(x[0],99999999)&&m(x[1],99999)&&x[1]>0?x[0]+' : '+x[1]:typeof x==='string'?x:x?.equation??x?.expression??x?.action).filter(x=>typeof x==='string').map(x=>bounded(x));
  return problems.length?{kind:'equations',problems}:null;
 }
 if(raw.kind==='sequence'||raw.kind==='number_line'){
  const source=raw.points??raw.terms??raw.values;
  const items=Array.isArray(source)?source.slice(0,30).filter(x=>typeof x==='string'||Number.isFinite(x)).map(x=>bounded(x,40)):[];
  let numeric=raw.kind==='number_line'&&items.length>1&&items.every(x=>/^-?\d+(?:[.,]\d+)?$/.test(x))?items.map(x=>+x.replace(',','.')):null;
  if(numeric&&numeric.every(x=>Number.isFinite(x))&&new Set(numeric).size>1){
   const lo=Math.min(...numeric),hi=Math.max(...numeric);
   return {kind:'number_line',points:items.map((label,i)=>({label,pos:(numeric[i]-lo)/(hi-lo)}))};
  }
  return items.length?{kind:'sequence',items}:null;
 }
 if(raw.kind==='column_digits'){
  const masks=Array.isArray(raw.masks)?raw.masks.slice(0,24).filter(x=>typeof x==='string'&&x.trim()).map(x=>bounded(x,40)):[];
  const operator=['+','-','−','×','*',':','÷'].includes(raw.operator)?raw.operator:'';
  return masks.length>1?{kind:'column_digits',masks,operator}:null;
 }
 if(['bar_model','bars'].includes(raw.kind)){
  let source=raw.segments??raw.parts??raw.bars??raw.values;
  if(!Array.isArray(source)){
   const labels=Array.isArray(raw.labels)?raw.labels.filter(x=>typeof x==='string').slice(0,12).map(x=>bounded(x,70)):[];
   if(!labels.length)return null;
   // If the card gives a comparison but not individual lengths, do not draw fictitious proportions.
   const offsets=(Array.isArray(raw.offsets)?raw.offsets:[]).slice(0,labels.length).map(x=>Number.isFinite(x)?x:null);
   return {kind:'bar_summary',labels,offsets,total:Number.isFinite(raw.total)?raw.total:null,difference:Number.isFinite(raw.difference)?raw.difference:null};
  }
  let segments=source.slice(0,12).map((x,i)=>typeof x==='number'?{value:x,label:bounded(raw.labels?.[i]??x)}:{value:x?.value??x?.amount,label:bounded(x?.label??x?.name??x?.value??'?')}).filter(s=>Number.isFinite(s.value)&&s.value>0&&s.value<=1e9);
  return segments.length?{kind:'bars',segments,total:segments.reduce((v,s)=>v+s.value,0)}:null;
 }
 if(['unit_table','table'].includes(raw.kind)){
  const rs=raw.rows??raw.entries??raw.conversions;
  const supplied=raw.columns??raw.headers;
  const cols=raw.conversions&&(!Array.isArray(supplied)||supplied.length!==2)?['Величина','Результат']:supplied;
  if(!Array.isArray(cols)||!Array.isArray(rs))return null;
  const headers=cols.slice(0,12).map(x=>bounded(typeof x==='object'?x?.label??x?.title:x));
  const rows=rs.slice(0,24).filter(Array.isArray).map(row=>headers.map((_,i)=>bounded(typeof row[i]==='object'?row[i]?.label??row[i]?.value:row[i])));
  return headers.length&&rows.length?{kind:'table',headers,rows}:null;
 }
 return null;
}

export const isDivisionDiagram=raw=>['division','division_column','long_division','division_sequence'].includes(raw?.kind);
function divisionIndex(raw,d){
 return Number.isInteger(raw?.problem_index)?Math.max(0,Math.min(d.items.length-1,raw.problem_index)):0;
}
// A row is addressed by its final dividend column, not by the width of the product.
export function divisionPaperRows(item,shown){
 const count=Number.isSafeInteger(shown)?Math.max(0,shown):0,visible=item.rows.slice(0,count);
 return {visible,quotient:visible.map(r=>r.digit).join(''),done:visible.length===item.rows.length,
  rows:visible.flatMap(r=>[
   {kind:'subtract',value:r.product,end:r.digitIndex},
   {kind:'rule',span:String(r.partial).length,end:r.digitIndex},
   r.nextDigit===null?{kind:'remainder',value:r.remainder,end:r.digitIndex}:
    {kind:'bring',value:r.remainder*10+r.nextDigit,end:r.digitIndex+1},
  ])};
}
const divisionVisual=(step,fallback)=>step?.visual_state&&typeof step.visual_state==='object'&&step.visual_state.kind?step.visual_state:fallback;
function divisionSignature(raw){
 const data=diagramData(raw);
 if(data?.kind!=='division')return null;
 const i=divisionIndex(raw,data),item=data.items[i];
 return {signature:i+':'+item.dividend+':'+item.divisor,item};
}
const divisionAction=step=>typeof step==='string'?step:step?.operation??step?.math??step?.action??'';
const divisionSubtractions=step=>{
 const action=divisionAction(step);
 if(typeof action!=='string')return [];
 return [...action.matchAll(/([0-9][0-9 \u00a0\u202f]*?)\s*[−-]\s*([0-9][0-9 \u00a0\u202f]*?)\s*=\s*([0-9][0-9 \u00a0\u202f]*)/gu)].map(m=>m.slice(1).map(x=>Number(x.replace(/\s/gu,''))));
};
// Accept a zero quotient digit only as a stand-alone operation for this row and divisor.
function explicitZeroDigit(step,row,divisor){
 if(row.digit!==0)return false;
 const action=divisionAction(step);
 if(typeof action!=='string')return false;
 const m=/^([0-9]+(?:[ \u00a0\u202f][0-9]{3})*)\s*[:÷]\s*([0-9]+(?:[ \u00a0\u202f][0-9]{3})*)\s*=\s*0$/u.exec(action.trim());
 return !!m&&Number(m[1].replace(/\s/gu,''))===row.partial&&Number(m[2].replace(/\s/gu,''))===divisor;
}
// On a setup/check step keep the same diagram. An explicit row explanation opens
// exactly its own digit. Older summary-only cards fall back to per-example steps.
export function divisionExplainRows(steps,stepIndex,fallback){
 if(!Array.isArray(steps)||!Number.isSafeInteger(stepIndex)||stepIndex<0||stepIndex>=steps.length)return 0;
 const current=divisionSignature(divisionVisual(steps[stepIndex],fallback));
 if(!current)return stepIndex+1;
 let first=stepIndex,last=stepIndex;
 const same=i=>divisionSignature(divisionVisual(steps[i],fallback))?.signature===current.signature;
 while(first>0&&same(first-1))first--;
 while(last+1<steps.length&&same(last+1))last++;
 const rowSet=current.item.rows;
 let matches=0,display=0;
 for(let i=first;i<=last;i++){
  const row=rowSet[matches];
  if(row&&(divisionSubtractions(steps[i]).some(([a,b,c])=>a===row.partial&&b===row.product&&c===row.remainder)
   ||explicitZeroDigit(steps[i],row,current.item.divisor)))matches++;
  if(i===stepIndex)display=matches;
 }
 return matches>0?display:stepIndex-first+1;
}
function divisionFigure(raw,item,shown,make,example=null){
 const {visible,quotient,done,rows}=divisionPaperRows(item,shown);
 const value=(n,end,cls,bring=false)=>{
  const digits=String(n).split(''),start=end-digits.length+3;
  return make('span',{class:'division-value'+(cls?' '+cls:''),style:'grid-column:'+start+' / span '+digits.length},
   digits.map((number,i)=>make('span',{class:bring&&i===digits.length-1?'division-brought':null},number)));
 };
 const pos=(end,span)=>'grid-column:'+(end-span+3)+' / span '+span;
 const tape=[make('div',{class:'division-line division-dividend-row'},value(item.dividend,String(item.dividend).length-1,'division-dividend'))];
 for(const row of rows){
  if(row.kind==='subtract'){
   const digits=String(row.value).length;
   tape.push(make('div',{class:'division-line division-subtract-row'},
    make('span',{class:'division-minus',style:'grid-column:'+(row.end-digits+2)},'−'),
    value(row.value,row.end,'division-product')));
  }else if(row.kind==='rule'){
   tape.push(make('div',{class:'division-line division-rule-row'},make('span',{class:'division-rule',style:pos(row.end,row.span)})));
  }else tape.push(make('div',{class:'division-line division-'+row.kind+'-row'},value(row.value,row.end,'division-'+row.kind,row.kind==='bring')));
 }
 const scaled=Number.isSafeInteger(raw?.scale)&&raw.scale>1;
 const description='Делимое '+item.dividend+'; делитель '+item.divisor+'. '+(quotient?'В частном записано '+quotient+'.':'Цифры частного ещё не записаны.');
 return make('figure',{class:'column-diagram division-figure'},
  make('figcaption',{},'Деление уголком'+(example===null?'':' · пример '+example)+(scaled?' · после сокращения':'')),
  make('div',{class:'division-scroll'},
   make('div',{class:'division-paper',style:'--division-columns:'+(String(item.dividend).length+1),'aria-hidden':'true'},
    make('div',{class:'division-left'},tape),
    make('div',{class:'division-right'},make('div',{class:'division-divisor'},item.divisor),make('div',{class:'division-quotient'},quotient)))),
  make('p',{class:'division-sr'},description),
  visible.length?make('details',{class:'division-verbal'},make('summary',{},'Действия по строкам'),
   make('ol',{},visible.map(st=>make('li',{},st.partial+' − '+st.product+' = '+st.remainder+
    (st.nextDigit!==null?'. Сносим '+st.nextDigit+': получаем '+(st.remainder*10+st.nextDigit)+'.':'.'))))):null,
  done?make('p',{class:'division-result'},'Частное: '+item.quotient+' · '+(scaled?'Остаток после сокращения: ':'Остаток: ')+item.remainder):null);
}

export {diagramData};
export function lessonDiagram(raw,shown,make,doc=globalThis.document){
 const d=diagramData(raw);if(!d)return null;
 if(d.kind==='triangle_fan')return triangleFanLesson(d,shown,make,doc);
 if(d.kind==='marked_segment')return make('figure',{class:'marked-segment'},make('figcaption',{},'Отрезок с отмеченными точками'),doc?.createElementNS?markedSegmentSvg(d.labels,doc):null,make('p',{class:'muted'},'Отметки слева направо: '+d.labels.join(', ')+'.'));

 if(d.kind==='line_reflection'){
  const show=Number.isSafeInteger(shown)&&shown>=d.revealAt;
  const vertical=d.orientation==='vertical', axis=(vertical?'x':'y')+' = '+d.at;
  const describe=([x,y])=>'('+x+'; '+y+')';
  return make('figure',{class:'reflection-diagram'},make('figcaption',{},'Отражение относительно прямой'),
   make('p',{class:'reflection-axis'}, (vertical?'Вертикальная ось: ':'Горизонтальная ось: ')+axis+'.'),
   doc?.createElementNS?reflectionSVG(d,show,doc):null,
   make('ul',{class:'reflection-legend'},
    make('li',{class:'refl-key-original'},'Исходная фигура: сплошная линия, точки'),
    show?make('li',{class:'refl-key-reflected'},'Отражение: пунктир, квадраты'):null),
   make('details',{},make('summary',{},show?'Координаты вершин и отражений':'Координаты исходных вершин'),
    make('ol',{},d.originals.map((point,i)=>make('li',{},describe(point)+(show?' → '+describe(d.reflected[i]):'')))),
    show?make('p',{},'Точки на оси остаются на месте. '+(vertical?'Для остальных точек меняется первая координата.':'Для остальных точек меняется вторая координата.')):null));
 }
 if(d.kind==='equations')return make('ul',{class:'list'},d.problems.slice(0,Math.max(1,shown)).map(a=>make('li',{},a)));
 if(d.kind==='sequence')return make('ol',{class:'number-sequence','aria-label':'Последовательность'},d.items.map(v=>make('li',{},v)));
 if(d.kind==='number_line')return make('figure',{class:'math-line'},make('figcaption',{},'Числовой луч'),make('ol',{},d.points.map(x=>make('li',{style:'--point:'+(100*x.pos)+'%'},make('span',{},x.label)))));
 if(d.kind==='column_digits')return make('figure',{class:'column-diagram'},make('figcaption',{},'Запись столбиком'),make('div',{class:'place-number'},d.masks.map((x,i)=>make('code',{},(i===1&&d.operator?d.operator+' ':'')+x))));
 if(d.kind==='bar_summary')return make('figure',{class:'parts-diagram'},make('figcaption',{},'Схема сравнения'),make('ul',{},d.labels.map((x,i)=>make('li',{},x,d.offsets[i]!=null?' · смещение '+d.offsets[i]:''))),d.total!==null?make('p',{},'Всего: '+d.total):null,d.difference!==null?make('p',{},'Разница: '+d.difference):null);
 if(d.kind==='bars')return make('figure',{class:'parts-diagram'},make('figcaption',{},'Схема частей'),make('div',{class:'parts-bar'},d.segments.map(part=>make('span',{style:'--part:'+part.value/d.total},part.label))));
 if(d.kind==='table')return make('table',{class:'math-table'},make('caption',{},'Таблица величин'),make('thead',{},make('tr',{},d.headers.map(s=>make('th',{scope:'col'},s)))),make('tbody',{},d.rows.map(row=>make('tr',{},row.map(s=>make('td',{},s))))));
 if(d.kind!=='division')return null;
 if(raw.kind==='division_sequence'&&shown===Number.MAX_SAFE_INTEGER&&!Number.isInteger(raw.problem_index)&&d.items.length>1){
  return make('div',{class:'division-examples'},d.items.map((item,i)=>divisionFigure(raw,item,shown,make,i+1)));
 }
 return divisionFigure(raw,d.items[divisionIndex(raw,d)],shown,make);
}
