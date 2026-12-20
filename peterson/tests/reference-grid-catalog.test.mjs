
import test from 'node:test';
import assert from 'node:assert/strict';

test('catalog grid discovers reference-only pages across all parts with the original links',async()=>{
 class NodeFixture {
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={};}
  append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c} setAttribute(k,v){this.attrs[k]=v;if(k==='value')this.value=v;}
  addEventListener(k,f){this.handlers[k]=f} removeAttribute(k){delete this.attrs[k]} hasAttribute(k){return Object.hasOwn(this.attrs,k)}
  checkValidity(){return true} focus(){this.focused=true}
  set textContent(x){this.children=[String(x)]}
  get textContent(){return this.children.map(x=>typeof x==='string'?x:x.textContent).join(' ')}
 }
 const root=new NodeFixture('main');
 globalThis.Node=NodeFixture;
 globalThis.document={body:{dataset:{view:'index'}},getElementById:()=>root,createElement:n=>new NodeFixture(n),addEventListener(){}};
 globalThis.window={addEventListener(){}};
 Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});
 globalThis.location=new URL('https://example.test/math-game/peterson/index.html?book=workbook&part=1&page=6');
 globalThis.history={replaceState(_a,_b,rel){globalThis.location=new URL(rel,location.href);}};
 globalThis.localStorage={getItem:()=>null,setItem(){}};
 const id='peterson-workbook-1-006-synthetic',partPath='data/workbook/part-1/'+id+'.json';
 const exact={id,page:6,exercise:'1',path:partPath};
 const ref=(part,page)=>{
  const id='peterson-ref2025-workbook-'+part+'-synthetic';
  return {id,page,exercise:'1',path:'data/reference-2025/workbook/part-'+part+'/'+id+'.json',reference_status:'independently_verified'};
 };
 const refs=[ref(1,8),ref(2,27),ref(3,5)];
 const both={...ref(1,6),id:'peterson-ref2025-workbook-1-006-synthetic',path:'data/reference-2025/workbook/part-1/peterson-ref2025-workbook-1-006-synthetic.json'};
 const payloads={
  'engine-index.json':{books:{workbook:{1:[exact]}}},
  'REFERENCE_INDEX_2025.json':{version:1,books:{workbook:{1:[refs[0],both],2:[refs[1]],3:[refs[2]]}}},
 };
 payloads['WORKBOOK_LOCATOR_INDEX.json']={book:'workbook',parts:[
  {part:1,page_labels:{6:[['1','1-2-1']],8:[['1','1-4-1'],['2','1-4-2']]}},
  {part:2,page_labels:{27:[['1','2-14-1'],['2','2-14-2']]}},
  {part:3,page_labels:{5:[['1','3-2-1'],['2','3-2-2']]}}
 ]};
 payloads['WORKBOOK_EXPLICIT_HOLDS.json']={version:1,parts:{1:{8:[['1б','variant_conflict']]}}};
 const requests=[];
 globalThis.fetch=async p=>{
  const u=new URL(p);
  assert.equal(u.origin,'https://example.test');requests.push(u.pathname);
  return {ok:true,json:async()=>payloads[u.pathname.split('/').pop()]??null};
 };
 await import('../components/app.mjs?reference-grid-fixture');
 await new Promise(resolve=>setTimeout(resolve,0));
 const find=(match,n=root)=>n.children.flatMap(x=>x instanceof NodeFixture?(match(x)?[x]:[]).concat(find(match,x)):[]);
 const link=id=>find(x=>x.tag==='a'&&x.attrs.href?.includes('id='+id))[0];
 const page=n=>find(x=>x.tag==='button'&&x.attrs['aria-label']?.startsWith('Страница '+n+';'))[0];
 const select=name=>find(x=>x.tag==='select'&&x.attrs.name===name)[0];
 assert.equal(link(id)?.attrs.href,'lesson.html?id='+id,root.textContent.slice(0,500));
 assert.equal(link(both.id),undefined);
 assert.match(root.textContent,/Карточки 2026: 1/);
 assert.match(root.textContent,/Полнота страницы не сверена/);
 const year=y=>find(x=>x.tag==='button'&&x.textContent===(y===2025?'Для сверки':'Сверенные'))[0];
 year(2025).handlers.click();
 assert.equal(link(id),undefined);assert.equal(location.searchParams.get('page'),'6');
 assert.equal(link(both.id)?.attrs.href,'lesson.html?mode=reference-2025&id='+both.id);
 page(7).handlers.click();
 assert.match(root.textContent,/Открыть виртуальн/);
 for(let i=0;i<refs.length;i++){
  const part=select('Часть');part.value=String(i+1);part.handlers.change();
  const entry=refs[i],tile=page(entry.page);assert.match(tile.textContent,/Р/);assert.doesNotMatch(tile.textContent,/✓/);
  tile.handlers.click();assert.equal(page(entry.page),tile);assert.equal(tile.attrs['aria-current'],'page');
  assert.equal(location.searchParams.get('page'),String(entry.page));
  assert.equal(location.searchParams.get('mode'),null);
  assert.equal(location.searchParams.get('year'),'2025');
  assert.equal(link(entry.id)?.attrs.href,'lesson.html?mode=reference-2025&id='+entry.id);
  const added=find(x=>x.className==='worklist-available').map(x=>x.textContent);
  const missing=find(x=>x.className==='worklist-missing').map(x=>x.textContent);
  assert.deepEqual(added,['№ 1 2025: 1']);assert.deepEqual(missing,['№ 2']);
  assert.match(root.textContent,/Карточки 2026: 0 Справочные карточки 2025: 1/);
  assert.match(root.textContent,/Номера взяты из прежнего указателя и могут отличаться/);
  const known=find(x=>x.className==='worklist-holds');
  assert.equal(known.length,i===0?1:0);
  if(i===0)assert.match(known[0].textContent,/№ 1б В источниках разные варианты задания/);
 }
 const book=select('Пособие');book.value='textbook';book.handlers.change();
 assert.ok(find(x=>x.className==='panel coverage-panel')[0].hidden);
 assert.equal(link(refs[2].id),undefined);
 assert.match(root.textContent,/Для учебника нет проверенных справочных карточек 2025/);
 assert.equal(location.searchParams.get('year'),'2025');
 assert.equal(find(x=>x.className==='panel worklist-panel').length,0);
 assert.ok(requests.every(path=>path.startsWith('/math-game/peterson/registry/')));
 assert.equal(requests.filter(path=>path.endsWith('/WORKBOOK_EXPLICIT_HOLDS.json')).length,1);
 assert.ok(!requests.some(path=>path.endsWith('/WORKBOOK_COVERAGE_LEDGER.json')));
});
