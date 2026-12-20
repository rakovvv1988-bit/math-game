
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('exact triangle-fan lesson has no Solve spoiler, highlights selectable Explain triangles, and preserves p24',async()=>{
 const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
 const index=await read('registry/engine-index.json');
 const cards=Object.fromEntries(await Promise.all(index.books.workbook[2].filter(x=>x.exercise==='2.4*'&&x.page===25||x.exercise==='1.4*'&&x.page===24).map(async e=>[e.path,await read(e.path)])));
 const fan=Object.values(cards).find(x=>x.page===25),star=Object.values(cards).find(x=>x.page===24);
 class N{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={};}
  append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c} setAttribute(k,v){this.attrs[k]=v;if(k==='value')this.value=v}
  addEventListener(k,f){this.handlers[k]=f} removeAttribute(k){delete this.attrs[k]} hasAttribute(k){return Object.hasOwn(this.attrs,k)}
  checkValidity(){return true} focus(){}
  set textContent(x){this.children=[String(x)]}
  get textContent(){return this.children.map(x=>typeof x==='string'?x:x.textContent).join(' ')}
 }
 let root=new N('main');
 globalThis.Node=N;
 globalThis.document={body:{dataset:{view:'lesson'}},getElementById:()=>root,createElement:n=>new N(n),createElementNS:(_,n)=>new N(n),addEventListener(){}};
 globalThis.window={addEventListener(){}};
 Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});
 globalThis.localStorage={getItem:()=>null,setItem(){}};
 globalThis.fetch=async p=>{
  const u=new URL(p);assert.equal(u.origin,'https://example.test');
  const rel=u.pathname.replace('/math-game/peterson/','');return {ok:true,json:async()=>rel==='registry/engine-index.json'?index:cards[rel]??null};
 };
 const find=(match,n=root)=>n.children.flatMap(x=>x instanceof N?(match(x)?[x]:[]).concat(find(match,x)):[]);
 const wait=async f=>{for(let i=0;i<80;i++){if(f())return;await new Promise(r=>setTimeout(r,5));}assert.fail('Lesson did not update')};
 const button=text=>find(x=>x.tag==='button'&&x.textContent===text)[0];
 globalThis.location=new URL('https://example.test/math-game/peterson/lesson.html?id='+fan.id);
 await import('../components/app.mjs?triangle-fan-fixture');
 await wait(()=>find(x=>x.attrs.class==='fan-ray').length===4);
 assert.equal(find(x=>x.attrs.class==='fan-base').length,2);
 assert.equal(find(x=>x.attrs.class==='fan-triangle').length,0);
 assert.doesNotMatch(root.textContent,/Всего треугольников|6 \+ 6/);
 const form=find(x=>x.tag==='form')[0];find(x=>x.tag==='input',form)[0].value='12';
 form.handlers.submit({preventDefault(){}});assert.match(root.textContent,/Верно!/);
 button('Объясни решение').handlers.click();
 assert.ok(button('Верхняя перекладина'));assert.equal(button('Нижняя перекладина'),undefined);
 button('Вперёд').handlers.click();
 assert.ok(button('Нижняя перекладина'));const prev=find(x=>x.attrs.class==='fan-triangle')[0].attrs.points;
 button('3–4').handlers.click();assert.notEqual(find(x=>x.attrs.class==='fan-triangle')[0].attrs.points,prev);
 assert.match(root.textContent,/Нижняя перекладина: лучи 3 и 4/);
 button('Вперёд').handlers.click();assert.match(root.textContent,/Всего треугольников: 6 \+ 6 = 12/);
 button('Показать в тетради').handlers.click();assert.match(root.textContent,/Всего треугольников: 6 \+ 6 = 12/);
 root=new N('main');globalThis.location=new URL('https://example.test/math-game/peterson/lesson.html?id='+star.id);
 await import('../components/app.mjs?triangle-p24-regression');
 await wait(()=>find(x=>x.attrs.class==='marked-segment-dot').length===6);
 assert.equal(find(x=>x.attrs.class==='fan-ray').length,0);
});
