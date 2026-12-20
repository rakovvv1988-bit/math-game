
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
const files=['trainer.html','books.html','peterson/index.html','peterson/lesson.html','peterson/progress.html','peterson/voices.html','peterson/columns.html'];
const read=path=>readFile(new URL('../../'+path,import.meta.url),'utf8');

test('seven shared shells bootstrap before paint and load the theme CSS last',async()=>{
 for(const file of files){
  const html=await read(file),body=html.search(/<body\b/i),head=html.slice(0,body);
  const cssTail=[...head.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/gi)].map(x=>x[0]).filter(x=>!x.includes('portal.css')).at(-1);
  const r=/kubo-shell\.css\?v=([^"]+)/.exec(head)?.[1];
  const prefix=file.includes('/')?'components/':'peterson/components/';
  assert.ok(r,file);
  assert.ok(cssTail.includes(prefix+'kubo-themes.css?v='+r),file);
  assert.ok(head.includes('<script defer src="'+prefix+'kubo-theme.js?v='+r+'"></script>'),file);
  assert.match(head,/<html\b[^>]*data-kubo-theme="adult"/i);
  const boot=head.indexOf("localStorage.getItem('kuboschet:theme')");
  assert.ok(boot>=0&&boot<head.search(/<style|<link\b[^>]*rel="stylesheet"/i),file);
  const shell=html.slice(html.indexOf('<header class="kb-shell">'),html.indexOf('</header>'));
  assert.ok(shell.includes('class="kb-theme-switch" role="group" aria-label="Оформление"'),file);
  assert.match(shell,/<button type="button" data-theme-option="child" aria-pressed="false">Тёмная<\/button>/);
  assert.match(shell,/<button type="button" data-theme-option="adult" aria-pressed="true">Светлая<\/button>/);
  assert.equal(shell.includes('portal-global-bar')?(shell.match(/data-portal-section=/g)??[]).length:(shell.match(/data-section=/g)??[]).length,shell.includes('portal-global-bar')?5:3,file);
 }
});

const source=await read('peterson/components/kubo-theme.js');
const firstHead=await read('trainer.html');
const boot=[...firstHead.slice(0,firstHead.search(/<body\b/i)).matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('kuboschet:theme'));
function harness({saved,denyGet=false,denyWrite=false}={}){
 const key='kuboschet:theme',attributes=new Map([['data-kubo-theme','adult']]),store=new Map([['other:key','do-not-touch']]);
 if(saved!==undefined)store.set(key,saved);
 const storage={getItem(k){assert.equal(k,key);if(denyGet)throw Error('Storage disabled');return store.get(k)??null},
  setItem(k,v){assert.equal(k,key);if(denyWrite)throw Error('Storage full');store.set(k,v)}};
 const root={getAttribute:k=>attributes.get(k)??null,setAttribute:(k,v)=>attributes.set(k,v)};
 const buttons=['child','adult'].map(x=>{
  const data=new Map([['data-theme-option',x]]),events={};
  return {getAttribute:k=>data.get(k),setAttribute:(k,v)=>data.set(k,v),addEventListener:(k,fn)=>events[k]=fn,click(){events.click()}};
 });
 const doc={documentElement:root,querySelectorAll:s=>{assert.equal(s,'.kb-theme-switch button[data-theme-option]');return buttons}};
 const events={},window={localStorage:storage,addEventListener:(name,fn)=>events[name]=fn};
 const location={reload(){assert.fail('Theme must not reload the page')},set href(value){assert.fail('Theme must not change the route: '+value)}};
 const context={window,document:doc,localStorage:storage,location,history:{pushState(){assert.fail('Theme must not change history')}}};
 runInNewContext(boot,context);
 const beforeScripts=root.getAttribute('data-kubo-theme');
 runInNewContext(source,context);
 const current=()=>root.getAttribute('data-kubo-theme');
 const aria=()=>buttons.map(b=>b.getAttribute('aria-pressed'));
 return {key,store,storage,events,buttons,beforeScripts,current,aria};
}
test('saved child theme applies before CSS; buttons toggle and persist only the theme',()=>{
 const h=harness({saved:'child'});
 assert.equal(h.beforeScripts,'child');assert.equal(h.current(),'child');assert.deepEqual(h.aria(),['true','false']);
 h.buttons[1].click();assert.equal(h.current(),'adult');assert.deepEqual(h.aria(),['false','true']);
 assert.equal(h.store.get(h.key),'adult');assert.equal(h.store.get('other:key'),'do-not-touch');
 h.events.pageshow();assert.equal(h.current(),'adult');
 h.events.storage({key:'other:key',newValue:'child',storageArea:h.storage});assert.equal(h.current(),'adult');
 h.events.storage({key:h.key,newValue:'child',storageArea:{}});assert.equal(h.current(),'adult');
 h.store.set(h.key,'child');h.events.storage({key:h.key,newValue:'child',storageArea:h.storage});
 assert.equal(h.current(),'child');assert.deepEqual(h.aria(),['true','false']);
 h.store.delete(h.key);h.events.storage({key:null,newValue:null,storageArea:h.storage});
 assert.equal(h.current(),'adult');
});
test('unknown or blocked storage defaults to adult without preventing a local choice',()=>{
 for(const h of [harness(),harness({saved:'invalid'}),harness({denyGet:true,denyWrite:true}),harness({denyWrite:true})]){
  assert.equal(h.beforeScripts,'adult');assert.equal(h.current(),'adult');assert.deepEqual(h.aria(),['false','true']);
  h.buttons[0].click();assert.equal(h.current(),'child');assert.deepEqual(h.aria(),['true','false']);
  h.events.pageshow();assert.equal(h.current(),'child');
 }
});
