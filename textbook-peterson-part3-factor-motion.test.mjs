import test from 'node:test';import assert from 'node:assert/strict';import {workedFactorsMotion as draw} from './textbook-peterson-part3-factor-motion.mjs';
import {pagePart3_19 as leaf19} from './textbook-peterson-part3-19.mjs';
import {part3Page21 as leaf21} from './textbook-peterson-part3-21.mjs';
import {part3Page22 as leaf22} from './textbook-peterson-part3-22.mjs';
import {pagePart3_23 as leaf23} from './textbook-peterson-part3-23.mjs';
for(const [p,num,leaf,match] of [[19,9,leaf19,'4 × 4'],[21,10,leaf21,'1 × 17'],[22,4,leaf22,'14 часов'],[23,10,leaf23,'3 × 6']])test('worked-only model '+p+'/'+num,()=>{let t=leaf.tasks[num-leaf.first], opts={year:2022,part:3,page:p,number:num,e:(tag,a)=>a};let img=draw(t,opts);assert.ok(img.alt.includes(match));assert.equal(draw({...t,steps:[]},opts),null);assert.equal(draw(t,{...opts,year:2024}),null);});
