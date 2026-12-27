import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {moroWorkedDiagram} from './moro-worked-diagrams.mjs';
import {paintMoro15} from './moro-leaf-15.mjs';

const data=JSON.parse(readFileSync(new URL('./moro-reference-data-p2.json',import.meta.url),'utf8'));
globalThis.document={createElement:()=>({style:{}}),getElementById:()=>null,head:{append(){}}};
const expected=['moro-p2-p21-g01-i01','moro-p2-p24-g01-i01','moro-p2-p28-g01-i01','moro-p2-p28-g01-i02'];
const seen=[];
for(const p of data.pages) for(const g of p.groups) for(const item of g.items){
 const diagram=moroWorkedDiagram(item);
 if(p.page===15)assert.equal(diagram,null,'p15 has its own artwork');
 if(!diagram)continue;
 seen.push(item.id);
 assert.ok(diagram.alt.length>10);
 assert.equal(moroWorkedDiagram({...item,prompt:item.prompt+' changed'}),null);
 assert.equal(moroWorkedDiagram({...item,solutionHtml:item.solutionHtml+' changed'}),null);
 const svg=decodeURIComponent(diagram.src.split(',')[1]);
 assert.ok(svg.startsWith('<svg'));
 if(p.page===28) assert.match(svg,/&lt; 53 &lt;/);
 const parsed=spawnSync('python3',['-c','import sys,xml.etree.ElementTree as ET; ET.fromstring(sys.stdin.read())'],{input:svg,encoding:'utf8'});
 assert.equal(parsed.status,0,parsed.stderr||String(parsed.error||'SVG XML parse failed'));
}
assert.deepEqual(seen.sort(),expected.sort());
const leaf={classList:{add(){}},innerHTML:'<footer>Точное издание не установлено</footer>'};
paintMoro15(leaf);
assert.ok(!leaf.innerHTML.includes('Точное издание не установлено'));
assert.match(leaf.innerHTML,/<footer><strong>Проверь себя<\/strong>[\s\S]*?<b>15<\/b><\/footer>/);
console.log('PASS: 4 matched original diagrams; fingerprints, XML and p15 footer verified.');
