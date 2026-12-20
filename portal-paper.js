/* Notebook appearance is independent from lesson data and the browser's account. */
(() => {
 'use strict';
 const root=document.documentElement;
 const keys={grid:'kuboschet:paper-grid:v1',ink:'kuboschet:paper-ink:v1'};
 const allowed={grid:new Set(['squared','large','soft']),ink:new Set(['pen','print'])};
 const skins={morning:['squared','pen'],paper:['squared','print'],town:['large','print'],fox:['soft','pen']};
 const temporary={};
 const clean=(k,v)=>allowed[k].has(v)?v:'';
 const read=k=>{
  if(Object.hasOwn(temporary,k))return temporary[k];
  try{return clean(k,localStorage.getItem(keys[k]));}catch{return '';}
 };
 function render(){
  const profile=skins[root.dataset.kuboSkin]??['squared','print'];
  root.dataset.paperGrid=read('grid')||profile[0];
  root.dataset.paperInk=read('ink')||profile[1];
  for(const k of Object.keys(keys)){
   const select=document.querySelector('[data-paper-setting="'+k+'"]');if(select)select.value=read(k);
  }
  const output=document.querySelector('[data-paper-effective]');
  if(output){
   const grid={squared:'Классическая сетка',large:'Крупные клетки',soft:'Мягкие клетки'}[root.dataset.paperGrid];
   const ink={pen:'Синяя ручка',print:'Печатный текст'}[root.dataset.paperInk];
   output.textContent=grid+' · '+ink;
  }
 }
 function start(){
  render();
  document.querySelector('[data-paper-settings]')?.addEventListener('change',e=>{
   const k=e.target.dataset.paperSetting;if(!Object.hasOwn(keys,k))return;
   const value=clean(k,e.target.value);if(value!==e.target.value)return;
   let saved=false;
   try{if(value)localStorage.setItem(keys[k],value);else localStorage.removeItem(keys[k]);delete temporary[k];saved=true;}
   catch{temporary[k]=value;}
   render();
   const text=document.querySelector('[data-paper-status]');
   if(text)text.textContent=saved?'Сохранено в этом браузере.':'Изменено в этой вкладке. Браузер не разрешил сохранить настройку.';
  });
  new MutationObserver(render).observe(root,{attributes:true,attributeFilter:['data-kubo-skin']});
 }
 render();
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
 window.addEventListener('pageshow',render);
 window.addEventListener('storage',e=>{for(const k of Object.keys(keys))if(e.key===keys[k]||e.key===null)delete temporary[k];if(e.key===null||Object.values(keys).includes(e.key))render();});
})();
