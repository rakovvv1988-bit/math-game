import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderLessonSheets} from '../components/virtual-workbook-lesson.mjs';
const src=readFileSync(new URL('../components/virtual-workbook.mjs',import.meta.url),'utf8');
const overview=src.slice(src.indexOf('function overview('),src.indexOf('function blankSheet('));
const node=(tag,attrs,...kids)=>({tag,attrs,kids:kids.flat(Infinity)});
function walk(n,p){return !n||typeof n!=='object'?[]:[...(p(n)?[n]:[]),...(n.kids??[]).flatMap(k=>walk(k,p))];}
function rendered(year){
 let root;const main={replaceChildren(...args){root=node('root',{},args)}};
 const names=['location','main','A','E','sheet','title','heading','overviewHref','VIRTUAL_ROLLOUT_LIMIT','numberedWorkbookUrl','combinedUrl','unpagedVirtualUrl'];
 const a=(href,text)=>node('a',{href},text), make=(...c)=>node('div',{},c);
 new Function(...names,overview+'; overview(null,null,{shelf:3})')({search:year?'?year='+year:''},main,a,node,make,make,'test',()=>'',{3:64},()=>'',()=>'',()=>'?shelf=3&lesson=all');
 return walk(root,n=>n.tag==='a'&&n.attrs.href.includes('lesson='));
}
test('Only a matching edition enters the 2025 lessons',()=>{
 assert.equal(rendered('2026').length,0);
 assert.equal(rendered('2025').length,1);
 assert.match(rendered('')[0].kids[0],/2025/);
});
test('Lesson return links preserve 2025 even on legacy deep links',async()=>{
 const nodes=await renderLessonSheets({E:node,manifest:null,part:3,lesson:26});
 const links=nodes.flatMap(n=>walk(n,k=>k.tag==='a'&&k.attrs.href.includes('shelf=3')&&!k.attrs.href.includes('lesson=')));
 assert.ok(links.length);
 for(const l of links)assert.equal(new URL(l.attrs.href,'https://example.test/').searchParams.get('year'),'2025');
 assert.match(src,/overviewHref\(3,1,'2025'\),'← К листам/);
});