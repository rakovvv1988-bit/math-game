import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
const code=fs.readFileSync(new URL('../components/kubo-ambient-ui.js',import.meta.url),'utf8');

function fixture(value=null){
 const pending=[],events=[],k='kuboschet:ambient';
 const data=new Map(value===null?[]:[[k,value]]);
 const localStorage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
 const el=(tagName='DIV')=>({
  tagName,events:{},attrs:{},addEventListener(k,f){(this.events[k]??=[]).push(f)},
  setAttribute(k,v){this.attrs[k]=v},before(){},closest(){return null},append(){},
  fire(k,e={}){for(const f of this.events[k]??[])f({type:k,...e})}
 });
 const button=el('BUTTON'),theme=el(),wrap=el();
 let audible=false,trainerTalking=false,observe;
 const music={play(){events.push('play');return new Promise(resolve=>pending.push(value=>{audible=value;resolve(value)}))},
  pause(){events.push('pause');audible=false},isPlaying(){return audible},setDucked(flag){events.push('duck '+flag)}};
 const document=Object.assign(el(),{hidden:false,body:{classList:{contains:x=>x==='kb-home'||x==='talking'&&trainerTalking}},
  createElement:tag=>tag==='button'?button:wrap,querySelector:()=>theme});
 const window=Object.assign(el(),{KuboAmbient:{create:()=>music},localStorage});
 const MutationObserver=class{constructor(f){observe=f}observe(){}};
 vm.runInNewContext(code,{document,window,localStorage,MutationObserver,setTimeout});
 const click=(target,trusted=true)=>({target,isTrusted:trusted,defaultPrevented:false});
 const pressed=()=>button.attrs['aria-pressed'];
 const finish=async value=>{pending.shift()(value);for(let n=0;n<4;n++)await Promise.resolve()};
 return {events,button,document,window,pressed,click,finish,data,k,setTrainerTalking(on){trainerTalking=on;observe()}};
}

test('music starts muted, ignores synthetic clicks and updates from real start result',async()=>{
 const x=fixture();assert.equal(x.pressed(),'false');
 x.button.fire('click',x.click(x.button,false));assert.ok(!x.events.includes('play'));
 x.button.fire('click',x.click(x.button));assert.equal(x.pressed(),'false');assert.equal(x.data.get(x.k),'on');
 await x.finish(true);assert.equal(x.pressed(),'true');assert.equal(x.button.textContent,'Музыка вкл');
 x.button.fire('click',x.click(x.button));assert.equal(x.pressed(),'false');assert.equal(x.data.get(x.k),'off');
});

test('stored choice waits for real non-navigation click and cannot race rapid off',async()=>{
 const x=fixture('on');
 x.document.fire('click',x.click({closest:()=>({})}));assert.ok(!x.events.includes('play'));
 x.document.fire('click',x.click({closest:()=>null},false));assert.ok(!x.events.includes('play'));
 x.document.fire('click',x.click({closest:()=>null}));assert.equal(x.events.at(-1),'play');
 x.button.fire('click',x.click(x.button));assert.equal(x.events.at(-1),'pause');assert.equal(x.data.get(x.k),'off');
 await x.finish(true);assert.equal(x.pressed(),'false');assert.equal(x.button.textContent,'Музыка выкл');
});

test('failed playback remains off and can be retried directly; BFCache waits for new gesture',async()=>{
 const x=fixture('on');
 x.document.fire('click',x.click({closest:()=>null}));await x.finish(false);assert.equal(x.pressed(),'false');
 x.document.fire('click',x.click({closest:()=>null}));assert.equal(x.events.filter(v=>v==='play').length,1);
 x.button.fire('click',x.click(x.button));await x.finish(true);assert.equal(x.pressed(),'true');
 x.window.fire('pagehide');x.window.fire('pageshow');assert.equal(x.pressed(),'false');
 assert.equal(x.events.filter(v=>v==='play').length,2);
 x.document.fire('click',x.click({closest:()=>null}));await x.finish(true);assert.equal(x.pressed(),'true');
});

test('voice channels duck independently across both speech implementations and audio samples',()=>{
 const x=fixture();x.setTrainerTalking(true);assert.equal(x.events.at(-1),'duck true');
 x.window.KuboAmbientUI.setNarrating('lesson',true);
 x.setTrainerTalking(false);assert.equal(x.events.at(-1),'duck true');
 x.window.KuboAmbientUI.setNarrating('lesson',false);assert.equal(x.events.at(-1),'duck false');
 const audio={tagName:'AUDIO',closest:()=>true};
 x.document.fire('playing',{target:audio});assert.equal(x.events.at(-1),'duck true');
 x.document.fire('error',{target:audio});assert.equal(x.events.at(-1),'duck false');
});
