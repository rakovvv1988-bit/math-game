import assert from'node:assert/strict';
import {normalizeClockDials,renderClockDials} from '../components/reference-clock-dials.mjs';

const N=(tag,ns=null)=>({tag,ns,attrs:{},children:[],textContent:'',
 setAttribute(k,v){this.attrs[k]=String(v)},append(...nodes){this.children.push(...nodes)}});
const doc={createElement:N,createElementNS:(ns,tag)=>N(tag,ns)};

const fixtures=[
 [[10,40],['10:40','22:40'],[320,240]],
 [[1,25],['01:25','13:25'],[42.5,150]],
 [[6,15],['06:15','18:15'],[187.5,90]],
 [[9,10],['09:10','21:10'],[275,60]],
 [[6,45],['06:45','18:45'],[202.5,270]],
 [[7,30],['07:30','19:30'],[225,180]],
 [[12,0],['00:00','12:00'],[360,0]]
];
function xy(deg,r){return [80+r*Math.sin(deg*Math.PI/180),80-r*Math.cos(deg*Math.PI/180)]}
for(const [i,[[hour,minute],times,angles]] of fixtures.entries()){
 const raw={kind:'clock_dials',dials:[{hour,minute}],ordinal_offset:i%3};
 const [d]=normalizeClockDials(raw);
 assert.deepEqual(d.times,times);
 assert.deepEqual([d.hourDegrees,d.minuteDegrees],angles);
 const solve=renderClockDials(raw,doc);
 const explain=renderClockDials(raw,doc,true);
 assert.equal(solve.children[1].attrs.start,String(1+i%3));
 const [svg]=solve.children[1].children[0].children;
 const rendered=JSON.stringify(solve);
 assert.equal(svg.tag,'svg');
 assert.equal(svg.attrs.role,'img');
 assert.match(svg.attrs['aria-label'],/короткая стрелка.*длинная стрелка/);
 for(const t of times){assert.ok(!rendered.includes(t));assert.ok(JSON.stringify(explain).includes(t))}
 const hands=svg.children.filter(z=>z.attrs['data-hand']);
 assert.equal(hands.length,2);
 for(const [j,z] of hands.entries()){
  const [expX,expY]=xy(angles[j],j===0?30:45);
  assert.ok(Math.abs(Number(z.attrs.x2)-expX)<.001);
  assert.ok(Math.abs(Number(z.attrs.y2)-expY)<.001);
 }
 assert.equal(svg.children.filter(z=>z.tag==='text').length,12);
}
for(const raw of [null,{kind:'clock_dials',dials:[]},{kind:'clock_dials',dials:[{hour:0,minute:12}]},{kind:'clock_dials',dials:[{hour:1,minute:60}]}]){
 assert.equal(normalizeClockDials(raw),null);
 assert.equal(renderClockDials(raw,doc),null);
}
const triplet={kind:'clock_dials',dials:fixtures.slice(0,3).map(([[hour,minute]])=>({hour,minute}))};
assert.equal(renderClockDials(triplet,doc).children[1].children.length,3);
console.log('PASS clock dial positions/readings; non-revealing Solve; invalid payloads');
