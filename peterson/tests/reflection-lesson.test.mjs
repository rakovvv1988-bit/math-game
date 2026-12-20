
import test from 'node:test';
import assert from 'node:assert/strict';
import {DEMO} from '../components/core.mjs';
test('reference lesson reveals on the selected step and leaves pencil demo unchanged',async()=>{
const uri=name=>cache[name]??=u(modules[name].replace(/\.\/([a-z-]+)\.mjs\?v=20261220-r29/g,(_,dep)=>uri(dep)));
class N{constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={};} append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c} setAttribute(k,v){this.attrs[k]=v} addEventListener(k,f){this.handlers[k]=f} set textContent(x){this.children=[String(x)]} get textContent(){return this.children.map(x=>typeof x==="string"?x:x.textContent).join(" ")}}
globalThis.Node=N;
globalThis.window={addEventListener(){}};
Object.defineProperty(globalThis,"navigator",{value:{}});
const mem=new Map;globalThis.localStorage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)};
const id="peterson-ref2025-workbook-1-synthetic", path="data/reference-2025/workbook/part-1/"+id+".json";
const entry={id,page:5,exercise:"synthetic",topic:"Синтетический тест",path,reference_status:"independently_verified"};
const card={...entry,mode:"reference-2025",reference_year:2025,edition_target:2025,edition_verified:false,source_verified:true,book:"workbook",part:1,source_url:"https://gdz.ru/class-3/matematika/peterson-rabochay-tetrad-uchus-uchitsya/synthetic/",hints:["1","2","3"],steps:["Первые данные","Отражение"],answer:4,visualization:{kind:"line_reflection",axis:{orientation:"vertical",at:1},vertices:[[-2,1],[0,2],[1,0]],closed:true,reveal_at_step:2}};
globalThis.fetch=async p=>{let a=new URL(p).pathname;assert.match(a,/^\/math-game\/peterson\//);let d=a.endsWith("/REFERENCE_INDEX_2025.json")?{version:1,books:{workbook:{1:[entry]}}}:a.endsWith("/"+path)?card:null;return {ok:d!==null,json:async()=>d}};
let root;
const walk=(n,match)=>n.children.flatMap(x=>x instanceof N?(match(x)?[x]:[]).concat(walk(x,match)):[]);
const button=t=>{const b=walk(root,x=>x.tag==="button"&&x.textContent===t)[0];assert.ok(b,"missing control: "+t+" "+root.textContent.slice(0,200));return ()=>b.handlers.click()};
const ink=cls=>walk(root,n=>n.attrs.class===cls).length;
const mount=async q=>{
 root=new N("main");globalThis.document={body:{dataset:{view:"lesson"}},getElementById:()=>root,createElement:n=>new N(n),createElementNS:(ns,n)=>new N(n),addEventListener(){}};
 globalThis.location=new URL("https://example.test/math-game/peterson/lesson.html?"+q);
 await import("../components/app.mjs?reflection-smoke="+encodeURIComponent(q)); await new Promise(r=>setTimeout(r,0));
};
await mount("mode=reference-2025&id="+id);
assert.match(root.textContent,/Синтетический тест/);
assert.equal(ink("refl-dot"),0);
button("Объясни решение")(); assert.equal(ink("refl-dot"),3);assert.equal(ink("refl-square"),0);
button("Вперёд")();assert.equal(ink("refl-square"),3);assert.match(root.textContent,/\(-2; 1\) → \(4; 1\)/);
button("Назад")();assert.equal(ink("refl-square"),0);
button("Показать в тетради")();assert.equal(ink("refl-square"),3);
assert.ok([...mem.keys()].every(k=>k.endsWith(":reference-2025")));
await mount("id="+DEMO.id);
assert.match(root.textContent,/карандаш/);assert.equal(ink("refl-dot"),0);
button("Объясни решение")();assert.equal(ink("refl-dot"),0);
assert.ok(walk(root,n=>n.attrs["aria-label"]?.includes("карандашей")).length>0);
});
