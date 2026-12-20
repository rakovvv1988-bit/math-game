
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));

test('actual p26 lesson explains the partial quotient, prints notebook rows first, and preserves proven sequences',async()=>{
 const manifest=await read('registry/engine-index.json');
 const prefix='peterson-workbook-2-',selected=[prefix+'026-1',prefix+'026-2a',prefix+'019-3',prefix+'024-1-2',prefix+'022-2a'];
 const ass=manifest.books.workbook[2].filter(e=>selected.includes(e.id));
 assert.equal(ass.length,5);
 const cards=Object.fromEntries(await Promise.all(ass.map(async e=>[e.path,await read(e.path)])));
 class N{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={};}
  append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c} setAttribute(k,v){this.attrs[k]=v;if(k==='value')this.value=v}
  addEventListener(k,f){this.handlers[k]=f} removeAttribute(k){delete this.attrs[k]} hasAttribute(k){return Object.hasOwn(this.attrs,k)}
  checkValidity(){return true} focus(){}
  set textContent(x){this.children=[String(x)]}
  get textContent(){return this.children.map(x=>typeof x==='string'?x:x.textContent).join(' ')}
 }
 let root,count=0;
 globalThis.Node=N;globalThis.window={addEventListener(){}};
 globalThis.document={body:{dataset:{view:'lesson'}},getElementById:()=>root,createElement:n=>new N(n),addEventListener(){}};
 Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});
 globalThis.localStorage={getItem:()=>null,setItem(){}};
 globalThis.fetch=async p=>{
  const u=new URL(p);assert.equal(u.origin,'https://example.test');
  const rel=u.pathname.replace('/math-game/peterson/','');const payload=rel==='registry/engine-index.json'?manifest:cards[rel];
  return {ok:payload!=null,json:async()=>payload};
 };
 const find=(match,n=root)=>n.children.flatMap(x=>x instanceof N?(match(x)?[x]:[]).concat(find(match,x)):[]);
 const press=t=>{const b=find(x=>x.tag==='button'&&x.textContent===t)[0];assert.ok(b,t);b.handlers.click()};
 const cls=c=>find(x=>x.className?.split(' ').includes(c));
 const nums=c=>cls(c).map(n=>n.textContent.replace(/\s/g,''));
 async function mount(id){
  root=new N('main');globalThis.location=new URL('https://example.test/math-game/peterson/lesson.html?id='+id);
  await import('../components/app.mjs?actual-long-division-fixture='+ ++count);
  for(let i=0;i<60;i++){if(find(x=>x.tag==='form').length)return;await new Promise(r=>setTimeout(r,5));}
  assert.fail('Exact lesson did not open');
 }
 await mount(selected[0]);press('Объясни решение');
 assert.deepEqual(nums('division-quotient'),['6']);assert.deepEqual(nums('division-product'),['30']);
 assert.deepEqual(nums('division-bring'),['14']);assert.equal(cls('division-remainder').length,0);
 assert.doesNotMatch(root.textContent,/62/);
 press('Вперёд');assert.deepEqual(nums('division-quotient'),['62']);assert.deepEqual(nums('division-product'),['30','10']);
 assert.deepEqual(nums('division-remainder'),['4']);
 press('Назад');assert.deepEqual(nums('division-quotient'),['6']);assert.equal(cls('division-remainder').length,0);
 press('Показать в тетради');
 assert.deepEqual(nums('division-product'),['30','10']);assert.deepEqual(nums('division-remainder'),['4']);
 const stage=find(x=>x.attrs['aria-label']==='Текущий шаг')[0];
 assert.ok(stage.children.findIndex(x=>x.tag==='figure')<stage.children.findIndex(x=>x.tag==='pre'));
 await mount(selected[1]);press('Объясни решение');
 assert.deepEqual(nums('division-dividend'),['58000']);assert.deepEqual(nums('division-divisor'),['700']);
 assert.deepEqual(nums('division-quotient'),['']);assert.equal(cls('division-product').length,0);
 press('Вперёд');assert.deepEqual(nums('division-quotient'),['8']);press('Вперёд');
 assert.match(cls('division-result')[0].textContent,/Остаток после сокращения: 6/);
 await mount(selected[2]);press('Объясни решение');
 for(let i=0;i<6;i++)press('Вперёд');
 assert.deepEqual(nums('division-quotient'),['3']);assert.equal(cls('division-figure').length,1);
 press('Показать в тетради');assert.deepEqual(nums('division-quotient'),['79020','390400']);
 await mount(selected[3]);press('Объясни решение');
 assert.deepEqual(nums('division-quotient'),['']);press('Вперёд');assert.deepEqual(nums('division-quotient'),['6']);
 press('Показать в тетради');assert.deepEqual(nums('division-quotient'),['608400']);
 await mount(selected[4]);press('Объясни решение');
 assert.deepEqual(nums('division-quotient'),['']);press('Вперёд');assert.deepEqual(nums('division-quotient'),['5']);
 press('Вперёд');assert.deepEqual(nums('division-quotient'),['53']);
 press('Вперёд');assert.deepEqual(nums('division-quotient'),['530']);assert.deepEqual(nums('division-remainder'),['0']);
 press('Назад');assert.deepEqual(nums('division-quotient'),['53']);assert.equal(cls('division-remainder').length,0);
 press('Вперёд');press('Вперёд');assert.deepEqual(nums('division-quotient'),['530']);
 press('Показать в тетради');assert.deepEqual(nums('division-quotient'),['530','530']);
 assert.deepEqual(nums('division-dividend'),['371000','3710']);
 assert.deepEqual(nums('division-divisor'),['700','7']);
});
