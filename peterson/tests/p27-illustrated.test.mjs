// Run from canonical checkout: node --test peterson/tests/p27-illustrated.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {paper27Ready,renderPaper27} from '../components/virtual-p27-paper.mjs';
const suffixes=['1a','1b','2','3a','3b','4-star'];
const ids=year=>suffixes.map(x=>(year==='2025'?'peterson-ref2025':'peterson')+'-workbook-2-027-1-'+x);
const cardsFor=year=>ids(year).map(id=>JSON.parse(readFileSync(new URL('../data/'+(year==='2025'?'reference-2025/':'')+'workbook/part-2/'+id+'.json',import.meta.url))));
function E(tag,attrs={},...children){
 const at=Object.fromEntries(Object.entries(attrs).filter(([,v])=>v!==null&&v!==undefined));
 const node={tag,attrs:at,hidden:Object.hasOwn(at,'hidden'),children:children.flat(Infinity).filter(x=>x!=null),handlers:{},
  getAttribute:k=>at[k],setAttribute:(k,v)=>{at[k]=v},toggleAttribute:(k,on)=>{if(on)at[k]='';else delete at[k]},
  addEventListener:(k,fn)=>{node.handlers[k]=fn},
  querySelectorAll(selector){const match=n=>selector.startsWith('[')?Object.hasOwn(n.attrs,selector.slice(1,-1)):n.tag===selector;const all=[];function visit(n){if(!n||typeof n!=='object'||!n.attrs)return;if(match(n))all.push(n);n.children.forEach(visit)}node.children.forEach(visit);return all},
  querySelector(selector){return node.querySelectorAll(selector)[0]}
 };
 node.textContent=node.children.filter(x=>typeof x==='string').join('');
 return node;
}
test('Real 2025 and 2026 records render the same illustrated geometry with separate task IDs and a reversible solution toggle',()=>{
 for(const year of ['2025','2026']){
  const cards=cardsFor(year),other=cardsFor(year==='2025'?'2026':'2025');
  assert.ok(paper27Ready(cards,year));assert.equal(paper27Ready(other,year),false);
  assert.equal(paper27Ready(cards.slice(0,5),year),false);
  assert.equal(paper27Ready(cards.map((c,i)=>i===0?{...c,answer:-1}:c),year),false);
  const [directions,letter]=renderPaper27(E,cards,year);
  assert.equal(letter.attrs.class,'p27-paper');
  assert.ok(letter.querySelectorAll('img').some(n=>n.attrs.src.endsWith('p27-bus.webp')));
  const links=letter.querySelectorAll('a').map(n=>new URL(n.attrs.href,'https://test.invalid').searchParams);
  assert.deepEqual([...new Set(links.map(p=>p.get('id')))].sort(),ids(year).sort());
  assert.ok(links.every(p=>p.get('mode')===(year==='2025'?'reference-2025':'2026')));
  const answers=letter.querySelectorAll('[data-p27-answer]'),blanks=letter.querySelectorAll('[data-p27-unrevealed]');
  assert.ok(answers.length>0&&blanks.length>0);assert.ok(answers.every(n=>n.hidden));assert.ok(blanks.every(n=>!n.hidden));
  const b=directions.querySelector('button');assert.equal(b.textContent,'Показать решение');
  b.handlers.click();assert.equal(b.textContent,'Скрыть решение');assert.ok(answers.every(n=>!n.hidden));assert.ok(blanks.every(n=>n.hidden));
  b.handlers.click();assert.equal(b.textContent,'Показать решение');assert.ok(answers.every(n=>n.hidden));assert.ok(blanks.every(n=>!n.hidden));
 }
});
