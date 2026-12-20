import assert from 'node:assert/strict';
import {pagePhotoKey,pageEdition,imageHeader,inspectPagePhoto,photoRepository,stripPhoto,approvedPagePreview,createPagePhotoPanel,photoScope,scopedPhotoKey,watchPhotoProfile,officialPublisherFragment} from '../components/page-photo.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};const fails=async(f,e)=>{await assert.rejects(f,e);n++};
const pinned={book:'workbook',part:2,page:24},key=pagePhotoKey(pinned),th=pagePhotoKey({...pinned,part:3});
eq(key,'workbook:2026-isbn-9785091286885:2:24');eq(th,'workbook:edition-unverified:3:24');eq(pagePhotoKey({...pinned,book:'textbook'}),'textbook:edition-unverified:2:24');eq(pageEdition('workbook',2).label.includes('978-5-09-128688-5'),true);eq(pageEdition('textbook',2).key,'edition-unverified');
eq(photoScope({getItem:()=> '52e4e6d4-8b10-4f3a-a992-fc57398103a7.an-ignored-secret'}),'52e4e6d4-8b10-4f3a-a992-fc57398103a7');
eq(photoScope({getItem:()=> 'not-a-family.sensitive'}),'standalone');
assert.throws(()=>pagePhotoKey({...pinned,page:0}));n++;
const png=Uint8Array.from([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,24,0,0,0,40]);
const jpg=Uint8Array.from([255,216,255,192,0,8,8,0,40,0,24,1]);
const web=Uint8Array.from([82,73,70,70,22,0,0,0,87,69,66,80,86,80,56,88,10,0,0,0,0,0,0,0,23,0,0,39,0,0]);
eq(imageHeader(png),{type:'image/png',width:24,height:40});eq(imageHeader(jpg),{type:'image/jpeg',width:24,height:40});eq(imageHeader(web),{type:'image/webp',width:24,height:40});
eq(await inspectPagePhoto(new Blob([png],{type:'image/png'})),{type:'image/png',width:24,height:40});
await fails(()=>inspectPagePhoto(new Blob([png],{type:'image/jpeg'})),/format/);
await fails(()=>inspectPagePhoto(new Blob(['<svg>'],{type:'image/svg+xml'})),/format/);
await fails(()=>inspectPagePhoto(new Blob([new Uint8Array(10*1024*1024+1)],{type:'image/png'})),/size/);
const huge=Uint8Array.from(png);huge[18]=255;assert.throws(()=>imageHeader(huge),/dimensions/);n++;
const anim=Uint8Array.from(web);anim[20]=2;assert.throws(()=>imageHeader(anim),/animated/);n++;
const m=new Map();let offline=false;const adapter=async(op,k,b)=>{if(offline)throw Error('offline');if(op==='get')return m.get(k);if(op==='put')m.set(k,b);else m.delete(k)};
const r=photoRepository(adapter);const a=new Blob([jpg],{type:'image/jpeg'}),b=new Blob([jpg,'replaced'],{type:'image/jpeg'});
eq((await r.get(key)).blob,null);eq((await r.set(key,a)).persistent,true);eq((await r.get(key)).blob,a);eq((await r.get(th)).blob,null);
await r.set(key,b);eq((await photoRepository(adapter).get(key)).blob,b);
await r.remove(key);eq((await r.get(key)).blob,null);
offline=true;eq((await r.set(key,b)).persistent,false);eq((await r.get(key)).blob,b);eq((await r.remove(key)).persistent,false);eq((await r.get(key)).blob,null);offline=false;
const valid={thumbnail:'assets/page-previews/fixture/24-thumb.jpg',image:'assets/page-previews/fixture/24.webp',edition_verified:true,approved_for_publication:true,derived_from_user_upload:false,source_label:'Тестовый издатель',rights_ref:'synthetic-fixture'};
eq(approvedPagePreview({pages:{}},pinned),null);eq(approvedPagePreview({pages:{[key]:valid}},pinned),{thumbnail:valid.thumbnail,image:valid.image,sourceLabel:'Тестовый издатель'});
for(const mod of [{approved_for_publication:false},{derived_from_user_upload:true},{thumbnail:'https://example.test/a.webp'},{image:'../private/user.webp'},{rights_ref:''}])eq(approvedPagePreview({pages:{[key]:{...valid,...mod}}},pinned),null);
eq(approvedPagePreview({pages:{[th]:valid}},{...pinned,part:3}),null);
let close=0,paint=0;
const reencoded=await stripPhoto(new Blob([png],{type:'image/png'}),{decode:async()=>({width:24,height:40,close(){close++}}),document:{createElement:()=>({getContext:()=>({fillRect(){},drawImage(){paint++}}),toBlob(f){f(a)}})}});
eq(reencoded.blob,a);eq(reencoded.sourceType,'image/png');eq(close,1);eq(paint,1);
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.handlers={};this.attrs={};this.hidden=false;this.open=false;this.focused=false}
 append(...c){this.children.push(...c)}
 setAttribute(k,v){this.attrs[k]=v;if(k==='hidden')this.hidden=true;if(k==='open')this.open=true}
 hasAttribute(k){return typeof this.attrs[k]!=='undefined'}
 removeAttribute(k){delete this.attrs[k];if(k==='open')this.open=false}
 get textContent(){return this.children.map(c=>typeof c==='string'?c:c?.textContent??'').join('')}
 set textContent(t){this.children=[t]}
 addEventListener(k,f){this.handlers[k]=f}
 click(){if(this.handlers.click)return this.handlers.click()}
 focus(){this.focused=true}
 showModal(){this.open=true;this.attrs.open=''}
 close(){this.open=false;delete this.attrs.open;this.handlers.close?.()}
}
const p=createPagePhotoPanel(pinned,{repository:r,sanitize:async()=>({blob:b}),doc:{createElement:t=>new Element(t)},urls:{createObjectURL:()=> 'blob:synthetic',revokeObjectURL:()=>{}},previews:{pages:{[key]:valid}}});
await Promise.resolve();
const nodes=(x=p.panel)=>[x,...x.children.filter(c=>c instanceof Element).flatMap(nodes)];
const named=name=>nodes().find(x=>x.textContent===name&&x.tag==='button');
const file=nodes().find(x=>x.tag==='input');
file.files=[a];await file.handlers.change();
eq(named('Заменить фото')!=null,true);
const buttons=nodes().filter(x=>x.attrs['aria-haspopup']==='dialog'),thumb=buttons.at(-1),d=nodes().filter(x=>x.tag==='dialog').at(-1);
thumb.click();eq(d.open,true);
d.handlers.keydown({key:'Escape',preventDefault(){}});eq(d.open,false);eq(thumb.focused,true);
await named('Удалить фото').click();eq(thumb.hidden,true);eq((await r.get(key)).blob,null);p.dispose();

const A='52e4e6d4-8b10-4f3a-a992-fc57398103a7',B='a1b11a01-d74d-4260-9c2c-d5d9498a213a';
const ak=scopedPhotoKey(pinned,A),bk=scopedPhotoKey(pinned,B),sk=scopedPhotoKey(pinned,'standalone');
eq(new Set([key,ak,bk,sk]).size,4);assert.throws(()=>scopedPhotoKey(pinned,'browser'),/profile/);n++;
await r.set(key,a);eq((await r.get(sk)).blob,null); // Legacy unscoped key never aliases standby.
await r.set(ak,a);eq((await r.get(bk)).blob,null);eq((await r.get(sk)).blob,null);
await r.set(sk,b);eq((await r.get(ak)).blob,a);eq((await r.get(bk)).blob,null);
const statuses=[],winHandlers={},docHandlers={};let pairing=A+'.'+'12'.repeat(32);
const paired={getItem:()=>pairing},evWin={addEventListener:(k,fn)=>winHandlers[k]=fn},evDoc={hidden:false,addEventListener:(k,fn)=>docHandlers[k]=fn};
watchPhotoProfile({storage:paired,window:evWin,document:evDoc,onChange:k=>statuses.push(k)});
pairing=B+'.'+'34'.repeat(32);winHandlers.storage({key:'cubeFamily'});winHandlers.pageshow();
pairing=null;docHandlers.visibilitychange();eq(statuses,[B,'standalone']);
const official=officialPublisherFragment({book:'workbook',part:1,page:6},true);
eq(official?.url.startsWith('https://prosv.ru/product/'),true);
eq(official?.note.includes('978-5-09-128687-8'),true);
eq(officialPublisherFragment({book:'workbook',part:1,page:6},false),null);
eq(officialPublisherFragment({book:'workbook',part:1,page:7},true),null);
eq(officialPublisherFragment({book:'textbook',part:1,page:6},true),null);
console.log(n+' проверок фото страницы прошли');
