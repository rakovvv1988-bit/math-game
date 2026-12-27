import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {renderWorkbookIllustration as render} from '../components/independent-plates-p3.mjs';
function E(tag,attrs={},...children){return {tag,attrs,children:children.flat(),setAttribute(k,v){this.attrs[k]=v},append(...ch){this.children.push(...ch)}}}
function strings(node){return typeof node==='string'?node:node.children.map(strings).join(' ')}
const expected=[['017-1-3','49 м² · 28 м'],['019-1-3','54 м³'],['020-2-3','140 см³'],['024-1b','10 дм²'],['031-1-4-star','25 раз'],['032-3','165 м²'],['044-3','ширина 3 см'],['057-19','Разница сторон: 1 м'],['057-20','Разница 6 см'],['058-21','144 л']];
test('existing 2025 part 3 geometry diagrams reveal worked values only after request',async()=>{
 const saved=globalThis.document;globalThis.document={createElementNS:(_,tag)=>E(tag)};
 try {
 for(const [suffix,answer] of expected){
 const id='peterson-ref2025-workbook-3-'+suffix;
 const c=JSON.parse(await readFile(new URL('../data/reference-2025/workbook/part-3/'+id+'.json',import.meta.url),'utf8'));
 const clean=render(c,{E}),worked=render(c,{E,revealed:true});assert.equal(clean.tag,'figure');assert.equal(worked.tag,'figure');assert.equal(strings(clean).includes(answer),false);assert.equal(strings(worked).includes(answer),true);
 assert.equal(render({...c,id:c.id.replace('ref2025-','')},{E}),null);assert.equal(render({...c,prompt_summary:'changed'},{E}),null);
 }
 }finally{if(saved===undefined)delete globalThis.document;else globalThis.document=saved}
});