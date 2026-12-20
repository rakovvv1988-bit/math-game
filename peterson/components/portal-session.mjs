// An optional local demo nickname, not credentials or authentication.
// Storage is injected by the page so this module works without browser storage.
export const PORTAL_SESSION_KEY='kuboschet:portal-demo:v1';

export function normalizePortalDemoName(value){
 if(typeof value!=='string')return null;
 const name=value.trim();
 return Array.from(name).length<=40&&/^[\p{L}\p{N}][\p{L}\p{M}\p{N} ._'’\-]*$/u.test(name)?name:null;
}

export function readPortalSession(storage){
 try{
  const raw=storage?.getItem(PORTAL_SESSION_KEY);
  if(typeof raw!=='string'||raw.length>512)return null;
  const data=JSON.parse(raw);
  if(!data||typeof data!=='object'||Array.isArray(data)||data.mode!=='demo'||
     !Object.hasOwn(data,'mode')||!Object.hasOwn(data,'name')||Object.keys(data).length!==2)return null;
  const name=normalizePortalDemoName(data.name);
  return name!==null&&name===data.name?{mode:'demo',name}:null;
 }catch{return null;}
}

export function savePortalDemo(storage,value){
 const name=normalizePortalDemoName(value);
 if(name===null||storage==null)return false;
 try{
  storage.setItem(PORTAL_SESSION_KEY,JSON.stringify({mode:'demo',name}));
  return true;
 }catch{return false;}
}

export function clearPortalDemo(storage){
 if(storage==null)return false;
 try{
  storage.removeItem(PORTAL_SESSION_KEY);
  return true;
 }catch{return false;}
}
