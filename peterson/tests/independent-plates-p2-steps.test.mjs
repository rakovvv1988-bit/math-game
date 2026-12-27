import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {renderWorkbookIllustration as draw} from '../components/independent-plates-p2-steps.mjs';
const E=(tag,attrs,...children)=>({tag,attrs,children});
const checks={'055-1':'30 → 105','057-3':'336 644','062-2':'4 × 9 + 3 = 39','063-1-3b':'800 × 6 + 600 = 5400','063-2-3b':'900 × 4 + 500 = 4100'};
for(const [k,s] of Object.entries(checks)){
const c=JSON.parse(await readFile(new URL('../data/reference-2025/workbook/part-2/peterson-ref2025-workbook-2-'+k+'.json',import.meta.url)));
const clean=draw(c,{E}),worked=draw(c,{E,revealed:true});
assert.equal(clean.attrs['data-independent-steps'],k);
assert.ok(JSON.stringify(worked).includes(s));assert.ok(!JSON.stringify(clean).includes(s));
for(const overrides of [{page:0},{part:3},{book:'textbook'},{edition_target:2026},{reference_year:2026},{prompt_summary:'different'},{exercise:'0'},{answer:0},{visualization:null}])assert.equal(draw({...c,...overrides},{E}),null);
for(const [i,[a,b]] of (c.visualization.kind==='remainders'?c.visualization.problems:[]).entries()){const {quotient:q,remainder:r}=c.answer[i];assert.equal(b*q+r,a);assert.ok(r>=0&&r<b)}
}
assert.equal(420200-(6975+1847200/800)*9,336644);
assert.deepEqual([0,5,15,30,50,75,105].slice(1).map((v,i)=>v-[0,5,15,30,50,75][i]),[5,10,15,20,25,30]);
console.log('5 graded workbook diagrams: clean, reveal, fingerprint, arithmetic OK');
