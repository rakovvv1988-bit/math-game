/* Site-wide appearance only. Do not initialize, navigate or reload any lesson. */
(() => {
 'use strict';
 const key='kuboschet:theme',root=document.documentElement;
 const buttons=[...document.querySelectorAll('.kb-theme-switch button[data-theme-option]')];
 const normalized=value=>value==='child'?'child':'adult';
 let temporary=false;
 function apply(value){
  const theme=normalized(value);
  root.setAttribute('data-kubo-theme',theme);
  for(const button of buttons)button.setAttribute('aria-pressed',String(button.getAttribute('data-theme-option')===theme));
 }
 function sync(){
  if(temporary)return;
  try { apply(window.localStorage.getItem(key)); }
  catch { apply(root.getAttribute('data-kubo-theme')); }
 }
 for(const button of buttons){
  button.addEventListener('click',()=>{
   const value=button.getAttribute('data-theme-option');
   if(value!=='adult'&&value!=='child')return;
   apply(value);
   try { window.localStorage.setItem(key,value);temporary=false; }
   catch { temporary=true; }
  });
 }
 sync();
 window.addEventListener('pageshow',sync);
 window.addEventListener('storage',event=>{
  if(event.key!==key&&event.key!==null)return;
  try { if(event.storageArea!==window.localStorage)return; }
  catch { return; }
  temporary=false;
  apply(event.newValue);
 });
})();
