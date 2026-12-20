import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {normalizeCatalog,pickRoute,availableFor,sourceURL} from '../../school-russia/atlas.mjs';
const raw=JSON.parse(await readFile(new URL('../../school-russia/catalog.json',import.meta.url),'utf8'));
const c=normalizeCatalog(raw), q=s=>pickRoute(new URLSearchParams(s),c);
test('all eight specific School of Russia volumes, two textbook and workbook parts per subject',()=>{
 assert.equal(c.volumes.length,8);
 for(const subject of ['ru','world'])assert.deepEqual(c.volumes.filter(v=>v.subject===subject).map(v=>[v.type,v.part]),[
  ['textbook',1],['textbook',2],['workbook',1],['workbook',2]
 ]);
 assert.equal(c.volumes.filter(v=>v.edition2026).length,7);
 assert.equal(c.volumes.find(v=>v.id==='world-textbook-2').edition2026,null);
 for(const v of c.volumes)if(v.edition2026){
  const ds=v.edition2026.isbn.replace(/-/g,'').split('').map(Number);
  assert.equal(ds.length,13);
  assert.equal(ds.reduce((n,x,i)=>n+x*(i%2?3:1),0)%10,0);
 }
});
test('publisher bibliographic record never relabels 2025 restatements; starter groups complete at source',()=>{
 assert.equal(c.cards.length,raw.cards.length);
 assert.ok(c.cards.every(x=>x.year===2025&&x.evidence==='gdz-2025'));
 assert.deepEqual(c.cards.filter(x=>x.volume==='ru-workbook-1').map(x=>[x.page,x.number]),[[null,'1'],[null,'2'],[null,'3']]);
 assert.deepEqual(c.cards.filter(x=>x.volume==='world-textbook-1').map(x=>[x.page,x.number]),Array.from({length:5},(_,i)=>[9,String(i+1)]));
 assert.equal(availableFor(c,'ru-workbook-1'),2025);
 assert.equal(q('subject=ru&volume=ru-workbook-1&year=2026').year,2026);
 assert.equal(availableFor(c,'ru-textbook-1'),2025);
 assert.deepEqual(c.cards.filter(x=>x.volume==='ru-textbook-1').map(x=>[x.page,x.number]),[[6,'1'],[6,'2']]);
 assert.deepEqual(c.cards.filter(x=>x.volume==='world-workbook-1').map(x=>[x.page,x.number]),[[3,'1'],[3,'3'],[4,'5']]);
});
test('inadmissible sources, synthetic ISBN, duplicate or wrong routes fail closed',()=>{
 const first=raw.cards[0];
 for(const x of [
  {...first,year:2026,evidence:'publisher-content-2026',source:raw.volumes[2].edition2026.url,isbn:raw.volumes[2].edition2026.isbn},
  {...first,year:2026,evidence:'gdz-2025'},
  {...first,source:'https://gdz.ru.attacker.test/class-3/x'},
  {...first,year:2026,evidence:'publisher-content-2026',source:'https://media.prosv.ru/content/item/example/',isbn:'not matching'}
 ])assert.equal(normalizeCatalog({...raw,cards:[x]}).cards.length,0);
 assert.equal(normalizeCatalog({...raw,cards:[first,first]}).cards.length,1);
 for(const s of ['subject=world&volume=ru-workbook-1','subject=ru&year=2026','volume=ru-workbook-1&year=2024',
  'volume=world-textbook-1&year=2025&year=2026','volume=world-textbook-3','subject=unknown','volume=world-workbook-1&lesson=1'])
  assert.equal(q(s),null,s);
 assert.equal(q('volume=world-textbook-1').subject,'world');
 assert.equal(sourceURL('javascript:alert(1)','publisher'),null);
});
