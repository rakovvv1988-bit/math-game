import {readPortalSession,savePortalDemo,clearPortalDemo,normalizePortalDemoName,PORTAL_SESSION_KEY} from './peterson/components/portal-session.mjs?v=20261221-p1';
const id=s=>document.getElementById(s);
const choice=id('portal-entry-choices'),saved=id('portal-entry-saved'),hero=id('portal-hero-demo'),quick=id('portal-hero-session');
const form=id('portal-demo-form'),control=id('portal-demo-choice'),name=id('portal-name'),code=id('portal-code');
const msg=id('portal-entry-error'),logout=id('portal-logout'),logoutStatus=id('portal-logout-status');
let storage;try{storage=globalThis.localStorage}catch{}
const demoCode='12345';
function paint(){
 const d=readPortalSession(storage);
 choice.hidden=!!d;saved.hidden=!d;quick.hidden=!d;
 if(d){
  id('portal-user-name').textContent=d.name;
  quick.textContent='Демо-вход сохранён.';
  hero.textContent='Мой кабинет';hero.href='school.html';
 }else{quick.textContent='';hero.textContent='Войти в демо';hero.href='#portal-access';}
}
function openForm(expanded=true){
 form.hidden=!expanded;control.setAttribute('aria-expanded',String(expanded));
 if(expanded)name.focus({preventScroll:true});
}
control.addEventListener('click',()=>openForm(form.hidden));
hero.addEventListener('click',()=>{if(!readPortalSession(storage))openForm(true);});
form.addEventListener('submit',e=>{
 e.preventDefault();msg.textContent='';
 const nick=normalizePortalDemoName(name.value), pass=code.value.trim();
 code.value='';
 if(!nick){msg.textContent='Введи имя или ник, до 40 знаков.';name.focus();return;}
 if(pass!==demoCode){msg.textContent='Для демо используй код 12345.';code.focus();return;}
 if(!savePortalDemo(storage,nick)){msg.textContent='Браузер не разрешил запомнить вход. Разделы доступны без него.';return;}
 form.reset();openForm(false);paint();saved.querySelector('a').focus();
});
logout.addEventListener('click',()=>{
 logoutStatus.textContent='';
 if(!clearPortalDemo(storage)&&readPortalSession(storage)){logoutStatus.textContent='Браузер не разрешил удалить сохранённый вход.';return;}
 paint();control.focus();
});
globalThis.addEventListener('storage',e=>{if(e.key===PORTAL_SESSION_KEY||e.key===null)paint();});
globalThis.addEventListener('pageshow',paint);
paint();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js?v=20261221-p1').catch(()=>{});
