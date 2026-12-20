import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {
  REFERENCE_MODE, LESSON_ONLY_LOCATOR, referenceCards, lessonReferenceCards,
  validReferenceCard, validLessonReferenceCard, legacyReferenceLessonTarget,
  legacyReferenceLessonEntry, referenceJournalKey, lessonReferenceJournalKey, isReferenceId, isLessonReferenceId,
} from '../peterson/components/reference-mode.mjs';
import {familyKey} from '../peterson/components/core.mjs';

const root = new URL('../peterson/',import.meta.url);
const json = async path => JSON.parse(await readFile(new URL(path,root),'utf8'));
const [pageIndex,lessonIndex,app] = await Promise.all([
  json('registry/REFERENCE_INDEX_2025.json'), json('registry/REFERENCE_LESSON_INDEX_2025.json'),
  readFile(new URL('components/app.mjs',root),'utf8'),
]);
const oldIDs = [
  '048-1','048-2','049-3-star','050-1','051-2','052-1-2-a','052-1-4','052-2-2-a','052-3',
].map(x=>'peterson-ref2025-workbook-3-'+x);
const body = app.slice(app.indexOf('async function readLessonReferenceCard('),app.indexOf('const operation='));
assert.ok(body.includes('async function loadCard('));
const compiled = new Function(
  'params','REFERENCE_MODE','LESSON_ONLY_LOCATOR','isLessonReferenceId','lessonReferenceCards','lessonReferenceIndex',
  'json','validLessonReferenceCard','isReferenceId','legacyReferenceLessonTarget','legacyReferenceLessonEntry',
  'referenceIndex','referenceCards','validReferenceCard',
  body+'\nreturn loadCard;'
);
function makeRoute(index = lessonIndex,read = json){
  return query => {
    const params = new URLSearchParams(query);
    const load = compiled(params,REFERENCE_MODE,LESSON_ONLY_LOCATOR,isLessonReferenceId,lessonReferenceCards,
      async()=>index,read,validLessonReferenceCard,isReferenceId,legacyReferenceLessonTarget,legacyReferenceLessonEntry,
      async()=>pageIndex,referenceCards,validReferenceCard);
    return load(params.get('id'),params.get('mode'),params.get('locator'));
  };
}
const link = (id,extra='')=>'mode=reference-2025&id='+id+extra;

test('all nine published reference links open the same canonical lesson, never a page card', async()=>{
  const route=makeRoute();
  assert.deepEqual(Object.keys(lessonIndex.legacy_page_aliases).sort(),[...oldIDs].sort());
  for(const old of oldIDs){
    const target=legacyReferenceLessonTarget(old);
    const entry=legacyReferenceLessonEntry(lessonIndex,old);
    assert.ok(entry);
    assert.equal(entry.id,target);
    assert.equal(entry.part,3);
    assert.equal(entry.page,null);
    assert.equal(lessonReferenceCards(lessonIndex,{part:3,page:Number(old.split('-')[4])}).length,0);
    assert.equal(referenceCards(pageIndex).some(v=>v.id===old||v.id===target),false);
    const direct=await route(link(target,'&locator=lesson-only'));
    const legacy=await route(link(old));
    assert.deepEqual(legacy,direct);
    assert.ok(legacy);
    assert.equal(legacy.id,target);
    assert.equal(legacy.page,null);
    assert.equal(legacy.edition_verified,false);
    assert.equal(legacy.locator_mode,'lesson-only');
    assert.equal(legacy.source_url.split('/').filter(Boolean).at(-1),'3-1-prt-'+legacy.lesson);
    const tomb=await json('data/reference-2025/workbook/part-3/'+old+'.json');
    assert.equal(tomb.canonical_id,target);
    assert.equal(tomb.page,null);
    assert.equal(validReferenceCard(tomb,{id:old,part:3,page:52,exercise:legacy.exercise}),false);
  }
  assert.equal(lessonReferenceCards(lessonIndex,{part:3}).length,27);
  assert.deepEqual(referenceCards(pageIndex,{part:3,page:49}).map(x=>String(x.exercise)),['4','5а','5б','5в']);
});
test('unknown, tampered, explicit page, and crossed-mode links fail closed', async()=>{
  const old=oldIDs[0],target=legacyReferenceLessonTarget(old),route=makeRoute();
  assert.equal(await route('id='+old),null);
  assert.equal(await route('mode=exact&id='+old),null);
  assert.equal(await route(link(old,'&locator=lesson-only')),null);
  assert.equal(await route(link(old,'&book=workbook')),null);
  assert.equal(await route(link(old,'&page=48')),null);
  assert.equal(await route(link(old,'&part=3')),null);
  assert.equal(await route(link(old,'&lesson=26')),null);
  assert.equal(await route(link(old,'&id='+old)),null);
  assert.equal(await route(link(old,'&mode=other')),null);
  assert.equal(await route(link(target)),null);
  assert.equal(await route(link(target,'&locator=lesson-only&page=48')),null);
  let t=structuredClone(lessonIndex);
  t.legacy_page_aliases[old]=legacyReferenceLessonTarget(oldIDs[3]);
  assert.equal(await makeRoute(t)(link(old)),null);
  t=structuredClone(lessonIndex);
  t.legacy_page_aliases['peterson-ref2025-workbook-1-048-1']=target;
  assert.equal(await makeRoute(t)(link('peterson-ref2025-workbook-1-048-1')),null);
  t=structuredClone(lessonIndex);
  t.books.workbook[3]=t.books.workbook[3].filter(v=>v.id!==target);
  assert.equal(await makeRoute(t)(link(old)),null);
  assert.equal(await makeRoute(lessonIndex,async path=>({...await json(path),edition_verified:true}))(link(old)),null);
});
test('no change to exact, page-reference, or lesson-reference journal namespace isolation',()=>{
  const store={getItem:()=>null};
  assert.notEqual(familyKey(store,null),referenceJournalKey(store));
  assert.notEqual(referenceJournalKey(store),lessonReferenceJournalKey(store));
  assert.notEqual(familyKey(store,null),lessonReferenceJournalKey(store));
  assert.match(app,/lessonOnly\?lessonReferenceJournalKey\(localStorage\):reference\?referenceJournalKey\(localStorage\):familyKey/);
  assert.match(app,/прежняя привязка страницы не подтверждена/);
});
