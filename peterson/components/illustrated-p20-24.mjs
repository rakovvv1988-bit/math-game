// Local answer spaces and own explanatory artwork. All dimensions below come from user photographs.
// Existing interactive written arithmetic is rendered by the shared engine, never relabelled as oral.
const prefix='peterson-workbook-2-';
const exact=(card)=>card&&card.id?.startsWith(prefix)&&Number(card.part)===2&&Number(card.page)===Number(card.id.slice(prefix.length,prefix.length+3));
const key=c=>c.id.slice(prefix.length);
const answerText=(x)=>String(x);
function box(E,answer,revealed,label='Ответ'){
 return E('span',{class:'vw2024-box','aria-label':revealed?label+': '+answer:label+', поле для ответа',style:'display:inline-block;min-height:1.55em;min-width:5.5ch;border:1px solid #879fae;padding:.15em .4em;text-align:center;'},revealed?answerText(answer):'\u00a0');
}
function line(E,answer,revealed,label='Ответ'){
 return E('span',{class:'vw2024-line','aria-label':revealed?label+': '+answer:label+', поле для ответа',style:'display:inline-block;min-width:5.5ch;border-bottom:1px solid #879fae;padding:.05em .35em;'},revealed?answerText(answer):'\u00a0');
}
const group=(E,...children)=>E('span',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:.6em;min-width:0;'},...children);
export function renderWorkbookIllustration(card,{E,revealed=false}){
 if(!exact(card))return null;
 const k=key(card),a=card.answer,l=card.input?.labels??[],steps=card.steps??[];
 if(['020-1-3','021-2-3'].includes(k)&&card.visualization?.problems?.length===2){
  return group(E,...card.visualization.problems.map((v,i)=>box(E,v,revealed,'Выражение '+(i+1))));
 }
 if(['020-1-4-star','021-2-4-star'].includes(k)&&steps.length===4){
  const sets=['A','B','A ∩ B','A ∪ B'];
  return group(E,...sets.map((n,i)=>E('span',{},n+' = ',line(E,steps[i].action.split('=')[1]?.trim()??'',revealed,n))));
 }
 if(k==='021-4-star'&&steps.length===3&&a?.type==='open'){
  const reasons=['единственное трёхзначное','единственное не кратно 9','единственное меньше 20'];
  return E('span',{style:'display:grid;gap:.45em;'},E('span',{},'72, 18, 56, 315, 63'),...steps.map((s,i)=>E('span',{style:'display:flex;gap:.5em;flex-wrap:wrap;'},box(E,s.action,revealed,'Число '+(i+1)),' — ',line(E,reasons[i],revealed,'Признак'))));
 }
 if(k==='022-1'&&Array.isArray(a)&&a.length===5&&a[0]===32800&&a[4]===80){
  return group(E,...['дес.','сот.','тыс.'].map((u,i)=>E('span',{},'328 000 = ',line(E,a[i],revealed),u)),E('span',{},'328 000 = ',line(E,a[3],revealed),' дес. тыс. ',line(E,a[4],revealed),' сот.'));
 }
 if(['024-1-1','024-2-1'].includes(k)&&Array.isArray(a)&&a.length===4&&l.length===4&&l.every((v,i)=>{const [m,n]=v.replace(/\s/g,'').split(':').map(Number);return n>0&&m/n===a[i]})){
  return group(E,...l.map((v,i)=>E('span',{},v+' = ',line(E,a[i],revealed))));
 }
 if(k==='023-6-star'&&a?.type==='open'){
  // New animal silhouettes/labels (not the published illustration) and a single answer line.
  const icon=['🐇','🐰','🐕','🫎'],animals=['кролик','заяц','собака','лось'];
  return E('span',{style:'display:grid;gap:.5em;'},E('span',{style:'display:flex;gap:.8em;justify-content:center;flex-wrap:wrap;font-size:1.5em;',role:'img','aria-label':'Четыре животных'},...(revealed?icon:icon.slice().reverse())),line(E,animals.join(' < '),revealed,'От лёгкого к тяжёлому'));
 }
 return null;
}
function grid(E,c,r,lines,positions,show,label){
 return E('span',{class:'vw-original-work-area','aria-label':label+': '+c+' × '+r+' клеток',style:'display:grid;container-type:inline-size;width:100%;max-width:calc('+c+' * 1.25rem);aspect-ratio:'+c+'/'+r+';box-sizing:border-box;grid-template-rows:repeat('+r+',minmax(0,1fr));align-items:center;border:1px solid #879fae;background-image:linear-gradient(to right,#a8bcc8 1px,transparent 1px),linear-gradient(to bottom,#a8bcc8 1px,transparent 1px);background-size:calc(100% / '+c+') calc(100% / '+r+');'},...(show?lines.map((l,i)=>E('span',{style:'grid-row:'+positions[i]+';font:italic min(0.9rem,'+(85/c).toFixed(2)+'cqi)/1 system-ui;padding-inline:.35em;white-space:nowrap;'},l)):[]));
}
const specs={
 '022-2a':{answer:530,c:16,r:6,lines:['371 000 : 700 = 530'],positions:[2]},
 '022-2b':{answer:530,c:16,r:7,lines:['3710 сот. : 7 сот.','3710 : 7 = 530'],positions:[2,4]},
 '024-1-3':{answer:[42,33],c:19,r:5,lines:['1) (75 − 9) : 2 = 33','2) 33 + 9 = 42','Ответ: 42 и 33 груши.'],positions:[1,3,5]}
};
export function renderWorkbookAnswerField(card,{E,revealed=false}){
 if(!exact(card))return null;
 const spec=specs[key(card)];if(!spec||JSON.stringify(spec.answer)!==JSON.stringify(card.answer))return null;
 return grid(E,spec.c,spec.r,spec.lines,spec.positions,revealed,'Поле для записи');
}
