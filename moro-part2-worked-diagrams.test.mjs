import assert from 'node:assert/strict';import fs from 'node:fs';import {moroPart2WorkedDiagram as render} from './moro-part2-worked-diagrams.mjs';
globalThis.document={createElement:()=>({style:{}})};
const data=JSON.parse(fs.readFileSync(new URL('./moro-reference-data-p2.json',import.meta.url)));const hit=[];
for(const p of data.pages)for(const g of p.groups)for(const i of g.items){const x=render(i);if(!x)continue;hit.push(i.id);const [n,d]=i.prompt.split(' : ').map(Number);assert.ok(x.alt.includes(d+' × '+Math.floor(n/d)+' + '+n%d+' = '+n));assert.ok(decodeURIComponent(x.src).includes('<title>'+x.alt+'</title>'));assert.equal(render({...i,prompt:i.prompt+'x'}),null);assert.equal(render({...i,solutionHtml:''}),null);}
assert.deepEqual(hit.sort(),["moro-p2-p31-g01-i01","moro-p2-p31-g01-i02","moro-p2-p32-g01-i01","moro-p2-p32-g01-i02","moro-p2-p36-g01-i01","moro-p2-p43-g03-i01","moro-p2-p43-g03-i02","moro-p2-p43-g03-i03"]);console.log('8 worked diagrams verified');
