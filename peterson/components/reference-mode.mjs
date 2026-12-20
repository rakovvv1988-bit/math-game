import {familyKey} from './core.mjs?v=20261220-r10';
export const REFERENCE_MODE='reference-2025';
export const REFERENCE_LABEL='По решебнику 2025 · сверь с тетрадью';
export const REFERENCE_NOTICE='Номер, страницу и условие сверь со своей тетрадью. Соответствие конкретному изданию 2026 года не подтверждено.';
export const isReferenceId=id=>typeof id==='string'&&/^peterson-ref2025-workbook-[123]-[a-z0-9-]+$/.test(id);
function partPath(id,part){return 'data/reference-2025/workbook/part-'+part+'/'+id+'.json'}
export function sourceUrl(raw){
 try{const u=new URL(raw);if(u.protocol!=='https:'||u.username||u.password||u.port||!['gdz.ru','www.gdz.ru'].includes(u.hostname))return null;if(!/^\/class-3\/matematika\/peterson-rabochay-tetrad-uchus-uchitsya\/[a-z0-9-]+\/?$/.test(u.pathname))return null;u.search='';u.hash='';return u.href}catch{return null}
}
function validEntry(x,p){
 return x&&x.reference_status==='independently_verified'&&isReferenceId(x.id)&&x.id.startsWith('peterson-ref2025-workbook-'+p+'-')&&x.path===partPath(x.id,p)&&Number.isInteger(x.page)&&x.page>0&&x.page<=64&&(typeof x.exercise==='number'||typeof x.exercise==='string')&&String(x.exercise).trim()!=='';
}
export function referenceCards(manifest,selected=null){
 if(manifest?.version!==1||selected?.book==='textbook')return [];
 const rr=[],seen=new Set();
 for(const part of [1,2,3]){
  if(selected?.part!=null&&+selected.part!==part)continue;
  const entries=manifest.books?.workbook?.[part];
  for(const x of(Array.isArray(entries)?entries:[])){
   if(!validEntry(x,part)||seen.has(x.id)||selected?.page!=null&&x.page!==+selected.page)continue;
   seen.add(x.id);rr.push({...x,part});
  }
 }
 return rr;
}
export function validReferenceCard(card,entry){
 return !!card&&!!entry&&card.id===entry.id&&card.mode===REFERENCE_MODE&&card.reference_year===2025&&(card.edition_target===undefined||card.edition_target===2025)&&card.edition_verified===false&&card.source_verified===true&&card.reference_status==='independently_verified'&&card.book==='workbook'&&card.part===entry.part&&card.page===entry.page&&String(card.exercise)===String(entry.exercise)&&!!sourceUrl(card.source_url)&&Array.isArray(card.hints)&&card.hints.length>=3&&Array.isArray(card.steps)&&card.steps.length>0&&card.answer!==null&&card.answer!==undefined;
}
export function referenceCardUrl(id){
 return isReferenceId(id)?'lesson.html?'+new URLSearchParams({mode:REFERENCE_MODE,id}):null;
}
export function referenceJournalKey(storage){
 // Scope like the local regular journal, but never mix practice or progress across tracks.
 return familyKey(storage,null)+':reference-2025';
}
