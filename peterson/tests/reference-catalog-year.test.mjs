import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {virtualWorkbookUrl,referenceVirtualUrl,parseVirtualWorkbook,inWorkbookRollout} from '../components/virtual-workbook-data.mjs';

// Exercise the actual catalogue action declarations with minimal element stubs,
// not a duplicate implementation of their URL selection.
const source=readFileSync(new URL('../components/app.mjs',import.meta.url),'utf8');
const action=(name,next)=>{
 const start=source.indexOf('const '+name+'=');
 const end=source.indexOf('const '+next,start+1);
 assert.ok(start>=0&&end>start,'missing catalogue action '+name);
 return source.slice(start,end);
};
const exact=action('virtualExactActions','extra=');
const refStart=source.indexOf('const refVirtualAction='),refEnd=source.indexOf('outTitle.textContent=',refStart);
assert.ok(refStart>=0&&refEnd>refStart,'missing reference catalogue action');
const reference=source.slice(refStart,refEnd);
const make=new Function('q','refYear','virtual2026','virtualExact','extra','E','A','inWorkbookRollout','virtualWorkbookUrl','referenceVirtualUrl',
 exact+reference+'return {virtualExactActions,refVirtualAction};');
const E=(_tag,_attrs,...children)=>children;
const A=(href)=>href;
function links(year,part,page){
 return make({book:'workbook',part,page},year===2025,year===2026,true,[{}],E,A,inWorkbookRollout,virtualWorkbookUrl,referenceVirtualUrl);
}
function parse(href){
 return parseVirtualWorkbook(new URL(href,'https://example.test/').searchParams);
}
test('2025 catalogue virtual leaf preserves the chosen reference year',()=>{
 for(const [part,page] of [[1,1],[2,27],[3,64]]){
  const r=links(2025,part,page);
  assert.equal(r.virtualExactActions,null);
  assert.deepEqual(parse(r.refVirtualAction[0]),{part,page,reference:true});
 }
});
test('2026 catalogue virtual leaf still opens exact mode and keeps the selected part',()=>{
 for(const [part,page] of [[1,1],[2,27],[3,64]]){
  const r=links(2026,part,page);
  assert.equal(r.refVirtualAction,null);
  assert.deepEqual(parse(r.virtualExactActions[0]),{part,page});
  assert.equal(r.virtualExactActions[1],'virtual-workbook.html?shelf='+part);
 }
});
