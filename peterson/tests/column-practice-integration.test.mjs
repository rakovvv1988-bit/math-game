import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {columnPracticeFor,acceptsColumnCompletion} from '../components/column-practice-adapter.mjs';

const read = p => readFile(new URL('../'+p,import.meta.url),'utf8');

test('only bare, bounded single operations with matching original grading are admitted',()=>{
 const positives=[
  ['Вычисли 246 + 85 в столбик.',331,{a:246,b:85,op:'+',value:331}],
  ['904 − 76 столбиком.',828,{a:904,b:76,op:'-',value:828}],
  ['38 × 4 = ?',152,{a:38,b:4,op:'*',value:152}],
  ['Вычисли 42 ÷ 7.',6,{a:42,b:7,op:'/',value:6,remainder:0}],
  ['583 : 7',{quotient:83,remainder:2},{a:583,b:7,op:'/',value:83,remainder:2}],
  ['81 400 : 300 с остатком.',{quotient:271,remainder:100},{a:81400,b:300,op:'/',value:271,remainder:100}],
  ['1 590 / 20',{quotient:79,remainder:10},{a:1590,b:20,op:'/',value:79,remainder:10}],
 ];
 for(const [prompt,answer,expected] of positives){
  assert.deepEqual(columnPracticeFor({prompt,answer}),expected,prompt);
  assert.equal(acceptsColumnCompletion(expected,{...expected}),true);
  assert.equal(acceptsColumnCompletion(expected,{...expected,value:expected.value+1}),false);
  assert.equal(acceptsColumnCompletion(expected,{...expected,a:expected.a+1}),false);
 }
 const rejected=[
  {prompt:'583 : 7',answer:{quotient:82,remainder:2}},
  {prompt:'583 : 7',answer:83},
  {prompt:'42 : 7 с остатком',answer:6},
  {prompt:'42 : 0',answer:0},
  {prompt:'4 − 6',answer:-2},
  {prompt:'4 + 8 уголком',answer:12},
  {prompt:'38 × 4 и 12 × 3',answer:[152,36]},
  {prompt:'(2 + 3) × 4',answer:20},
  {prompt:'Сколько метров в 24 + 24?',answer:48},
  {prompt:'24 + 24 см',answer:48},
  {prompt:'24 + 24',answer:{type:'number',value:48,requireUnit:true,unit:'см'}},
  {prompt:'22 + 24',answer:{type:'open',criteria:['Назови способ.']}},
  {prompt:'42 : 7',answer:{quotient:6,remainder:0,check:42}},
  {prompt:'2,5 + 2,5',answer:5},
  {prompt:'7 7 + 7',answer:84},
  {prompt:'0004 + 3',answer:7},
  {prompt:'2 + 3',answer:5,input:{kind:'number',labels:['место']}},
  {prompt:'2 + 3',answer:5,visualization:{kind:'bar_model'}},
  {prompt_summary:'Как сложить?',prompt:'2 + 3',answer:5},
 ];
 for(const item of rejected)assert.equal(columnPracticeFor(item),null,JSON.stringify(item));
});

test('p26 practice uses grid, only its validated completion records success, and original forms survive',async()=>{
 const source=await read('components/app.mjs'),manifest=JSON.parse(await read('registry/engine-index.json'));
 const row=manifest.books.workbook[2].find(x=>x.id==='peterson-workbook-2-026-1');
 const sourceCard=JSON.parse(await read(row.path));
 let activeCard=sourceCard,root,writes=0,broken=false;
 const stored=new Map(),grids=[];
 class N{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={};}
  append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c} setAttribute(k,v){this.attrs[k]=v;if(k==='value')this.value=v}
  addEventListener(k,f){this.handlers[k]=f} removeAttribute(k){delete this.attrs[k]} hasAttribute(k){return Object.hasOwn(this.attrs,k)}
  set textContent(x){this.children=[String(x)]}
  get textContent(){return this.children.map(x=>typeof x==='string'?x:x.textContent).join(' ')}
 }
 const readWidget=async()=>{if(broken)throw Error('offline');return {mountColumnPractice:(host,config)=>{
  const grid={host,config,closed:false};
  host.append(new N('practice-grid-fixture'));grids.push(grid);
  return {destroy(){grid.closed=true;}};
 }};};
 const imports=[...source.matchAll(/^import \{([^}]+)\} from '([^']+)';$/gm)];
 const deps={};
 for(const [,names,path] of imports){
  const module=await import(new URL('components/'+path.replace(/^\.\//,''),new URL('../',import.meta.url)));
  for(const name of names.split(',').map(s=>s.trim()))deps[name]=module[name];
 }
 const mountApp=new Function(...Object.keys(deps),'readWidget',source
  .replace(/^import .*$/gm,'').replace(/import\('\.\/column-practice-widget\.mjs\?v=[^']+'\)/,'readWidget()'));
 const install=()=>{root=new N('main');globalThis.Node=N;globalThis.window={addEventListener(){}};
  globalThis.document={body:{dataset:{view:'lesson'}},getElementById:()=>root,createElement:n=>new N(n),addEventListener(){}};
  Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});
  globalThis.localStorage={getItem:k=>stored.get(k)??null,setItem:(k,v)=>{writes++;stored.set(k,v);}};
  globalThis.location=new URL('https://example.test/math-game/peterson/lesson.html?id='+row.id);
  globalThis.fetch=async p=>{const url=new URL(p);
   assert.equal(url.origin,'https://example.test');
   const file=url.pathname.split('/peterson/')[1],body=file==='registry/engine-index.json'?manifest:file===row.path?activeCard:null;
   return {ok:body!==null,json:async()=>body};
  };
  mountApp(...Object.values(deps),readWidget);
 };
 const find=(fn,n=root)=>n.children.flatMap(x=>x instanceof N?(fn(x)?[x]:[]).concat(find(fn,x)):[]);
 const press=label=>{const b=find(x=>x.tag==='button'&&x.textContent===label)[0];assert.ok(b,label);b.handlers.click();};
 const until=async fn=>{for(let i=0;i<60;i++){if(fn())return;await new Promise(r=>setTimeout(r,5));}assert.fail('Lesson did not render.');};
 const enter=async()=>{install();await until(()=>find(x=>x.tag==='form').length);press('Закрепить тему');};
 await enter();await until(()=>grids.length===1);
 assert.match(root.textContent,/Закрепить тему.*1 из 3.*583 : 7.*Считать в столбик/);
 assert.equal(find(x=>x.tag==='form').length,0);
 const first=grids[0],send=(grid,payload)=>grid.config.onComplete(payload);
 assert.deepEqual([first.config.a,first.config.b,first.config.op],[583,7,'/']);
 send(first,{a:583,b:7,op:'/',value:83,remainder:4});assert.equal(writes,0);
 const answer={a:583,b:7,op:'/',value:83,remainder:2};
 send(first,answer);send(first,answer);assert.equal(writes,1);
 assert.match(root.textContent,/Верно!/);assert.match(root.textContent,/1 из 3/);
 press('Следующая');await until(()=>grids.length===2);assert.equal(first.closed,true);
 send(first,answer);assert.equal(writes,1);
 assert.deepEqual([grids[1].config.a,grids[1].config.b],[81400,300]);
 send(grids[1],{a:81400,b:300,op:'/',value:271,remainder:100});
 press('Следующая');await until(()=>grids.length===3);
 send(grids[2],{a:1590,b:20,op:'/',value:79,remainder:10});
 assert.match(root.textContent,/Закрепил/);
 press('Решить самостоятельно');assert.equal(grids[2].closed,true);assert.equal(find(x=>x.tag==='form').length,1);
 const attempt=[...stored.values()].map(s=>JSON.parse(s)).flat().find(x=>x?.cardId===row.id);
 assert.deepEqual(attempt.practiceCorrect,[0,1,2]);assert.deepEqual(attempt.answers,[]);

 activeCard={...sourceCard,practice:[
  {prompt:'7 + 4 см',answer:{type:'number',value:11,requireUnit:true,unit:'см'}},
  {prompt:'Объясни способ.',answer:{type:'open',criteria:['Скажи, что проверил.']}},
 ]};
 await enter();const ordinary=find(x=>x.tag==='form')[0];assert.ok(ordinary);
 assert.doesNotMatch(root.textContent,/Считать в столбик/);
 find(x=>x.tag==='input',ordinary)[0].value='11 см';ordinary.handlers.submit({preventDefault(){}});
 assert.match(root.textContent,/Верно!/);
 press('Следующая');const manual=find(x=>x.tag==='form')[0],field=find(x=>x.tag==='textarea',manual)[0];
 assert.ok(field);field.value='Сравнил ответ.';manual.handlers.submit({preventDefault(){}});
 assert.match(root.textContent,/автоматической оценки нет/);

 broken=true;activeCard=sourceCard;await enter();await until(()=>find(x=>x.tag==='form').length);
 const fallback=find(x=>x.tag==='form')[0];
 assert.equal(find(x=>x.tag==='input',fallback).length,2);
 assert.doesNotMatch(root.textContent,/Считать в столбик/);
});
