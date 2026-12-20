
import test from 'node:test';
import assert from 'node:assert/strict';
import {
 buildColumnPlan,validateColumnOperands,createColumnState,getColumnStep,applyColumnInput,
} from '../column-engine.mjs';

const cells=(p,role)=>p.steps.flatMap(s=>s.cells).filter(c=>c.role===role);
const digitString=(list)=>[...list].sort((a,b)=>a.col-b.col).map(c=>c.digit).join('');
const rowValue=(p,row)=>p.steps.flatMap(s=>s.cells).filter(c=>c.row===row)
 .reduce((n,c)=>n+c.digit*10**(p.columns-1-c.col),0);
function walkPlan(plan) {
 let state=createColumnState(plan);
 for(const step of plan.steps){
  assert.equal(getColumnStep(plan,state)?.id,step.id);
  for(const [i,cell] of step.cells.entries()){
   const out=applyColumnInput(plan,state,cell.id,String(cell.digit));
   const last=i===step.cells.length-1;
   assert.equal(out.status,last?(step===plan.steps.at(-1)?'complete':'step-complete'):'correct');
   assert.notEqual(out.state,state);state=out.state;
  }
 }
 assert.equal(state.complete,true);assert.equal(getColumnStep(plan,state),null);
 return state;
}
test('validation is strict and bounds multiplication/division by their school notation widths',()=>{
 assert.deepEqual(validateColumnOperands('×',' 136 ','24'),{ok:true,operator:'*',operands:[136,24]});
 assert.deepEqual(validateColumnOperands(':',0,9),{ok:true,operator:'/',operands:[0,9]});
 assert.deepEqual(validateColumnOperands('−',0,0),{ok:true,operator:'-',operands:[0,0]});
 for(const [op,a,b,code] of [['x',1,2,'operator'],['+',NaN,3,'operand'],['+',0.5,3,'operand'],['+',-1,3,'operand'],['+',null,3,'operand'],['+','1e3','1','operand'],['+','',3,'operand'],['+',100000000,1,'operand'],
  ['-',1,2,'negative'],['/',4,0,'zero-divisor'],['/',5,100000,'divisor-limit'],['*',100000,1,'multiplication-limit']]){
  assert.equal(validateColumnOperands(op,a,b).code,code);
  assert.throws(()=>buildColumnPlan(op,a,b),e=>e instanceof RangeError&&e.code===code);
 }
});
test('addition writes one place at a time, with real carries in the column to the left',()=>{
 const p=buildColumnPlan('+',507,86);
 assert.equal(p.result.value,593);assert.deepEqual(p.steps.map(s=>s.kind),['add-digit','add-digit','add-digit']);
 assert.equal(digitString(cells(p,'answer')),'593');
 const first=p.steps[0];assert.equal(first.cells.find(c=>c.role==='carry').col,first.cells.find(c=>c.role==='answer').col-1);
 assert.equal(first.cells.find(c=>c.role==='carry').digit,1);assert.equal(p.steps[1].carryIn,1);
 const max=buildColumnPlan('+',99999999,99999999);assert.equal(max.columns,9);assert.equal(rowValue(max,'result'),199999998);
});
test('1000−7 visibly borrows across zeros then subtracts digit by digit without a leading zero',()=>{
 const p=buildColumnPlan('-',1000,7),[borrow,...rest]=p.steps;
 assert.equal(borrow.kind,'borrow');assert.equal(borrow.donor,3);
 assert.deepEqual(borrow.changed,[{place:3,digit:0},{place:2,digit:9},{place:1,digit:9}]);
 assert.deepEqual(borrow.cells.map(c=>[c.col,c.digit,c.role]),[[0,-1,'borrow-donor'],[0,0,'borrow-adjusted'],[1,9,'borrow-adjusted'],[2,9,'borrow-adjusted'],[3,10,'borrow-ten']]);
 assert.deepEqual(rest.map(s=>s.adjustedMinuend),[10,9,9]);assert.equal(digitString(cells(p,'answer')),'993');
 assert.equal(digitString(cells(buildColumnPlan('-',415,415),'answer')),'0');
});
test('multiplication stages shifted partials, zero rows, carries and written addition',()=>{
 const p=buildColumnPlan('*',123,45);
 assert.equal(p.result.value,5535);assert.equal(rowValue(p,'partial-0'),615);assert.equal(rowValue(p,'partial-1'),4920);
 assert.equal(rowValue(p,'result'),5535);
 assert.equal(p.rows.find(r=>r.id==='partial-1').shift,1);
 assert.ok(p.steps.some(s=>s.kind==='sum-partials'));
 const zero=buildColumnPlan('*',205,305);
 assert.equal(rowValue(zero,'partial-1'),0);
 assert.deepEqual(zero.steps.flatMap(s=>s.cells).filter(c=>c.row==='partial-1').map(c=>c.digit),[0]);
 assert.equal(rowValue(zero,'result'),62525);
 const single=buildColumnPlan('*',78,9);assert.equal(rowValue(single,'result'),702);assert.ok(single.steps.some(s=>s.kind==='leading-carry'));assert.equal(single.rows.some(r=>r.role==='partial'),false);
});
test('division aligns operands within the angle and writes product, subtraction, bring-down and zero quotient digits',()=>{
 const p=buildColumnPlan('/',314,5);
 assert.deepEqual(p.result,{value:62,quotient:62,remainder:4});
 assert.deepEqual(p.layout,{kind:'division-angle',dividerAt:3,quotientRow:'product-0'});
 assert.deepEqual(p.steps.map(s=>s.kind),['quotient-digit','division-product','division-subtract','bring-down','quotient-digit','division-product','division-subtract']);
 assert.deepEqual(p.givens.map(c=>[c.col,c.digit,c.role]),[[0,3,'dividend'],[1,1,'dividend'],[2,4,'dividend'],[3,5,'divisor']]);
 assert.equal(digitString(cells(p,'quotient')),'62');
 assert.deepEqual(cells(p,'division-product').map(x=>[x.col,x.digit]),[[0,3],[1,0],[1,1],[2,0]]);
 assert.deepEqual(p.steps.find(s=>s.kind==='bring-down').cells.map(x=>[x.row,x.col,x.digit]),[['difference-0',2,4]]);
 assert.equal(digitString(cells(p,'remainder')),'4');
 for(const [a,b,q,r] of [[583,7,83,2],[530,5,106,0],[1010,10,101,0],[5000,50,100,0],[58000,700,82,600],[3,8,0,3],[0,9,0,0],[99999999,99999,1000,999]]){
  const k=buildColumnPlan('/',a,b);assert.equal(digitString(cells(k,'quotient')),String(q));assert.equal(digitString(cells(k,'remainder')),String(r));
 }
});
test('only active cells may be solved, one digit at a time; errors leave progression unchanged',()=>{
 const plan=buildColumnPlan('+',99,1),start=createColumnState(plan),first=plan.steps[0],value=first.cells[0],carry=first.cells[1],future=plan.steps[1].cells[0];
 assert.equal(applyColumnInput(plan,start,future.id,future.digit).status,'inactive');
 const wrong=applyColumnInput(plan,start,value.id,9);assert.equal(wrong.status,'wrong');assert.equal(wrong.state,start);
 for(const x of ['00',' 1',-1,10,null,'e'])assert.equal(applyColumnInput(plan,start,value.id,x).status,'invalid');
 const partial=applyColumnInput(plan,start,carry.id,carry.digit);
 assert.equal(partial.status,'correct');assert.equal(partial.state.stepIndex,0);assert.equal(partial.feedback,undefined);assert.deepEqual(start.values,{});
 const saved=applyColumnInput(plan,partial.state,value.id,value.digit);
 assert.equal(saved.status,'step-complete');assert.equal(saved.state.stepIndex,1);assert.match(saved.feedback,/переносим/);
 assert.equal(applyColumnInput(plan,saved.state,value.id,value.digit).status,'already');
 assert.equal(applyColumnInput(buildColumnPlan('+',1,2),start,value.id,0).status,'invalid');
 assert.equal(walkPlan(plan).complete,true);
});
test('bounded arithmetic property test: result, carry grid, unique positions and full progression',()=>{
 for(let a=0;a<761;a+=23)for(let b=0;b<567;b+=29)for(const [op,value] of [['+',a+b],['-',a-b],['*',a*b],['/',Math.floor(a/b)]]){
  if(op==='-'&&a<b||op==='/'&&b===0)continue;
  const p=buildColumnPlan(op,a,b),all=[...p.givens,...p.steps.flatMap(s=>s.cells)],declared=new Set(p.rows.map(r=>r.id));
  assert.equal(p.result.value,value);
  assert.equal(new Set(all.map(c=>c.id)).size,all.length);
  assert.ok(all.every(c=>declared.has(c.row)&&Number.isInteger(c.col)&&c.col>=0&&c.col<p.columns&&(c.role==='borrow-donor'?c.digit===-1:c.role==='borrow-ten'?c.digit===10:c.digit>=0&&c.digit<=9)));
  if(op==='/'){
   assert.equal(a,p.result.quotient*b+p.result.remainder);assert.ok(p.result.remainder<b);
   assert.equal(digitString(cells(p,'quotient')),String(value));
  }else assert.equal(rowValue(p,'result'),value);
  assert.equal(Object.keys(walkPlan(p).values).length,all.length-p.givens.length);
 }
});

test('741−286 uses 10 only in the receiving cells, not 1, and yields 455',()=>{
 const plan=buildColumnPlan('-',741,286);let state=createColumnState(plan);
 const marks=[],donors=[];
 for(const step of plan.steps)for(const cell of step.cells){
  if(cell.role==='borrow-ten'){
   marks.push([step.place,cell.digit]);
   assert.equal(applyColumnInput(plan,state,cell.id,'1').status,'wrong');
  }else assert.equal(applyColumnInput(plan,state,cell.id,'10').status,'invalid');
  if(cell.role==='borrow-donor'){
   donors.push([step.place,cell.col,cell.digit]);
   assert.equal(applyColumnInput(plan,state,cell.id,'1').status,'wrong');
   assert.notEqual(applyColumnInput(plan,state,cell.id,'−1').status,'invalid');
  }else assert.equal(applyColumnInput(plan,state,cell.id,'−1').status,'invalid');
  const next=applyColumnInput(plan,state,cell.id,String(cell.digit));
  assert.ok(['correct','step-complete','complete'].includes(next.status));state=next.state;
 }
 assert.deepEqual(marks,[[0,10],[1,10]]);
 assert.deepEqual(donors,[[0,1,-1],[1,0,-1]]);
 assert.equal(plan.result.value,455);assert.equal(state.complete,true);
});
