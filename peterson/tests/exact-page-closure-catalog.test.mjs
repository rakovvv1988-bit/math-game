
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';

test('certified leaves verify independently through catalog; p26 stays unmarked and lessons preserve their grading',async()=>{
 const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
 const index=await read('registry/engine-index.json'),proof=await read('registry/EXACT_PAGE_CLOSURE_PUBLIC.json');
 const exact=index.books.workbook[2].filter(x=>[9,14,17,18,19,22,23,24,25].includes(x.page)),star=exact.find(x=>x.page===24&&x.exercise==='1.4*');
 const paper=exact.find(x=>x.page===23&&x.exercise==='6*'),quotient=exact.find(x=>x.page===23&&x.exercise==='4а');
 const cards=Object.fromEntries(await Promise.all(exact.map(async e=>[e.path,await read(e.path)])));
 class N {
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={};}
  append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c} setAttribute(k,v){this.attrs[k]=v;if(k==='value')this.value=v}
  addEventListener(k,f){this.handlers[k]=f} removeAttribute(k){delete this.attrs[k]} hasAttribute(k){return Object.hasOwn(this.attrs,k)}
  checkValidity(){return true} focus(){this.focused=true}
  set textContent(x){this.children=[String(x)]}
  get textContent(){return this.children.map(x=>typeof x==='string'?x:x.textContent).join(' ')}
 }
 let root=new N('main');
 globalThis.Node=N;
 globalThis.document={body:{dataset:{view:'index'}},getElementById:()=>root,createElement:n=>new N(n),createElementNS:(_,n)=>new N(n),addEventListener(){}};
 globalThis.window={addEventListener(){}};
 Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});
 Object.defineProperty(globalThis,'crypto',{value:webcrypto,configurable:true});
 globalThis.location=new URL('https://example.test/math-game/peterson/index.html?book=workbook&part=2&page=24');
 globalThis.history={replaceState(_a,_b,rel){globalThis.location=new URL(rel,location.href);}};
 globalThis.localStorage={getItem:()=>null,setItem(){}};
 let unblock;
 const blocked=new Promise(resolve=>{unblock=resolve});
 const requests=[];
 globalThis.fetch=async p=>{
  const u=new URL(p);assert.equal(u.origin,'https://example.test');
  const rel=u.pathname.replace('/math-game/peterson/','');requests.push(rel);
  if(cards[rel]?.page===24)await blocked;
  return {ok:true,json:async()=>rel==='registry/engine-index.json'?index:rel==='registry/EXACT_PAGE_CLOSURE_PUBLIC.json'?proof:cards[rel]??null};
 };
 const find=(match,n=root)=>n.children.flatMap(x=>x instanceof N?(match(x)?[x]:[]).concat(find(match,x)):[]);
 const wait=async f=>{for(let i=0;i<80;i++){if(f())return;await new Promise(r=>setTimeout(r,5));}assert.fail('Catalog state did not update')};
 const page=n=>find(x=>x.tag==='button'&&x.attrs['aria-label']?.startsWith('Страница '+n+';'))[0];
 const badge=()=>find(x=>x.className==='closure-badge')[0];
 await import('../components/app.mjs?closure-catalog-fixture');
 await wait(()=>requests.filter(p=>p.startsWith('data/workbook/part-2/')).length===6);
 assert.equal(badge(),undefined);assert.match(root.textContent,/Полнота страницы не сверена/);
 page(25).handlers.click();await wait(badge);
 assert.equal(location.searchParams.get('page'),'25');
 assert.match(root.textContent,/Здесь заканчивается № 2, начатый на стр\. 24/);
 unblock();await new Promise(r=>setTimeout(r,20));
 assert.match(root.textContent,/Здесь заканчивается № 2, начатый на стр\. 24/);
 page(26).handlers.click();assert.equal(badge(),undefined);assert.match(root.textContent,/Полнота страницы не сверена/);
 assert.equal(requests.filter(p=>p.startsWith('data/workbook/part-2/')).length,13);
 page(24).handlers.click();await wait(badge);assert.equal(badge().textContent,'Все задания на этой странице сверены');
 assert.match(root.textContent,/№ 2 продолжается на стр\. 25/);
 assert.equal(requests.filter(p=>p==='registry/EXACT_PAGE_CLOSURE_PUBLIC.json').length,1);
 assert.ok(!requests.some(p=>p==='registry/EXACT_PAGE_CLOSURE_EVIDENCE.json'));
 const cardLink=card=>find(x=>x.tag==='a'&&x.attrs.href?.includes(card.id))[0]?.attrs.href;
 const starHref=cardLink(star);
 page(17).handlers.click();await wait(badge);
 assert.equal(location.searchParams.get('page'),'17');
 assert.match(root.textContent,/стр\. 17\. Озвучка/);
 assert.doesNotMatch(root.textContent,/продолжается|заканчивается|стр\. (24|25)/);
 page(23).handlers.click();await wait(badge);
 assert.equal(location.searchParams.get('page'),'23');
 assert.match(root.textContent,/стр\. 23\. Письменные решения и ответ на № 6\* сверяются по образцу, без автоматической оценки/);
 assert.doesNotMatch(root.textContent,/продолжается|заканчивается|стр\. (24|25)/);
 const paperHref=cardLink(paper),quotientHref=cardLink(quotient);
 assert.equal(new URL(paperHref,location.href).searchParams.has('mode'),false);
 assert.equal(requests.filter(p=>p.startsWith('data/workbook/part-2/')).length,24);
 page(9).handlers.click();await wait(badge);
 assert.equal(location.searchParams.get('page'),'9');
 assert.match(root.textContent,/Исходные рисунки № 6\* смотри в своей тетради/);
 assert.doesNotMatch(root.textContent,/продолжается|заканчивается|стр\. (24|25)/);
 const vennHref=cardLink(exact.find(e=>e.page===9&&e.exercise==='6*'));
 assert.ok(vennHref.includes('peterson-workbook-2-009-6-star'));
 page(19).handlers.click();await wait(badge);
 assert.equal(location.searchParams.get('page'),'19');
 assert.match(root.textContent,/оба деления уголком и обе проверки умножением/);
 assert.doesNotMatch(root.textContent,/продолжается|заканчивается|стр\. (24|25)/);
 assert.equal(requests.filter(p=>p.startsWith('data/workbook/part-2/')).length,33);
 page(18).handlers.click();await wait(badge);
 assert.match(root.textContent,/Рисунок смотри в своей тетради/);
 assert.match(root.textContent,/страницу учебника и озвучку эта отметка не подтверждает/i);
 const compare18Href=cardLink(exact.find(e=>e.page===18&&e.exercise==='1б'));
 page(22).handlers.click();await wait(badge);
 assert.match(root.textContent,/сверка вывода с учебником не оцениваются автоматически/);
 assert.match(root.textContent,/страницу учебника и озвучку эта отметка не подтверждает/i);
 const compare22Href=cardLink(exact.find(e=>e.page===22&&e.exercise==='2б'));
 assert.equal(requests.filter(p=>p.startsWith('data/workbook/part-2/')).length,41);
 page(14).handlers.click();await wait(badge);
 assert.match(root.textContent,/№ 2 продолжается на стр\. 15/);
 assert.match(root.textContent,/№ 1\.4\* сверяются самостоятельно/);
 assert.equal(requests.filter(p=>p.startsWith('data/workbook/part-2/')).length,47);
 const p14OpenHref=cardLink(exact.find(e=>e.page===14&&e.exercise==='1.4*'));
 assert.ok(p14OpenHref.includes('peterson-workbook-2-014-1-4-star'));
 page(26).handlers.click();assert.equal(badge(),undefined);
 const startLesson=href=>{root=new N('main');document.body.dataset.view='lesson';globalThis.location=new URL(href,location.href)};
 startLesson(starHref);
 await import('../components/app.mjs?closure-star-fixture');
 await wait(()=>find(x=>x.tag==='svg').length);
 assert.equal(find(x=>x.tag==='circle').length,6);
 assert.match(root.textContent,/Посчитай отрезки.*Введи количество/);
 assert.doesNotMatch(root.textContent,/= 15/);
 const form=find(x=>x.tag==='form')[0];find(x=>x.tag==='input',form)[0].value='15';form.handlers.submit({preventDefault(){}});
 assert.match(root.textContent,/Верно!/);
 startLesson(paperHref);
 await import('../components/app.mjs?closure-paper-fixture');
 await wait(()=>find(x=>x.tag==='textarea').length);
 const paperForm=find(x=>x.tag==='form')[0],paperFields=find(x=>x.tag==='textarea',paperForm);
 assert.equal(paperFields.length,1);
 assert.equal(find(x=>x.tag==='input',paperForm).length,0);
 paperFields[0].value='Кролик легче всех, лось тяжелее всех';
 paperForm.handlers.submit({preventDefault(){}});
 assert.match(root.textContent,/Ответ записан без автоматической оценки/);
 assert.doesNotMatch(root.textContent,/Верно!/);
 const notebook=find(x=>x.tag==='button'&&x.textContent==='Показать в тетради')[0];
 notebook.handlers.click();
 assert.match(root.textContent,/кролик самый лёгкий, лось самый тяжёлый/);
 startLesson(quotientHref);
 await import('../components/app.mjs?closure-quotient-fixture');
 await wait(()=>find(x=>x.tag==='form').length);
 const numericForm=find(x=>x.tag==='form')[0],numericFields=find(x=>x.tag==='input',numericForm);
 assert.equal(numericFields.length,1);
 numericFields[0].value='20700';
 numericForm.handlers.submit({preventDefault(){}});
 assert.match(root.textContent,/Верно!/);

 startLesson(vennHref);
 await import('../components/app.mjs?closure-venn-fixture');
 await wait(()=>find(x=>x.tag==='textarea').length);
 const vennForm=find(x=>x.tag==='form')[0],vennFields=find(x=>x.tag==='textarea',vennForm);
 assert.equal(vennFields.length,1);
 assert.equal(find(x=>x.tag==='input',vennForm).length,0);
 assert.match(root.textContent,/Онлайн показана таблица, не рисунок из книги/);
 vennFields[0].value='Пересечение и объединение областей';
 vennForm.handlers.submit({preventDefault(){}});
 assert.match(root.textContent,/Ответ записан без автоматической оценки/);
 assert.doesNotMatch(root.textContent,/Верно!/);

 startLesson(p14OpenHref);
 await import('../components/app.mjs?closure-p14-open-fixture');
 await wait(()=>find(x=>x.tag==='textarea').length);
 const p14Form=find(x=>x.tag==='form')[0],p14Fields=find(x=>x.tag==='textarea',p14Form);
 assert.equal(p14Fields.length,1);assert.equal(find(x=>x.tag==='input',p14Form).length,0);
 p14Fields[0].value='x = 0; решений нет; любое x';p14Form.handlers.submit({preventDefault(){}});
 assert.match(root.textContent,/Ответ записан без автоматической оценки/);
 assert.doesNotMatch(root.textContent,/Верно!/);
 find(x=>x.tag==='button'&&x.textContent==='Показать в тетради')[0].handlers.click();
 assert.match(root.textContent,/x : 12 = 0 → x = 0[\s\S]*0 : x = 5 → решений нет[\s\S]*x \+ 0 = x → любое x/);

 for(const [href,answer,source] of [[compare18Href,'230',/№1 на с\. 21/],[compare22Href,'530',/с\. 25 отдельного учебника/]]){
  startLesson(href);
  await import('../components/app.mjs?closure-textbook-boundary='+answer);
  await wait(()=>find(x=>x.tag==='form').length);
  assert.match(root.textContent,source);
  assert.match(root.textContent,/Карточка не воспроизводит страницу учебника/);
  const exactForm=find(x=>x.tag==='form')[0];
  assert.equal(find(x=>x.tag==='input',exactForm).length,1);
  assert.equal(find(x=>x.tag==='textarea',exactForm).length,0);
  find(x=>x.tag==='input',exactForm)[0].value=answer;
  exactForm.handlers.submit({preventDefault(){}});
  assert.match(root.textContent,/Верно!/);
  assert.ok(!requests.some(p=>p.startsWith('data/textbook/')));
 }

 // Reopen the real catalog route with a stale manual card and the otherwise valid proof.
 const bad=structuredClone(cards[paper.path]);bad.answer.criteria=[];
 cards[paper.path]=bad;
 const priorCalls=requests.filter(p=>p.startsWith('data/workbook/part-2/')).length;
 root=new N('main');document.body.dataset.view='index';globalThis.location=new URL('index.html?book=workbook&part=2&page=23',location.href);
 await import('../components/app.mjs?closure-stale-paper-fixture');
 await wait(()=>requests.filter(p=>p.startsWith('data/workbook/part-2/')).length===priorCalls+5);
 await new Promise(r=>setTimeout(r,20));
 assert.equal(badge(),undefined);assert.match(root.textContent,/Полнота страницы не сверена/);
 page(17).handlers.click();await wait(badge);
 assert.match(root.textContent,/стр\. 17\. Озвучка/);
 page(26).handlers.click();assert.equal(badge(),undefined);
});
