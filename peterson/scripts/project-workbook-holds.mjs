
import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

// Reviewed editorial mapping from exact ledger hold keys to bounded public summaries.
// Page-unknown continuations, front matter and generic edition gates are intentionally absent.
const projection=[
 [1,3,'1.(1–12 + open question)',/positions not yet checked/i,[['1','visual_unverified']]],
 [1,5,'6б',/source route is clarified/i,[['6б','variant_conflict']]],
 [1,7,'11*',/no same.variant task options/i,[['11*','options_unverified']]],
 [3,3,'1б',/not interchangeable/i,[['1б','variant_conflict']]],
 [3,4,'2а qualitative plan',/qualitative subpart/i,[['2а','plan_missing']]],
 [3,5,'7 response format',/options are not all recreated/i,[['7','response_options_partial']]],
 [3,6,'1.2, 1.3, 1.4*',/author and independently review/i,[['1.2','review_pending'],['1.3','review_pending'],['1.4*','review_pending']]],
 [3,6,'2.1',/author and independently review/i,[['2.1','review_pending']]],
 [2,4,'9',/исходная таблица на девять чисел/u,[['9','insufficient_condition']],'reference-2025'],
 [2,29,'5',/разные числовые данные/u,[['5','variant_conflict']],'reference-2025'],
 [2,35,'1.1',/разные числовые данные/u,[['1.1','variant_conflict']],'reference-2025'],
 [2,30,'2',/однозначные фигуры/u,[['2','visual_unverified']],'reference-2025'],
 [2,31,'4',/80 и 89/u,[['4','insufficient_condition']],'reference-2025'],
 [2,44,'2.2а',/изображения циферблатов/u,[['2.2а','visual_unverified']],'reference-2025'],
 [2,45,'4',/исходного рисунка фигур/u,[['4','visual_unverified']],'reference-2025'],
 [2,47,'2.2',/знаки противоположны/u,[['2.2','variant_conflict']],'reference-2025'],
 [2,62,'5',/способ деления года/u,[['5','insufficient_condition']],'reference-2025'],
 [3,54,'8б',/старый вариант и выбранный решебник/u,[['8б','variant_conflict']],'reference-2025'],
];
export function projectWorkbookHolds(ledger){
 if(ledger?.version!==1||ledger.book!=='workbook'||ledger.targetEdition!==2026)throw Error('Unsupported workbook ledger');
 const manifest={version:1,parts:{}};
 for(const [part,page,display,reasonCheck,entries,scope=null] of projection){
  const known=ledger.parts?.[part]?.pages?.[page]?.holds;
  if(!Array.isArray(known)||!known.some(x=>x?.display===display&&(x.scope??null)===scope&&typeof x.reason==='string'&&reasonCheck.test(x.reason)))continue;
  const pages=manifest.parts[part]??={};
  const rows=pages[page]??=[];
  for(const entry of entries){
   // Keep v1 row tuples readable by cached clients; only emit reviewed public track tags.
   if(scope==='exact-2026'||scope==='reference-2025')(manifest.tracks??={})[[part,page,rows.length].join('/')]=scope;
   rows.push([...entry]);
  }
 }
 return manifest;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const src=new URL('../registry/WORKBOOK_COVERAGE_LEDGER.json',import.meta.url);
 const dst=new URL('../registry/WORKBOOK_EXPLICIT_HOLDS.json',import.meta.url);
 const next=JSON.stringify(projectWorkbookHolds(JSON.parse(await readFile(src,'utf8'))))+'\n';
 if(process.argv.includes('--check')){
  if(await readFile(dst,'utf8')!==next)throw Error('Regenerate WORKBOOK_EXPLICIT_HOLDS.json; review any changed hold mappings.');
 }else await writeFile(dst,next);
}
