import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {normalizeCatalog,normalizePractice,pickRoute} from '../../school-russia/atlas.mjs';
import {RUSSIAN_NIGHT} from '../../school-russia/school-russia-russian-night.mjs';
import {RUSSIAN_EXTRA} from '../../school-russia/school-russia-russian-night-extra.mjs';
import {WORLD_NIGHT} from '../../school-russia/school-russia-world-night.mjs';
import {RUSSIAN_MORE} from '../../school-russia/school-russia-russian-more.mjs';
import {WORLD_MORE} from '../../school-russia/school-russia-world-more.mjs';
const catalog=normalizeCatalog(JSON.parse(await readFile(new URL('../../school-russia/catalog.json',import.meta.url))));
const fixture={volume:'ru-textbook-1',title:'Текст',prompt:'Найди главную мысль.',hint:'Сначала прочитай.',steps:['Сравни две мысли.'],answer:'Ответ.',surface:{title:'План',cells:['Факт','Мысль']}};
test('author cards are separate from print edition cards',()=>{
 for(const bad of [{page:12},{year:2026},{number:3},{source:'https://test.invalid'},{volume:'ru-textbook-3'},{steps:[]}]){
  assert.deepEqual(normalizePractice([{...fixture,...bad}],catalog.volumes),[]);
 }
 assert.equal(normalizePractice([fixture,{...fixture,title:'текст'}],catalog.volumes).length,1);
 assert.deepEqual(normalizePractice([fixture],catalog.volumes)[0].surface,fixture.surface);
 assert.equal(normalizePractice([{...fixture,surface:{title:'x',cells:Array(7).fill('X')}}],catalog.volumes)[0].surface,null);
 assert.equal(catalog.cards.length,13);
});
test('all books with authored material have clean, unique and visible content',()=>{
 const raw=[...RUSSIAN_NIGHT,...RUSSIAN_EXTRA,...RUSSIAN_MORE,...WORLD_NIGHT,...WORLD_MORE];
 const cards=normalizePractice(raw,catalog.volumes);
 assert.equal(cards.length,raw.length);
 assert.ok(cards.every(c=>!Object.hasOwn(c,'year')&&!Object.hasOwn(c,'page')));
 for (const v of catalog.volumes) {
  assert.equal(pickRoute(new URLSearchParams('volume='+v.id),catalog).volume.id,v.id);
  assert.ok(cards.some(card=>card.volume===v.id),v.id);
 }
});
