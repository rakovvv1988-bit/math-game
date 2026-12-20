/* Local appearance preference only. No account data, navigation or analytics. */
(() => {
 'use strict';
 const key='kuboschet:skin:v1', root=document.documentElement;
 const ownURL=document.currentScript?.src;
 const allowed=new Set(['morning','paper','town','fox']);
 const normalize=v=>allowed.has(v)?v:'';
 let transient=null, current='';
 function read(){try{return normalize(window.localStorage.getItem(key))}catch{return '';}}
 function apply(v){
  current=normalize(v);
  if(current)root.dataset.kuboSkin=current;else delete root.dataset.kuboSkin;
  const image=document.querySelector('[data-skin-hero]');
  if(image&&ownURL){
   const target=new URL(current?'assets/skins/'+current+'.webp':'assets/portal-study-hero.webp',ownURL).href;
   if(image.src!==target)image.src=target;
  }
  for(const button of document.querySelectorAll('button[data-kubo-skin-choice]')){
   button.setAttribute('aria-pressed',String(button.dataset.kuboSkinChoice===current));
  }
 }
 function sync(){apply(transient??read());}
 function start(){
  sync();
  document.querySelector('[data-skin-options]')?.addEventListener('click',e=>{
   const button=e.target.closest('button[data-kubo-skin-choice]');if(!button)return;
   const v=button.dataset.kuboSkinChoice;if(v!==''&&!allowed.has(v))return;
   apply(v);
   try{
    if(v)window.localStorage.setItem(key,v);else window.localStorage.removeItem(key);
    transient=null;
   }catch{transient=v;}
   const out=document.querySelector('[data-skin-status]');
   if(out)out.textContent=transient!==null?'Изменено в этой вкладке. Браузер не разрешил запомнить выбор.':v?'Оформление сохранено в этом браузере.':'Возвращено стандартное оформление.';
  });
 }
 // Read before CSS paints. Full controls and hero will be synchronized on DOM ready.
 const first=read();if(first)root.dataset.kuboSkin=first;
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
 window.addEventListener('pageshow',sync);
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null){transient=null;sync();}});
})();
