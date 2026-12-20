
import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {webcrypto} from 'node:crypto';
import {digestExactPageCard,exactClosureInputs,verifyExactPageClosure} from '../components/workbook-coverage.mjs';

const q={book:'workbook',part:2,page:24};
const allowedCoverage=new Set(['automatic','automatic_with_worked_layout','automatic_with_original_schematic','manual_worked']);
const shortStamp='0'.repeat(64);
export async function projectExactPageClosure(evidence,registry,load,{subtle=webcrypto.subtle}={}){
 const candidates=evidence?.audits?.filter?.(x=>x?.book===q.book&&x.part===q.part&&x.page===q.page);
 if(evidence?.version!==1||evidence.kind!=='exact-edition-page-content-audits'||evidence.edition?.year!==2026||candidates?.length!==1)throw Error('No unique p24 exact audit');
 const [leaf]=candidates;
 if(leaf.fullLeafVerified!==true||leaf.independentReview!=='passed'||leaf.continuesOnNextPage!=='2')throw Error('No independent full-leaf approval');
 const printedGroups=[['1','1.1','1.2','1.3','1.4*'],['2','2.1','2.2']];
 if(!Array.isArray(leaf.groups)||JSON.stringify(leaf.groups.map(x=>[x?.display,...(x?.subtasks??[])]))!==JSON.stringify(printedGroups))throw Error('Printed group membership changed');
 if(!Array.isArray(leaf.subtasks))throw Error('No printed subtasks');
 const items=leaf.subtasks.map(x=>{
  const positions=x?.positions;
  if(!Array.isArray(positions)||positions.length===0||positions.some(pos=>!Number.isInteger(pos?.units)||pos.units<1||pos.units>6||!allowedCoverage.has(pos.coverage)))throw Error('Invalid printed position evidence');
  return {display:x.display,cardId:x.cardId,positions:positions.reduce((n,pos)=>n+pos.units,0),manual:positions.reduce((n,pos)=>n+(pos.coverage==='manual_worked'?pos.units:0),0),digest:shortStamp};
 });
 const proof={version:1,...q,year:2026,isbn:leaf.isbn,fullLeafVerified:true,independentReview:'passed',contentStatus:leaf.contentStatus,continuesOnNextPage:'2',items};
 const entries=registry?.books?.workbook?.[q.part]?.filter?.(x=>x?.page===q.page);
 const ready=exactClosureInputs(proof,q,entries);
 if(!ready)throw Error('Exact index no longer matches proof');
 const cards=new Map(await Promise.all(ready.map(async x=>[x.path,await load(x.path)])));
 for(const row of ready)items.find(i=>i.cardId===row.id).digest=await digestExactPageCard(cards.get(row.path),subtle);
 if(!await verifyExactPageClosure(proof,q,entries,path=>cards.get(path),{subtle}))throw Error('Exact card verification failed');
 return proof;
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
