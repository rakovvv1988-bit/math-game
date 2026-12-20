
import test from 'node:test';
import assert from 'node:assert/strict';
import {REFERENCE_MODE,LESSON_ONLY_LOCATOR,isReferenceId,isLessonReferenceId,lessonReferenceId,lessonReferenceCards,validLessonReferenceCard,lessonReferenceCardUrl,lessonReferenceCatalogUrl,lessonReferenceJournalKey,referenceCards,validReferenceCard,referenceCardUrl,referenceJournalKey} from '../components/reference-mode.mjs';
import {isApproved,familyKey,startAttempt,saveAttempt,readAttempts} from '../components/core.mjs';
import {workbookCoverage,referenceWorkbookCoverage,workbookPageWorklist,canVerifyExactPageClosure} from '../components/workbook-coverage.mjs';

const mk=(lesson,exercise='1',part=3)=>{
 const id=lessonReferenceId(part,lesson,exercise);
 return {id,part,lesson,exercise,page:null,locator_mode:LESSON_ONLY_LOCATOR,path:'data/reference-2025/lessons/part-'+part+'/'+id+'.json',reference_status:'independently_verified',topic:'Синтетический пример'};
};
const e7=mk(7,'2.1а'),e8=mk(8,'4*');
const m={version:1,kind:'reference-2025-by-lesson',books:{workbook:{3:[e8,e7,e7]}}};
const exactUrl='https://gdz.ru/class-3/matematika/peterson-rabochay-tetrad-uchus-uchitsya/3-1-prt-7/';
const card={...e7,book:'workbook',mode:REFERENCE_MODE,reference_year:2025,edition_target:2025,edition_verified:false,source_verified:true,source_url:exactUrl,hints:['а','б','в'],steps:['один'],answer:4};
test('part + lesson + canonical printed exercise form the only accepted stable IDs and links',()=>{
 assert.equal(e7.id,'peterson-ref2025-workbook-3-l07-2-1-a');
 assert.equal(e8.id,'peterson-ref2025-workbook-3-l08-4-star');
 assert.equal(lessonReferenceId(1,1,'4б'),'peterson-ref2025-workbook-1-l01-4-b');
 assert.ok(isReferenceId(e7.id)&&isLessonReferenceId(e7.id));
 assert.equal(isLessonReferenceId('peterson-ref2025-workbook-3-l7-2-1-a'),false);
 for(const bad of [[3,0,'2'],[3,65,'2'],[4,7,'2'],['3',7,'2'],[3,7,'2–3'],[3,7,'№2'],[3,7,'../../2']])assert.equal(lessonReferenceId(...bad),null);
 assert.equal(lessonReferenceCardUrl(e7.id),'lesson.html?mode=reference-2025&locator=lesson-only&id='+e7.id);
 assert.equal(lessonReferenceCatalogUrl(3,7),'index.html?view=reference-lessons&part=3&lesson=7');
 assert.equal(lessonReferenceCatalogUrl(0,7),null);
 assert.equal(lessonReferenceCatalogUrl(3,0),null);
 assert.equal(referenceCardUrl(e7.id),null);
});
test('prototype is empty until a distinct manifest contains valid independently checked null-page records',()=>{
 assert.deepEqual(lessonReferenceCards(m).map(x=>x.id),[e7.id,e8.id]);
 assert.deepEqual(lessonReferenceCards(m,{book:'workbook',part:3,lesson:8}).map(x=>x.id),[e8.id]);
 for(const x of [null,{version:1,kind:m.kind},{...m,kind:'ordinary-reference'},{...m,version:2}])assert.deepEqual(lessonReferenceCards(x),[]);
 for(const x of [{book:'textbook'},{part:2},{part:'3'},{page:31},{lesson:9}])assert.deepEqual(lessonReferenceCards(m,x),[]);
 for(const x of [{page:11},{page:undefined},{part:2},{id:e8.id},{lesson:8},{path:e7.path.replace('lessons','workbook')},{exercise:'1'},{reference_status:'held'},{locator_mode:undefined}]){
  assert.deepEqual(lessonReferenceCards({...m,books:{workbook:{3:[{...e7,...x}]}}}),[]);
 }
});
test('normal page lists, grid counts, exact approval and closure exclude lesson-only records even if a page is forged',()=>{
 assert.equal(isApproved(card),false);assert.equal(canVerifyExactPageClosure({book:'workbook',part:2,page:null}),false);
 for(const row of [e7,{...e7,page:11},{...e7,page:11,path:e7.path.replace('lessons','workbook')}]) {
  const ordinary={version:1,books:{workbook:{3:[row]}}};
  assert.deepEqual(referenceCards(ordinary),[]);assert.equal(referenceWorkbookCoverage(ordinary)[3].cards,0);assert.equal(workbookCoverage(ordinary)[3].cards,0);
  assert.equal(workbookPageWorklist(null,{book:'workbook',part:3,page:11},[],[row]).totals.reference,0);
 }
 assert.equal(validReferenceCard(card,e7),false);
});
test('full lesson record and source must match lesson, part, identifier, printed label and 2025 scope',()=>{
 assert.equal(validLessonReferenceCard(card,e7),true);
 for(const x of [{page:11},{page:undefined},{part:2},{lesson:8},{exercise:'2.1б'},{edition_target:2026},{edition_verified:true},{source_verified:false},{source_url:exactUrl.replace('prt-7','prt-8')},{source_url:exactUrl.replace('/3-1-','/2-1-')},{source_url:'javascript:alert(1)'},{mode:'workbook'},{locator_mode:null},{hints:[]},{steps:[]},{answer:null}]){
  assert.equal(validLessonReferenceCard({...card,...x},e7),false);
 }
});
test('lesson attempts stay in a separate local, family-scoped reference key without a guessed page',()=>{
 const mem=new Map(),storage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)};
 const key=lessonReferenceJournalKey(storage),ref=referenceJournalKey(storage),exact=familyKey(storage,null);
 const a={...startAttempt(card,1,'r'),lesson:card.lesson,locatorMode:LESSON_ONLY_LOCATOR};
 assert.equal(saveAttempt(storage,key,a),true);assert.equal(readAttempts(storage,key)[0].page,null);
 assert.equal(readAttempts(storage,key)[0].lesson,7);assert.equal(readAttempts(storage,ref).length,0);assert.equal(readAttempts(storage,exact).length,0);
 storage.setItem('cubeFamily','78c21a13-d74d-4260-9c2c-d5d9498a213a.synthetic');
 assert.notEqual(lessonReferenceJournalKey(storage),key);assert.equal(readAttempts(storage,lessonReferenceJournalKey(storage)).length,0);
});
