// Usage: node tests/world-hint-ui.test.mjs [school-russia/atlas.mjs|index.html ...]
import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
function checkRenderer(src,assert,isPortal){
 const fn=(name,next)=>src.slice(src.indexOf('function '+name+'('),src.indexOf('function '+next+'(',src.indexOf('function '+name+'(')));
 // Stub only DOM operations used by srwAddHint; no browser parity is implied.
 const node=tag=>({tag,children:[],attrs:{},setAttribute(k,v){this.attrs[k]=v},append(...xs){for(const x of xs){x.parent=this;this.children.push(x)}},before(x){let p=this.parent;p.children.splice(p.children.indexOf(this),0,x);x.parent=p},get lastElementChild(){return this.children.at(-1)}});
 const add=Function('document',fn('srwAddHint','srwTools')+';return srwAddHint')({createElement:node});
 const section=node('div'),self=node('details'),solution=node('details');section.append(self,solution);
 add(section,'');assert(section.children.length===2,'absent key must have zero effect');
 add(section,'Проверь свой ход.');assert(section.children.length===3&&section.children[0]===self&&section.children[2]===solution,'preserve self and solution');
 const box=section.children[1];assert(box.tag==='details'&&box.children[0].tag==='summary'&&box.children[0].textContent==='Подсказать решение','native accessible disclosure');assert('data-srw-hint' in box.attrs&&!('open' in box.attrs)&&!('data-srw-solution' in box.attrs),'closed, not a bulk solution target');assert(box.children[1].textContent==='Проверь свой ход.','hint via text only');
 const tools=fn('srwTools','srwButton');assert(tools.includes('srwAddHint(sec,hint);')&&tools.includes('data-srw-solution')&&tools.includes('Подробнее разобрать решение'),'solution remains separate');
 assert(src.includes(isPortal?'srwTools(i,sol,!!fields.length,getWorldWorkbookHint(sheet,x.number,node))':'srwTools(t.number,solution,!!leaf.querySelector("input"),getWorldWorkbookHint(sheet,t.number,leaf))'),'both entry points require bound leaf');
 const bulk=src.slice(src.indexOf('function srwButton'),src.indexOf("function ",src.indexOf('function srwButton')+14));assert(bulk.includes("querySelectorAll('[data-srw-solution]')")&&!bulk.includes('data-srw-hint'),'bulk reveal excludes hint');
}


const render = new URL('../school-russia/atlas.mjs',import.meta.url);
const src=readFileSync(render,'utf8');
checkRenderer(src,assert,render.pathname.endsWith('.html'));
const get=Function(src.slice(src.indexOf('function getWorldWorkbookHint('),src.indexOf('function srwAddHint('))+';return getWorldWorkbookHint')();
const cases=[
 [1,3,2,4,'03'],[1,4,4,6,'04'],[1,5,3,43,'05-08'],[1,8,2,3,'05-08'],[1,31,1,5,'29-32'],[1,31,2,5,'29-32'],[1,32,2,4,'29-32'],[1,53,4,4,'53-56'],[2,4,4,3,'04'],[2,7,5,9,'07'],[2,8,1,2,'08'],[2,9,1,3,'09']];
let seen=new Set();for(const [part,page,num,count,file] of cases){
 const m=await import('../school-russia/verified/school-world-workbook-2025-part'+part+'-'+file+'.mjs');
 const sheet=m['worldWorkbook2025Part'+part+'Page'+String(page).padStart(2,'0')];assert.ok(sheet);
 const leaf=n=>({querySelectorAll:s=>{assert.equal(s,'input[data-srw-paper-answer]');return Array(n).fill({})}});
 const hint=get(sheet,num,leaf(count));assert.ok(hint.length>20);assert.ok(!seen.has(hint));seen.add(hint);
 assert.equal(get(sheet,num,leaf(count-1)),'');assert.equal(get(sheet,num,leaf(count+1)),'');
 assert.equal(get({...sheet,year:2026},num,leaf(count)),'');assert.equal(get({...sheet,subject:'russian'},num,leaf(count)),'');
 assert.equal(get({...sheet,kind:'textbook'},num,leaf(count)),'');assert.equal(get({...sheet,insert:true},num,leaf(count)),'');
 assert.equal(get({...sheet,tasks:sheet.tasks.map(t=>t.number===num?{...t,prompt:t.prompt+'!'}:t)},num,leaf(count)),'');
 assert.equal(get(sheet,9999,leaf(count)),'');
}
assert.equal(seen.size,12);console.log('PASS 12 actual content fixtures, 96 negative guards, UI disclosure');
