import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderWorkbookIllustration as render} from '../components/independent-plates-p1.mjs';
function node(tag){return {tag,attrs:{},children:[],textContent:'',setAttribute(k,v){this.attrs[k]=String(v)},append(child){this.children.push(child)}}}
const labels=n=>[n.textContent,...n.children.flatMap(labels)].filter(Boolean);
const read=k=>JSON.parse(readFileSync(new URL('../data/reference-2025/workbook/part-1/peterson-ref2025-workbook-1-'+k+'.json',import.meta.url),'utf8'));
test('Sixteen part-one illustrations preserve clean and worked states and reject stale facts',()=>{
 const old=globalThis.document;globalThis.document={createElementNS:(_,tag)=>node(tag)};
 try {
 for(const k of ["031-1","033-3","035-3-star","039-4-a","044-4","048-3","049-1-3","055-1","057-2-2","063-3","050-3","051-2","052-1","054-1","058-3","060-3"]){
 const c=read(k), opt={E:node};const clean=render(c,opt),worked=render(c,{...opt,revealed:true});
 assert.equal(clean.tag,'svg',k);assert.equal(worked.tag,'svg',k);assert.ok(clean.attrs['aria-label'].length>9,k);
 assert.notDeepEqual(labels(clean),labels(worked),k);assert.equal(render({...c,id:c.id.replace('ref2025','ref2026')},opt),null,k);assert.equal(render({...c,answer:-1},opt),null,k);
 if(k==='051-2')assert.equal(clean.children.filter(n=>n.tag==='rect').length,330);
 if(k==='050-3')assert.equal(worked.children.filter(n=>n.tag==='rect').length,22);
 if(k==='052-1'){assert.ok(!labels(clean).includes('9 × 10 × 3 = 270'));assert.ok(labels(worked).includes('9 × 10 × 7 = 630'))}
 if(k==='055-1')assert.equal(clean.children.filter(n=>n.tag==='rect').length,24);
 if(k==='057-2-2'){assert.equal(clean.children.filter(n=>n.tag==='rect').length,50);assert.equal(clean.children.some(n=>n.tag==='path'),false);assert.equal(worked.children.some(n=>n.tag==='path'),true)}
 }
 }finally{if(old===undefined)delete globalThis.document;else globalThis.document=old}
});
