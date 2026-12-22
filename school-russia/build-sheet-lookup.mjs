// Build the browser's page-number index without importing book material in the browser.
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {VERIFIED_SHEETS} from './verified-sheets.mjs';
import {normalizeCatalog,normalizeSheets} from './atlas.mjs';
const catalog=normalizeCatalog(JSON.parse(await readFile(new URL('catalog.json',import.meta.url))));
assert(catalog);
const source=await readFile(new URL('verified-sheets.mjs',import.meta.url),'utf8');
const [header,body]=source.split('export const VERIFIED_SHEETS=[');
const L=body.trim().replace(/\];$/u,'').trim().split('\n').map(s=>s.trim().replace(/,$/u,''));
const normalize=normalizeSheets(VERIFIED_SHEETS,catalog.volumes);
assert.equal(L.length,VERIFIED_SHEETS.length);
assert.equal(normalize.length,L.length,'A source sheet is invalid or duplicated');
const imports=new Map();
for(const m of header.matchAll(/^import \{([\w,]+)\} from '(\.\/verified\/[\w.-]+\.mjs)';$/gm)){
 for(const name of m[1].split(','))assert(!imports.has(name)&&imports.set(name,m[2]));
}
const helpers=header.split('\n').filter(l=>l.startsWith('const ')).join('\n');
const rows=[];
for(let i=0;i<L.length;i++){
 const raw=L[i], p=normalize[i], src=VERIFIED_SHEETS[i].page;
 assert.equal(src.page,p.page);
 assert.equal(p.volume,src.subject+'-'+src.kind+'-'+src.part);
 const names=[...new Set((raw.match(/\b[A-Za-z][A-Za-z0-9_]*\b/g)??[]).filter(n=>imports.has(n)))];
 assert.equal(names.length,1,raw);
 const name=names[0], mod=imports.get(name);
 const meta={volume:p.volume,year:p.year,isbn:p.isbn,page:p.page,tasks:p.tasks.map(t=>({number:t.number,...(t.coverage?{coverage:t.coverage}:{})})),hasRule:p.hasRule,readingOnly:p.readingOnly,replaceLegacyUnnumbered:p.replaceLegacyUnnumbered,...(p.coverage?{coverage:p.coverage}:{}),...(p.supplementaryOnly?{supplementaryOnly:true}:{})};
 rows.push(' ['+JSON.stringify(meta)+',async version=>{const {'+name+'}=await import('+JSON.stringify(mod)+'+\'?v=\'+version);return '+raw+'}],');
}
const generated='// Generated from verified-sheets.mjs; run node school-russia/build-sheet-lookup.mjs.\n'+helpers+'\nconst ROWS=[\n'+rows.join('\n')+'\n];\n'+
 'const key=p=>[p.volume,p.year,p.isbn??\'\',p.page].join(\'|\');\n'+
 'const byKey=new Map(ROWS.map(([p,load])=>[key(p),load]));\n'+
 'export const SCHOOL_SHEET_INDEX=ROWS.map(([p])=>p);\n'+
 'export function loadSchoolSheet(p,version){return byKey.get(key(p))?.(version);}\n';
await writeFile(new URL('verified-sheet-lookup.mjs',import.meta.url),generated);
