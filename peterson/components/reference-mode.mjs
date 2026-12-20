import {familyKey} from './core.mjs?v=20261220-r42';
export const REFERENCE_MODE='reference-2025';
export const REFERENCE_LABEL='По решебнику 2025 · сверь с тетрадью';
export const REFERENCE_NOTICE='Номер, страницу и условие сверь со своей тетрадью. Соответствие конкретному изданию 2026 года не подтверждено.';
export const LESSON_ONLY_LOCATOR='lesson-only';
export const LESSON_ONLY_VIEW='reference-lessons';
export const LESSON_ONLY_LABEL='По номеру урока (страница не подтверждена)';
export const LESSON_ONLY_NOTICE='Печатная страница не подтверждена. Сверь номер урока, задания и условие со своей тетрадью. Это справочный разбор 2025 года, не отметка о покрытии издания 2026 года.';
export const isReferenceId=id=>typeof id==='string'&&/^peterson-ref2025-workbook-[123]-[a-z0-9-]+$/.test(id);
function partPath(id,part){return 'data/reference-2025/workbook/part-'+part+'/'+id+'.json'}
export function sourceUrl(raw){
 try{const u=new URL(raw);if(u.protocol!=='https:'||u.username||u.password||u.port||!['gdz.ru','www.gdz.ru'].includes(u.hostname))return null;if(!/^\/class-3\/matematika\/peterson-rabochay-tetrad-uchus-uchitsya\/[a-z0-9-]+\/?$/.test(u.pathname))return null;u.search='';u.hash='';return u.href}catch{return null}
}
function validEntry(x,p){
 return x&&x.reference_status==='independently_verified'&&isReferenceId(x.id)&&!isLessonReferenceId(x.id)&&x.locator_mode!==LESSON_ONLY_LOCATOR&&x.id.startsWith('peterson-ref2025-workbook-'+p+'-')&&x.path===partPath(x.id,p)&&Number.isInteger(x.page)&&x.page>0&&x.page<=64&&(typeof x.exercise==='number'||typeof x.exercise==='string')&&String(x.exercise).trim()!=='';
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
 return !!card&&!!entry&&!isLessonReferenceId(entry.id)&&card.locator_mode!==LESSON_ONLY_LOCATOR&&card.id===entry.id&&card.mode===REFERENCE_MODE&&card.reference_year===2025&&(card.edition_target===undefined||card.edition_target===2025)&&card.edition_verified===false&&card.source_verified===true&&card.reference_status==='independently_verified'&&card.book==='workbook'&&card.part===entry.part&&card.page===entry.page&&String(card.exercise)===String(entry.exercise)&&!!sourceUrl(card.source_url)&&Array.isArray(card.hints)&&card.hints.length>=3&&Array.isArray(card.steps)&&card.steps.length>0&&card.answer!==null&&card.answer!==undefined;
}
export function referenceCardUrl(id){
 return isReferenceId(id)&&!isLessonReferenceId(id)?'lesson.html?'+new URLSearchParams({mode:REFERENCE_MODE,id}):null;
}
export function referenceJournalKey(storage){
 // Scope like the local regular journal, but never mix practice or progress across tracks.
 return familyKey(storage,null)+':reference-2025';
}

const lessonNumber=n=>Number.isSafeInteger(n)&&n>=1&&n<=64;
const referencePart=p=>Number.isSafeInteger(p)&&p>=1&&p<=3;
const lessonIdPattern=/^peterson-ref2025-workbook-[123]-l(?:0[1-9]|[1-5][0-9]|6[0-4])-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const letterKeys={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'j',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'hard',ы:'y',ь:'soft',э:'eh',ю:'yu',я:'ya'};
export const isLessonReferenceId=id=>typeof id==='string'&&id.length<=100&&lessonIdPattern.test(id);
export function lessonReferenceId(part,lesson,exercise){
 if(!referencePart(part)||!lessonNumber(lesson)||(typeof exercise!=='string'&&!Number.isSafeInteger(exercise)))return null;
 const label=String(exercise).trim().toLowerCase();
 const found=/^([1-9]\d?(?:\.[1-9]\d?){0,3})([а-яёa-z])?(\*)?$/u.exec(label);
 if(!found)return null;
 const [,digits,letter,star]=found,slug=digits.replaceAll('.','-')+(letter?'-'+(letterKeys[letter]??letter):'')+(star?'-star':'');
 return 'peterson-ref2025-workbook-'+part+'-l'+String(lesson).padStart(2,'0')+'-'+slug;
}
const lessonPath=(id,part)=>'data/reference-2025/lessons/part-'+part+'/'+id+'.json';
const lessonEntry=(x,part)=>{
 if(!x||x.part!=null&&x.part!==part||!isLessonReferenceId(x.id)||x.id!==lessonReferenceId(part,x.lesson,x.exercise)
  ||x.page!==null||x.path!==lessonPath(x.id,part)||x.reference_status!=='independently_verified'||x.locator_mode!==LESSON_ONLY_LOCATOR)return false;
 return x.topic==null||typeof x.topic==='string'&&x.topic.trim().length>0&&x.topic.length<=160;
};
export function lessonReferenceCards(manifest,selected=null){
 if(manifest?.version!==1||manifest.kind!=='reference-2025-by-lesson'||selected?.book==='textbook'||selected?.page!=null)return [];
 const items=[],seen=new Set();
 for(const part of [1,2,3]){
  if(selected?.part!=null&&selected.part!==part)continue;
  const rows=manifest.books?.workbook?.[part];
  for(const entry of Array.isArray(rows)?rows:[]){
   if(!lessonEntry(entry,part)||seen.has(entry.id)||selected?.lesson!=null&&selected.lesson!==entry.lesson)continue;
   seen.add(entry.id);items.push({...entry,part});
  }
 }
 return items.sort((a,b)=>a.part-b.part||a.lesson-b.lesson||a.id.localeCompare(b.id,'ru',{numeric:true}));
}

const legacyReferenceLessonIds=Object.freeze({
 "peterson-ref2025-workbook-3-048-1": "peterson-ref2025-workbook-3-l26-1",
 "peterson-ref2025-workbook-3-048-2": "peterson-ref2025-workbook-3-l26-2",
 "peterson-ref2025-workbook-3-049-3-star": "peterson-ref2025-workbook-3-l26-3-star",
 "peterson-ref2025-workbook-3-050-1": "peterson-ref2025-workbook-3-l27-1",
 "peterson-ref2025-workbook-3-051-2": "peterson-ref2025-workbook-3-l27-2",
 "peterson-ref2025-workbook-3-052-1-2-a": "peterson-ref2025-workbook-3-l28-1-2-a",
 "peterson-ref2025-workbook-3-052-1-4": "peterson-ref2025-workbook-3-l28-1-4",
 "peterson-ref2025-workbook-3-052-2-2-a": "peterson-ref2025-workbook-3-l28-2-2-a",
 "peterson-ref2025-workbook-3-052-3": "peterson-ref2025-workbook-3-l28-3"
});
export function legacyReferenceLessonTarget(id){
 return typeof id==='string'&&Object.hasOwn(legacyReferenceLessonIds,id)?legacyReferenceLessonIds[id]:null;
}
export function legacyReferenceLessonEntry(manifest,id){
 const target=legacyReferenceLessonTarget(id);
 if(!target||!manifest?.legacy_page_aliases||!Object.hasOwn(manifest.legacy_page_aliases,id)||manifest.legacy_page_aliases[id]!==target)return null;
 return lessonReferenceCards(manifest,{part:3}).find(e=>e.id===target)??null;
}
export function validLessonReferenceCard(card,entry){
 if(!entry||!lessonEntry(entry,entry.part)||!card||card.id!==entry.id||card.book!=='workbook'||card.part!==entry.part
  ||card.lesson!==entry.lesson||card.page!==null||card.locator_mode!==LESSON_ONLY_LOCATOR||String(card.exercise)!==String(entry.exercise)
  ||card.edition_target!==2025||card.reference_year!==2025||card.edition_verified!==false||card.source_verified!==true
  ||card.mode!==REFERENCE_MODE||card.reference_status!=='independently_verified'||!Array.isArray(card.hints)||card.hints.length<3
  ||!Array.isArray(card.steps)||!card.steps.length||card.answer==null)return false;
 const upstream=sourceUrl(card.source_url);
 return !!upstream&&new URL(upstream).pathname.replace(/\/$/,'').split('/').at(-1)===entry.part+'-1-prt-'+entry.lesson;
}
export function lessonReferenceCardUrl(id){
 return isLessonReferenceId(id)?'lesson.html?'+new URLSearchParams({mode:REFERENCE_MODE,locator:LESSON_ONLY_LOCATOR,id}):null;
}
export function lessonReferenceCatalogUrl(part,lesson){
 if(!referencePart(part)||(lesson!=null&&!lessonNumber(lesson)))return null;
 return 'index.html?'+new URLSearchParams({view:LESSON_ONLY_VIEW,part,...(lesson==null?{}:{lesson})});
}
export function lessonReferenceJournalKey(storage){
 return referenceJournalKey(storage)+':lesson-only';
}
