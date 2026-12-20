
import test from 'node:test';
import assert from 'node:assert/strict';
import {starterDiagram,lessonDiagram} from '../components/archetypes.mjs';
function E(tag,attrs={},...children){
 return {tag,attrs,children:children.flat(Infinity).filter(x=>x!=null),setAttribute(k,v){this.attrs[k]=v},append(...c){this.children.push(...c)}};
}
const doc={createElementNS(ns,n){assert.equal(ns,'http://www.w3.org/2000/svg');return E(n)}};
const d={kind:'line_reflection',axis:{orientation:'vertical',at:3},vertices:[[0,1],[1,0],[2,2]],closed:true,reveal_at_step:2};
const all=(n,match)=>typeof n!=='object'?[]:(match(n)?[n]:[]).concat(n.children.flatMap(x=>all(x,match)));
const byClass=(n,cls)=>all(n,x=>x.attrs.class===cls);
const read=n=>typeof n!=='object'?String(n):n.children.map(read).join(' ');
test('only an explicitly approved reflection with a valid delayed reveal appears in Solve',()=>{
 assert.equal(starterDiagram(d,E,doc),null);
 for(const x of [{show_in_solve:'true'},{show_in_solve:true,reveal_at_step:0},{show_in_solve:true,reveal_at_step:1},{show_in_solve:true,reveal_at_step:'2'},{show_in_solve:true,vertices:[[25,0]]}]){
  assert.equal(starterDiagram({...d,...x},E,doc),null);
 }
 const n=starterDiagram({...d,show_in_solve:true},E,doc),shown=lessonDiagram(d,2,E,doc);
 assert.equal(byClass(n,'refl-axis').length,1);assert.equal(byClass(n,'refl-dot').length,3);
 assert.equal(byClass(n,'refl-square').length,0);assert.equal(byClass(n,'refl-reflected').length,0);
 assert.match(read(n),/Координаты исходных вершин/);assert.doesNotMatch(read(n),/→|\(6; 1\)|пунктир/);
 assert.equal(byClass(shown,'refl-square').length,3);assert.match(read(shown),/\(0; 1\) → \(6; 1\)/);
});
test('the starter viewBox ignores hidden points, including with near-boundary reflections',()=>{
 const a={kind:'line_reflection',axis:{orientation:'vertical',at:1},vertices:[[-10,1]],reveal_at_step:2,show_in_solve:true};
 const before=starterDiagram(a,E,doc),after=lessonDiagram(a,2,E,doc),box=n=>all(n,x=>x.tag==='svg')[0].attrs.viewBox;
 assert.notEqual(box(before),box(after));assert.doesNotMatch(read(before),/\(12; 1\)/);
});
test('cannot opt arbitrary tables or other completed diagrams into Solve; old safe schematics remain',()=>{
 assert.equal(starterDiagram({kind:'unit_table',columns:['До','После'],rows:[['2',10000]],show_in_solve:true,reveal_at_step:3},E,doc),null);
 assert.equal(starterDiagram({kind:'equations',problems:['x = 42'],show_in_solve:true,reveal_at_step:3},E,doc),null);
 assert.equal(starterDiagram({kind:'marked_segment',labels:['А','Б']},E,doc).tag,'figure');
 const fan=starterDiagram({kind:'triangle_fan',rays:4,bases:2},E,doc);
 assert.equal(byClass(fan,'fan-ray').length,4);assert.doesNotMatch(read(fan),/Всего|12/);
});
