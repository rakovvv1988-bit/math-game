
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {projectWorkbookHolds} from '../scripts/project-workbook-holds.mjs';
import {knownWorkbookHolds,workbookPageWorklist,createWorkbookPageWorklist} from '../components/workbook-coverage.mjs';

const q={book:'workbook',part:1,page:5};
const manifest={version:1,parts:{1:{5:[
 ['6б','variant_conflict'],['6б','review_pending'],['7*','review_pending'],['7.1','review_pending'],['8','response_options_partial'],
 ['100','plan_missing'],['2<script>','visual_unverified'],['5.3','raw reason from notes'],['9','constructor'],[10,'plan_missing'],
]},3:{5:[['7','plan_missing']]}}};
test('compact public manifest is reproducibly derived and never publishes ledger text or ambiguous page holds',async()=>{
 const load=async path=>JSON.parse(await readFile(new URL('../registry/'+path+'.json',import.meta.url),'utf8'));
 const actual=await load('WORKBOOK_EXPLICIT_HOLDS'),ledger=await load('WORKBOOK_COVERAGE_LEDGER');
 assert.deepEqual(actual,projectWorkbookHolds(ledger));
 const serialized=JSON.stringify(actual);
 assert.ok(Buffer.byteLength(serialized)<1000);
 assert.doesNotMatch(serialized,/https?:|803|385|358|reason|source|no_exact_cards|peterson-ref|gdz/i);
 assert.deepEqual(actual.parts[1][5],[['6б','variant_conflict']]);
 assert.equal(actual.parts[1][6],undefined);
 assert.equal(actual.parts[3][7],undefined);
 assert.equal(actual.parts[1][1],undefined);
 assert.throws(()=>projectWorkbookHolds({...ledger,version:0}),/Unsupported/);
});
test('projection holds only reviewed known, unchanged reasons for the page',()=>{
 const ledger={version:1,book:'workbook',targetEdition:2026,parts:{1:{pages:{5:{holds:[{display:'6б',reason:'closed by new evidence'}]}}}}};
 assert.deepEqual(projectWorkbookHolds(ledger),{version:1,parts:{}});
});
test('invalid/raw tokens and repeated rows are ignored, part and page do not bleed',()=>{
 assert.deepEqual(knownWorkbookHolds(manifest,q).map(x=>x.label),['6б','7*','7.1','8']);
 assert.deepEqual(knownWorkbookHolds(manifest,{...q,part:3}).map(x=>x.label),['7']);
 assert.deepEqual(knownWorkbookHolds(manifest,{...q,book:'textbook'}),[]);
 assert.deepEqual(knownWorkbookHolds(manifest,{...q,page:6}),[]);
 assert.deepEqual(knownWorkbookHolds(manifest,{...q,page:75}),[]);
 assert.deepEqual(knownWorkbookHolds({...manifest,version:2},q),[]);
 assert.deepEqual(knownWorkbookHolds(null,q),[]);
});
test('a same-subtask live card suppresses a pending marker only, not a conflict or partially covered format',()=>{
 const e=[{page:5,exercise:'№ 7*'},{page:5,exercise:'6б'},{page:5,exercise:8},{page:6,exercise:'7.1'}];
 assert.deepEqual(knownWorkbookHolds(manifest,q,e).map(x=>x.label),['6б','7.1','8']);
 assert.deepEqual(knownWorkbookHolds(manifest,q,e,[{page:5,exercise:'7.1'}]).map(x=>x.label),['6б','8']);
});
test('a card under the same top-level number does not hide a distinct missing subtask',()=>{
 const e={id:'peterson-ref2025-workbook-1-005-6-a',page:5,exercise:'6а',reference_status:'independently_verified',path:'data/reference-2025/workbook/part-1/peterson-ref2025-workbook-1-005-6-a.json'};
 const locator={book:'workbook',parts:[{part:1,page_labels:{5:[['6','1-5-6']]}}]};
 const model=workbookPageWorklist(locator,q,[],[e]),holds=knownWorkbookHolds(manifest,q,[],[e]);
 const make=(tag,attrs,...children)=>({tag,attrs,children:children.flat(Infinity).filter(x=>x!=null)});
 const read=n=>typeof n==='object'?n.children.map(read).join(' '):String(n);
 const panel=createWorkbookPageWorklist(make,model,holds),txt=read(panel);
 assert.match(txt,/Разборы есть\. Полнота страницы не сверена/);
 assert.match(txt,/Есть карточки с этим номером № 6 2025: 1/);
 assert.match(txt,/№ 6б В источниках разные варианты задания/);
 assert.match(txt,/Это не полный список/);
 assert.doesNotMatch(read(createWorkbookPageWorklist(make,model)),/Известные пробелы/);
});
