/* Presentation only; no storage or routing writes. */
(() => {
 const primary=document.querySelector('.kb-primary');
 if(!primary||document.body.classList.contains('kb-home'))return;
 const query=()=>new URLSearchParams(location.search);
 const view=document.body.dataset.view;
 const choose=book=>{
  if(book!=='textbook'&&book!=='workbook')return;
  for(const a of primary.querySelectorAll('a[data-section],a[data-portal-section]')){
   if((a.dataset.section??a.dataset.portalSection)===book)a.setAttribute('aria-current',view==='index'?'page':'location');
   else a.removeAttribute('aria-current');
  }
  for(const link of document.querySelectorAll('a[data-study-local]')){
   const url=new URL(link.getAttribute('href'),location.href);
   url.searchParams.set('book',book);link.href=url.href;
  }
 };
 const refresh=()=>{
  const params=query(),id=params.get('id')??'';
  const byId=/^peterson-(?:ref2025-)?(textbook|workbook)-/.exec(id)?.[1];
  choose(view==='legacy'?params.get('type')??'textbook':byId??params.get('book')??'workbook');
 };
 refresh();
 document.addEventListener('change',event=>{
  if(view==='index'&&event.target?.matches('select[name="Пособие"]'))choose(event.target.value);
 });
 if(view==='legacy'){
  const types=document.getElementById('types');
  if(types)new MutationObserver(refresh).observe(types,{childList:true});
 }
 window.addEventListener('pageshow',refresh);
 // Voices is a self-contained template without app.mjs.
 if(view==='voices'&&'serviceWorker' in navigator&&location.protocol==='https:'){
  const css=document.querySelector('link[data-kubo-style]');
  const token=css?new URL(css.href).searchParams.get('v'):null;
  if(token)navigator.serviceWorker.register('./sw.js?v='+encodeURIComponent(token),{scope:'./',updateViaCache:'none'}).catch(()=>{});
 }
})();
