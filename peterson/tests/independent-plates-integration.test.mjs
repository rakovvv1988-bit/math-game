import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../components/virtual-workbook.mjs',import.meta.url),'utf8');
const between=(a,b)=>{const i=source.indexOf(a),j=source.indexOf(b,i);assert.ok(i>=0&&j>i);return source.slice(i,j)};
const loaderText=between('const illustratedUnits=', 'function workbookPlate(');
const loader=imp=>new Function('imp','VIRTUAL_ROLLOUT_LIMIT',loaderText.replaceAll('await import(', 'await imp(')+'; return loadPlateRenderer')(imp,{1:64,2:64,3:64});
test('existing editions retain priority; both bus routes reject substitution',async()=>{
 const calls=[];const official={renderWorkbookIllustration(){},renderWorkbookAnswerField(){}};
 const get=loader(async u=>(calls.push(u),official));
 assert.equal(await get(2,27),null);
 for(const p of [14,...Array.from({length:11},(_,i)=>16+i),...Array.from({length:7},(_,i)=>28+i)])assert.equal(await get(2,p),official);
 assert.ok(calls.every(path=>path.startsWith('./illustrated-p')));
 const failedCalls=[];assert.equal(await loader(async u=>{failedCalls.push(u);throw Error('offline')})(2,25),null);
 assert.equal(failedCalls.length,1);assert.ok(!failedCalls[0].includes('independent'));
 assert.match(source,/paper27Ready\(allCards,year\)[\s\S]+?renderPaper27\(E,allCards,year,pilotP27\?\(\)=>pilotEvent\(\x27kuboschet:workbook-reveal\x27\):undefined\)[\s\S]+?return;[\s\S]+?await loadPlateRenderer/);
});
test('diagram tied to part and printed page; no field or fabricated fallback',async()=>{
 const calls=[];const get=loader(async u=>({renderWorkbookIllustration(c,o){calls.push([u,c.id,o.revealed]);return o.revealed?'worked':'clean'}}));
 for(const part of [1,2,3]){
  const m=await get(part,42);assert.equal(m.supplementaryOnly,true);assert.equal(m.renderWorkbookAnswerField,undefined);
  for(const prefix of ['peterson-workbook-','peterson-ref2025-workbook-']){
    const card={id:prefix+part+'-042-1'};
    assert.equal(m.renderWorkbookIllustration(card,{revealed:false}),'clean');
    assert.equal(m.renderWorkbookIllustration(card,{revealed:true}),'worked');
  }
  assert.equal(m.renderWorkbookIllustration({id:'peterson-workbook-'+part+'-041-1'},{}),null);
  assert.equal(m.renderWorkbookIllustration({id:'peterson-textbook-'+part+'-042-1'},{}),null);
  assert.equal(m.renderWorkbookIllustration({},{}),null);
 }
 assert.equal(calls.length,12);assert.ok(calls.every(([u,id])=>u.includes('independent-plates-p'+id.match(/workbook-(\d)-/)[1]+'.mjs')));
 assert.equal(await get(0,42),null);assert.equal(await get(1,0),null);
 assert.equal(await loader(async()=>({}))(1,42),null);assert.equal(await loader(async()=>{throw Error('offline')})(1,42),null);
});
test('primary figure, formula, or printed-only source guidance take precedence; global hide restores the clean node',()=>{
 const calc=between(' const plate=plateRenderer?', ' const plateHolder=');
 const choose=new Function('plateRenderer','art','visual','fallback','workbookPlate','card',calc+'return plate');
 const m={supplementaryOnly:true}, render=()=>1;
 for(const args of [[{},null,null],[null,{},null],[null,null,'printed-only']])assert.equal(choose(m,...args,render,{}),null);
 assert.equal(choose(m,null,null,null,render,{}),1);
 assert.equal(choose({},null,{},null,render,{}),1);
 assert.match(source,/if\(plateHolder\)plateHolder\.replaceChildren\(show\?\(workbookPlate\(plateRenderer\?\.renderWorkbookIllustration,card,true\)\?\?plate\):plate\)/);
 assert.match(source,/if\(fieldHolder\)fieldHolder\.replaceChildren/);
 assert.match(source,/node\.querySelector\('a,button,input,textarea,select,iframe'\)/);
});