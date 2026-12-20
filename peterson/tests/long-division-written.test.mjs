
import test from 'node:test';
import assert from 'node:assert/strict';
import {divisionArchetype,divisionPaperRows,divisionExplainRows,lessonDiagram} from '../components/archetypes.mjs';
function E(tag,attrs={},...children){return {tag,attrs,children:children.flat(Infinity).filter(x=>x!=null)}}
const all=(n,match)=>typeof n!=='object'?[]:(match(n)?[n]:[]).concat(n.children.flatMap(x=>all(x,match)));
const byClass=(n,cls)=>all(n,x=>x.attrs.class?.split(' ').includes(cls));
const read=n=>typeof n==='object'?n.children.map(read).join(''):String(n);

test('314 ÷ 5 is written as two real aligned subtractions with an intermediate 14',()=>{
 const d=divisionArchetype(314,5),first=divisionPaperRows(d,1),full=divisionPaperRows(d,2);
 assert.equal(first.quotient,'6');assert.equal(first.done,false);
 assert.deepEqual(first.rows,[{kind:'subtract',value:30,end:1},{kind:'rule',span:2,end:1},{kind:'bring',value:14,end:2}]);
 assert.equal(full.quotient,'62');assert.equal(full.done,true);
 assert.deepEqual(full.rows.slice(3),[{kind:'subtract',value:10,end:2},{kind:'rule',span:2,end:2},{kind:'remainder',value:4,end:2}]);
 const raw={kind:'division',dividend:314,divisor:5},a=lessonDiagram(raw,1,E),b=lessonDiagram(raw,2,E);
 assert.equal(read(byClass(a,'division-quotient')[0]),'6');assert.equal(byClass(a,'division-product').length,1);
 assert.equal(read(byClass(a,'division-bring')[0]),'14');assert.equal(byClass(a,'division-result').length,0);
 assert.equal(read(byClass(b,'division-quotient')[0]),'62');assert.deepEqual(byClass(b,'division-product').map(read),['30','10']);
 assert.equal(byClass(b,'division-product')[0].attrs.style,'grid-column:2 / span 2');
 assert.equal(byClass(b,'division-product')[1].attrs.style,'grid-column:3 / span 2');
 assert.equal(byClass(b,'division-remainder')[0].attrs.style,'grid-column:4 / span 1');
 assert.equal(byClass(b,'division-rule').length,2);
 assert.match(read(byClass(b,'division-verbal')[0]),/31 − 30 = 1\. Сносим 4: получаем 14\.14 − 10 = 4/);
});
test('retains interior and trailing zeros, and aligns all values to the dividend width',()=>{
 for(const [a,b,q,r] of [[1010,10,'101',0],[5000,50,'100',0],[1005,5,'201',0],[3,8,'0',3],[0,9,'0',0],[99999999,99999,'1000',999]]) {
  const d=divisionArchetype(a,b),paper=divisionPaperRows(d,99);
  assert.equal(paper.quotient,q);assert.equal(d.remainder,r);
  assert.equal(paper.rows.at(-1).value,r);
  for(const row of paper.rows)assert.ok(row.end>=0&&row.end<String(a).length&&('span' in row?row.span:String(row.value).length)<=row.end+1);
 }
 for(let a=0;a<9999;a+=37)for(let b=1;b<100;b+=9){
  const d=divisionArchetype(a,b),f=divisionPaperRows(d,99);
  assert.equal(d.quotient*b+d.remainder,a);assert.ok(d.remainder>=0&&d.remainder<b);
  for(const row of f.rows)assert.ok(('span' in row?row.span:String(row.value).length)<=row.end+1);
 }
});
test('explain withholds quotient on setup and advances sequential rows rather than global ticks',()=>{
 const d={kind:'division',dividend:580,divisor:7,scale:100},steps=[
  {action:'58 000 : 700 → 580 : 7'},
  {action:'58 : 7 → 8; 58 − 56 = 2'},
  {action:'20 : 7 → 2; 20 − 14 = 6'},
  {action:'6 × 100 = 600'},
 ];
 assert.deepEqual(steps.map((_,i)=>divisionExplainRows(steps,i,d)),[0,1,2,2]);
 assert.match(read(lessonDiagram(d,2,E)),/после сокращения.*Остаток после сокращения: 6/);
 assert.doesNotMatch(read(lessonDiagram(d,2,E)),/600/);
 assert.equal(read(byClass(lessonDiagram(d,0,E),'division-quotient')[0]),'');
});
test('multi-example notebook shows every checked angle while explain resets for its own example',()=>{
 const base={kind:'division_sequence',problems:[[314,5],[1010,10]]};
 const s=[
  {action:'31 − 30 = 1',visual_state:{...base,problem_index:0}},
  {action:'14 − 10 = 4',visual_state:{...base,problem_index:0}},
  {action:'10 − 10 = 0',visual_state:{...base,problem_index:1}},
  {action:'1 − 0 = 1',visual_state:{...base,problem_index:1}},
  {action:'10 − 10 = 0',visual_state:{...base,problem_index:1}},
 ];
 assert.deepEqual(s.map((_,i)=>divisionExplainRows(s,i,base)),[1,2,1,2,3]);
 const next=lessonDiagram(s[2].visual_state,divisionExplainRows(s,2,base),E);
 assert.equal(read(byClass(next,'division-quotient')[0]),'1');
 const notebook=lessonDiagram(base,Number.MAX_SAFE_INTEGER,E);
 assert.deepEqual(byClass(notebook,'division-quotient').map(read),['62','101']);
 assert.equal(byClass(notebook,'division-figure').length,2);
});

test('only an explicit equation for the next zero digit and same divisor opens it',()=>{
 const d={kind:'division',dividend:371000,divisor:700};
 const s=[
  {action:'371 000 : 700; начинаем с 3 710'},
  {action:'3 710 − 3 500 = 210'},
  {action:'2 100 − 2 100 = 0'},
  {action:'0 : 700 = 0'},
  {action:'530 × 700 = 371 000'},
 ];
 assert.deepEqual(s.map((_,i)=>divisionExplainRows(s,i,d)),[0,1,2,3,3]);
 for(const action of ['0 : 7 = 0','20 : 700 = 0','0 : 700 = 00','0 : 700 = 1','Проверка: 0 : 700 = 0','0 : 700 = 0; начинаем','В условии 0 : 700','371 000 : 700 = 530']){
  const steps=s.map((row,i)=>i===3?{action}:row);
  assert.deepEqual(steps.map((_,i)=>divisionExplainRows(steps,i,d)),[0,1,2,2,2],action);
 }
 const elsewhere={kind:'division_sequence',problems:[[371000,700],[314,5]]};
 const crossed=s.map((row,i)=>({...row,visual_state:{...elsewhere,problem_index:i===3?1:0}}));
 assert.equal(divisionExplainRows(crossed,2,elsewhere),2);
 assert.equal(divisionExplainRows(crossed,4,elsewhere),1); // new contiguous segment, not a division step from the other example
});
