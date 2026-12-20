
import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {webcrypto} from 'node:crypto';
import {digestExactPageCard,exactClosureInputs,verifyExactPageClosure} from '../components/workbook-coverage.mjs';

const allowedCoverage=new Set(['automatic','automatic_with_worked_layout','automatic_with_original_schematic','manual_worked']);
const shortStamp='0'.repeat(64);
const exactLeaves={
 14:{annotation:'continuesOnNextPage',groups:[['1','1.1','1.2','1.3а','1.3б','1.4*'],['2','2.1']]},
 18:{groups:[['1','1а','1б'],['2','2']]},
 22:{groups:[['1','1'],['2','2а','2б'],['3','3а','3б']]},
 9:{groups:[['4','4'],['5','5'],['6*','6*']]},
 19:{groups:[['3','3'],['4','4а','4б','4в','4г'],['5*','5*']]},
 17:{groups:[['4','4а','4б','4в','4г'],['5','5'],['6*','6*']]},
 23:{groups:[['4','4а','4б'],['5','5а','5б'],['6*','6*']]},
 24:{annotation:'continuesOnNextPage',groups:[['1','1.1','1.2','1.3','1.4*'],['2','2.1','2.2']]},
 25:{annotation:'continuedFromPreviousPage',groups:[['2','2.3','2.4*'],['3','3'],['4','4'],['5','5а','5б'],['6*','6*']]},
};
async function projectLeaf(evidence,registry,load,page,subtle){
 const q={book:'workbook',part:2,page};
 const {annotation,groups}=exactLeaves[page];
 const candidates=evidence.audits.filter(x=>x?.book===q.book&&x.part===q.part&&x.page===page);
 if(candidates.length!==1)throw Error('No unique p'+page+' exact audit');
 const [leaf]=candidates;
 if(leaf.fullLeafVerified!==true||leaf.independentReview!=='passed'
  ||!['continuesOnNextPage','continuedFromPreviousPage'].every(key=>key===annotation?leaf[key]==='2':!Object.hasOwn(leaf,key)))throw Error('No independent full-leaf approval or annotation mismatch on p'+page);
 if(!Array.isArray(leaf.groups)||JSON.stringify(leaf.groups.map(x=>[x?.display,...(x?.subtasks??[])]))!==JSON.stringify(groups))throw Error('Printed group membership changed on p'+page);
 if(!Array.isArray(leaf.subtasks))throw Error('No printed subtasks on p'+page);
 const items=leaf.subtasks.map(x=>{
  const positions=x?.positions;
  if(!Array.isArray(positions)||positions.length===0||positions.some(pos=>!Number.isInteger(pos?.units)||pos.units<1||pos.units>12||!allowedCoverage.has(pos.coverage)))throw Error('Invalid printed position evidence on p'+page);
  return {display:x.display,cardId:x.cardId,positions:positions.reduce((n,pos)=>n+pos.units,0),manual:positions.reduce((n,pos)=>n+(pos.coverage==='manual_worked'?pos.units:0),0),digest:shortStamp};
 });
 const proof={version:1,...q,year:2026,isbn:leaf.isbn,fullLeafVerified:true,independentReview:'passed',contentStatus:leaf.contentStatus,...(annotation?{[annotation]:'2'}:{}),items};
 const entries=registry?.books?.workbook?.[q.part]?.filter?.(x=>x?.page===page);
 const ready=exactClosureInputs(proof,q,entries);
 if(!ready)throw Error('Exact index no longer matches proof on p'+page);
 const cards=new Map(await Promise.all(ready.map(async x=>[x.path,await load(x.path)])));
 for(const row of ready)items.find(i=>i.cardId===row.id).digest=await digestExactPageCard(cards.get(row.path),subtle);
 if(!await verifyExactPageClosure(proof,q,entries,path=>cards.get(path),{subtle}))throw Error('Exact card verification failed on p'+page);
 return proof;
}
export async function projectExactPageClosure(evidence,registry,load,{subtle=webcrypto.subtle}={}){
 if(evidence?.version!==1||evidence.kind!=='exact-edition-page-content-audits'||evidence.edition?.year!==2026||!Array.isArray(evidence.audits))throw Error('Unsupported exact closure audit');
 const first=await projectLeaf(evidence,registry,load,24,subtle);
 const next=await projectLeaf(evidence,registry,load,25,subtle);
 // Preserve the original p24 record and the first additional audit (p25).
 const more=await Promise.all([17,23,9,19,18,22,14].map(page=>projectLeaf(evidence,registry,load,page,subtle)));
 return {...first,additionalAudits:[next,...more]};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const src=new URL('../registry/EXACT_PAGE_CLOSURE_EVIDENCE.json',import.meta.url);
 const idx=new URL('../registry/engine-index.json',import.meta.url);
 const dst=new URL('../registry/EXACT_PAGE_CLOSURE_PUBLIC.json',import.meta.url);
 const read=async f=>JSON.parse(await readFile(f,'utf8'));
 const proof=await projectExactPageClosure(await read(src),await read(idx),path=>read(new URL('../'+path,import.meta.url)));
 const next=JSON.stringify(proof)+'\n';
 if(process.argv.includes('--check')){
  if(await readFile(dst,'utf8')!==next)throw Error('Re-audit closure and regenerate exact proof for changed card content.');
 }else await writeFile(dst,next);
}
