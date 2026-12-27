
// Pure decimal arithmetic and the order in which written cells may be filled.
export const MAX_COLUMN_OPERAND=99_999_999;
export const MAX_COLUMN_MULTIPLIER=99_999;
const OPS=Object.freeze({'+':'+','-':'-','−':'-','*':'*','×':'*','·':'*','/':'/','÷':'/',':':'/'});
const DECIMAL=/^[0-9]{1,8}$/;
const decimal=value=>{
 if(typeof value==='string'){
  const s=value.trim();
  if(!DECIMAL.test(s))return null;
  value=Number(s);
 }
 return Number.isSafeInteger(value)&&value>=0&&value<=MAX_COLUMN_OPERAND?(value===0?0:value):null;
};
const chars=n=>String(n).split('').map(Number);
const places=n=>chars(n).reverse();
const issue=(code,message)=>({ok:false,code,message});
export function validateColumnOperands(op,left,right){
 const operator=typeof op==='string'&&Object.hasOwn(OPS,op.trim())?OPS[op.trim()]:null;
 if(!operator)return issue('operator','Выбери +, −, × или ÷.');
 const a=decimal(left),b=decimal(right);
 if(a===null||b===null)return issue('operand','Введи целые числа от 0 до 99 999 999, без дробей и знаков.');
 if(operator==='-'&&a<b)return issue('negative','Для вычитания первое число не должно быть меньше второго.');
 if(operator==='*'&&(a>MAX_COLUMN_MULTIPLIER||b>MAX_COLUMN_MULTIPLIER))return issue('multiplication-limit','Для умножения используй числа до 99 999.');
 if(operator==='/'&&b===0)return issue('zero-divisor','Делить на ноль нельзя.');
 if(operator==='/'&&b>MAX_COLUMN_MULTIPLIER)return issue('divisor-limit','Делитель должен быть не больше 99 999.');
 return {ok:true,operator,operands:[a,b]};
}

const gridValue=(role,value)=>Number.isInteger(value)&&(role==='borrow-donor'?value===-1:role==='borrow-ten'?value===10:value>=0&&value<=9);
function builder(operator,a,b,result,columns,layout={kind:'stacked'}){
 const rows=[],givens=[],steps=[],rowIds=new Set(),cells=new Set();
 const row=(id,role,label,extra={})=>{
  if(rowIds.has(id))throw Error('Repeated grid row');
  rows.push({id,role,label,...extra});rowIds.add(id);return id;
 };
 const cell=(row,col,digit,role)=>{
  if(!rowIds.has(row)||!Number.isInteger(col)||col<0||col>=columns||!gridValue(role,digit))throw Error('Invalid grid cell');
  const id=row+':'+col;
  if(cells.has(id))throw Error('Repeated grid cell');
  cells.add(id);return {id,row,col,digit,role};
 };
 const at=(row,n,right,role)=>chars(n).map((d,i,v)=>cell(row,right-v.length+1+i,d,role));
 const given=(row,n,right,role)=>givens.push(...at(row,n,right,role));
 const step=(kind,prompt,explanation,required,meta={})=>{
  if(!required.length)throw Error('Empty written step');
  steps.push({id:'s'+(steps.length+1),kind,prompt,explanation,cells:required,...meta});
 };
 const plan={id:operator+':'+a+':'+b,operator,operands:[a,b],result,columns,layout,rows,givens,steps:[]};
 return {plan,step,row,cell,at,given,steps};
}
const stackRows=(w,a,b,symbol)=>{
 w.row('top','operand','Верхнее число');
 w.row('bottom','operand','Нижнее число',{sign:symbol});
 w.given('top',a,w.plan.columns-1,'operand');
 w.given('bottom',b,w.plan.columns-1,'operand');
};
const placeName=i=>['единиц','десятков','сотен','тысяч','десятков тысяч','сотен тысяч','миллионов','десятков миллионов','сотен миллионов','миллиардов'][i]??'следующего разряда';
function addition(a,b){
 const value=a+b,ad=places(a),bd=places(b),columns=String(value).length,w=builder('+',a,b,{value},columns);
 let carry=0;
 const calc=Array.from({length:columns},(_,i)=>{
  const left=ad[i]??0,right=bd[i]??0,carryIn=carry,total=left+right+carryIn,digit=total%10;
  carry=Math.floor(total/10);
  return {i,left,right,carryIn,total,digit,carryOut:carry};
 });
 if(calc.some(x=>x.carryOut))w.row('carry','carry','Переносы при сложении');
 stackRows(w,a,b,'+');
 w.row('result','result','Сумма',{ruleBefore:true});
 for(const v of calc){
  const c=columns-1-v.i,answer=[w.cell('result',c,v.digit,'answer')];
  if(v.carryOut)answer.push(w.cell('carry',c-1,v.carryOut,'carry'));
  const prompt='Сложи цифры разряда '+placeName(v.i)+(v.carryIn?' с переносом справа':'')+'. Запиши цифру суммы'+(v.carryOut?' и перенос в соседний разряд.':'.');
  const expression=v.left+' + '+v.right+(v.carryIn?' + '+v.carryIn:'')+' = '+v.total+'.';
  w.step('add-digit',prompt,expression+(v.carryOut?' Пишем '+v.digit+', переносим '+v.carryOut+' влево.':''),answer,{place:v.i,carryIn:v.carryIn,carryOut:v.carryOut});
 }
 w.plan.steps=w.steps;return w.plan;
}
function subtraction(a,b){
 const value=a-b,ad=places(a),bd=places(b),columns=ad.length,qual=String(value).length,w=builder('-',a,b,{value},columns);
 const calc=[],active=ad.slice();
 for(let i=0;i<columns;i++){
  const lower=bd[i]??0;
  let upper=active[i],borrow=null;
  if(upper<lower){
   let donor=i+1;while(donor<columns&&active[donor]===0)donor++;
   if(donor>=columns)throw Error('Subtraction did not balance');
   active[donor]--;
   const changes=[{place:donor,digit:active[donor]}];
   for(let j=donor-1;j>i;j--){active[j]=9;changes.push({place:j,digit:9});}
   borrow={donor,changes};upper+=10;
  }
  calc.push({i,upper,lower,digit:upper-lower,borrow});
 }
 for(const v of calc)if(v.borrow){
  w.row('borrow-from-'+v.i,'borrow','Откуда заняли для разряда '+placeName(v.i));
  w.row('borrow-'+v.i,'borrow','Размен для разряда '+placeName(v.i));
 }
 stackRows(w,a,b,'−');
 w.row('result','result','Разность',{ruleBefore:true});
 for(const v of calc){
  const c=columns-1-v.i;
  if(v.borrow){
   const {donor,changes}=v.borrow,id='borrow-'+v.i;
   const requirements=[w.cell('borrow-from-'+v.i,columns-1-donor,-1,'borrow-donor'),
    ...changes.map(x=>w.cell(id,columns-1-x.place,x.digit,'borrow-adjusted'))];
   requirements.push(w.cell(id,c,10,'borrow-ten'));
   const detail=changes.length>1?' В разрядах между ними остаётся по 9.':'';
   w.step('borrow','Поставь −1 над разрядом, из которого занимаешь. Запиши, сколько там осталось, и отметь 10 в разряде, который получил размен.',
    'Заняли 1 из разряда '+placeName(donor)+'. После размена в разряде '+placeName(v.i)+' прибавилось 10, теперь там '+v.upper+'.'+detail,
    requirements,{place:v.i,donor,changed:changes});
  }
  if(v.i<qual){
   w.step('subtract-digit','Вычти нижнюю цифру из верхней в разряде '+placeName(v.i)+'.',
    v.upper+' − '+v.lower+' = '+v.digit+'.', [w.cell('result',c,v.digit,'answer')],{place:v.i,adjustedMinuend:v.upper});
  }
 }
 w.plan.steps=w.steps;return w.plan;
}
function multiplication(a,b){
 const value=a*b,ad=places(a),bd=places(b),out=String(value).length,columns=Math.max(ad.length,bd.length,out),single=bd.length===1;
 const w=builder('*',a,b,{value},columns);
 const calculations=bd.map((num,shift)=>{
  if(num===0||a===0)return {num,shift,actions:[{i:0,left:ad[0],carryIn:0,total:0,digit:0,carryOut:0}],digits:[0]};
  let carry=0;
  const actions=ad.map((left,i)=>{
   const carryIn=carry,total=left*num+carryIn,digit=total%10;
   carry=Math.floor(total/10);
   return {i,left,carryIn,total,digit,carryOut:carry};
  });
  const digits=actions.map(v=>v.digit);
  if(carry)digits.push(carry);
  return {num,shift,actions,digits};
 });
 for(const v of calculations)if(v.actions.some(s=>s.carryOut))w.row('multiply-carry-'+v.shift,'carry','Переносы при умножении · строка '+(v.shift+1));
 stackRows(w,a,b,'×');
 if(!single){
  for(const v of calculations)w.row('partial-'+v.shift,'partial','Неполное произведение '+(v.shift+1),{shift:v.shift,ruleBefore:v.shift===0});
 }
 let carry=0;
 const add=Array.from({length:out},(_,i)=>{
  const digits=calculations.map(v=>v.digits[i-v.shift]??0),carryIn=carry,total=digits.reduce((n,x)=>n+x,carryIn),digit=total%10;
  carry=Math.floor(total/10);
  return {i,digits,carryIn,total,digit,carryOut:carry};
 });
 if(!single&&add.some(x=>x.carryOut))w.row('sum-carry','carry','Переносы при сложении произведений');
 w.row('result','result','Произведение',{ruleBefore:true});
 for(const v of calculations){
  const target=single?'result':'partial-'+v.shift,role=single?'answer':'partial',right=columns-1-v.shift;
  for(const act of v.actions){
   const col=right-act.i,answer=[w.cell(target,col,act.digit,role)];
   if(act.carryOut)answer.push(w.cell('multiply-carry-'+v.shift,col-1,act.carryOut,'carry'));
   const wording=(v.num===0||a===0)?'Запиши цифру для произведения с нулём.':
    'Умножь верхнюю цифру в текущем разряде на цифру множителя'+(act.carryIn?' и прибавь перенос':'')+'.';
   w.step('multiply-digit',wording+(act.carryOut?' Запиши цифру и перенос.':''),
    act.left+' × '+v.num+(act.carryIn?' + '+act.carryIn:'')+' = '+act.total+'.'+(act.carryOut?' Переносим '+act.carryOut+' влево.':''),
    answer,{place:act.i,shift:v.shift,carryIn:act.carryIn,carryOut:act.carryOut});
  }
  if(v.digits.length>v.actions.length){
   const last=v.digits.at(-1),i=v.digits.length-1;
   w.step('leading-carry','Запиши оставшийся перенос слева.','Слева записываем '+last+'.',[w.cell(target,right-i,last,role)],{place:i,shift:v.shift});
  }
 }
 if(!single){
  for(const v of add){
   const col=columns-1-v.i,answer=[w.cell('result',col,v.digit,'answer')];
   if(v.carryOut)answer.push(w.cell('sum-carry',col-1,v.carryOut,'carry'));
   w.step('sum-partials','Сложи неполные произведения в разряде '+placeName(v.i)+(v.carryIn?' с переносом':'')+'.'+(v.carryOut?' Запиши также перенос.':''),
    v.digits.join(' + ')+(v.carryIn?' + '+v.carryIn:'')+' = '+v.total+'.'+(v.carryOut?' Переносим '+v.carryOut+' влево.':''),
    answer,{place:v.i,carryIn:v.carryIn,carryOut:v.carryOut});
  }
 }
 w.plan.steps=w.steps;return w.plan;
}
function division(a,b){
 // With exact division we can discard matching final zeroes before using the angle.
 // Keep the original operands for the exercise title, history, and result checks.
 if(a>0 && a%b===0 && a%10===0 && b%10===0){
  let x=a,y=b;
  while(x%10===0 && y%10===0){x/=10;y/=10;}
  const plan=division(x,y);
  plan.id='/:'+a+':'+b; plan.operands=[a,b];
  const note='Убираем одинаковое число нулей в конце обоих чисел: '+a+' : '+b+' = '+x+' : '+y+'. ';
  plan.steps[0].prompt=note+plan.steps[0].prompt;
  plan.steps[0].explanation=note+plan.steps[0].explanation;
  return plan;
 }
 const dividend=chars(a),v=Math.floor(a/b),remainder=a%b,left=dividend.length,columns=left+Math.max(String(v).length,String(b).length);
 const w=builder('/',a,b,{value:v,quotient:v,remainder},columns,{kind:'division-angle',dividerAt:left,quotientRow:'product-0'});
 w.row('division-head','division-head','Делимое и делитель');
 w.given('division-head',a,left-1,'dividend');
 w.given('division-head',b,left+String(b).length-1,'divisor');
 let rem=0,started=false;
 const calc=[];
 for(let i=0;i<dividend.length;i++){
  const partial=rem*10+dividend[i],digit=Math.floor(partial/b),product=digit*b;
  rem=partial-product;
  if(started||digit>0||i===dividend.length-1){started=true;calc.push({end:i,partial,digit,product,remainder:rem,next:dividend[i+1]??null});}
 }
 for(const [j,v] of calc.entries()){
  w.row('product-'+j,'division-product','Вычитаемое '+(j+1),{sign:'−',...(j===0?{alsoQuotient:true}:{})});
  w.row('difference-'+j,'division-difference',v.next===null?'Остаток':'Разность '+(j+1),{ruleBefore:true});
  if(v.next!==null&&v.remainder===0)w.row('bring-'+j,'division-bring','Снесённая цифра '+(j+1));
 }
 for(const [j,v] of calc.entries()){
  const m={partial:v.partial,end:v.end,index:j};
  w.step('quotient-digit','Определи следующую цифру частного. Сколько раз делитель помещается в неполном делимом?',
   v.partial+' ÷ '+b+': цифра частного '+v.digit+'.',[w.cell('product-0',left+j,v.digit,'quotient')],m);
  w.step('division-product','Умножь записанную цифру частного на делитель. Запиши произведение под неполным делимым справа.',
   v.digit+' × '+b+' = '+v.product+'.',w.at('product-'+j,v.product,v.end,'division-product'),m);
  w.step('division-subtract','Вычти записанное произведение из неполного делимого.',
   v.partial+' − '+v.product+' = '+v.remainder+'.',w.at('difference-'+j,v.remainder,v.end,v.next===null?'remainder':'division-difference'),m);
  if(v.next!==null){
   const r=(v.remainder===0?'bring-':'difference-')+j;
   w.step('bring-down','Снеси следующую цифру делимого.',
    'Сносим '+v.next+'. Новое неполное делимое: '+(v.remainder*10+v.next)+'.',[w.cell(r,v.end+1,v.next,'bring')],m);
  }
 }
 w.plan.steps=w.steps;return w.plan;
}
export function buildColumnPlan(op,left,right){
 const valid=validateColumnOperands(op,left,right);
 if(!valid.ok){const e=new RangeError(valid.message);e.code=valid.code;throw e;}
 const [a,b]=valid.operands;
 switch(valid.operator){
 case '+':return addition(a,b);
 case '-':return subtraction(a,b);
 case '*':return multiplication(a,b);
 default:return division(a,b);
 }
}

export function createColumnState(plan){
 return {planId:plan.id,stepIndex:0,values:{},complete:false};
}
export function getColumnStep(plan,state){
 return state?.planId===plan.id&&!state.complete&&Number.isSafeInteger(state.stepIndex)&&state.stepIndex>=0?plan.steps[state.stepIndex]??null:null;
}
export function applyColumnInput(plan,state,cellId,input){
 const done=(status,value=state,feedback)=>feedback===undefined?{state:value,status}:{state:value,status,feedback};
 const digit=typeof input==='string'&&/^(?:[0-9]|10|[-−]1)$/.test(input)?Number(input.replace('−','-')):input;
 if(typeof cellId!=='string'||!Number.isInteger(digit)||digit< -1||digit>10||state?.planId!==plan.id||!state.values)return done('invalid',state,'Нужна одна цифра от 0 до 9.');
 if(Object.hasOwn(state.values,cellId))return done('already');
 const step=getColumnStep(plan,state),cell=step?.cells.find(c=>c.id===cellId);
 if(!cell)return done('inactive',state,'Сначала заполни клетки текущего шага.');
 if((digit===10&&cell.role!=='borrow-ten')||(digit===-1&&cell.role!=='borrow-donor'))return done('invalid',state,'Это отметка для другой клетки размена.');
 if(cell.digit!==digit)return done('wrong',state,'Пока не совпало. Проверь этот разряд.');
 const values={...state.values,[cellId]:digit};
 const end=step.cells.every(c=>Object.hasOwn(values,c.id));
 const stepIndex=state.stepIndex+(end?1:0),complete=stepIndex===plan.steps.length,next={...state,values,stepIndex,complete};
 return done(complete?'complete':end?'step-complete':'correct',next,end?step.explanation:undefined);
}
