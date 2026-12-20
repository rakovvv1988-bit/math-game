import {isApproved} from './core.mjs?v=20261220-r45';

const isbn={1:'978-5-09-128687-8',2:'978-5-09-128688-5',3:'978-5-09-128689-2'};
export function virtualWorkbookRows(index,part,page){
 const list=index?.books?.workbook?.[part];
 if(!Object.hasOwn(isbn,part)||!Number.isInteger(part)||!Number.isInteger(page)||page<1||page>64||!Array.isArray(list))return [];
 const matching=list.filter(row=>row?.page===page);
 const prefix='peterson-workbook-'+part+'-'+String(page).padStart(3,'0')+'-';
 const suffix=/^[1-9][0-9]*(?:-[1-9][0-9]*)?[a-z]?(?:-star)?$/;
 const selected=matching.filter(x=>typeof x.id==='string'&&x.id.startsWith(prefix)&&suffix.test(x.id.slice(prefix.length))&&
   x.path==='data/workbook/part-'+part+'/'+x.id+'.json'&&typeof x.exercise==='string'&&/^[1-9][0-9]*(?:\.[1-9][0-9]*)?[а-я]?\*?$/u.test(x.exercise));
 return selected.length===matching.length&&new Set(selected.map(x=>x.id)).size===selected.length&&new Set(selected.map(x=>x.exercise)).size===selected.length?selected:[];
}
export function verifiedVirtualCard(card,row,part,page){
 return !!row&&!!isApproved(card)&&card.mode==null&&card.book==='workbook'&&card.id===row.id&&
   card.part===part&&card.page===page&&card.exercise===row.exercise&&card.edition?.year===2026&&
   card.edition?.isbn===isbn[part]&&card.verification_status==='independently_verified'&&
   (card.math_review_status==='independently_matched'||(part===1&&card.math_review_status==='pending_independent_review'));
}
export function virtualWorkbookLeaves(index){
 const leaves=[];
 for(let part=1;part<=3;part++)for(let page=1;page<=64;page++){
  const rows=virtualWorkbookRows(index,part,page);if(rows.length)leaves.push({part,page,rows});
 }
 return leaves;
}
export function virtualWorkbookUrl(part,page){
 return 'virtual-workbook.html?'+new URLSearchParams({part,page});
}
export function parseVirtualWorkbook(params){
 const part=params.get('part'), page=params.get('page');
 if(params.has('lesson')){
  const lesson=params.get('lesson');
  if([...params.keys()].some(k=>!['shelf','lesson','v'].includes(k))||
   params.getAll('shelf').length!==1||params.get('shelf')!=='3'||params.getAll('lesson').length!==1||
   params.getAll('v').length>1||!(lesson==='all'||/^(?:[1-9]|[1-5][0-9]|6[0-4])$/.test(lesson))||
   !VIRTUAL_ROLLOUT_LIMIT[3])return null;
  return {lessonView:true,part:3,lesson:lesson==='all'?null:Number(lesson)};
 }
 if(!params.has('part')&&!params.has('page')){
  const shelf=params.get('shelf'),range=params.get('range'),year=params.get('year');
  if(params.getAll('shelf').length>1||params.getAll('range').length>1||params.getAll('year').length>1||
    (year!==null&&!['2025','2026'].includes(year))||
    (shelf!==null&&!/^[123]$/.test(shelf))||(range!==null&&!/^[1-4]$/.test(range)))return null;
  return {overview:true,shelf:shelf===null?2:Number(shelf),range:range===null?1:Number(range),...(year?{year}:{})};
 }
 if(params.getAll('part').length!==1||params.getAll('page').length!==1||!(/^[123]$/.test(part))||
    !(/^(?:[1-9]|[1-5][0-9]|6[0-4])$/.test(page)))return null;
 const year=params.get('year');
 if(params.getAll('year').length>1||(year!==null&&!['2025','2026'].includes(year)))return null;
 return {part:Number(part),page:Number(page),...(year==='2025'?{reference:true}:{})};
}

// Release scope is independent of evidence: inclusion here never certifies a printed leaf.
export const VIRTUAL_ROLLOUT_LIMIT=Object.freeze({1:64,2:64,3:64});
export const inWorkbookRollout=(part,page)=>Number.isInteger(part)&&Number.isInteger(page)&&page>=1&&page<=(VIRTUAL_ROLLOUT_LIMIT[part]??0);
export const referenceVirtualUrl=(part,page)=>'virtual-workbook.html?'+new URLSearchParams({part,page,year:'2025'});

export const unpagedVirtualUrl=(lesson=null)=>'virtual-workbook.html?'+new URLSearchParams({shelf:3,lesson:lesson??'all'});

export function numberedWorkbookUrl(part,page,year='2026'){
 if(!inWorkbookRollout(part,page)||!['2025','2026'].includes(year))return null;
 return year==='2025'?referenceVirtualUrl(part,page):virtualWorkbookUrl(part,page);
}
