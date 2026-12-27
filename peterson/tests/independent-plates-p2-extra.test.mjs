import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {renderWorkbookIllustration as draw} from '../components/independent-plates-p2-extra.mjs';

class Element {
 constructor(tag){this.tag=tag;this.attrs={};this.children=[]}
 setAttribute(k,v){this.attrs[k]=String(v)}
 append(child){this.children.push(child)}
}
globalThis.document={createElementNS(namespace,tag){
 assert.equal(namespace,'http://www.w3.org/2000/svg');
 return new Element(tag);
}};
const E=(tag,attrs,...children)=>({tag,attrs,children});
const fixtures={
 '058-1':{answer:21,worked:'S = 3 × 7 = 21 м²'},
 '059-2a':{answer:null,worked:'V = a × b × c'},
 '059-4':{answer:[160,27],worked:'8 × 5 × 4 = 160 м³',extra:'3 × 3 × 3 = 27 см³'},
 '059-5':{answer:9,worked:'9 × 9 × 9 = 729'},
 '060-1-3':{answer:[30,90],worked:'S = 30 м²; V = 90 м³'},
 '061-2-3':{answer:[80,320],worked:'S = 80 м²; V = 320 м³'},
 '061-4':{answer:[315,28],worked:'V = 315 м³; разность 28 м³'}
};
const treeText=node=>JSON.stringify(node);
function visit(node){
 if(!node||typeof node!=='object')return;
 if(node.tag)assert.ok(!['a','button','input','textarea','select','iframe'].includes(node.tag),node.tag);
 for(const child of node.children||[])visit(child);
}
for(const [key,expected] of Object.entries(fixtures)){
 const path=new URL('../data/reference-2025/workbook/part-2/peterson-ref2025-workbook-2-'+key+'.json',import.meta.url);
 const card=JSON.parse(await readFile(path,'utf8'));
 if(expected.answer!==null)assert.deepEqual(card.answer,expected.answer);
 else assert.equal(card.answer.type,'open');
 const clean=draw(card,{E}),worked=draw(card,{E,revealed:true});
 assert.ok(clean,key+' missing clean diagram');
 assert.ok(worked,key+' missing worked diagram');
 assert.equal(clean.attrs['data-independent-volume'],key);
 assert.equal(worked.attrs['data-independent-volume'],key);
 visit(clean);visit(worked);
 const hiddenText=treeText(clean),revealText=treeText(worked);
 assert.ok(!hiddenText.includes(expected.worked),key+' leaked worked solution');
 assert.ok(revealText.includes(expected.worked),key+' worked solution missing');
 if(expected.extra){
  assert.ok(!hiddenText.includes(expected.extra));
  assert.ok(revealText.includes(expected.extra));
 }
 assert.notEqual(hiddenText,revealText);
 assert.equal(draw({...card,page:999},{E}),null);
 assert.equal(draw({...card,part:1},{E}),null);
 assert.equal(draw({...card,book:'textbook'},{E}),null);
 assert.equal(draw({...card,reference_year:2026},{E}),null);
 assert.equal(draw({...card,mode:'2026'},{E}),null);
 assert.equal(draw({...card,answer:-1},{E}),null);
 assert.equal(draw({...card,id:'peterson-workbook-2-'+key},{E}),null);
 assert.equal(draw(card,{E:undefined}),null);
}
assert.equal(3*7,21);assert.equal(8*5*4,160);assert.equal(3**3,27);assert.equal(9**3,729);
assert.equal(6*5,30);assert.equal(6*5*3,90);assert.equal(10*8,80);assert.equal(10*8*4,320);
assert.equal(7**3,343);assert.equal(9*5*7,315);assert.equal(343-315,28);
console.log('Passed: 7 independent area/volume diagrams; clean/reveal, fixture editions, fail-closed guards and arithmetic.');
