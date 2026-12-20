import assert from 'node:assert/strict';
import {workbookCoverage,createWorkbookGrid,pageMove,WORKBOOK_PAGES} from '../components/workbook-coverage.mjs';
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
console.log(n+' проверок сетки рабочей тетради прошли');
