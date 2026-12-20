/* Isolated prototype: transport is injected; never make a live request from this module. */
export const PET_KIND='kuboschet.peterson.attempt.v1';
const uuid=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const statusSet=new Set(['Не приступал','В процессе','Не справился','Решил с подсказкой','Решил самостоятельно','Закрепил']);
const badControl=/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g;
const limit=(v,n)=>String(v??'').replace(badControl,'').slice(0,n);
const int=(x,lo,hi)=>Number.isInteger(x)&&x>=lo&&x<=hi;
export function isPetersonRecord(v){
 return !!v&&typeof v==='object'&&v.kind===PET_KIND;
}
function authorizedCard(c){
 return c&&c.id?.startsWith('peterson-')&&c.edition_target===2026&&c.edition_verified===true&&c.source_verified===true&&['verified','independently_verified','accepted','published'].includes(c.verification_status)&&['workbook','textbook'].includes(c.book)&&int(c.part,1,3)&&int(c.page,1,999);
}
function payloadFor(card,attempt){
 if(!authorizedCard(card)||!attempt||attempt.cardId!==card.id||!uuid.test(attempt.id??'')||!int(attempt.t,0,Date.now()+86400000))throw new Error('ineligible');
 const answers=(Array.isArray(attempt.answers)?attempt.answers:[]).slice(0,200).map(x=>({reply:limit(x?.reply,200),result:x?.result===true?true:x?.result===false?false:null,time:int(x?.time,0,Date.now()+86400000)?x.time:attempt.t}));
 return {kind:PET_KIND,id:attempt.id,cardId:limit(card.id,100),book:card.book,part:card.part,page:card.page,exercise:limit(card.exercise,40),topic:limit(card.topic,200),t:attempt.t,activeMs:Math.round(Math.max(0,Math.min(+attempt.activeMs||0,86400000))),answers,hints:int(attempt.hints,0,3)?attempt.hints:0,viewed:attempt.viewed===true,practiceCorrect:[...new Set((Array.isArray(attempt.practiceCorrect)?attempt.practiceCorrect:[]).filter(n=>int(n,0,100)))],status:statusSet.has(attempt.status)?attempt.status:'В процессе'};
}
async function initCodec(cryptoApi,groupString){
 if(typeof groupString!=='string')throw new Error('family-required');
 const [family,hex,extra]=groupString.split('.');
 if(extra!==undefined||!uuid.test(family??'')||!/^[a-f0-9]{64}$/i.test(hex??''))throw new Error('invalid-family');
 const raw=Uint8Array.from(hex.match(/../g),ch=>parseInt(ch,16));
 // Exactly the established Web Crypto AES-GCM wire format: random 12-byte IV followed by ciphertext+tag.
 let key;try{key=await cryptoApi.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['encrypt','decrypt'])}finally{raw.fill(0)}
 return {family,async encrypt(v){
  const iv=cryptoApi.getRandomValues(new Uint8Array(12));const data=new Uint8Array(await cryptoApi.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(v))));
  let bin='';for(const b of iv)bin+=String.fromCharCode(b);for(const b of data)bin+=String.fromCharCode(b);return btoa(bin);
 },async decrypt(body){
  if(typeof body!=='string'||body.length===0||body.length>200000)throw new Error('malformed-row');
  const a=Uint8Array.from(atob(body),x=>x.charCodeAt(0));
  if(a.length<29)throw new Error('malformed-row');
  return JSON.parse(new TextDecoder().decode(await cryptoApi.subtle.decrypt({name:'AES-GCM',iv:a.slice(0,12)},key,a.slice(12))));
 }};
}
function isSafeRow(row){return row&&typeof row==='object'&&uuid.test(row.id??'')&&typeof row.body==='string'&&row.body.length<=200000}
function validDecoded(row,data){
 return isPetersonRecord(data)&&row.id===data.id&&/^peterson-[a-z0-9-]+$/.test(data.cardId??'')&&['workbook','textbook'].includes(data.book)&&int(data.part,1,3)&&int(data.page,1,999)&&typeof data.t==='number'&&Number.isFinite(data.t)&&Array.isArray(data.answers)&&data.answers.length<=200&&data.answers.every(a=>a&&typeof a.reply==='string'&&a.reply.length<=200&&[true,false,null].includes(a.result))&&Array.isArray(data.practiceCorrect)&&int(data.hints,0,3)&&typeof data.viewed==='boolean'&&statusSet.has(data.status);
}
export async function makeFamilyJournal({getPairedFamily,storage,transport,cryptoApi=globalThis.crypto}){
 // Only the existing local pairing setting is an input. Module never creates invitations, reads URL or exposes secrets.
 const codec=await initCodec(cryptoApi,getPairedFamily());
 const key='kuboschet-peterson-v1:encrypted:'+codec.family;
 const read=()=>{try{const data=JSON.parse(storage.getItem(key)??'[]');return new Map((Array.isArray(data)?data:[]).filter(isSafeRow).map(r=>[r.id,r]))}catch{return new Map}};
 const write=rows=>storage.setItem(key,JSON.stringify([...rows.values()]));
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b); // local final attempts are immutable
 async function decoded(row){try{const data=await codec.decrypt(row.body);return validDecoded(row,data)?data:null}catch{return null}}
 let staging=Promise.resolve(), inFlight;
 const saveFinal=(card,attempt)=>{
  const task=staging.then(async ()=>{
   const packet=payloadFor(card,attempt),rows=read(),old=rows.get(packet.id);
   if(old){if(same(await decoded(old),packet))return {saved:true,duplicate:true};throw new Error('attempt-id-conflict')}
   const body=await codec.encrypt(packet);const current=read(),raced=current.get(packet.id);
   if(raced){if(same(await decoded(raced),packet))return {saved:true,duplicate:true};throw new Error('attempt-id-conflict')}
   current.set(packet.id,{id:packet.id,body});write(current);return {saved:true,duplicate:false};
  });
  staging=task.catch(()=>{});return task;
 };
 const listLocal=async()=>{
  const results=[];for(const row of read().values()){const v=await decoded(row);if(v)results.push(v)}
  return results.sort((a,b)=>b.t-a.t||a.id.localeCompare(b.id));
 };
 function sync(){
  if(inFlight)return inFlight;
  inFlight=(async()=>{
   await staging;
   let remote, uploaded=0,downloaded=0,conflicts=0;
   try{remote=await transport.list(codec.family);if(!Array.isArray(remote))throw new Error('transport-error')}
   catch{return {state:'offline',uploaded,downloaded,conflicts}}
   const seen=new Map();
   for(const r of remote){if(isSafeRow(r)){if(seen.has(r.id)){seen.set(r.id,null);continue}seen.set(r.id,r)}}
   const incoming=[];
   for(const [id,row] of seen){const local=read().get(id),r=row&&await decoded(row);
    if(local){const l=await decoded(local);if(!r||!l||!same(l,r))conflicts++}
    else if(r)incoming.push(row);
   }
   if(incoming.length){const local=read();for(const row of incoming)if(!local.has(row.id)){local.set(row.id,row);downloaded++}write(local)}
   for(const row of read().values()){
    if(seen.has(row.id)||!await decoded(row))continue;
    try{const response=await transport.putIfAbsent(codec.family,row);
     if(response==='stored')uploaded++;
     else if(response==='exists'){ // Another device may finish between list and write. Verify conflict or duplicate by re-listing.
      const list=await transport.list(codec.family),matching=list.filter(r=>r.id===row.id);
      if(matching.length!==1||!same(await decoded(row),await decoded(matching[0])))conflicts++;
     }else throw new Error('transport-error');
    }catch{return {state:'offline',uploaded,downloaded,conflicts}}
   }
   return {state:conflicts?'conflict':'synced',uploaded,downloaded,conflicts};
  })().finally(()=>{inFlight=null});return inFlight;
 }
 return Object.freeze({saveFinal,listLocal,sync});
}
