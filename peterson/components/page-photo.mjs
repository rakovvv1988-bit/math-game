import {familyKey} from './core.mjs?v=20261220-r15';
/* Page photos stay in this browser; this module has no network operations. */
export const PHOTO_MAX_BYTES=10*1024*1024;
const DB='kuboschet-peterson-local-page-photos-v2', STORE='pages';
const MIME=['image/jpeg','image/png','image/webp'];
const WB1='2026-isbn-9785091286878',WB2='2026-isbn-9785091286885';
const FAMILY_ID=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
export function pageEdition(book,part){
 if(book==='workbook'&&+part===1)return {key:WB1,label:'Издательский фрагмент: 2026, 3-е стереотипное издание. ISBN 978-5-09-128687-8. Сверь со своим экземпляром.'};
 return book==='workbook'&&+part===2?{key:WB2,label:'2026, 3-е стереотипное издание. ISBN 978-5-09-128688-5.'}:{key:'edition-unverified',label:'Точное издание этой части ещё не сверено.'};
}
export function pagePhotoKey({book,part,page}){
 const n=+part,p=+page;
 if(!['workbook','textbook'].includes(book)||![1,2,3].includes(n)||!Number.isInteger(p)||p<1||p>999)throw new Error('page');
 return [book,pageEdition(book,n).key,n,p].join(':');
}
export function imageHeader(bytes){
 const a=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes),n=a.length;
 const equal=(i,x)=>x.every((v,j)=>a[i+j]===v);
 const be16=i=>a[i]*256+a[i+1],le16=i=>a[i]+a[i+1]*256;
 const be32=i=>a[i]*16777216+a[i+1]*65536+a[i+2]*256+a[i+3];
 const str=(i,s)=>equal(i,Array.from(s,c=>c.charCodeAt(0)));
 let width,height,type;
 if(n>=24&&equal(0,[137,80,78,71,13,10,26,10])&&str(12,'IHDR')&&be32(8)===13){type='image/png';width=be32(16);height=be32(20)}
 else if(n>=12&&a[0]===255&&a[1]===216){
  const sof=new Set([192,193,194,195,197,198,199,201,202,203,205,206,207]);
  for(let i=2;i<n-4;){
   if(a[i++]!==255)break;
   while(a[i]===255)i++;
   const marker=a[i++];if(marker===218||marker===217)break;if(marker===1||marker>=208&&marker<=215)continue;
   if(i+2>n)break;const size=be16(i);if(size<2||i+size>n)break;
   if(sof.has(marker)&&size>=8){type='image/jpeg';height=be16(i+3);width=be16(i+5);break}i+=size;
  }
 }else if(n>=25&&str(0,'RIFF')&&str(8,'WEBP')){
  if(n>=30&&str(12,'VP8X')){
   if(a[20]&2)throw new Error('animated');
   const le24=i=>a[i]+a[i+1]*256+a[i+2]*65536;
   width=1+le24(24);height=1+le24(27);
  }else if(n>=30&&str(12,'VP8 ')&&equal(23,[157,1,42])){
   width=le16(26)&16383;height=le16(28)&16383;
  }else if(str(12,'VP8L')&&a[20]===47){
   width=1+(a[21]|(a[22]&63)<<8);height=1+((a[22]>>6)|a[23]<<2|(a[24]&15)<<10);
  }
  if(width&&height)type='image/webp';
 }
 if(!type)throw new Error('format');
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width>10000||height>10000||width*height>40000000)throw new Error('dimensions');
 return {type,width,height};
}
export async function inspectPagePhoto(file){
 if(!file?.size||file.size>PHOTO_MAX_BYTES)throw new Error('size');
 if(file.type&&!MIME.includes(file.type.toLowerCase()))throw new Error('format');
 const h=imageHeader(await file.arrayBuffer());if(file.type&&file.type.toLowerCase()!==h.type)throw new Error('format');
 return h;
}
async function stripPhoto(file,{document:doc=globalThis.document,decode=globalThis.createImageBitmap}={}){
 const h=await inspectPagePhoto(file);
 if(typeof decode!=='function')throw new Error('decode-unsupported');
 const img=await decode(file);
 try{
  if(img.width*img.height>40000000||!img.width||!img.height)throw new Error('dimensions');
  const ratio=Math.min(1,2400/Math.max(img.width,img.height)),canvas=doc.createElement('canvas');
  canvas.width=Math.max(1,Math.round(img.width*ratio));canvas.height=Math.max(1,Math.round(img.height*ratio));
  const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw new Error('encode');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
  const out=await new Promise((ok,fail)=>canvas.toBlob(b=>b&&b.size<=PHOTO_MAX_BYTES?ok(b):fail(new Error('encode')),'image/jpeg',.91));
  return {blob:out,sourceType:h.type};
 }finally{img.close?.()}
}
export {stripPhoto};
const memory=new Map();let database;
function defaultDB(){
 if(!database)database=new Promise((resolve,reject)=>{
  try{
   if(!globalThis.indexedDB)throw Error('storage');
   const req=globalThis.indexedDB.open(DB,1);
   req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE)};
   req.onsuccess=()=>{req.result.onversionchange=()=>{req.result.close();database=null};resolve(req.result)};
   req.onerror=()=>reject(Error('storage'));req.onblocked=()=>reject(Error('storage'));
  }catch{reject(Error('storage'))}
 }).catch(e=>{database=null;throw e});
 return database;
}
async function transaction(op,key,value){
 const db=await defaultDB();
 return new Promise((resolve,reject)=>{
  try{
   const tx=db.transaction(STORE,op==='get'?'readonly':'readwrite'),st=tx.objectStore(STORE),req=op==='get'?st.get(key):op==='put'?st.put(value,key):st.delete(key);
   tx.oncomplete=()=>resolve(req.result);
   tx.onerror=()=>reject(Error('storage'));tx.onabort=()=>reject(Error('storage'));
  }catch{reject(Error('storage'))}
 });
}
export function photoRepository(adapter=transaction,temporary=new Map()){
 return Object.freeze({
  async get(key){
   if(temporary.has(key))return {blob:temporary.get(key),persistent:false};
   try{const blob=await adapter('get',key);return {blob:blob instanceof Blob&&MIME.includes(blob.type)?blob:null,persistent:true}}catch{return {blob:null,persistent:false}}
  },
  async set(key,blob){
   if(!(blob instanceof Blob)||blob.type!=='image/jpeg'||!blob.size||blob.size>PHOTO_MAX_BYTES)throw Error('format');
   try{await adapter('put',key,blob);temporary.delete(key);return {blob,persistent:true}}
   catch{temporary.set(key,blob);return {blob,persistent:false}}
  },
  async remove(key){
   temporary.delete(key);
   try{await adapter('delete',key);return {blob:null,persistent:true}}catch{return {blob:null,persistent:false}}
  }
 });
}
export function photoScope(storage){
 const scope=familyKey(storage,null).split(':').at(-1);
 return FAMILY_ID.test(scope)?scope.toLowerCase():'standalone';
}
export function scopedPhotoKey(position,scope='standalone'){
 if(scope!=='standalone'&&!FAMILY_ID.test(scope))throw new Error('profile');
 return 'v2:'+scope.toLowerCase()+':'+pagePhotoKey(position);
}
export function watchPhotoProfile({storage,window:win=globalThis.window,document:doc=globalThis.document,onChange}){
 let last=photoScope(storage);
 const check=()=>{const next=photoScope(storage);if(next!==last){last=next;onChange(next)}};
 const onStorage=e=>{if(e.key==='cubeFamily'||e.key===null)check()};
 const onVisible=()=>{if(!doc.hidden)check()};
 win.addEventListener('storage',onStorage);win.addEventListener('pageshow',check);doc.addEventListener('visibilitychange',onVisible);
 return check;
}
const PROSV_PART1='https://prosv.ru/product/matematika-3-klass-rabochaya-tetrad-k-uchebniku-uglublyonnogo-urovnya-v-3-chastyah-chast-101/';
export function officialPublisherFragment(position,publishedPage){
 if(publishedPage!==true||position?.book!=='workbook'||+position.part!==1||+position.page!==6)return null;
 return {url:PROSV_PART1,label:'Открыть фрагмент у издателя',note:'На странице «Просвещения» нажми «Читать фрагмент» и открой печатную страницу 6. ISBN 978-5-09-128687-8; сверь со своей тетрадью.'};
}
export function approvedPagePreview(manifest,position){
 const key=pagePhotoKey(position),x=manifest?.pages?.[key],prefix='assets/page-previews/';
 const path=v=>typeof v==='string'&&v.startsWith(prefix)&&!v.includes('..')&&/^assets\/page-previews\/[a-z0-9_/-]+\.(?:jpe?g|png|webp)$/.test(v);
 if(pageEdition(position.book,position.part).key==='edition-unverified'||!x||x.approved_for_publication!==true||x.edition_verified!==true||x.derived_from_user_upload!==false||!path(x.thumbnail)||!path(x.image)||typeof x.source_label!=='string'||!x.source_label.trim()||typeof x.rights_ref!=='string'||!x.rights_ref.trim())return null;
 return {thumbnail:x.thumbnail,image:x.image,sourceLabel:x.source_label.slice(0,120)};
}
const broker=photoRepository(transaction,memory);
const errorMessage=e=>({size:'Фото должно быть не больше 10 МБ.',format:'Выбери именно фото JPG, PNG или WebP.',animated:'Выбери неподвижное фото страницы.',dimensions:'Слишком большое изображение. Уменьши его и попробуй снова.','decode-unsupported':'В этом браузере нет безопасной обработки фото. Фото не было сохранено.'})[e?.message]??'Не удалось обработать фото. Проверь файл и попробуй ещё раз.';
export function createPagePhotoPanel(position,{repository=broker,sanitize=stripPhoto,doc=globalThis.document,urls=globalThis.URL,previews=null,scope='standalone',publishedPage=false}={}){
 const key=scopedPhotoKey(position,scope),edition=pageEdition(position.book,position.part);
 const E=(tag,attrs={},...children)=>{const a=doc.createElement(tag);for(const [k,v] of Object.entries(attrs))if(v!=null)a.setAttribute(k,String(v));for(const c of children.flat(Infinity))if(c!=null)a.append(c);return a};
 const panel=E('section',{class:'panel page-photo','aria-label':'Фото страницы'});
 const input=E('input',{type:'file',accept:'image/jpeg,image/png,image/webp',hidden:''});
 const add=E('button',{type:'button',class:'button'},'Добавить фото');
 const remove=E('button',{type:'button',class:'button',hidden:''},'Удалить фото');
 const thumb=E('button',{type:'button',class:'page-thumb',hidden:'','aria-haspopup':'dialog','aria-label':'Увеличить фото страницы '+position.page});
 const thumbImg=E('img',{alt:'Фото страницы '+position.page});thumb.append(thumbImg);
 const status=E('p',{class:'muted page-photo-status',role:'status'},'Проверяем, сохранено ли фото на этом устройстве…');
 const close=E('button',{type:'button',class:'button','aria-label':'Закрыть фото'},'Закрыть');
 const fullImg=E('img',{alt:'Увеличенное фото страницы '+position.page});
 const dlg=E('dialog',{class:'page-photo-dialog','aria-label':'Фото страницы '+position.page},E('div',{class:'page-photo-dialog-top'},E('strong',{},'Страница '+position.page),close),fullImg);
 const title=E('h2',{},'Сверь с тетрадью'), caption=E('p',{class:'muted'},edition.label+' Можно добавить своё фото для личной сверки. Оно не публикуется и не отправляется.');
 const approved=approvedPagePreview(previews,position);
 const published=E('div',{class:'page-photo-public'});
 if(approved){
  const builtThumb=E('button',{type:'button',class:'page-thumb','aria-haspopup':'dialog','aria-label':'Увеличить проверенное изображение страницы '+position.page},E('img',{src:approved.thumbnail,alt:'Проверенное изображение страницы '+position.page,loading:'lazy'}));
  const builtClose=E('button',{type:'button',class:'button'},'Закрыть'),builtImg=E('img',{alt:'Проверенное изображение страницы в полном размере'});
  const builtDialog=E('dialog',{class:'page-photo-dialog','aria-label':'Проверенное изображение страницы '+position.page},E('div',{class:'page-photo-dialog-top'},E('strong',{},'Страница '+position.page),builtClose),builtImg);
  const shut=()=>{if(typeof builtDialog.close==='function'&&builtDialog.open)builtDialog.close();else{builtDialog.removeAttribute('open');builtThumb.focus()}};
  builtThumb.addEventListener('click',()=>{builtImg.src=approved.image;if(typeof builtDialog.showModal==='function'){if(!builtDialog.open)builtDialog.showModal()}else builtDialog.setAttribute('open','');builtClose.focus()});
  builtClose.addEventListener('click',shut);builtDialog.addEventListener('close',()=>builtThumb.focus());builtDialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();shut()}});
  published.append(E('strong',{},'Проверенное изображение'),builtThumb,E('p',{class:'muted'},'Источник: '+approved.sourceLabel),builtDialog);
 }else published.append(E('p',{class:'muted'},'Проверенное изображение этой страницы с разрешением на публикацию пока не найдено.'));
 const official=officialPublisherFragment(position,publishedPage);
 if(official)published.append(E('p',{},E('a',{href:official.url,target:'_blank',rel:'noopener noreferrer'},official.label)),E('p',{class:'muted'},official.note));
 panel.append(title,published,caption,input,E('div',{class:'row'},add,remove),thumb,status,dlg);
 let uri=null,disposed=false,op=0;
 function setBusy(b){add.disabled=b;remove.disabled=b}
 function hideDialog(){
  if(!dlg.open&&!dlg.hasAttribute('open'))return;
  if(typeof dlg.close==='function'&&dlg.open){dlg.close();return}
  dlg.removeAttribute('open');if(!disposed&&!thumb.hidden)thumb.focus();
 }
 dlg.addEventListener('close',()=>{if(!disposed&&!thumb.hidden)thumb.focus()});
 dlg.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();hideDialog()}});
 close.addEventListener('click',hideDialog);
 function show(v){
  if(disposed)return;hideDialog();
  if(uri){urls.revokeObjectURL(uri);uri=null}
  if(v.blob){uri=urls.createObjectURL(v.blob);thumbImg.src=uri;fullImg.src=uri;thumb.hidden=false;remove.hidden=false;add.textContent='Заменить фото';status.textContent=v.persistent?'Твоё фото сохранено только в этом браузере. Это не изображение издателя.':'Фото открыто временно и не сохраняется при переходе на другую страницу.'}
  else{thumbImg.removeAttribute('src');fullImg.removeAttribute('src');thumb.hidden=true;remove.hidden=true;add.textContent='Добавить фото';status.textContent='Фото этой страницы не добавлено.'}
 }
 thumb.addEventListener('click',()=>{
  if(!uri||disposed)return;
  if(typeof dlg.showModal==='function'){if(!dlg.open)dlg.showModal()}
  else dlg.setAttribute('open','');
  close.focus();
 });
 add.addEventListener('click',()=>{input.value='';input.click()});
 input.addEventListener('change',async()=>{
  const file=input.files?.[0];input.value='';if(!file||disposed)return;
  const tag=++op;setBusy(true);status.textContent='Обрабатываем фото на этом устройстве…';
  try{const v=await sanitize(file);if(disposed||tag!==op)return;const saved=await repository.set(key,v.blob);if(!disposed&&tag===op)show(saved)}
  catch(e){if(!disposed&&tag===op)status.textContent=errorMessage(e)}
  finally{if(!disposed&&tag===op)setBusy(false)}
 });
 remove.addEventListener('click',async()=>{
  if(disposed)return;
  const tag=++op;setBusy(true);
  try{
   const v=await repository.remove(key);if(!disposed&&tag===op){show(v);if(!v.persistent)status.textContent='Фото скрыто, но не удалось проверить удаление из хранилища браузера.';add.focus()}
  }finally{if(!disposed&&tag===op)setBusy(false)}
 });
 const tag=op;repository.get(key).then(v=>{if(!disposed&&tag===op)show(v)}).catch(()=>{if(!disposed&&tag===op)show({blob:null})});
 return {panel,dispose(){disposed=true;op++;hideDialog();if(uri){urls.revokeObjectURL(uri);uri=null}thumbImg.removeAttribute('src');fullImg.removeAttribute('src');const opened=typeof panel.querySelector==='function'?panel.querySelectorAll('dialog[open]'):[];for(const dialog of opened){if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open')}}};
}
