import test from 'node:test';
import assert from 'node:assert/strict';
import {schoolDivision,schoolDivisionFromDiagram} from '../components/school-division.mjs';

test('p27 school calculations remove only the shared terminal zeroes',()=>{
 const sample=(a,b,reducedDividend,reducedDivisor,scale,count,quotient)=>({
  a,b,dividend:a,divisor:b,reducedDividend,reducedDivisor,scale,count,quotient,reducedRemainder:0,remainder:0
 });
 assert.deepEqual(schoolDivision(5403000,60),sample(5403000,60,540300,6,10,1,90050));
 assert.deepEqual(schoolDivision(1704500,500),sample(1704500,500,17045,5,100,2,3409));
 assert.deepEqual(schoolDivision(371000,700),sample(371000,700,3710,7,100,2,530));
 assert.deepEqual(schoolDivision(1000000000000000,1000000000000000),
  sample(1000000000000000,1000000000000000,1,1,1e15,15,1));
});

test('restore nonzero original remainder, including quotient zero',()=>{
 const a=schoolDivision(58000,700);
 assert.deepEqual([a.reducedDividend,a.reducedDivisor,a.scale,a.quotient,a.reducedRemainder,a.remainder],[580,7,100,82,6,600]);
 const b=schoolDivision(30,80);
 assert.deepEqual([b.quotient,b.reducedRemainder,b.remainder],[0,3,30]);
 assert.notEqual(a.remainder,a.reducedRemainder);
});

test('unsafe, fictional, and no-common-zero inputs never suggest a reduction',()=>{
 for(const a of [0,-0,-90,12.5,NaN,Infinity,'060',60n,null,9007199254741000]){
  assert.equal(schoolDivision(a,20),null,String(a));
 }
 for(const b of [0,-10,0.5,NaN,'20',20n,Infinity]){
  assert.equal(schoolDivision(600,b),null,String(b));
 }
 for(const [a,b] of [[314,5],[1010,21],[1001,20],[103,500],[50,3]])assert.equal(schoolDivision(a,b),null);
});

test('direct, explicit-original and compatible legacy diagrams all bind the correct original pair',()=>{
 const from=schoolDivisionFromDiagram;
 assert.deepEqual(from({kind:'division',dividend:371000,divisor:700,scale:1,quotient:530,finalRemainder:0}),schoolDivision(371000,700));
 assert.deepEqual(from({kind:'division',dividend:580,divisor:7,scale:100,quotient:82,finalRemainder:600}),schoolDivision(58000,700));
 assert.deepEqual(from({dividend:580,divisor:7,canceledZeros:2,reducedRemainder:6}),schoolDivision(58000,700));
 assert.deepEqual(from({dividend:17045,divisor:5,originalDividend:1704500,originalDivisor:500}),schoolDivision(1704500,500));
 assert.deepEqual(from({a:540300,b:6,operator:':',scale:10,canceledZeros:1,originalDividend:5403000,originalDivisor:60}),schoolDivision(5403000,60));
 assert.deepEqual(from({a:200,b:30,scale:10}),schoolDivision(2000,300)); // valid partial cancellation is normalized further
 assert.deepEqual(from({layout:'division',numerator:2700,denominator:90}),schoolDivision(2700,90));
});

test('forged or conflicting diagram fields fail closed without borrowing meaning from other operations',()=>{
 const base={kind:'division',dividend:580,divisor:7,scale:100,finalRemainder:600};
 for(const partial of [
  {originalDividend:58000},{originalDivisor:700},{originalDividend:58001,originalDivisor:700},
  {originalDividend:580000,originalDivisor:7000},{canceledZeros:1},{canceledZeros:-1},{canceledZeros:16},
  {canceledZeros:'2'}, {scale:0},{scale:3},{scale:'100'},{scale:Infinity},{scale:1},
  {quotient:81},{finalRemainder:6},{reducedRemainder:600},{divisor:0},{a:5800},
  {kind:'equations'},{operator:'×'},{op:'-'},{layout:'multiplication'},
  {dividend:Number.MAX_SAFE_INTEGER},
 ])assert.equal(schoolDivisionFromDiagram({...base,...partial}),null,JSON.stringify(partial));
 assert.equal(schoolDivisionFromDiagram({a:600,b:20,operator:'+'}),null);
 assert.equal(schoolDivisionFromDiagram({a:600,b:20,kind:'division_sequence'}),null);
 assert.equal(schoolDivisionFromDiagram({a:0,b:50}),null);
 assert.equal(schoolDivisionFromDiagram(null),null);
});

test('ordinary school division identity holds on a deterministic scaled grid',()=>{
 let checked=0;
 for(const factor of [10,100,1000,1e9]){
  for(let a=1;a<130;a+=3)for(let b=1;b<140;b+=4){
   const x=a*factor,y=b*factor,d=schoolDivision(x,y);
   assert.ok(d);
   assert.equal(d.quotient,Number(BigInt(x)/BigInt(y)));
   assert.equal(d.remainder,Number(BigInt(x)%BigInt(y)));
   assert.equal(x,d.quotient*y+d.remainder);
   assert.ok(d.remainder<y);
   assert.ok(d.reducedDividend%10!==0||d.reducedDivisor%10!==0);
   checked++;
  }
 }
 assert.ok(checked>2000);
});
