// Run in a directory containing the module and current Moro reference JSON.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { moroPart1EarlyWorked } from './moro-part1-early-worked.mjs';
globalThis.document = { createElement(tag){assert.equal(tag,'img');return { style:{} }} };
const data=JSON.parse(readFileSync(process.argv[2]||new URL('./moro-reference-data.json',import.meta.url),'utf8')), cards = [];
function visit(o){if(!o||typeof o!=='object')return;if(typeof o.solutionHtml==='string' && o.id)cards.push(o);Object.values(o).forEach(visit)}
visit(data);
const seen=new Set();for(const i of cards){const image=moroPart1EarlyWorked(i);if(!image)continue;seen.add(i.id);assert.ok(image.alt.length>25);assert.match(decodeURIComponent(image.src),/<svg /);assert.equal(moroPart1EarlyWorked({...i,solutionHtml:i.solutionHtml+'!'}),null)}
assert.equal(seen.size,10);console.log('PASS: 10 matched cards; all edits rejected.');
