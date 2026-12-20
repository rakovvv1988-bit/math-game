const supported=(s,Ctor)=>!!s&&typeof Ctor==='function'&&typeof s.speak==='function'&&typeof s.getVoices==='function';
export function localRussianVoice(s){
 try{
  const voices=Array.from(s?.getVoices?.()??[]).filter(v=>v?.localService===true&&typeof v.lang==='string'&&/^ru(?:[-_]|$)/i.test(v.lang));
  return voices.find(v=>v.default)??voices[0]??null;
 }catch{return null}
}
function normalize(text){
 return (typeof text==='string'?text:'').trim().slice(0,2500)
  .replace(/(\d)\s*[:÷]\s*(?=\d)/gu,'$1 разделить на ')
  .replace(/×/gu,' умножить на ').replace(/−/gu,' минус ').replace(/=/gu,' равно ').replace(/\s+/gu,' ');
}
export function localNarration(step){
 if(typeof step==='string')return normalize(step);
 for(const key of ['narration','explanation','text','action','operation']){
  const text=normalize(step?.[key]);if(text)return text;
 }
 return '';
}
export function createDeviceReader(s,Ctor){
 let current=null;
 return {
  available:supported(s,Ctor),
  speak(step,rate,report){
   if(!supported(s,Ctor)){report('unavailable');return false}
   const voice=localRussianVoice(s),text=localNarration(step);
   if(!text){report('empty');return false}
   if(!voice){report('no_voice');return false}
   if(current){current=null;s.cancel?.()}
   let u;
   try{
    u=new Ctor(text);u.voice=voice;u.lang=voice.lang||'ru-RU';u.rate=[0.8,1,1.2].includes(rate)?rate:1;
    current=u;report('starting');
    u.onstart=()=>{if(current===u)report('playing')};
    u.onend=()=>{if(current===u){current=null;report('done')}};
    u.onerror=()=>{if(current===u){current=null;report('error')}};
    s.speak(u);return true;
   }catch{if(current===u)current=null;report('error');return false}
  },
  stop(){if(current){current=null;s?.cancel?.();return true}return false}
 };
}
