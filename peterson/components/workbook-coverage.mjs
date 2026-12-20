export const WORKBOOK_PAGES=64;
export const WORKBOOK_PARTS=[1,2,3];
const validIndexEntry=(entry,part)=>entry&&Number.isInteger(entry.page)&&entry.page>=1&&entry.page<=WORKBOOK_PAGES&&typeof entry.id==='string'&&new RegExp('^peterson-workbook-'+part+'-[a-z0-9-]+$').test(entry.id)&&typeof entry.path==='string'&&new RegExp('^data/workbook/part-'+part+'/[a-z0-9._-]+\\.json$').test(entry.path)&&!entry.path.includes('..');
export function workbookCoverage(manifest){
 const out={};
 for(const part of WORKBOOK_PARTS){
  const entries=manifest?.books?.workbook?.[part],counts=new Array(WORKBOOK_PAGES+1).fill(0),unique=new Set();
  for(const entry of(Array.isArray(entries)?entries:[])){
   if(!validIndexEntry(entry,part)||unique.has(entry.id))continue;
   unique.add(entry.id);counts[entry.page]++;
  }
  out[part]={cards:unique.size,coveredPages:counts.filter(n=>n>0).length,counts};
 }
 return out;
}
export function pageMove(page,key){
 const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1,PageUp:-8,PageDown:8};
 if(key==='Home')return 1;if(key==='End')return WORKBOOK_PAGES;
 return Object.hasOwn(delta,key)?Math.max(1,Math.min(WORKBOOK_PAGES,page+delta[key])):null;
}
export function createWorkbookGrid({E,manifest,onPage}){
 const coverage=workbookCoverage(manifest);
 const label=E('strong',{},'Страницы рабочей тетради');
 const counts=E('div',{class:'coverage-counts','aria-label':'Покрытие по частям'});
 for(const part of WORKBOOK_PARTS){
  const v=coverage[part];
  counts.append(E('span',{class:'coverage-count'},'Часть '+part+': '+v.cards+' карт. · '+v.coveredPages+'/'+WORKBOOK_PAGES+' стр.'));
 }
 const marks=E('p',{class:'muted coverage-legend'},'✓ Есть проверенные карточки · — Пока нет проверенных карточек. ✓ не означает, что решены все задания на странице.');
 const active=E('p',{class:'coverage-current','aria-live':'polite'}),selectedLink=E('a',{href:'#peterson-selected-exercises'},'Смотреть задания выбранной страницы');
 const grid=E('div',{class:'coverage-grid',role:'group','aria-label':'Выбор страницы, от 1 до 64'});
 const panel=E('details',{class:'panel coverage-panel',open:''},E('summary',{},label),counts,marks,active,grid,selectedLink);
 let buttons=[],renderedPart,selectedPage;
 const shortCount=n=>n%10===1&&n%100!==11?n+' проверенная карточка':n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?n+' проверенные карточки':n+' проверенных карточек';
 function focus(page){for(let i=0;i<buttons.length;i++)buttons[i].setAttribute('tabindex',i+1===page?'0':'-1');buttons[page-1]?.focus()}
 function draw(part){
  renderedPart=part;buttons=Array.from({length:WORKBOOK_PAGES},(_,i)=>{
   const page=i+1,c=coverage[part].counts[page],mark=c?'✓':'—';
   const node=E('button',{type:'button',class:'coverage-page'+(c?' coverage-ready':''),'aria-label':'Страница '+page+'; '+(c?shortCount(c):'пока нет проверенных карточек'),tabindex:'-1'},E('span',{},page),E('span',{class:'coverage-mark','aria-hidden':'true'},mark));
   node.addEventListener('keydown',e=>{const target=pageMove(page,e.key);if(target!==null){e.preventDefault();focus(target)}});
   node.addEventListener('click',()=>onPage(page));return node;
  });
  grid.replaceChildren(...buttons);
 }
 return {panel,update(mode,part,page){
  panel.hidden=mode!=='workbook';if(panel.hidden)return;
  selectedPage=page;if(renderedPart!==part)draw(part);
  for(let i=0;i<buttons.length;i++){
   const sel=i+1===selectedPage,n=buttons[i];
   if(sel)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current');
   n.setAttribute('tabindex',sel||selectedPage>WORKBOOK_PAGES&&i===0?'0':'-1');
  }
  let c=coverage[part].counts[page]??0;
  active.textContent='Часть '+part+' · стр. '+page+(page>WORKBOOK_PAGES?' · выбрана через поле страницы':c?' · '+shortCount(c):' · пока нет проверенных карточек.');
 }};
}
