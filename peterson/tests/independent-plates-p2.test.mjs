import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {renderWorkbookIllustration as plate} from '../components/independent-plates-p2.mjs';
function element(tag){return {tag,a:{},ch:[],setAttribute(k,v){this.a[k]=v},append(...ch){this.ch.push(...ch)}}}
const E=(tag,a,...ch)=>Object.assign(element(tag),{a,ch});
const walk=n=>typeof n==='object'&&n?[n,...n.ch.flatMap(walk)]:[];
const keys=['041-3','043-1-2a','043-1-2b','043-1-3','044-2-2a','044-2-2b','045-1','049-5','050-4','056-1-3'];
test('Independent time plates: actual source records; separate givens and worked values',async()=>{
 const previous=globalThis.document;globalThis.document={createElementNS:(_,tag)=>element(tag)};
 try {
  for(const key of keys){
   const id='peterson-ref2025-workbook-2-'+key;
   const c=JSON.parse(await readFile(new URL('../data/reference-2025/workbook/part-2/'+id+'.json',import.meta.url),'utf8'));
   const clean=plate(c,{E}),worked=plate(c,{E,revealed:true});assert.ok(clean&&worked,key);
   assert.notDeepEqual(clean,worked);assert.equal(clean.a['data-independent-time'],key);
   assert.equal(plate({...c,reference_year:2026},{E}),null);assert.equal(plate({...c,answer:['err']},{E}),null);
   assert.equal(plate({...c,id:'peterson-ref2025-workbook-2-027-1'},{E}),null);
   assert.ok(walk(clean).every(n=>!['a','input','button','iframe'].includes(n.tag)));
   const hands=n=>walk(n).filter(x=>x.tag==='line'&&(x.a['stroke-width']==='4'||x.a['stroke-width']==='2.6')).length;
   if(key.endsWith('2b')){assert.equal(hands(clean),0);assert.equal(hands(worked),6)}
   if(key.endsWith('2a')){assert.equal(hands(clean),6);assert.equal(hands(worked),6)}
   assert.ok(walk(worked).filter(n=>n.tag==='svg').every(n=>n.a['aria-label']));
  }
 }finally{if(previous===undefined)delete globalThis.document;else globalThis.document=previous}
});
