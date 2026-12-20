/* One independent music preference. Only genuine user activation starts audio. */
(() => {
 'use strict';
 const factory=window.KuboAmbient,theme=document.querySelector('.kb-shell-inner > .kb-theme-switch');
 if(typeof factory?.create!=='function'||!theme)return;
 const key='kuboschet:ambient';
 let music,ready=false;
 try{music=factory.create({onStateChange:()=>{if(ready)render()}})}catch{return}
 const reading=new Set(),media=new Set();
 const readPreference=()=>{try{return localStorage.getItem(key)==='on'}catch{return false}};
 let preferred=readPreference(),restoreArmed=preferred,startPending=false,playing=false,ticket=0,temporarilyHidden=false;
 const wrap=document.createElement('div'),button=document.createElement('button');
 wrap.className='kb-preferences';
 button.className='kb-music-toggle';
 button.type='button';
 button.setAttribute('aria-label','Фоновая музыка');
 theme.before(wrap);
 wrap.append(theme,button);
 function render(){
  const audible=playing&&!temporarilyHidden&&!document.hidden
   &&(typeof music.isPlaying!=='function'||music.isPlaying());
  button.textContent=audible?'Музыка вкл':'Музыка выкл';
  button.setAttribute('aria-pressed',String(audible));
  button.title=startPending?'Запускается фоновая музыка':preferred&&!audible?'Нажми, чтобы включить музыку':'Фоновая музыка не влияет на голос наставника';
 }
 function save(on){
  preferred=on;
  try{localStorage.setItem(key,on?'on':'off')}catch{}
 }
 function stop(){
  ++ticket;startPending=false;playing=false;
  try{music.pause()}catch{}
  render();
 }
 function start(){
  if(temporarilyHidden||document.hidden)return;
  const next=++ticket;
  restoreArmed=false;startPending=true;
  let request;
  // Call before awaiting anything: Safari requires the user activation on this stack.
  try{request=music.play()}catch{request=false}
  render();
  Promise.resolve(request).catch(()=>false).then(ok=>{
   if(next!==ticket)return;
   startPending=false;playing=ok===true;
   render();
  });
 }
 button.addEventListener('click',event=>{
  if(!event.isTrusted)return;
  if((preferred&&startPending)||playing&&(typeof music.isPlaying!=='function'||music.isPlaying())){
   restoreArmed=false;save(false);stop();
  }else{
   save(true);start();
  }
 });
 document.addEventListener('click',event=>{
  if(!event.isTrusted||event.defaultPrevented||!preferred||!restoreArmed
   ||event.target===button||event.target?.closest?.('a[href]'))return;
  start();
 },true);
 function updateDuck(){try{music.setDucked(reading.size>0||media.size>0)}catch{}}
 window.KuboAmbientUI={
  setNarrating(channel,active){
   if(channel!=='lesson')return;
   if(active)reading.add(channel);else reading.delete(channel);
   updateDuck();
  }
 };
 if(document.body.classList.contains('kb-home')){
  const trainerVoice=()=>{
   if(document.body.classList.contains('talking'))reading.add('trainer');else reading.delete('trainer');
   updateDuck();
  };
  new MutationObserver(trainerVoice).observe(document.body,{attributes:true,attributeFilter:['class']});
  trainerVoice();
 }
 // The voice sampler uses actual <audio> elements; the exercise app uses explicit hooks.
 const voicePreview=event=>{
  const audio=event.target;
  if(audio?.tagName!=='AUDIO'||!audio.closest('.kb-voices'))return;
  if(event.type==='play'||event.type==='playing')media.add(audio);else media.delete(audio);
  updateDuck();
 };
 for(const name of ['play','playing','pause','ended','error','emptied','abort'])document.addEventListener(name,voicePreview,true);
 document.addEventListener('visibilitychange',()=>setTimeout(render,0));
 window.addEventListener('pagehide',()=>{
  temporarilyHidden=true;restoreArmed=preferred;stop();
 });
 window.addEventListener('pageshow',()=>{
  temporarilyHidden=false;render();
 });
 window.addEventListener('storage',event=>{
  if(event.key!==key&&event.key!==null)return;
  try{if(event.storageArea!==window.localStorage)return}catch{return}
  preferred=event.newValue==='on';
  restoreArmed=preferred&&!playing&&!startPending;
  if(!preferred)stop();else render();
 });
 ready=true;render();
})();
