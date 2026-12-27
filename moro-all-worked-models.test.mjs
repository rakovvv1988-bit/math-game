import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {moroWorkedDiagram} from './moro-worked-diagrams.mjs';
import {moroPart1EarlyWorked} from './moro-part1-early-worked.mjs';
import {moroWorkedPart1Late} from './moro-worked-part1-late.mjs';
import {moroPart2WorkedDiagram} from './moro-part2-worked-diagrams.mjs';
test('All worked-only models match distinct actual cards and parse as XML',()=>{
 globalThis.document={createElement(tag){assert.equal(tag,'img');return {style:{}}}};
 const sizes=[0,0,0,0], pages=[new Set(),new Set(),new Set(),new Set()], all=[moroWorkedDiagram,moroPart1EarlyWorked,moroWorkedPart1Late,moroPart2WorkedDiagram], svgs=[];
 for(const part of [1,2]){const data=JSON.parse(readFileSync(new URL(part===1?'./moro-reference-data.json':'./moro-reference-data-p2.json',import.meta.url),'utf8'));
 for(const p of data.pages)for(const g of p.groups)for(const i of g.items){
 const results=all.map(f=>f(i));assert.ok(results.filter(Boolean).length<=1,i.id);
 if(part===2&&p.page===15)assert.ok(results.every(x=>x===null));
 results.forEach((img,j)=>{if(!img)return;sizes[j]++;pages[j].add(part+':'+p.page);assert.ok(img.alt.length>10,i.id);assert.equal(all[j]({...i,id:'changed'}),null);svgs.push(decodeURIComponent(img.src.split(',')[1]));});
 }}
 assert.deepEqual(sizes,[4,10,11,8]);assert.deepEqual(pages.map(x=>x.size),[3,8,10,4]);
 const parsed=spawnSync('python3',['-c','import sys,json,xml.etree.ElementTree as ET; [ET.fromstring(x) for x in json.load(sys.stdin)]'],{input:JSON.stringify(svgs),encoding:'utf8'});assert.equal(parsed.status,0,parsed.stderr);
 const source=readFileSync(new URL('./moro-reference.mjs',import.meta.url),'utf8');const choice=source.slice(source.indexOf('function choose(index)'), source.indexOf('for(const [index,g]'));
 assert.ok(choice.includes('const model=moroWorkedDiagram(i)||moroPart1EarlyWorked(i)||moroWorkedPart1Late(i)||moroPart2WorkedDiagram(i)'));
 assert.equal((source.match(/const model=moroWorkedDiagram\(i\)/g)||[]).length,1);
});
