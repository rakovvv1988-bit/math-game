
import {readFile} from 'node:fs/promises';import {resolve,join} from 'node:path';import {pathToFileURL} from 'node:url';import assert from 'node:assert/strict';
const dir=resolve(process.argv[2]||'.');const read=n=>readFile(join(dir,n),'utf8');
const readData=async n=>JSON.parse(await read(n));
const d=await readData('moro-reference-data-p2.json');const p=d.pages.find(x=>x.page===15);assert(p);
const {paintMoro15}=await import(pathToFileURL(join(dir,'moro-leaf-15.mjs')));globalThis.document={getElementById:()=>({})};let leaf={classList:{add(){}},innerHTML:''};paintMoro15(leaf);
const html=leaf.innerHTML;const nums=[...html.matchAll(/<h4><b>(\d+)<\/b>/g)].map(m=>Number(m[1]));
assert.deepEqual(nums,p.groups.map(g=>g.label.match(/^№\s*(\d+)/)?.[1]).filter(Boolean).map(Number));assert.deepEqual(nums,[1,2,3,4,5,6]);
const calc=p.groups.find(g=>/^№\s*5\b/.test(g.label));assert.equal(calc.items.length,10);
for(const i of calc.items)assert(html.includes('>'+i.prompt+'<'),'Missing clean example '+i.prompt);
assert(/class="ml15-rule"/.test(html));assert(/class="ml15-margin"/.test(html));
assert(!/<(?:iframe|script|form|details|dialog)\b|(?:href|src)\s*=\s*["'](?:https?:)?\/\//i.test(html));
for(const page of d.pages){const ids=new Set();for(const group of page.groups||[]){for(const id of [group.id,...group.items.map(i=>i.id)]){assert(id&&!ids.has(id),'Ambiguous ID page '+page.page+' '+id);ids.add(id);}}}
const reader=await read('moro-reference.mjs');for(const invariant of ["jump.href='#solutions'","solutions.hidden=true","aria-expanded","safeSolution","paintMoro15(leaf)"])assert(reader.includes(invariant),invariant);
console.log('PASS: p15 clean leaf, six exercises and all ten division prompts, rule + margin, external content, ID uniqueness, inline-solution shell.');
