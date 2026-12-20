
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));

test('explicit workbook navigation lands on exact p26 exercises, with old demo link still working directly',async()=>{
 const id='peterson-workbook-2-026-1';
 const loaded=await read('registry/engine-index.json'),rows=loaded.books.workbook[2].filter(x=>x.page===26),row=rows.find(x=>x.id===id);
 assert.ok(row);
 const reference=await read('registry/REFERENCE_INDEX_2025.json'),refRows=reference.books.workbook[2].filter(x=>x.page===27);
 assert.ok(refRows.length);
 const bodies={'registry/engine-index.json':{books:{workbook:{2:rows}}},'registry/REFERENCE_INDEX_2025.json':{version:1,books:{workbook:{2:refRows}}},[row.path]:await read(row.path)};
 const actions=[];
 class N{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={};}
  append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c} setAttribute(k,v){this.attrs[k]=v;if(k==='value')this.value=v}
  addEventListener(k,f){this.handlers[k]=f} removeAttribute(k){delete this.attrs[k]} hasAttribute(k){return Object.hasOwn(this.attrs,k)}
  checkValidity(){return this.valid!==false}
  setCustomValidity(message){this.validationMessage=message}
  focus(options){actions.push({kind:'focus',node:this,options});}
  scrollIntoView(options){actions.push({kind:'scroll',node:this,options});}
  set textContent(x){this.children=[String(x)]}
  get textContent(){return this.children.map(x=>typeof x==='string'?x:x.textContent).join(' ')}
 }
 let root,count=0;
 globalThis.Node=N;globalThis.window={addEventListener(){}};
 globalThis.document={body:{dataset:{}},getElementById:()=>root,createElement:n=>new N(n),addEventListener(){}};
 Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});
 globalThis.localStorage={getItem:()=>null,setItem(){}};
 globalThis.history={replaceState(_a,_b,rel){globalThis.location=new URL(rel,location.href);}};
 globalThis.fetch=async p=>{
  const u=new URL(p);assert.equal(u.origin,'https://example.test');
  const rel=u.pathname.replace('/math-game/peterson/','');return {ok:bodies[rel]!=null,json:async()=>bodies[rel]};
 };
 const find=(match,n=root)=>n.children.flatMap(x=>x instanceof N?(match(x)?[x]:[]).concat(find(match,x)):[]);
 const byId=id=>find(x=>x.attrs.id===id)[0];
 const tile=n=>find(x=>x.tag==='button'&&x.attrs['aria-label']?.startsWith('Страница '+n+';'))[0];
 const names=n=>find(x=>x.attrs.name===n)[0];
 const route=id=>find(x=>x.tag==='a'&&x.attrs.href?.includes('id='+id))[0];
 const wait=async f=>{for(let i=0;i<60;i++){if(f())return;await new Promise(r=>setTimeout(r,5));}assert.fail('Catalog state did not update')};
 async function mount(view,url){
  root=new N('main');document.body.dataset.view=view;globalThis.location=new URL(url,'https://example.test/math-game/peterson/');
  await import('../components/app.mjs?actual-p26-catalog-fix='+ ++count);
 }
 await mount('index','index.html?book=workbook&part=2&page=26');await wait(()=>route(id));
 assert.equal(actions.length,0);
 const out=byId('peterson-selected-exercises'),title=byId(out.attrs['aria-labelledby']),pageInput=names('page'),part=names('Часть'),book=names('Пособие');
 assert.equal(title.attrs.tabindex,'-1');assert.equal(out.attrs.role,'region');
 assert.equal(title.textContent,'Рабочая тетрадь, часть 2 · страница 26');
 assert.equal(route(id).attrs.href,'lesson.html?id='+id);
 assert.match(route(id).textContent,/Сверено/);
 assert.doesNotMatch(root.textContent,/Попробуй тренажёр|Открыть пример/);assert.equal(route('demo-pencils'),undefined);
 pageInput.value='27';pageInput.handlers.input();assert.equal(actions.length,0);
 assert.equal(pageInput.handlers.change,undefined);
 assert.equal(location.searchParams.get('page'),'26');
 const form=find(x=>x.tag==='form')[0],error=byId('peterson-page-error');
 assert.equal(pageInput.attrs.max,'64');
 assert.equal(form.attrs.novalidate,'');
 for(const bad of ['0','65','2.5','']){
  pageInput.value=bad;pageInput.handlers.input();
  form.handlers.submit({preventDefault(){}});
  assert.equal(error.textContent,'Введи целый номер страницы от 1 до 64.');
  assert.equal(pageInput.attrs['aria-invalid'],'true');
  assert.equal(location.searchParams.get('page'),'26');
  assert.equal(title.textContent,'Рабочая тетрадь, часть 2 · страница 26');
  assert.equal(actions.length,0);
 }
 pageInput.value='27';pageInput.handlers.input();assert.equal(error.textContent,'');
 pageInput.valid=false;form.handlers.submit({preventDefault(){}});assert.equal(actions.length,0);
 pageInput.valid=true;form.handlers.submit({preventDefault(){}});
 assert.deepEqual(actions.map(a=>[a.kind,a.node===title]),[['focus',true],['scroll',true]]);
 assert.equal(actions[1].options.block,'start');assert.equal(location.searchParams.get('page'),'27');
 assert.equal(route(refRows[0].id),undefined);
 const fy=year=>find(x=>x.tag==='button'&&x.textContent===year)[0];
 assert.equal(fy('Сверенные').attrs['aria-pressed'],'true');
 assert.match(out.textContent,/Посмотреть задания для сверки/);
 find(x=>x.className==='button catalog-year-jump')[0].handlers.click();
 assert.equal(location.searchParams.get('year'),'2025');assert.equal(location.searchParams.get('page'),'27');
 assert.equal(fy('Для сверки').attrs['aria-pressed'],'true');
 assert.match(root.textContent,/Сверь условие со своим экземпляром/);
 assert.equal(route(refRows[0].id).attrs.href,'lesson.html?mode=reference-2025&id='+refRows[0].id);
 assert.match(route(refRows[0].id).textContent,/Сверь условие/);
 fy('Сверенные').handlers.click();assert.equal(route(refRows[0].id),undefined);
 actions.length=0;
 part.value='1';part.handlers.change();book.value='textbook';book.handlers.change();assert.equal(actions.length,0);
 book.value='workbook';book.handlers.change();part.value='2';part.handlers.change();assert.equal(actions.length,0);
 let arrow=false;tile(25).handlers.keydown({key:'ArrowRight',preventDefault(){arrow=true}});
 assert.equal(arrow,true);assert.equal(actions[0].node,tile(26));assert.equal(actions.some(a=>a.node===title),false);
 actions.length=0;let enterPrevented=false;
 tile(26).handlers.keydown({key:'Enter',preventDefault(){enterPrevented=true}});
 assert.equal(enterPrevented,false);tile(26).handlers.click(); // native button activation dispatches click
 assert.deepEqual(actions.map(a=>[a.kind,a.node===title]),[['focus',true],['scroll',true]]);
 assert.equal(find(x=>x.className==='exercise-status exercise-status-exact').length,rows.length);
 const step=find(x=>x.tag==='button'&&x.attrs['aria-label']?.startsWith('Вперёд:'))[0];
 actions.length=0;step.handlers.click();assert.equal(actions.length,0);assert.equal(location.searchParams.get('page'),'27');
 actions.length=0;tile(26).handlers.click();
 const href=route(id).attrs.href;
 await mount('lesson',href);await wait(()=>find(x=>x.tag==='form').length);
 assert.match(root.textContent,/Деление с остатком/);assert.doesNotMatch(root.textContent,/В четырёх коробках|Образец интерфейса/);
 const taskForm=find(x=>x.tag==='form')[0],fields=find(x=>x.tag==='input',taskForm);
 assert.equal(fields.length,2);fields[0].value='62';fields[1].value='4';
 taskForm.handlers.submit({preventDefault(){}});assert.match(root.textContent,/Верно!/);
 await mount('lesson','lesson.html?id=demo-pencils');await wait(()=>find(x=>x.tag==='form').length);
 assert.match(root.textContent,/Авторский пример/);assert.match(root.textContent,/Образец интерфейса/);
 actions.length=0;
 const old='index.html?visit=old&book=workbook&part=2&page=314#memo';
 await mount('index',old);await wait(()=>byId('peterson-page-number'));
 assert.equal(location.pathname+location.search+location.hash,'/math-game/peterson/'+old);
 assert.equal(byId('peterson-page-number').attrs.max,'64');
 assert.match(root.textContent,/номер пришёл из старой ссылки/);
 assert.equal(actions.length,0);
 const oldPrev=find(x=>x.tag==='button'&&x.attrs['aria-label']==='Назад: страница 64')[0];
 oldPrev.handlers.click();assert.equal(location.searchParams.get('page'),'64');
 await mount('index','index.html?book=workbook&part=2&page=26');await wait(()=>byId('peterson-page-number'));
 const workbookInput=byId('peterson-page-number');
 workbookInput.value='64';find(x=>x.tag==='form')[0].handlers.submit({preventDefault(){}});
 assert.equal(location.searchParams.get('page'),'64');
 await mount('index','index.html?book=textbook&part=1&page=80');await wait(()=>byId('peterson-page-number'));
 const textbookInput=byId('peterson-page-number');assert.equal(textbookInput.attrs.max,'112');
 textbookInput.value='112';find(x=>x.tag==='form')[0].handlers.submit({preventDefault(){}});
 assert.equal(location.searchParams.get('page'),'112');
 textbookInput.value='113';find(x=>x.tag==='form')[0].handlers.submit({preventDefault(){}});
 assert.equal(location.searchParams.get('page'),'112');
 assert.match(byId('peterson-page-error').textContent,/от 1 до 112/);
});
