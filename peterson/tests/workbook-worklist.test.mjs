
import test from 'node:test';
import assert from 'node:assert/strict';
import {workbookPageWorklist,createWorkbookPageWorklist} from '../components/workbook-coverage.mjs';

const q={book:'workbook',part:2,page:25};
const locator={book:'workbook',parts:[
 {part:1,page_labels:{25:[['99','1-14-99']]}},
 {part:2,page_labels:{25:[['6','2-12-6'],['3','2-12-3'],[4,'2-12-4'],['5','2-12-5'],['3','2-12-3'],['5.1','2-12-5-1'],['1'],null,['*','2-12-other']]}},
]};
function lesson(idSuffix,exercise,mode='exact',part=2,page=25){
 const ref=mode==='ref',id='peterson-'+(ref?'ref2025-':'')+'workbook-'+part+'-'+idSuffix, path='data/'+(ref?'reference-2025/':'')+'workbook/part-'+part+'/'+id+'.json';
 return {id,exercise,path,page,...(ref?{reference_status:'independently_verified'}:{})};
}
const exact=[lesson('x','3'),lesson('y','6*'),lesson('z','2.3'),lesson('y','6*'),lesson('a','5–6'),lesson('other-part','5','exact',1),lesson('other-page','4','exact',2,26)];
const ref=[lesson('rx','3.2а','ref'),lesson('ry','№ 5б*','ref'),lesson('ry','№ 5б*','ref'),{...lesson('held','4','ref'),reference_status:'held'},lesson('wrong-track','4')];
const v=workbookPageWorklist(locator,q,exact,ref);
test('counts are separated and matched by the selected page and strict top-level group only',()=>{
 assert.deepEqual(v.totals,{exact:4,reference:2});
 assert.deepEqual(v.unmatched,{exact:2,reference:0});
 assert.deepEqual(v.groups,[
  {number:3,exact:1,reference:1},{number:4,exact:0,reference:0},{number:5,exact:0,reference:1},{number:6,exact:1,reference:0}
 ]);
});
test('incorrect data does not claim presence or absence of book content',()=>{
 assert.deepEqual(workbookPageWorklist(null,q,exact,ref).groups,[]);
 assert.deepEqual(workbookPageWorklist({...locator,book:'textbook'},q,exact,ref).groups,[]);
 assert.equal(workbookPageWorklist(locator,{...q,book:'textbook'},exact,ref),null);
 assert.equal(workbookPageWorklist(locator,{...q,part:0},exact,ref),null);
 assert.equal(workbookPageWorklist(locator,{...q,page:70},exact,ref),null);
 assert.equal(workbookPageWorklist(locator,null),null);
 assert.deepEqual(workbookPageWorklist(locator,q,'invalid',null).totals,{exact:0,reference:0});
});
const E=(tag,attrs,...children)=>({tag,attrs,children:children.flat(Infinity).filter(x=>x!=null)});
const contains=(n,re)=>n.tag?!!n.children.map(x=>typeof x==='object'?contains(x,re):re.test(String(x))).some(Boolean):false;
const tags=(n,tag)=>[...(n.tag===tag?[n]:[]),...n.children.filter(x=>typeof x==='object').flatMap(x=>tags(x,tag))];
test('page displays actionable missing groups and caveats without overstating completeness',()=>{
 const panel=createWorkbookPageWorklist(E,v);
 assert.equal(panel.tag,'section');
 for(const re of [/Разборы есть/,/Полнота страницы не сверена/,/могут отличаться/,/не означает, что разобраны все подпункты/,/Не сопоставились/,/2026: 4/,/2025: 2/])assert.ok(contains(panel,re),String(re));
 const lists=tags(panel,'ul');
 assert.deepEqual(lists.map(l=>l.attrs['aria-label']),['Разборов с этим номером пока нет','Есть карточки с этим номером']);
 assert.deepEqual(lists[0].children.map(n=>n.children[0]),['№ 4']);
 assert.deepEqual(lists[1].children.map(n=>n.children[0]),['№ 3','№ 5','№ 6']);
 assert.equal(tags(panel,'details')[0].attrs.open,'');
});
test('empty locator and unmatched continuation are not equivalent to zero printed exercises',()=>{
 const panel=createWorkbookPageWorklist(E,workbookPageWorklist(null,q,exact,ref));
 assert.ok(contains(panel,/не значит, что заданий нет/));
 assert.ok(contains(panel,/Карточки 2026: 4/));
 const blank=createWorkbookPageWorklist(E,workbookPageWorklist(locator,q));
 assert.ok(contains(blank,/Разборов пока нет/));assert.ok(contains(blank,/Полнота страницы не сверена/));
 assert.equal(createWorkbookPageWorklist(E,null),null);
});
test('large locator groups are still accessible in native collapsible worklist',()=>{
 const many={book:'workbook',parts:[{part:2,page_labels:{25:Array.from({length:45},(_,i)=>[String(i+1),'2-task-'+(i+1)])}}]};
 const panel=createWorkbookPageWorklist(E,workbookPageWorklist(many,q));
 assert.equal(tags(panel,'details')[0].attrs.open,null);
 assert.equal(tags(panel,'summary').length,1);assert.equal(tags(panel,'li').length,45);
});
