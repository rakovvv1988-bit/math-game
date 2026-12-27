// Original worked diagrams from existing task facts. No assertion about printed layout.
const prefix='peterson-ref2025-workbook-2-', facts={"055-1":["1","Реши по порядку x+7=7, 23−y=18, 60:n=4, 3·k=54+36. Затем продолжи ряд, каждый раз увеличивая прибавку на 5.",[0,5,15,30,50,75,105],{"kind":"sequence","values":[0,5,15,30,50,75,105]}],"057-3":["3","Вычисли 420 200 − (6975 + 1 847 200 : 800) × 9.",336644,{"kind":"equations","problems":["1 847 200 : 800 = 2309","6975 + 2309 = 9284","9284 × 9 = 83 556","420 200 − 83 556 = 336 644"]}],"062-2":["2","39 : 4. Найди частное, остаток, а затем назови все четыре величины.",[{"quotient":9,"remainder":3}],{"kind":"remainders","problems":[[39,4]]}],"063-1-3b":["1.3б","470 : 70; 5400 : 800. Введи частные и остатки в исходных единицах.",[{"quotient":6,"remainder":50},{"quotient":6,"remainder":600}],{"kind":"remainders","problems":[[470,70],[5400,800]]}],"063-2-3b":["2.3б","340 : 50; 4100 : 900. Найди частные и остатки и проверь умножением.",[{"quotient":6,"remainder":40},{"quotient":4,"remainder":500}],{"kind":"remainders","problems":[[340,50],[4100,900]]}]};
const norm=v=>JSON.stringify(v);
export function renderWorkbookIllustration(c,{E,revealed=false}={}){
 const key=c?.id?.startsWith(prefix)?c.id.slice(prefix.length):'', f=facts[key];
 if(typeof E!=='function'||!f||c.book!=='workbook'||c.part!==2||c.page!==Number(key.slice(0,3))||c.edition_target!==2025||Number(c.reference_year??2025)!==2025||String(c.mode??'').includes('2026')||norm([c.exercise,c.prompt_summary,c.answer,c.visualization])!==norm(f))return null;
 const block=(t,...ch)=>E('div',{style:t},...ch);
 const caption=(t)=>E('figcaption',{style:'font-size:.92em;color:#334155;margin-bottom:.5em'},t);
 const wrap=(t,rows)=>E('figure',{'data-independent-steps':key,style:'margin:10px 0;padding:12px;border:1px solid #c0d0da;border-radius:12px;background:#fffdf6;color:#233649;max-width:100%;box-sizing:border-box'},caption(t),...rows);
 if(c.visualization.kind==='remainders')return wrap('Как разделить целое на равные группы',c.visualization.problems.map(([a,b],i)=>{
 const q=Math.floor(a/b),r=a%b;
 const segment=(n,col,label)=>E('span',{'aria-hidden':'true',style:'box-sizing:border-box;text-align:center;flex:'+n+' 1 0;background:'+col+';border-right:1px solid #fff;min-width:0;font-size:.73em;line-height:24px;color:#163044'},label);
 return block('margin:.55em 0',E('strong',{},a+' : '+b),block('display:flex;border:1px solid #6993a6;border-radius:5px;overflow:hidden',...(revealed?[...Array.from({length:q},()=>segment(b,'#c7e4ee','')),segment(r,'#ffcb83','')]:[segment(a,'#e4edf1','?')])),E('small',{},revealed?q+' групп по '+b+' и остаток '+r+'; '+b+' × '+q+' + '+r+' = '+a:'Сколько полных групп по '+b+' поместится?'));
 }));
 if(key==='055-1'){const ys=c.answer;return wrap('Как растёт шаг ряда',Array.from({length:6},(_,i)=>block('display:flex;align-items:center;gap:6px;margin:.3em 0',E('span',{style:'width:2.4em'},revealed?String(ys[i]):'□'),E('span',{style:'width:'+((i+1)*9)+'%;height:8px;background:#6c9bb6;border-radius:4px'},''),E('span',{},revealed?'+'+(ys[i+1]-ys[i])+' → '+ys[i+1]:'→ □'))))}
 const steps=c.visualization.problems;
 return wrap('Путь от внутренних скобок к ответу',steps.map((s,i)=>block('margin:3px 0 3px '+((3-i)*5)+'%;border-left:3px solid #6c9bb6;padding:.25em .6em',E('small',{},['1 · Деление','2 · Сложение в скобках','3 · Умножение','4 · Вычитание'][i]),block('font-variant-numeric:tabular-nums',revealed?s:['1 847 200 : 800 = □','6975 + □ = □','□ × 9 = □','420 200 − □ = □'][i]))));
}
