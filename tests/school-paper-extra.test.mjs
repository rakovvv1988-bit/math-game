import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {worldWorkbook2025Part1Page08} from '../school-russia/verified/school-world-workbook-2025-part1-05-08.mjs';
import {worldWorkbook2025Part1Page31,worldWorkbook2025Part1Page32} from '../school-russia/verified/school-world-workbook-2025-part1-29-32.mjs';
import {worldWorkbook2025Part1Page53} from '../school-russia/verified/school-world-workbook-2025-part1-53-56.mjs';
import {worldWorkbook2025Part2Page04} from '../school-russia/verified/school-world-workbook-2025-part2-04.mjs';
import {worldWorkbook2025Part2Page08} from '../school-russia/verified/school-world-workbook-2025-part2-08.mjs';
import {worldWorkbook2025Part2Page09} from '../school-russia/verified/school-world-workbook-2025-part2-09.mjs';
const source=readFileSync(new URL('../school-russia/atlas.mjs',import.meta.url),'utf8');
// DOM fixture honors the selector subset used by the binder, with actual own art trees.
class N{
 constructor(tag,attrs={},...kids){this.tag=tag;this.attrs={...attrs};this.dataset={};this.style={};this.value='';this.nodes=[];for(const k of kids.flat(Infinity))if(k!=null)this.append(k instanceof N?k:String(k))}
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
const E=(tag,attrs,...kids)=>new N(tag,attrs,...kids), doc={createElement:t=>E(t,{})};
const [bind,show]=Function('document',source.slice(source.indexOf('function srwBindPaperAnswers('),source.indexOf('function srwTools('))+';return [srwBindPaperAnswers,srwShowPaperAnswers]')(doc);
const cases=[
 [worldWorkbook2025Part1Page08,2,['Санкт-Петербург','Москва','Севастополь']],
 [worldWorkbook2025Part1Page31,1,['2','4','5','1','3']],
 [worldWorkbook2025Part1Page31,2,['2','2','3','7','3']],
 [worldWorkbook2025Part1Page32,2,['около 20 000','более 10 000','около 600','более 250 000']],
 [worldWorkbook2025Part1Page53,4,['Белый гриб','Подосиновик','Сыроежка','Подберёзовик']],
 [worldWorkbook2025Part2Page04,4,['3','1','2']],
 [worldWorkbook2025Part2Page08,1,['Предупреждающие','Запрещающие']],
 [worldWorkbook2025Part2Page09,1,['Предписывающие','Знаки особых предписаний','Знаки сервиса']]
];
function art(sheet,num){const task=sheet.tasks.find(t=>t.number===num);return [E('section',{},task.illustration(E)),E('section',{},task.workedIllustration(E))]}
for(const [sheet,num,values] of cases){
 test('actual art '+sheet.part+':'+sheet.page+':'+num+' maps and restores its own fields',()=>{
  let [root,worked]=art(sheet,num);bind(root,{...sheet,year:2026},num,worked);assert.equal(root.querySelectorAll('input').length,0);
  bind(root,sheet,num,worked);const fields=root.querySelectorAll('input[data-srw-paper-answer]');assert.deepEqual(fields.map(f=>f.dataset.srwPaperAnswer),values);
  fields.forEach((f,i)=>f.value='черновик '+i);
  const d={closest:()=>({parentElement:root})};
  show(d,true);assert.deepEqual(fields.map(f=>f.nextElementSibling.textContent),values);assert.ok(fields.every(f=>f.style.display==='none'));
  show(d,false);assert.deepEqual(fields.map(f=>f.value),values.map((_,i)=>'черновик '+i));assert.ok(fields.every(f=>!f.nextElementSibling&&f.style.display!=='none'));
  if(sheet.part===1&&sheet.page===32)assert.equal(root.querySelectorAll('table[aria-label="Растения в школе и рядом"] tbody tr').flatMap(r=>r.querySelectorAll('input')).length,0);
 });
}
test('altered source diagram does not create guessed fields',()=>{
 const [sheet,num]=cases[1],[root,worked]=art(sheet,num);
 worked.querySelectorAll('img')[0].setAttribute('alt','другая картинка');bind(root,sheet,num,worked);assert.equal(root.querySelectorAll('input').length,0);
});
test('altered first-column row does not create guessed fields',()=>{
 const [sheet,num]=cases[2],[root,worked]=art(sheet,num);
 worked.querySelectorAll('th[scope="row"]')[0].textContent='другой вид';bind(root,sheet,num,worked);assert.equal(root.querySelectorAll('input').length,0);
});
