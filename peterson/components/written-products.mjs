import {buildColumnPlan} from '../column-engine.mjs';
const number=new Intl.NumberFormat('ru-RU'), fmt=n=>number.format(n);
const token='(?:0|[1-9]\\d{0,7}|[1-9]\\d{0,2}(?:[ \\u00a0\\u202f]\\d{3}){1,2})';
const pair=new RegExp('^('+token+')\\s*([+−\\-×·*:÷/])\\s*('+token+')$','u');
const operators={'+':'+','−':'-','-':'-','×':'*','·':'*','*':'*',':':'/','÷':'/','/':'/'};
const symbols={'+':'+','-':'−','*':'×','/':':'};
const operationCaptions={'+':'Сложение столбиком','-':'Вычитание столбиком','*':'Умножение столбиком','/':'Деление уголком'};
export function writtenProductsModel(labels,answers){
 if(!Array.isArray(labels)||!Array.isArray(answers)||!labels.length||labels.length>12||answers.length!==labels.length)return null;
 try{return labels.map((label,i)=>{
 if(typeof label!=='string'||label.length>60)throw 0;
 const m=pair.exec(label.trim());if(!m)throw 0;
 const a=Number(m[1].replace(/\s/gu,'')),b=Number(m[3].replace(/\s/gu,'')),op=operators[m[2]];
 const expected=answers[i], structured=op==='/'&&expected!==null&&typeof expected==='object'&&!Array.isArray(expected)&&Object.keys(expected).length===2&&Object.hasOwn(expected,'quotient')&&Object.hasOwn(expected,'remainder');
 const remainder=op==='/'?a%b:undefined;
 const value=op==='*'?a*b:op==='+'?a+b:op==='-'?a-b:Math.floor(a/b);
 if(!Number.isSafeInteger(value)||value<0)throw 0;
 if(structured){if(!Number.isSafeInteger(expected.quotient)||!Number.isSafeInteger(expected.remainder)||expected.quotient!==value||expected.remainder!==remainder||remainder<0||remainder>=b)throw 0}
 else if(value!==expected||op==='/'&&remainder!==0)throw 0;
 let coreA=a,coreB=b,appendZeros=0,cancelZeros=0;
 if(op==='*'&&a&&b){while(coreA%10===0){coreA/=10;appendZeros++}while(coreB%10===0){coreB/=10;appendZeros++}}
 if(op==='/'&&a&&b&&remainder===0){while(coreA%10===0&&coreB%10===0){coreA/=10;coreB/=10;cancelZeros++}}
 const plan=buildColumnPlan(op,coreA,coreB),coreValue=plan.result.value;
 if(coreValue*10**appendZeros!==value||op==='/'&&plan.result.remainder!==remainder)throw 0;
 return {a,b,op,value,coreA,coreB,appendZeros,cancelZeros,coreValue,plan,...(structured?{quotient:value,remainder}:{} )}
 })}catch{return null}
}
const css=`
.wp-sheet {box-sizing:border-box;min-width:0;background:#fffdf6;color:#172840;border:1px solid #cbc9be;border-radius:14px;padding:clamp(8px,2vw,18px);font:500 16px/1.45 system-ui,sans-serif;overflow-wrap:break-word}
.wp-sheet * {box-sizing:border-box}.wp-sheet section+section{border-top:1px solid #d6d5ca;margin-top:1.25rem;padding-top:1.25rem}
.wp-sheet h4{font-size:clamp(17px,4vw,22px);margin:0 0 .45rem;color:#172840}.wp-sheet p{color:#273a52;margin:.45rem 0}.wp-sheet button{border:1px solid #345f83;background:#fff;color:#16456a;border-radius:8px;min-height:44px;padding:6px 12px;font:600 15px system-ui;cursor:pointer;margin:4px 5px 4px 0}
.wp-sheet button[aria-pressed=true]{background:#16456a;color:white}.wp-sheet [hidden]{display:none!important}.wp-sheet .wp-note{font-size:.91rem;color:#36516b}
.wp-sheet .wp-gridarea{overflow-x:auto;max-width:100%;margin:7px 0}.wp-sheet table{width:max-content;border-collapse:collapse;font:600 clamp(17px,5vw,24px)/1.1 ui-monospace,monospace;font-variant-numeric:tabular-nums;color:#183c73;background:#fffcf4;margin:0}
.wp-sheet td{padding:0;width:clamp(24px,6.6vw,35px);min-width:clamp(24px,6.6vw,35px);height:clamp(29px,7vw,37px);border:1px solid #b5c6cf;text-align:center;vertical-align:middle}
.wp-sheet tr.wp-rule td{border-top:2px solid #24415f}.wp-sheet .wp-carry td,.wp-sheet .wp-carry input{font-size:.72em;color:#794019}.wp-sheet input{appearance:none;display:block;width:100%;max-width:100%;min-width:0;height:100%;padding:0;margin:0;border:0;border-radius:0;text-align:center;color:#164d7b;background:#e8f4ff;font:inherit}.wp-sheet input:focus{outline:2px solid #174b84;outline-offset:-2px}.wp-sheet input[aria-invalid=true]{box-shadow:inset 0 0 0 2px #a53221}.wp-sheet .wp-status{font-weight:600;min-height:1.45em}.wp-sheet summary{cursor:pointer;min-height:40px;padding-top:8px;color:#16456a}.wp-sheet ol{padding-left:1.4em}
`;
const make=(d,t,str,cl)=>{const x=d.createElement(t);if(str!=null)x.textContent=str;if(cl)x.className=cl;return x};
const button=(d,t)=>{const b=make(d,'button',t);b.type='button';return b};
export function divisionCellLabels(plan){
 const labels=new Map();if(plan?.layout?.kind!=='division-angle')return labels;
 const rows=new Map(plan.rows.map(r=>[r.id,r.label]));
 for(const step of plan.steps)step.cells.forEach((c,i)=>{
  if(c.role==='quotient')labels.set(c.id,'Частное, разряд справа '+(String(plan.result.quotient).length-(c.col-plan.layout.dividerAt)));
  else if(c.role==='bring')labels.set(c.id,'Снесённая цифра, шаг '+((step.index??0)+1));
  else labels.set(c.id,(rows.get(c.row)??'Запись деления')+', разряд справа '+(step.cells.length-i));
 });return labels
}
export function mountWrittenProducts(host,{labels,answers,onSolved,onView,initialMode="worked",workedOnly=false,sequence=false,draft={},getDraft,onInput,onInvalidated,captions}={}){
 const models=writtenProductsModel(labels,answers);if(!models||!host?.ownerDocument)return false;
 if(captions!==undefined&&(!Array.isArray(captions)||captions.length!==models.length||!captions.every(c=>typeof c==='string'&&/^[\p{L}\p{N} .()№–—-]{1,48}$/u.test(c)&&c.trim())))return false;
 const d=host.ownerDocument,root=make(d,'div',null,'wp-sheet');root.append(make(d,'style',css));const done=new Set,sections=[],statuses=[];const gated=sequence&&!workedOnly&&initialMode==='practice';
 const invalidate=idx=>{if(!done.has(idx))return;const affected=gated?[...done].filter(i=>i>=idx):[idx];
  for(const i of affected){done.delete(i);if(statuses[i])statuses[i].textContent='Ответ изменён. Проверь клетки ещё раз.';try{if(typeof onInvalidated==='function')onInvalidated(i)}catch{}}
  if(gated)for(let i=idx+1;i<sections.length;i++)sections[i].hidden=true;
 };
 models.forEach((m,idx)=>{
 const section=make(d,'section'),toggle=button(d,'Решить самому'),show=button(d,'Запись в тетради'),worked=make(d,'div'),own=make(d,'div');
 sections[idx]=section;section.hidden=gated&&idx>0;
 const prompt=fmt(m.a)+' '+symbols[m.op]+' '+fmt(m.b);section.append(make(d,'h4',captions?captions[idx].trim()+' · '+prompt:prompt));if(workedOnly)section.append(worked);else section.append(show,toggle,worked,own);
 const switchMode=p=>{worked.hidden=p;own.hidden=!p;show.setAttribute('aria-pressed',String(!p));toggle.setAttribute('aria-pressed',String(p))};switchMode(!workedOnly&&initialMode==="practice");
 show.onclick=()=>{switchMode(false);if(typeof onView==="function")onView(idx)};toggle.onclick=()=>switchMode(true);
 const divisionLabels=divisionCellLabels(m.plan);
 const inputs=[],givens=new Map(m.plan.givens.map(c=>[c.id,c.digit])),required=new Map(m.plan.steps.flatMap(s=>s.cells.map(c=>[c.id,c.digit])));
 const field=(digit,label,td,cellId)=>{
  const input=make(d,'input');input.type='text';input.inputMode=digit===-1?'text':'numeric';input.maxLength=digit===10||digit===-1?2:1;input.autocomplete='off';input.setAttribute('aria-label',label);
  const clean=value=>typeof value==='string'?digit===-1?value.replace(/−/g,'-').replace(/[^0-9-]/g,'').slice(0,2):value.replace(/\D/gu,'').slice(0,input.maxLength):'';
  try{const source=typeof getDraft==='function'?getDraft(idx,cellId):draft?.[idx]?.[cellId];input.value=clean(source)}catch{}
  input.addEventListener('input',()=>{input.value=clean(input.value);input.removeAttribute('aria-invalid');if(input.value!==String(digit))invalidate(idx);try{if(typeof onInput==='function')onInput(idx,cellId,input.value)}catch{}});
  td.append(input);inputs.push({input,digit})
 };
 function grid(panel,editable){
 if(m.cancelZeros)panel.append(make(d,'p', 'Сокращаем одинаковые конечные нули ('+m.cancelZeros+'): '+fmt(m.a)+' : '+fmt(m.b)+' = '+fmt(m.coreA)+' : '+fmt(m.coreB)+'.','wp-note'));
 if(m.appendZeros)panel.append(make(d,'p',editable?'Сначала умножь числа без конечных нулей. Затем допиши нули обоих множителей.':'Сначала умножаем '+fmt(m.coreA)+' на '+fmt(m.coreB)+' без конечных нулей.','wp-note'));
 const area=make(d,'div',null,'wp-gridarea'),table=make(d,'table');table.setAttribute('aria-label',operationCaptions[m.op]+': '+prompt);
 for(const row of m.plan.rows){const tr=make(d,'tr',null,(row.ruleBefore?'wp-rule ':'')+(['borrow','carry'].includes(row.role)?'wp-carry':''));tr.append(make(d,'td',row.sign||''));for(let col=0;col<m.plan.columns;col++){
 const k=row.id+':'+col,td=make(d,'td'),v=required.get(k);
 if(m.plan.layout.kind==='division-angle'){
 const boundary=m.plan.layout.dividerAt;
 if(col===boundary&&(row.role==='division-head'||row.alsoQuotient))td.style.borderLeft='2px solid #24415f';
 if(col>=boundary){
  td.style.borderTop=row.alsoQuotient?'2px solid #24415f':'1px solid #b5c6cf';
  if(!row.alsoQuotient&&row.role!=='division-head')td.style.border='0';
 }else if(row.ruleBefore)td.style.borderTop='2px solid #24415f'
 }
 if(v!==undefined&&editable)field(v,divisionLabels.get(k)??(row.label+', разряд справа '+(m.plan.columns-col)),td,k);else td.textContent=String(givens.get(k)??v??'');
 tr.append(td)}table.append(tr)}
 area.append(table);panel.append(area);
 if(!editable&&m.op==='/'&&m.remainder!=null)panel.append(make(d,'p',fmt(m.a)+' : '+fmt(m.b)+' = '+fmt(m.value)+' (ост. '+fmt(m.remainder)+'). Проверка: '+fmt(m.b)+' × '+fmt(m.value)+' + '+fmt(m.remainder)+' = '+fmt(m.a)+'.','wp-note'));
 if(m.appendZeros){panel.append(make(d,'p',editable?'Полный ответ: запиши произведение и все конечные нули по клеткам.':'Приписываем нули множителей: '+m.appendZeros+'. Получаем '+fmt(m.value)+'.','wp-note'));
 const area2=make(d,'div',null,'wp-gridarea'),t=make(d,'table'),tr=make(d,'tr');t.setAttribute('aria-label','Полный ответ для '+prompt);
 Array.from(String(m.value),(s,i)=>{const td=make(d,'td');if(editable)field(Number(s),'Полный ответ, разряд справа '+(String(m.value).length-i),td,'full-result:'+i);else td.textContent=s;tr.append(td)});t.append(tr);area2.append(t);panel.append(area2)}
 }
 grid(worked,false);if(!workedOnly)grid(own,true);
 const detail=make(d,'details'),list=make(d,'ol');detail.append(make(d,'summary','Разбор по шагам'),list);for(const step of m.plan.steps)list.append(make(d,'li',step.explanation));worked.append(detail);
 const check=button(d,'Проверить клетки'),status=make(d,'p',null,'wp-status');status.setAttribute('aria-live','polite');statuses[idx]=status;if(!workedOnly)own.append(check,status);
 check.onclick=()=>{if(gated&&Array.from({length:idx},(_,i)=>i).some(i=>!done.has(i)))return;let first=null;for(const {input,digit} of inputs){const bad=input.value!==String(digit);input.setAttribute('aria-invalid',String(bad));if(bad&&!first)first=input}
 if(first){invalidate(idx);status.textContent='Пока не всё верно. Проверь выделенные клетки.';first.focus()}else{status.textContent='Верно! Все разряды записаны правильно.';if(!done.has(idx)){done.add(idx);if(gated&&sections[idx+1])sections[idx+1].hidden=false;if(typeof onSolved==='function')onSolved(idx,m.value,m.remainder==null?undefined:{quotient:m.value,remainder:m.remainder})}}};
 root.append(section)
 });host.replaceChildren(root);return true
}
