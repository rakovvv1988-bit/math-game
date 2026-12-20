import assert from 'node:assert/strict';
import {workbookCoverage,referenceWorkbookCoverage,createWorkbookGrid,pageMove,WORKBOOK_PAGES} from '../components/workbook-coverage.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
const record=(p,page,q='1')=>({page,id:'peterson-workbook-'+p+'-'+page+'-'+q,path:'data/workbook/part-'+p+'/sample-'+page+'-'+q+'.json'});
const manifest={books:{workbook:{1:[record(1,6),record(1,6,'2'),record(1,6),record(1,64),record(1,65),null,{...record(1,27),path:'../../fake.json'},record(2,30)],2:[record(2,14)],3:[]},textbook:{1:[{page:5}]}}};
const m=workbookCoverage(manifest);
eq(WORKBOOK_PAGES,64);eq([m[1].cards,m[1].coveredPages,m[1].counts[6],m[1].counts[64]],[3,2,2,1]);
eq(m[1].counts[27],0);eq(m[1].counts[30],0);eq(m[2].cards,1);eq(m[3].cards,0);eq(workbookCoverage(null)[1].cards,0);
eq(pageMove(1,'ArrowLeft'),1);eq(pageMove(64,'ArrowRight'),64);eq(pageMove(3,'End'),64);eq(pageMove(9,'PageUp'),1);eq(pageMove(18,'Enter'),null);
class Elem{
 constructor(tag,attrs,...children){this.tag=tag;this.attrs={...attrs};this.kids=children.flat(Infinity);this.handlers={};this.hidden=false;this.focused=false}
 append(...c){this.kids.push(...c)}
 replaceChildren(...c){this.kids=c}
 addEventListener(k,f){this.handlers[k]=f}
 setAttribute(k,v){this.attrs[k]=v}
 removeAttribute(k){delete this.attrs[k]}
 focus(){this.focused=true}
 get textContent(){return this.kids.map(x=>typeof x==='string'||typeof x==='number'?String(x):x?.textContent??'').join('')}
 set textContent(x){this.kids=[x]}
}
const E=(t,a,...c)=>new Elem(t,a,...c),onPage=[];
const g=createWorkbookGrid({E,manifest,onPage:p=>onPage.push(p)}),flat=(e=g.panel)=>[e,...e.kids.filter(a=>a instanceof Elem).flatMap(flat)],button=()=>flat().filter(a=>a.tag==='button');
g.update('workbook',1,6);
eq(button().length,64);eq(button()[5].attrs['aria-current'],'page');eq(button()[5].attrs['aria-label'].includes('2 проверенные карточки'),true);eq(button()[0].attrs['aria-label'].includes('пока нет проверенных карточек'),true);
eq(g.panel.textContent.includes('Часть 1: 3 карт. · 2/64 стр.'),true);eq(g.panel.textContent.includes('Часть 3: 0 карт. · 0/64 стр.'),true);
let prevented=false;
button()[5].handlers.keydown({key:'ArrowRight',preventDefault:()=>{prevented=true}});
eq(prevented,true);eq(button()[6].focused,true);button()[63].handlers.click();eq(onPage,[64]);
g.update('workbook',2,14);eq(button()[13].attrs['aria-current'],'page');eq(button()[13].textContent,'14✓');eq(button()[5].textContent,'6—');
g.update('workbook',2,74);eq(button().filter(x=>x.attrs['aria-current']).length,0);eq(button()[0].attrs.tabindex,'0');eq(g.panel.textContent.includes('выбрана через поле страницы'),true);
g.update('textbook',2,14);eq(g.panel.hidden,true);
g.update('workbook',3,1);eq(g.panel.hidden,false);eq(button()[0].textContent,'1—');

const refRecord=(p,page,q='1')=>{
 const id='peterson-ref2025-workbook-'+p+'-'+page+'-'+q;
 return {page,id,path:'data/reference-2025/workbook/part-'+p+'/'+id+'.json',exercise:q,reference_status:'independently_verified'};
};
const refs={version:1,books:{workbook:{
 1:[refRecord(1,6),refRecord(1,30),refRecord(1,30),refRecord(1,30,'2'),refRecord(1,65),null,
    {...refRecord(1,1),reference_status:'held'}, {...refRecord(1,2),path:'../../x.json'}],
 2:[refRecord(2,27),refRecord(2,27,'2'),refRecord(3,27,'wrong-part')],
 3:[refRecord(3,5)]
}}};
const rc=referenceWorkbookCoverage(refs);
eq([rc[1].cards,rc[1].coveredPages,rc[1].counts[30]],[3,2,2]);
eq([rc[2].cards,rc[2].coveredPages,rc[2].counts[27]],[2,1,2]);
eq([rc[3].cards,rc[3].coveredPages,rc[3].counts[5]],[1,1,1]);
eq(rc[1].counts.slice(1,3),[0,0]);eq(referenceWorkbookCoverage(null)[1].cards,0);
eq(referenceWorkbookCoverage({...refs,version:2})[1].cards,0);eq(workbookCoverage(refs)[1].cards,0);
const visits=[],both=createWorkbookGrid({E,manifest,referenceManifest:refs,onPage:p=>{visits.push(p);both.update('workbook',lastPart,p)}});
let lastPart=1;
const b=page=>flat(both.panel).filter(a=>a.tag==='button')[page-1];
both.update('workbook',1,30);
eq(b(30).textContent,'30Р');eq(b(30).attrs.class,'coverage-page coverage-reference');
eq(b(30).attrs['aria-label'],'Страница 30; пока нет проверенных карточек 2026; 2 справочные карточки 2025');
eq(b(6).textContent,'6✓ Р');eq(b(6).attrs.class,'coverage-page coverage-ready');
eq(b(6).attrs['aria-label'],'Страница 6; 2 проверенные карточки издания 2026; 1 справочная карточка 2025');
eq(b(64).textContent,'64✓');eq(b(1).textContent,'1—');eq(b(30).attrs['aria-current'],'page');
eq(both.panel.textContent.includes('2026 · Часть 1: 3 карт. · 2/64 стр.'),true);
eq(both.panel.textContent.includes('2025 · Часть 1: 3 карт. · 2/64 стр.'),true);
eq(both.panel.textContent.includes('сверь их с тетрадью'),true);
eq(flat(both.panel).find(e=>e.tag==='a').attrs.href,'#peterson-selected-exercises');
const before=b(30);let handled=false;
b(30).handlers.keydown({key:'ArrowRight',preventDefault:()=>{handled=true}});eq(handled,true);eq(b(31).focused,true);
b(30).handlers.click();eq(visits,[30]);eq(b(30),before);eq(b(30).attrs.tabindex,'0');
lastPart=2;both.update('workbook',2,27);eq(b(27).textContent,'27Р');eq(b(14).textContent,'14✓');eq(b(30).textContent,'30—');
lastPart=3;both.update('workbook',3,5);eq(b(5).textContent,'5Р');eq(b(5).attrs['aria-current'],'page');
both.update('textbook',3,5);eq(both.panel.hidden,true);
both.update('workbook',3,80);eq(both.panel.hidden,false);eq(b(1).attrs.tabindex,'0');eq(b(5).attrs['aria-current'],undefined);
eq(both.panel.textContent.includes('выбрана через поле страницы'),true);
const bare=createWorkbookGrid({E,manifest,referenceManifest:{version:1},onPage:()=>{}});
bare.update('workbook',3,5);eq(flat(bare.panel).filter(x=>x.attrs.class==='coverage-count coverage-count-reference').length,0);
const picked=[];
const compact=createWorkbookGrid({E,manifest,compact:true,onPage:p=>picked.push(p)});
const compactNodes=()=>flat(compact.panel);
const tiles=()=>compactNodes().filter(e=>e.attrs.class?.startsWith('coverage-page'));
const nav=()=>compactNodes().find(e=>e.attrs.class==='page-range-footer').kids;
const rangeLabel=()=>compactNodes().find(e=>e.attrs.class==='page-range-status').textContent;
const visible=()=>tiles().filter(e=>!e.hidden).map(e=>Number(e.kids[0].textContent));
compact.update('workbook',2,26);
eq(compact.panel.kids[0].textContent,'Все страницы · 1–64');
eq(rangeLabel(),'Показаны страницы 17–32 из 64');
eq(nav().map(e=>e.textContent),['Следующие страницы: 33–48 →','← Предыдущие страницы: 1–16']);
eq(visible(),Array.from({length:16},(_,i)=>i+17));
nav()[0].attrs.onclick();
eq(visible(),Array.from({length:16},(_,i)=>i+33));
eq(tiles()[32].focused,true);eq(tiles()[32].attrs.tabindex,'0');eq(tiles()[25].attrs['aria-current'],'page');eq(picked,[]);
nav()[0].attrs.onclick();
eq(nav()[0].hidden,true);eq(rangeLabel(),'Показаны страницы 49–64 из 64');
eq(tiles()[48].focused,true);eq(tiles()[63].hidden,false);eq(picked,[]);
nav()[1].attrs.onclick();nav()[1].attrs.onclick();nav()[1].attrs.onclick();
eq(nav()[1].hidden,true);eq(rangeLabel(),'Показаны страницы 1–16 из 64');
eq(tiles()[0].focused,true);tiles()[0].handlers.click();eq(picked,[1]);
const textbook=createWorkbookGrid({E,compact:true,book:'textbook',pageLimits:{1:112,2:96,3:80},onPage:()=>{}});
textbook.update('textbook',1,112);
eq(textbook.panel.kids[0].textContent,'Все страницы · 1–112');
eq(flat(textbook.panel).find(e=>e.attrs.class==='page-range-status').textContent,'Показаны страницы 97–112 из 112');
textbook.update('textbook',2,93);eq(textbook.panel.kids[0].textContent,'Все страницы · 1–96');
textbook.update('textbook',3,2);eq(textbook.panel.kids[0].textContent,'Все страницы · 1–80');
console.log(n+' проверок сетки рабочей тетради прошли');
