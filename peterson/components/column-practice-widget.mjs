import {applyColumnInput,buildColumnPlan,createColumnState} from '../column-engine.mjs?v=20261227-zero';

const shownOp={'+':'+','-':'−','*':'×','/':':'};
const digitPattern=/^[0-9]$/;
let instanceId=0;

function pedagogicalHint(step,op){
 const role=step?.cells?.[0]?.role??'',kind=String(step?.kind??'');
 if(op==='/'){
  if(/bring|shift|next|down/i.test(kind+' '+role))return 'Снеси следующую цифру делимого справа от остатка. Не пропускай нули.';
  if(/product|multiply/i.test(kind+' '+role))return 'Умножь только что найденную цифру частного на делитель. Запиши произведение под текущим числом, выровняв последние цифры.';
  if(/remainder|subtract|difference/i.test(kind+' '+role))return 'Вычти нижнее число из верхнего в этой строке. Проверь: остаток должен оказаться меньше делителя.';
  return 'Подбери наибольшую цифру от 0 до 9: её произведение на делитель не должно превосходить текущее неполное делимое.';
 }
 if(op==='*'){
  if(/sum|total|addition/i.test(kind+' '+role))return 'Сложи неполные произведения, каждое в своём разряде. Начни справа.';
  return 'Умножь цифру выбранного разряда на нужную цифру второго числа, добавь перенос, если он есть. В клетку впиши цифру нужного разряда.';
 }
 if(op==='-'&&/borrow/i.test(kind))return 'Из старшего разряда берём 1. После размена в младшем разряде добавляется 10. Отметь −1 над разрядом, который отдаёт, и 10 в разряде, который получает. Отдельно запиши, что осталось после размена.';
 if(op==='-')return 'Сравни цифры в выделенном разряде. Если сверху не хватает, разменяй одну единицу ближайшего старшего разряда.';
 return 'Сложи цифры столбца и прибавь перенос, если он есть. Запиши в текущем разряде цифру единиц этой суммы.';
}

/** Mount a self-contained grid. Only a fully validated plan invokes onComplete. */
export function mountColumnPractice(container,{a,b,op,onComplete}={}){
 const doc=container?.ownerDocument;
 if(!doc||typeof container.append!=='function')throw new TypeError('Нужен контейнер для решения в столбик.');
 const uid='column-widget-'+ ++instanceId;
 function node(tag,attrs={},text=''){
  const el=doc.createElement(tag);for(const [k,v] of Object.entries(attrs))if(v!=null)el.setAttribute(k,String(v));
  if(text)el.textContent=text;return el;
 }
 const root=node('section',{class:'column-widget','aria-labelledby':uid+'-title'});
 const title=node('h3',{id:uid+'-title'},'В столбик');
 const statement=node('p',{class:'column-widget-expression'});
 const lead=node('p',{class:'column-widget-lead'},'Выбери клетку и заполни её. Тренажёр сразу проверит запись.');
 const board=node('div',{class:'column-widget-board','aria-label':'Разряды и строки записи'});
 const steps=node('p',{class:'column-widget-step',id:uid+'-step'});
 const prompt=node('p',{class:'column-widget-prompt',id:uid+'-prompt'});
 const selectedLine=node('p',{class:'column-widget-selected',id:uid+'-selected'});
 const message=node('p',{class:'column-widget-feedback',id:uid+'-feedback',role:'status',tabindex:'-1','aria-live':'polite','aria-atomic':'true'});
 const hint=node('p',{class:'column-widget-hint',id:uid+'-hint',role:'status'});
 hint.hidden=true;
 const hintButton=node('button',{type:'button',class:'column-widget-tool','aria-controls':uid+'-hint','aria-expanded':'false'},'Подсказка');
 const device=node('button',{type:'button',class:'column-widget-tool','aria-pressed':'false'},'Клавиатура устройства');
 const keypad=node('div',{class:'column-widget-keypad',role:'group','aria-label':'Клавиатура цифр'});
 const options=node('div',{class:'column-widget-options'},'');
 options.append(hintButton,device);
 const context=node('div',{class:'column-widget-context'});
 context.append(steps,prompt,selectedLine);
 root.append(title,statement,lead,context,board,message,keypad,options,hint);
 container.append(root);

 let plan=null,state=null,activeId=null,destroyed=false,notified=false,nativeKeys=false;
 let slots=new Map(),rowNodes=new Map(),columnNodes=new Map(),lastTone='';
 const digitButtons=[];
 for(const n of [1,2,3,4,5,6,7,8,9,0,10,-1]){
  const button=node('button',{type:'button','data-digit':n},n===-1?'−1':String(n));
  if(n===10||n===-1)button.hidden=true;
  button.addEventListener('click',()=>submit(String(n),true));
  keypad.append(button);digitButtons.push(button);
 }

 function mode(){
  return plan?.layout?.kind==='division-angle'?'division-angle':'stacked';
 }
 function digitValue(map,key){
  const value=map instanceof Map?map.get(key):map?.[key];
  return value===undefined||value===null?null:String(value);
 }
 function markFeedback(text,tone=''){
  if(lastTone!==tone)message.setAttribute('data-tone',tone);
  lastTone=tone;message.textContent=text;
 }
 function hideHint(){
  hint.hidden=true;hint.textContent='';hintButton.setAttribute('aria-expanded','false');
 }
 function describe(cell){
  const row=plan.rows.find(r=>String(r.id)===String(cell.row));
  const split=Number(plan.layout?.dividerAt);
  const quotient=mode()==='division-angle'&&cell.col>=split;
  if(quotient)return 'частное справа от уголка, колонка '+(cell.col-split+1);
  if(cell.role==='borrow-donor')return 'отметка займа над разрядом, из которого заняли, колонка '+(cell.col+1);
  if(cell.role==='borrow-ten')return 'сколько прибавилось после размена, колонка '+(cell.col+1);
  return (row?.label??'текущая строка')+', колонка '+(cell.col+1);
 }
 function current(){
  const raw=plan?.steps?.[state?.stepIndex];
  return raw??null;
 }
 function pending(){
  return current()?.cells?.filter(c=>digitValue(state.values,c.id)===null)??[];
 }
 function labelStepper(){
  if(!plan||!state)return;
  steps.textContent=state.complete?'Все шаги выполнены':'Шаг '+(state.stepIndex+1)+' из '+plan.steps.length;
  prompt.textContent=state.complete?'Запись в столбик готова.':(current()?.prompt??'Впиши цифру в выбранную клетку.');
  const slot=slots.get(activeId);
  selectedLine.textContent=slot&&!state.complete?'Выбрана клетка: '+describe(slot.cell):'';
 }
 function focusCell(){
  const slot=slots.get(activeId);if(!slot||destroyed)return;
  const input=slot.input;
  input?.focus({preventScroll:true});
  // Follow the active row within the scratchpad, not by jumping the whole lesson.
  if(input&&board.scrollHeight>board.clientHeight){
   const boundary=board.getBoundingClientRect(),at=input.getBoundingClientRect();
   if(at.top<boundary.top+5)board.scrollTop-=boundary.top+5-at.top;
   else if(at.bottom>boundary.bottom-5)board.scrollTop+=at.bottom-boundary.bottom+5;
  }
 }
 function display(){
  if(!plan||!state)return;
  const live=pending(),ids=new Set(live.map(x=>x.id));
  if(!ids.has(activeId))activeId=live[0]?.id??null;
  const activeCell=slots.get(activeId)?.cell??null;
  for(const [id,slot] of slots){
   const digit=digitValue(state.values,id),selected=id===activeId;
   slot.input.hidden=!ids.has(id);slot.input.tabIndex=selected?0:-1;
   slot.input.setAttribute('inputmode',nativeKeys?(slot.cell.role==='borrow-donor'?'text':'numeric'):'none');
   slot.input.value='';
   slot.ink.hidden=ids.has(id);slot.ink.textContent=digit==='-1'?'−1':digit??'';
   slot.square.setAttribute('data-filled',String(digit!==null));
   slot.square.setAttribute('data-active',String(selected));
   slot.square.setAttribute('data-editable',String(ids.has(id)));
  }
  for(const [key,row] of rowNodes)row.setAttribute('data-active',String(activeCell!==null&&key===String(activeCell.row)));
  for(const [col,items] of columnNodes)for(const square of items)square.setAttribute('data-column-active',String(activeCell?.col===col));
  digitButtons.forEach((x,i)=>{x.disabled=state.complete;if(i===10)x.hidden=activeCell?.role!=='borrow-ten';if(i===11)x.hidden=activeCell?.role!=='borrow-donor';});hintButton.disabled=state.complete;device.disabled=state.complete;
  device.setAttribute('aria-pressed',String(nativeKeys));
  labelStepper();
 }
 function choose(id){
  if(destroyed||!pending().some(c=>c.id===id)||activeId===id)return;
  activeId=id;display();
 }
 function submit(raw,keepFocus=false){
  if(destroyed||!plan||!state||state.complete||!activeId)return;
  const d=String(raw).trim();
  const role=slots.get(activeId)?.cell.role,receiving=role==='borrow-ten',donating=role==='borrow-donor';
  if(!digitPattern.test(d)&&!(receiving&&d==='10')&&!(donating&&/^[-−]1$/.test(d))){markFeedback(donating?'В этой клетке нужна отметка со знаком минус.':'Проверь, что записано в клетке.','error');if(keepFocus)focusCell();return;}
  const entry=applyColumnInput(plan,state,activeId,d);
  if(!entry||!entry.state)return;
  if(entry.status==='wrong'||entry.status==='invalid'||entry.status==='inactive'){
   markFeedback(donating?'Здесь надо отметить, сколько взяли из старшего разряда.':receiving?'Проверь, сколько единиц младшего разряда даёт размен, или открой подсказку.':'Цифра не подходит. Проверь выделенный разряд или открой подсказку.','error');
   if(keepFocus)focusCell();
   return;
  }
  if(!['correct','step-complete','complete'].includes(entry.status))return;
  state=entry.state;
  if(entry.status==='step-complete'||entry.status==='complete')hideHint();
  display();
  if(state.complete){
   const rem=plan.result?.remainder;
   const complete={op:plan.operator,a:plan.operands[0],b:plan.operands[1],value:plan.result.value,...(rem!==undefined?{remainder:rem}:{})};
   markFeedback('Верно! Решение завершено. Ответ: '+complete.value+(rem===undefined?'':', остаток '+rem)+'.','complete');
   if(keepFocus)message.focus({preventScroll:true});
   if(!notified){notified=true;if(root.isConnected&&typeof onComplete==='function')onComplete(complete);}
   return;
  }
  markFeedback(entry.status==='step-complete'?'Верно. Шаг завершён.':'Верно. Следующая клетка выделена.','good');
  if(keepFocus)focusCell();
 }
 function wire(slot,cell){
  slot.input.addEventListener('focus',()=>choose(cell.id));
  slot.input.addEventListener('pointerdown',()=>choose(cell.id));
  slot.input.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
   if(digitPattern.test(e.key)){
    if(cell.role==='borrow-ten'||cell.role==='borrow-donor')return; // Let regular input handle both characters.
    e.preventDefault();choose(cell.id);submit(e.key,true);
   }
   else if(e.key==='ArrowRight'||e.key==='ArrowLeft'||e.key==='ArrowDown'||e.key==='ArrowUp'){
    const list=pending();if(list.length<2)return;e.preventDefault();
    const i=list.findIndex(c=>c.id===cell.id),delta=e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1;
    choose(list[(i+delta+list.length)%list.length].id);focusCell();
   }
  });
  slot.input.addEventListener('input',e=>{
   if(e.isComposing)return;
   const value=slot.input.value;
   if(cell.role==='borrow-ten'&&value==='1'||cell.role==='borrow-donor'&&/^[-−]$/.test(value))return;
   slot.input.value='';
   if(value){choose(cell.id);submit(value,true);}
  });
  slot.input.addEventListener('paste',e=>{
   const value=e.clipboardData?.getData('text')?.trim();if(value==null)return;
   e.preventDefault();choose(cell.id);submit(value,true);
  });
 }
 function buildBoard(){
  board.replaceChildren();slots=new Map();rowNodes=new Map();columnNodes=new Map();
  const division=mode()==='division-angle';
  const columns=Number(plan.columns);
  const split=division?Number(plan.layout.dividerAt):columns;
  board.setAttribute('data-layout',mode());
  board.setAttribute('style','--column-count:'+columns);
  board.setAttribute('aria-label',division?'Запись деления уголком: делимое слева, делитель и частное справа':'Разряды и строки записи');
  const authored=new Map(plan.steps.flatMap(step=>step.cells).map(c=>[String(c.row)+':'+c.col,c]));
  const givens=new Map(plan.givens.map(c=>[String(c.row)+':'+c.col,c]));
  const grid=node('div',{class:'column-widget-grid'});
  for(const [i,row] of plan.rows.entries()){
   const key=String(row.id),line=node('div',{class:'column-widget-row','data-role':row.role,'data-row':key});
   rowNodes.set(key,line);
   line.append(node('span',{class:'column-widget-sign','aria-hidden':'true'},row.sign??''));
   for(let col=0;col<columns;col++){
    const c=givens.get(key+':'+col),s=authored.get(key+':'+col),rules=[];
    if(row.ruleBefore&&(!division||col<split))rules.push('rule-before');
    if(division&&i===0&&col>=split)rules.push('right-rule');
    if(division&&i<2&&col===split)rules.push('divider-start');
    const square=node('span',{class:'column-widget-square'+(rules.length?' '+rules.join(' '):''),'data-role':s?.role??c?.role});
    if(!columnNodes.has(col))columnNodes.set(col,[]);
    columnNodes.get(col).push(square);
    if(c)square.append(node('span',{class:'column-widget-given'},String(c.digit)));
    else if(s){
     const ink=node('span',{class:'column-widget-digit'});
     const input=node('input',{type:'text',maxlength:s.role==='borrow-ten'||s.role==='borrow-donor'?'2':'1',autocomplete:'off',spellcheck:'false',inputmode:'none',
      enterkeyhint:'next','aria-label':(s.role==='borrow-ten'||s.role==='borrow-donor'?'Размен, ':'Цифра, ')+describe(s),'aria-describedby':uid+'-step '+uid+'-prompt'});
     const slot={square,ink,input,cell:s};slots.set(s.id,slot);wire(slot,s);
     square.append(ink,input);
    }
    line.append(square);
   }
   grid.append(line);
  }
  board.append(grid);
 }

 function reset({a,b,op}={}){
  if(destroyed)return false;
  activeId=null;notified=false;hideHint();markFeedback('');
  try{plan=buildColumnPlan(op,a,b);state=createColumnState(plan);}
  catch{
   plan=null;state=null;board.replaceChildren();statement.textContent='';
   steps.textContent='Пример пока недоступен';prompt.textContent='Выбери подходящие целые числа для этой операции.';selectedLine.textContent='';
   keypad.hidden=true;options.hidden=true;return false;
  }
  keypad.hidden=false;options.hidden=false;
  const sign=shownOp[plan.operator]??plan.operator;
  statement.textContent=plan.operands[0]+' '+sign+' '+plan.operands[1];
  buildBoard();display();return true;
 }
 hintButton.addEventListener('click',()=>{
  if(destroyed||!state||state.complete)return;
  if(!hint.hidden){hideHint();return;}
  hint.textContent=pedagogicalHint(current(),plan.operator);hint.hidden=false;hintButton.setAttribute('aria-expanded','true');
 });
 device.addEventListener('click',()=>{
  if(destroyed||!state||state.complete)return;
  nativeKeys=!nativeKeys;display();focusCell();
 });
 reset({a,b,op});
 return {
  reset,
  getState(){return state&&{stepIndex:state.stepIndex,totalSteps:plan.steps.length,completed:state.complete,activeCellId:activeId,filledCount:Object.keys(state.values??{}).length};},
  destroy(){if(destroyed)return;destroyed=true;plan=null;state=null;root.remove();},
 };
}
