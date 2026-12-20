import test from 'node:test';
import assert from 'node:assert/strict';
test('the real demo lesson reads only on click; moving and muting stop speech', async()=>{
 class N{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={}}
  append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c} setAttribute(k,v){this.attrs[k]=v}
  addEventListener(k,f){this.handlers[k]=f} set textContent(x){this.children=[String(x)]}
  get textContent(){return this.children.map(x=>typeof x==='string'?x:x.textContent).join(' ')}
 }
 const root=new N('main'), log=[], mem=new Map();
 let voices=[];
 const ru={lang:'ru-RU',localService:true};
 globalThis.Node=N;globalThis.window={addEventListener(){}};
 globalThis.speechSynthesis={getVoices:()=>voices,speak:x=>log.push(x),cancel:()=>log.push('stop')};
 globalThis.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};
 Object.defineProperty(globalThis,'navigator',{value:{}});
 globalThis.document={body:{dataset:{view:'lesson'}},getElementById:()=>root,createElement:n=>new N(n),addEventListener(){}};
 globalThis.location=new URL('https://example.test/math-game/peterson/lesson.html?id=demo-pencils');
 globalThis.localStorage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)};
 globalThis.fetch=async()=>{throw Error('demo reader must not fetch audio or speech externally')};
 const walk=(n,match)=>n.children.flatMap(x=>x instanceof N?(match(x)?[x]:[]).concat(walk(x,match)):[]);
 const button=t=>{const b=walk(root,x=>x.tag==='button'&&x.textContent===t)[0];assert.ok(b,t);return b};
 const click=t=>button(t).handlers.click();
 await import('../components/app.mjs?device-demo-entry');await new Promise(r=>setTimeout(r,0));
 click('Объясни решение');assert.equal(log.length,0);assert.match(root.textContent,/Записи наставника пока нет/);
 await click('Прочитать системным голосом');assert.equal(log.length,0);assert.match(root.textContent,/не показал локальный русский голос/);
 voices=[{lang:'ru-RU',localService:false},ru];await click('Прочитать системным голосом');
 const first=log[0];assert.equal(first.voice,ru);assert.match(first.text,/по восемь карандашей/);first.onstart();assert.match(root.textContent,/Читает системный голос/);
 click('Вперёд');assert.equal(log[1],'stop');first.onend();assert.doesNotMatch(root.textContent,/Чтение завершено/);
 await click('Прочитать системным голосом');assert.match(log[2].text,/Раздали двенадцать/);
 click('Звук разрешён');assert.equal(log[3],'stop');assert.equal(button('Прочитать системным голосом').attrs.disabled,'');assert.match(root.textContent,/Звук выключен/);
});
