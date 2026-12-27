import test from 'node:test';
import assert from 'node:assert/strict';
import {writtenProductsModel,divisionCellLabels} from '../components/written-products.mjs';
test('each half of a division angle has its own place-value labels',()=>{
 const [{plan}]=writtenProductsModel(['58 000 : 700'],[{quotient:82,remainder:600}]);
 const labels=divisionCellLabels(plan);
 const cells=plan.steps.flatMap(s=>s.cells);
 for(const [role,expected] of [['quotient',['Частное, разряд справа 2','Частное, разряд справа 1']],['remainder',['Остаток, разряд справа 3','Остаток, разряд справа 2','Остаток, разряд справа 1']]]){
  assert.deepEqual(cells.filter(c=>c.role===role).map(c=>labels.get(c.id)),expected);
 }
 assert.equal(labels.size,cells.length);
 assert.ok(cells.filter(c=>c.role==='bring').every(c=>labels.get(c.id).startsWith('Снесённая цифра')));
 assert.equal(divisionCellLabels(writtenProductsModel(['12 + 19'],[31])[0].plan).size,0)
});
