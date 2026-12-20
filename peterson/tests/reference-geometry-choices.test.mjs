import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderReferenceGeometry} from '../components/reference-geometry-choices.mjs';
import {answerShape,gradeFields} from '../components/archetypes.mjs';
import {validReferenceCard} from '../components/reference-mode.mjs';
const cards=['004-9','031-1','045-4-star'].map(s=>JSON.parse(readFileSync(new URL('../data/reference-2025/workbook/part-2/peterson-ref2025-workbook-2-'+s+'.json',import.meta.url))));
const engine=JSON.parse(readFileSync(new URL('../registry/engine-index.json',import.meta.url)));
const index=JSON.parse(readFileSync(new URL('../registry/REFERENCE_INDEX_2025.json',import.meta.url)));
const app=readFileSync(new URL('../components/app.mjs',import.meta.url),'utf8');
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
class Element {
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.textContent='';}
 setAttribute(k,v){this.attrs[k]=v;}
 append(...children){this.children.push(...children);}
}
const doc={createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t)};
const flatten=(x)=>[x,...x.children.flatMap(flatten)];
test('new cards belong exclusively to explicit reference routes',()=>{
 for(const c of cards){
  const row=index.books.workbook[2].find(x=>x.id===c.id);
  assert.ok(row);
  assert.ok(validReferenceCard(c,{...row,part:2}));
  assert.equal(c.edition_verified,false);
  assert.ok(!engine.books.workbook[2].some(x=>x.id===c.id));
 }
 assert.match(app,/reference-geometry-choices\.mjs\?v=/);
 assert.match(sw,/'components\/reference-geometry-choices\.mjs'/);
});
test('all numeric and letter answers verify with correct order and deliberate negatives',()=>{
 const yes=[['Илья','Добрыня','Алёша'],['в'],['C']],no=[['Алёша','Добрыня','Илья'],['б'],['D']];
 for(const [i,c] of cards.entries()){
  const sh=answerShape(c.answer,c.input);
  assert.equal(gradeFields(sh,yes[i]),true);
  assert.equal(gradeFields(sh,no[i]),false);
  for(const p of c.practice)assert.equal(gradeFields(answerShape(p.answer,p.input),[String(p.answer)]),true);
 }
});
test('original diagrams show geometry and not solution flags',()=>{
 for(const [i,c] of cards.slice(1).entries()){
  const model=flatten(renderReferenceGeometry(c.visualization,doc));
  assert.equal(model.filter(n=>n.tagName==='svg').length,i===0?3:4);
  assert.ok(!model.some(n=>/верн|симметрич|нечёт|невозмож|ответ/i.test((n.attrs['aria-label']??'')+' '+n.textContent)));
 }
 const p=cards[1].visualization.pairs;
 assert.deepEqual(p.filter(q=>q.left.every(([x,y],i)=>q.right[i][0]===-x&&q.right[i][1]===y)).map(q=>q.label),['в']);
 const graph=cards[2].visualization.graphs;
 assert.deepEqual(graph.map(q=>q.points.filter((_,i)=>q.edges.filter(e=>e.includes(i)).length%2).length),[2,2,4,0]);
 const d=graph.at(-1),canonical=(a,b)=>a<b?a+','+b:b+','+a;
 const route=[1,2,3,4,1,5,3,7,2,5,4,6,1].map(n=>n-1);
 assert.deepEqual(route.slice(1).map((b,i)=>canonical(route[i],b)).sort(),d.edges.map(([a,b])=>canonical(a,b)).sort());
});
