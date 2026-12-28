import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {worldWorkbook2025Part1Page05} from '../school-russia/verified/school-world-workbook-2025-part1-05-08.mjs';
const source=readFileSync(new URL('../school-russia/atlas.mjs',import.meta.url),'utf8');
class N{
 constructor(tag,attrs={},...kids){this.tag=tag;this.attrs={...attrs};this.dataset={};this.style={};this.value='';this.nodes=[];for(const k of kids.flat(Infinity))if(k!=null)this.append(k instanceof N?k:String(k))}
 get tagName(){return this.tag.toUpperCase()}
 removeAttribute(k){delete this.attrs[k]}
 get textContent(){return this.nodes.map(n=>n instanceof N?n.textContent:n).join('')}
 set textContent(s){this.nodes=s?[String(s)]:[]}
 get children(){return this.nodes.filter(n=>n instanceof N)}
 append(n){if(n instanceof N)n.parent=this;this.nodes.push(n)}
 after(n){n.parent=this.parent;this.parent.nodes.splice(this.parent.nodes.indexOf(this)+1,0,n)}
 remove(){this.parent.nodes.splice(this.parent.nodes.indexOf(this),1)}
 get previousElementSibling(){const a=this.parent?.children||[];return a[a.indexOf(this)-1]}
 get nextElementSibling(){const a=this.parent?.children||[];return a[a.indexOf(this)+1]}
 getAttribute(k){return this.attrs[k]??null}
 setAttribute(k,v){this.attrs[k]=String(v)}
 hasAttribute(k){return k in this.attrs}
 matches(s){
  if(s==='input[data-srw-paper-answer]')return this.tag==='input'&&'srwPaperAnswer'in this.dataset;
  const m=s.match(/^([a-z]+)?(?:\[([a-z-]+)(?:(\^?=)"([^"]*)")?\])?$/);if(!m)throw Error(s);
  return (!m[1]||this.tag===m[1])&&(!m[2]||(m[2]in this.attrs&&(m[3]==='='?this.attrs[m[2]]===m[4]:m[3]==='^='?this.attrs[m[2]].startsWith(m[4]):true)))
 }
 querySelectorAll(s){
  const all=this.children.flatMap(n=>[n,...n.querySelectorAll('*')]);if(s==='*')return all;
  if(s.includes(' > ')){const [a,b]=s.split(' > ');return all.filter(n=>n.matches(b)&&n.parent?.matches(a))}
  if(s.includes(' + ')){const [a,b]=s.split(' + ');return all.filter(n=>n.matches(b)&&n.previousElementSibling?.matches(a))}
  if(s.endsWith(' tbody tr')){const a=s.slice(0,-9);return all.filter(n=>n.tag==='tr'&&n.parent?.tag==='tbody'&&n.parent.parent?.matches(a))}
  return all.filter(n=>n.matches(s))
 }
 querySelector(s){return this.querySelectorAll(s)[0]||null}
}
const E=(tag,attrs,...kids)=>new N(tag,attrs,...kids), doc={documentElement:E('html',{}),addEventListener:(type,fn)=>{doc.listener=fn},createElement:t=>E(t,{})};
const [bind,show]=Function('document',source.slice(source.indexOf('function srwBindPaperAnswers('),source.indexOf('function srwTools('))+';return [srwBindPaperAnswers,srwShowPaperAnswers]')(doc);
const task=worldWorkbook2025Part1Page05.tasks.find(t=>t.number===3), art=()=>[E('section',{},task.illustration(E)),E('section',{},task.workedIllustration(E))],words=['ДОБРОТА','ЧЕСТНОСТЬ','ОТВЕТСТВЕННОСТЬ','ОТЗЫВЧИВОСТЬ'];
test('four letter rows keep learner letters, exact worked sample and printed final caption',()=>{
 let [root,worked]=art();bind(root,{...worldWorkbook2025Part1Page05,year:2026},3,worked);assert.equal(root.querySelectorAll('input').length,0);
 bind(root,worldWorkbook2025Part1Page05,3,worked);
 const rows=root.querySelectorAll('div[data-srw-letter-row]'),fields=root.querySelectorAll('input');
 assert.deepEqual(rows.map(row=>row.querySelectorAll('input').map(f=>f.dataset.srwPaperAnswer).join('')),words);assert.equal(fields.length,43);assert.ok(fields.every(f=>f.maxLength===1&&!f.parent.hasAttribute('aria-hidden')));assert.ok(root.textContent.includes('Любовь к Родине'));
 const d={closest:()=>({parentElement:root})};fields[0].value='А';show(d,true);assert.equal(fields[0].nextElementSibling.textContent,'Д');show(d,false);assert.equal(fields[0].value,'А');assert.equal(fields[0].nextElementSibling,undefined);
 let moved=false;fields[0].closest=()=>rows[0];fields[1].focus=()=>moved=true;fields[1].select=()=>{};doc.listener({target:fields[0],inputType:'insertText'});assert.equal(moved,true);
});
test('mismatched worked row must not create even partial letter input',()=>{
 let [root,worked]=art();worked.querySelectorAll('div[aria-label]')[2].children[3].textContent='Я';bind(root,worldWorkbook2025Part1Page05,3,worked);assert.equal(root.querySelectorAll('input').length,0);
});
