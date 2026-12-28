import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {worldWorkbook2025Part2Page07 as sheet} from '../school-russia/verified/school-world-workbook-2025-part2-07.mjs';
const src=readFileSync(new URL('../school-russia/atlas.mjs',import.meta.url),'utf8');
class N{constructor(tag,attrs={},...kids){this.tag=tag;this.attrs={...attrs};this.kids=[];this.style={};this.dataset={};for(const k of kids)this.append(k)}
 append(k){if(k instanceof N)k.parentElement=this;this.kids.push(k)}
 get children(){return this.kids.filter(k=>k instanceof N)}
 get textContent(){return this.kids.map(k=>k instanceof N?k.textContent:k).join('')}
 set textContent(v){this.kids=v?[v]:[]}
 getAttribute(k){return this.attrs[k]}removeAttribute(k){delete this.attrs[k]}setAttribute(k,v){this.attrs[k]=v}
 closest(tag){return tag===this.tag?this:this.parentElement.closest(tag)}
 all(){return this.children.flatMap(n=>[n,...n.all()])}
 querySelector(s){return this.all().find(n=>n.tag===s)}
 querySelectorAll(s){assert.equal(s,'li > span[aria-label]');return this.all().filter(n=>n.tag==='span'&&n.parentElement.tag==='li'&&n.attrs['aria-label'])}}
const E=(tag,attrs,...kids)=>new N(tag,attrs,...kids);
const doc={createElement:t=>E(t,{})};
const bind=Function('document',src.slice(src.indexOf('function srwBindPaperAnswers('),src.indexOf('function srwTools('))+';return srwBindPaperAnswers')(doc);
const t=sheet.tasks[1];
test('nine real task options; group, accessible name and sample bindings',()=>{
 const leaf=t.illustration(E),key=t.workedIllustration(E);bind(leaf,sheet,t.number,key);
 const inputs=leaf.all().filter(n=>n.tag==='input');assert.equal(inputs.length,9);assert.deepEqual(inputs.map(n=>n.dataset.srwChoice),['0','0','0','1','1','1','2','2','2']);assert.deepEqual(inputs.map(n=>n.dataset.srwPaperAnswer),['□','+','+','□','+','+','□','+','□']);
 assert.ok(inputs.every(n=>n.type==='checkbox'&&!n.checked&&n.attrs['aria-label'].includes(': ')));
});
test('wrong year or changed options never bind',()=>{for(const scenario of ['year','option','key']){const leaf=t.illustration(E),key=t.workedIllustration(E);if(scenario==='option')leaf.querySelectorAll('li > span[aria-label]')[0].parentElement.append('Изменено');if(scenario==='key')key.querySelectorAll('li > span[aria-label]')[0].textContent='+';bind(leaf,{...sheet,year:scenario==='year'?2026:2025},5,key);assert.equal(leaf.all().filter(n=>n.tag==='input').length,0)}});
