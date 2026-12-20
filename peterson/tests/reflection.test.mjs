
import test from 'node:test';
import assert from 'node:assert/strict';
import {reflectionData,diagramData,lessonDiagram} from '../components/archetypes.mjs';

const original={kind:'line_reflection',axis:{orientation:'vertical',at:1},vertices:[[-2,1],[0,2],[1,0]],closed:true,reveal_at_step:2};
const node=(tag,attrs={},...children)=>({tag,attrs,children:children.flat(Infinity).filter(x=>x!=null),setAttribute(k,v){this.attrs[k]=v},append(...c){this.children.push(...c)}});
const doc={createElementNS(ns,tag){assert.equal(ns,'http://www.w3.org/2000/svg');return node(tag)}};
const all=(n,match)=>typeof n!=='object'?[]:(match(n)?[n]:[]).concat(n.children.flatMap(x=>all(x,match)));
const tags=(n,tag)=>all(n,x=>x.tag===tag);
const css=(n,key)=>all(n,x=>x.attrs.class===key);
const read=n=>typeof n==='object'?n.children.map(read).join(' '):String(n);

test('vertical reflection across a nonzero axis preserves order and on-axis points',()=>{
 const d=diagramData(original);
 assert.deepEqual(d.originals,[[-2,1],[0,2],[1,0]]);
 assert.deepEqual(d.reflected,[[4,1],[2,2],[1,0]]);
 assert.equal(d.revealAt,2);
});
test('horizontal reflection across a negative axis only changes y',()=>{
 const d=reflectionData({axis:{orientation:'horizontal',at:-3},vertices:[[2,1],[1,-3],[0,-4]]});
 assert.deepEqual(d.reflected,[[2,-7],[1,-3],[0,-2]]);
 assert.equal(d.closed,false);
 assert.equal(d.revealAt,1);
});
test('centered axes and one point support positive, negative and zero coordinates',()=>{
 const d=reflectionData({axis:{orientation:'vertical',at:-0},vertices:[[-0,12]]});
 assert.deepEqual(d.originals,[[0,12]]);
 assert.deepEqual(d.reflected,[[0,12]]);
 assert.equal(d.at,0);
});
test('all supported single-point coordinate combinations are exact, bounded, and involutive',()=>{
 for(const orientation of ['vertical','horizontal'])for(let a=-12;a<=12;a++)
  for(let x=-12;x<=12;x++)for(let y=-12;y<=12;y++){
   const ref=orientation==='vertical'?[2*a-x,y]:[x,2*a-y], axis={orientation,at:a};
   const actual=reflectionData({axis,vertices:[[x,y]]});
   if(ref.some(v=>Math.abs(v)>12))assert.equal(actual,null);
   else {
    assert.deepEqual(actual.reflected,[ref]);
    assert.deepEqual(reflectionData({axis,vertices:actual.reflected}).reflected,[[x,y]]);
   }
 }
});
const bad=[
 ['missing',null],['empty',{}],['axis orientation',{axis:{orientation:'diagonal',at:1}}],
 ['axis string',{axis:{orientation:'vertical',at:'1'}}],['axis range',{axis:{orientation:'vertical',at:13}}],
 ['axis fraction',{axis:{orientation:'vertical',at:-1.5}}],['missing vertices',{vertices:undefined}],
 ['too many vertices',{vertices:new Array(13).fill([0,0])}],['empty vertices',{vertices:[]}],
 ['sparse vertices',{vertices:Array(3)}],['sparse coordinate',{vertices:[[1,,],[-2,2],[1,0]]}],
 ['duplicate vertices',{vertices:[[0,1],[0,1],[1,0]]}],['outward reflection',{vertices:[[-12,0],[0,0],[1,0]]}],
 ['original out of bounds',{vertices:[[14,0],[0,0],[1,0]]}],['Infinity',{vertices:[[Infinity,0],[0,0],[1,0]]}],
 ['NaN',{vertices:[[NaN,0],[0,0],[1,0]]}],['decimal',{vertices:[[1.25,0],[0,0],[1,0]]}],
 ['number string',{vertices:[['0',1],[0,0],[1,0]]}],['coordinate object',{vertices:[{x:0,y:1},[0,0],[1,0]]}],
 ['extra coordinate',{vertices:[[0,1,2],[0,0],[1,0]]}],['degenerate closed pair',{vertices:[[0,0],[1,0]]}],
 ['closed string',{closed:'true'}],['reveal zero',{reveal_at_step:0}],['reveal fractional',{reveal_at_step:1.6}],
 ['reveal range',{reveal_at_step:121}],['reveal type',{reveal_at_step:'2'}],
];
for(const [name, value] of bad)test('rejects '+name,()=>{
 const raw=value&&Object.keys(value).length?{...original,...value}:value;
 assert.equal(reflectionData(raw),null);
 assert.equal(lessonDiagram(raw,10,node,doc),null);
});
test('first step shows the axis and original but no solution in visual or text content',()=>{
 const fig=lessonDiagram(original,1,node,doc);
 assert.equal(fig.tag,'figure');assert.equal(tags(fig,'svg')[0].attrs['aria-hidden'],'true');
 assert.equal(css(fig,'refl-axis').length,1);assert.equal(css(fig,'refl-dot').length,3);
 assert.equal(css(fig,'refl-reflected').length,0);assert.equal(css(fig,'refl-square').length,0);
 assert.match(read(fig),/Вертикальная ось: x = 1/);assert.doesNotMatch(read(fig),/\(4; 1\)|→|пунктир/);
});
test('next step and notebook show polygons, separate marker styles and accessible coordinate pairs',()=>{
 for(const step of [2,Number.MAX_SAFE_INTEGER]){
  const fig=lessonDiagram(original,step,node,doc),plot=tags(fig,'svg')[0];
  assert.equal(css(fig,'refl-square').length,3);assert.equal(tags(fig,'polygon').length,2);
  assert.notEqual(css(fig,'refl-original')[0].attrs.points,css(fig,'refl-reflected')[0].attrs.points);
  assert.ok(/^0 0 [0-9]+ [0-9]+$/.test(plot.attrs.viewBox));assert.equal(plot.attrs.width,undefined);
  assert.equal(tags(fig,'summary').length,1);assert.equal(tags(fig,'ol').length,1);
  assert.match(read(fig),/\(-2; 1\) → \(4; 1\)/);
  assert.match(read(fig),/\(1; 0\) → \(1; 0\)/);
 }
});
test('horizontal axis is drawn horizontally and open shapes are polylines',()=>{
 const fig=lessonDiagram({...original,axis:{orientation:'horizontal',at:-1},closed:false},2,node,doc),axis=css(fig,'refl-axis')[0].attrs;
 assert.equal(axis.y1,axis.y2);assert.notEqual(axis.x1,axis.x2);
 assert.equal(tags(fig,'polyline').length,2);assert.equal(tags(fig,'polygon').length,0);
 assert.match(read(fig),/Горизонтальная ось: y = -1/);
});
test('point drawings have markers without arbitrary connecting lines; text works without SVG support',()=>{
 const raw={...original,closed:false,vertices:[[1,0]]};
 const fig=lessonDiagram(raw,2,node,doc),fallback=lessonDiagram(raw,2,node,{});
 assert.equal(tags(fig,'polyline').length,0);assert.equal(css(fig,'refl-square').length,1);
 assert.equal(tags(fallback,'svg').length,0);assert.match(read(fallback),/\(1; 0\) → \(1; 0\)/);
});
test('unrelated archetypes still work through the existing renderer',()=>{
 assert.deepEqual(diagramData({kind:'equations',problems:[[51,3]]}),{kind:'equations',problems:['51 : 3']});
 assert.equal(lessonDiagram({kind:'division',dividend:21,divisor:7},1,node,doc).tag,'figure');
 assert.equal(lessonDiagram({kind:'sequence',terms:[2,4]},1,node,doc).tag,'ol');
});
