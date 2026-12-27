// Localised working diagrams, not a reconstruction of the physical page dimensions.
// Nonmatching editions/cards use their existing artist, masks and answer renderer.
const ids = new Map([
 ['025-3','cm'],['025-4','equations'],['026-1','long'],['026-2a','long'],
 ['026-2b','equations'],['026-3','long'],['026-4-star','sequence']
]);
const compact = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');
export function paper2526Visual(E,card,{revealed=false}={}){
 const key=String(card?.id??'').replace(/^peterson-workbook-2-/,'');
 const kind=ids.get(key);
 if(!kind || card.id!=='peterson-workbook-2-'+key || +card.part!==2 || +card.page!==Number(key.slice(0,3)))return null;
 const el=(cls,style,...xs)=>E('span',{class:'vw2526-'+cls,style},...xs);
 const ink='color:var(--ink,#25354a);font-variant-numeric:tabular-nums;';
 const field=(n,label)=>E('span',{'aria-label':revealed?label+': '+n:label+', поле для ответа',style:'display:inline-block;min-width:2.5ch;text-align:center;border-bottom:1px solid currentColor;'+(revealed?'color:#28569c;':'')},revealed?compact(n):'\u00a0');
 const tile=(...xs)=>el('row','display:flex;align-items:baseline;gap:.32em;flex-wrap:wrap;min-width:0;',...xs);
 const group=(...xs)=>el('body','display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));gap:.8em 1.1em;padding:.6em 0;'+ink,...xs);
 const labels=card.input?.labels??[],answer=card.answer;
 if(kind==='cm')return Array.isArray(answer)&&answer.length===6&&labels.length===6?group(...labels.map((v,i)=>tile(v,'=',field(answer[i],'Число сантиметров'),'см'))):null;
 if(kind==='sequence')return Array.isArray(answer)&&answer.length===3?el('chain','display:flex;flex-wrap:wrap;align-items:baseline;gap:.45em;padding:.5em 0;'+ink,...[2,5,7,12,19,31].map(String),...answer.map((n,i)=>field(n,'Продолжение '+(i+1)))):null;
 const expr=key==='026-1'?['314 : 5']:key==='026-2a'?['58 000 : 700']:labels;
 const ans=Array.isArray(answer)?answer:[answer];
 if(!expr.length||expr.length!==ans.length)return null;
 const checked=expr.map((x,i)=>{const m=String(x).replace(/\s/g,'').match(/^(\d+):(\d+)$/);if(!m)return null;const a=Number(m[1]),b=Number(m[2]),q=ans[i]?.quotient,r=ans[i]?.remainder;return Number.isSafeInteger(a)&&b>0&&Number.isSafeInteger(q)&&Number.isSafeInteger(r)&&r>=0&&r<b&&a===q*b+r?{a,b,q,r}:null});
 if(checked.some(x=>!x))return null;
 if(kind==='equations')return group(...checked.map(({a,b,q,r})=>tile(compact(a)+' : '+compact(b)+' =',field(q,'Частное'),'(ост.',field(r,'Остаток'),')')));
 return group(...checked.map(({a,b,q,r})=>el('division','display:inline-grid;justify-self:start;grid-template-columns:auto auto;align-content:start;line-height:1.55;',el('dividend','padding-inline-end:.4em;',compact(a)),el('divisor','border-inline-start:1.5px solid currentColor;border-bottom:1.5px solid currentColor;padding-inline:.5em;',compact(b)),el('rem','font-size:.85em;padding-inline-end:.4em;','ост. ',field(r,'Остаток')),el('quotient','padding-inline:.5em;',field(q,'Частное')))));
}

export function renderWorkbookIllustration(card,{E,revealed=false}){return paper2526Visual(E,card,{revealed})}
// Physical answer fields from user's p25 photograph. Attach BELOW/BESIDE existing art, not instead of it.
// SVG is an original scalable grid, drawn as native CSS; textual alternatives remain exposed.
function p25Field(card,{E,revealed=false}){
 const ref={'peterson-workbook-2-025-2-3':[19,5,['1) (56 − 12) : 2 = 22','2) 22 + 12 = 34','Ответ: 34 и 22 ягоды.']],
 'peterson-workbook-2-025-6-star':[22,6,['1) 29 − 4 − 1 = 24','2) 24 : 3 = 8','3) 8 + 4 = 12','4) 8 + 1 = 9','Ответ: 12, 9 и 8 карасей.']]}[card?.id];
 if(!ref||Number(card.part)!==2||Number(card.page)!==25)return null;
 const [cols,rows,lines]=ref;const gap=lines.length===3?[1,3,5]:[1,2,3,4,6];
 if(JSON.stringify(card.answer)!==JSON.stringify(cols===19?[34,22]:[12,9,8]))return null;
 return grid(E,cols,rows,lines,gap,revealed);

}

export function renderWorkbookAnswerField(card,opts){
 if(!card?.id?.startsWith('peterson-workbook-2-026-'))return p25Field(card,opts);
 const {E,revealed=false}=opts;
 const check=(a,b,q,r)=>compact(b)+' × '+compact(q)+' + '+compact(r)+' = '+compact(a);
 const spec={
 '1':[[21,5,[check(314,5,62,4)]]],
 '2a':[[18,5,[check(58000,700,82,600)]]],
 '2b':[[26,1,[check(14,5,2,4)]],[26,1,[check(140,50,2,40)]],[26,1,[check(1400,500,2,400)]]],
 '3':[[31,5,[check(4360,60,72,40),check(15900,200,79,100)]]]
 }[card.id.split('-').pop()];
 if(!spec||+card.part!==2||+card.page!==26)return null;
 const probe=paper2526Visual(E,card,{revealed:false});
 if(!probe)return null;
 return E('span',{style:'display:grid;gap:.45em;min-width:0;'},...spec.map(([c,r,lines])=>grid(E,c,r,lines,lines.length===2?[2,4]:[Math.ceil(r/2)],revealed)));
}
function grid(E,c,r,lines,positions,show){
 return E('span',{class:'vw-original-work-area','aria-label':'Поле для записи: '+c+' × '+r+' клеток',style:'display:grid;container-type:inline-size;width:100%;max-width:calc('+c+' * 1.25rem);aspect-ratio:'+c+'/'+r+';box-sizing:border-box;grid-template-rows:repeat('+r+',minmax(0,1fr));align-items:center;border:1px solid #879fae;background-image:linear-gradient(to right,#a8bcc8 1px,transparent 1px),linear-gradient(to bottom,#a8bcc8 1px,transparent 1px);background-size:calc(100% / '+c+') calc(100% / '+r+');'},...(show?lines.map((l,i)=>E('span',{style:'grid-row:'+positions[i]+';font:italic min(0.9rem,'+(85/c).toFixed(2)+'cqi)/1 system-ui;padding-inline:.35em;white-space:nowrap;'},l)):[]));
}
