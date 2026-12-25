const byId=id=>document.getElementById(id);
const pagesNav=byId('moro-pages'),host=byId('moro-leaf'),status=byId('moro-reader-status');
const taskMode=byId('moro-task-mode'),solutionMode=byId('moro-solution-mode');
let dataset,selected=null,mode=new URLSearchParams(location.search).get('mode')==='solutions'?'solutions':'tasks';
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
function validate(d){
 if(d?.schema!==1||d.series!=='moro'||d.grade!==3||d.part!==1||d.readiness!=='partial-reference'||!Array.isArray(d.pages)||!d.pages.length)throw Error('catalog');
 const ids=new Set(),nums=new Set();for(const p of d.pages){if(!Number.isInteger(p.page)||p.page<1||p.id!==`reference-${p.page}`||p.readiness!=='partial-reference'||nums.has(p.page)||!Array.isArray(p.groups)||!p.groups.length)throw Error('page');nums.add(p.page);for(const g of p.groups){if(typeof g.id!=='string'||ids.has(g.id)||typeof g.label!=='string'||!Array.isArray(g.items)||!g.items.length)throw Error('group');ids.add(g.id);for(const i of g.items){if(typeof i.id!=='string'||ids.has(i.id)||!(i.prompt===null||typeof i.prompt==='string')||typeof i.solutionHtml!=='string')throw Error('item');ids.add(i.id);}}}return d;
}
function safeSolution(markup){
 const t=document.createElement('template');t.innerHTML=markup;
 const allowed=new Set(['ARTICLE','DIV','H4','P','SPAN','UL','LI','STRONG','B','EM','BR']);
 for(const a of t.content.querySelectorAll('*')){if(!allowed.has(a.tagName))throw Error('solution element');for(const attr of a.attributes){if(!['class','role','aria-label','style'].includes(attr.name))throw Error('solution attribute');if(attr.name==='style'&&!/^--n:[1-4]$/.test(attr.value))throw Error('solution style');}}
 if(t.content.children.length!==1||!t.content.firstElementChild.matches('article.card.calc'))throw Error('solution wrapper');return t.content;
}
function pageFromHash(){const m=location.hash.match(/^#reference-(\d+)$/);const p=m?Number(m[1]):null;return dataset.pages.find(x=>x.page===p)||dataset.pages[0];}
function render({scroll=false}={}){
 const p=selected;if(!p)return;
 for(const link of pagesNav.querySelectorAll('a')){if(link.getAttribute('href')===`#${p.id}`)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');}
 taskMode.setAttribute('aria-pressed',mode==='tasks'?'true':'false');solutionMode.setAttribute('aria-pressed',mode==='solutions'?'true':'false');
 status.textContent=`Страница ${p.page} · ${mode==='tasks'?'задания':'решения'} · частичный лист`;
 const leaf=el('article','moro-virtual-leaf');leaf.id=p.id;leaf.dataset.readiness=p.readiness;leaf.tabIndex=-1;
 const top=el('header','leaf-top');top.append(el('div','leaf-kicker','МАТЕМАТИКА · 3 КЛАСС · ЧАСТЬ 1'),el('h3','leaf-page-title',`Страница ${p.page}`),el('p','leaf-partial','Справочный лист · представлены отдельные задания'));leaf.append(top);
 if(p.note)leaf.append(el('p','leaf-note',p.note));
 for(const g of p.groups){const block=el('section','leaf-group');block.setAttribute('aria-labelledby',g.id+'-heading');const title=el('h4','leaf-group-title',g.label);title.id=g.id+'-heading';block.append(title);
  if(mode==='tasks'){
   if(g.instruction)block.append(el('p','leaf-instruction',g.instruction));
   const prompts=g.promptList||g.items.map(i=>i.prompt).filter(Boolean);
   if(prompts.length){const box=el('div','leaf-task-grid');for(const text of prompts)box.append(el('div','leaf-expression',text));block.append(box);}else if(!g.instruction){block.append(el('p','leaf-instruction','Сверь условие в своём учебнике.'))}
  }else{const grid=el('div','grid leaf-answer-grid');for(const item of g.items)grid.append(safeSolution(item.solutionHtml));block.append(grid)}leaf.append(block);
 }
 const foot=el('footer','leaf-footer');foot.append(el('span','leaf-foot-note','Не полный оригинал страницы'),el('span','leaf-number',String(p.page)));leaf.append(foot);host.replaceChildren(leaf);
 if(scroll){taskMode.parentElement.scrollIntoView({block:'start',behavior:'auto'});}
}
function setMode(m){mode=m;render();}
async function start(){try{const url=new URL('./moro-reference-data.json',import.meta.url);const r=await fetch(url,{cache:'no-cache'});if(!r.ok)throw Error('fetch');dataset=validate(await r.json());
 for(const p of dataset.pages){const link=el('a','leaf-page-button',String(p.page));link.href='#'+p.id;link.setAttribute('aria-label',`Страница ${p.page}, частичный лист`);link.addEventListener('click',e=>{e.preventDefault();selected=p;history.replaceState(null,'','#'+p.id);render();});pagesNav.append(link);}
 selected=pageFromHash();taskMode.addEventListener('click',()=>setMode('tasks'));solutionMode.addEventListener('click',()=>setMode('solutions'));window.addEventListener('hashchange',()=>{selected=pageFromHash();render({scroll:true});});render({scroll:/^#reference-\d+$/.test(location.hash)});
 }catch(err){console.error('Moro reference reader:',err);host.replaceChildren(el('p','leaf-error','Не удалось загрузить справочные листы. Попробуй обновить страницу.'));status.textContent='Материал не загружен';}}
start();
