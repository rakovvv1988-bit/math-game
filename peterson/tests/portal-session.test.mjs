import test from 'node:test';
import assert from 'node:assert/strict';
import {
 PORTAL_SESSION_KEY,normalizePortalDemoName,readPortalSession,savePortalDemo,clearPortalDemo
} from '../components/portal-session.mjs';

function local(seed=[]){
 const items=new Map(seed);
 const operations=[];
 return {items,operations,getItem(key){operations.push(['get',key]);return items.get(key)??null;},
  setItem(key,value){operations.push(['set',key]);items.set(key,value);},
  removeItem(key){operations.push(['remove',key]);items.delete(key);}};
}

test('demo nickname survives reload in this same storage and clearing never touches unrelated keys',()=>{
 const old=[['kuboschet:theme','adult'],['kuboschet:math-journal','unchanged'],['kuboschet:portal-demo:v0','legacy']];
 const storage=local(old);
 assert.equal(readPortalSession(storage),null);
 assert.equal(savePortalDemo(storage,'  Алёна-9  '),true);
 assert.equal(storage.items.get(PORTAL_SESSION_KEY),'{"mode":"demo","name":"Алёна-9"}');
 assert.deepEqual(readPortalSession(local(storage.items)),{mode:'demo',name:'Алёна-9'});
 assert.equal(readPortalSession(local()),null);
 assert.equal(clearPortalDemo(storage),true);
 assert.equal(clearPortalDemo(storage),true);
 assert.equal(readPortalSession(storage),null);
 assert.deepEqual([...storage.items],old);
 assert.ok(storage.operations.every(([,key])=>key===PORTAL_SESSION_KEY));
});

test('same Unicode nickname grammar and 40-code-point cap; never accept an arbitrary payload',()=>{
 for(const value of ['Ученик','Ёж_7','Иса О’Нил','Zoë','李','9','𐐀'.repeat(40)]){
  assert.equal(normalizePortalDemoName(value),value);
 }
 const rejected=[' ','\u202EКот','<img src=x onerror=alert(1)>','имя\nвторая строка','first@example.test','A'.repeat(41),'😀',null,7,{name:'Кот',password:'секрет'}];
 const storage=local();
 for(const value of rejected){
  assert.equal(normalizePortalDemoName(value),null);
  assert.equal(savePortalDemo(storage,value),false);
 }
 assert.equal(storage.operations.length,0);
 assert.equal(savePortalDemo(storage,'Ник','12345'),true);
 assert.equal(storage.items.get(PORTAL_SESSION_KEY),'{"mode":"demo","name":"Ник"}');
});

test('only canonical v1 demo records are restored; guest and malformed entries are not migrated',()=>{
 const invalid=[
  'null','[{"mode":"demo","name":"Кот"}]','2026','not json','{"mode":"guest","name":"Кот"}',
  '{"name":"Кот"}','{"mode":"demo","name":" Кот "}','{"mode":"demo","name":"<svg>"}',
  '{"mode":"demo","name":"Кот","password":"12345"}','{"mode":"demo","name":"Кот","role":"parent"}',
  '{"mode":"demo","name":"Кот","__proto__":{}}',
  ' '.repeat(550)+'{"mode":"demo","name":"Кот"}'
 ];
 for(const raw of invalid){
  const storage=local([[PORTAL_SESSION_KEY,raw]]);
  assert.equal(readPortalSession(storage),null);
  assert.deepEqual(storage.operations,[['get',PORTAL_SESSION_KEY]]);
 }
});

test('missing, disabled and quota-limited storage degrade without throwing',()=>{
 const denied=new Proxy({}, {get(){throw new Error('Storage disabled');}});
 const quota={
  getItem(){return null;},
  setItem(){throw new Error('QuotaExceededError');},
  removeItem(){throw new Error('SecurityError');}
 };
 for(const storage of [null,undefined,{},denied,quota]){
  assert.equal(readPortalSession(storage),null);
  assert.equal(savePortalDemo(storage,'Гость'),false);
  assert.equal(clearPortalDemo(storage),false);
 }
});
