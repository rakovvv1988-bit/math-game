import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../../textbook-peterson.mjs',import.meta.url),'utf8');
test('Textbook page chooser preserves edition and exposes only plain numeric links',()=>{
 const a=source.indexOf(' const pageLink=n=>'),b=source.indexOf(' host.replaceChildren(years,parts',a);assert.ok(a>=0&&b>a);
 const e=(name,attrs={},...children)=>({name,attrs:{...attrs},children,setAttribute(k,v){this.attrs[k]=v}});
 const link=(text,url,active)=>e('a',{href:url,...(active?{'aria-current':'page'}:{})},text);
 const href=(year,part,page)=>'?year='+year+'&part='+part+'&page='+page;
 const make=new Function('e','link','href','year','part','page','max',source.slice(a,b)+'return list');
 for(const [year,part,max] of [[2022,1,112],[2024,2,112],[2024,3,80]]){
 const out=make(e,link,href,year,part,5,max),nav=out.children[1];assert.equal(nav.name,'nav');assert.equal(nav.children.length,max);
 for(const [i,x] of nav.children.entries()){assert.deepEqual(x.children,[String(i+1)]);assert.equal(x.attrs.href,href(year,part,i+1));assert.equal(x.attrs['aria-label'],'Страница '+(i+1));assert.equal(x.attrs['aria-current'],i===4?'page':undefined)}
 }
 assert.doesNotMatch(source,/study-ready-badge|study-readiness-guide|Есть сверенные задания|host\.append\(readiness,list\)/);
 assert.ok(source.includes('Материалы этой страницы пока не опубликованы.'));
 assert.ok(source.includes('host.append(list);'));assert.ok(source.includes("class:'p82-rule'"));
});
