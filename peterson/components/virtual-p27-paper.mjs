/* Author-drawn writable zones for the observed 2026 leaf. No scan or private source is served. */
export const PAPER27={
 '1-1a':{answer:90050,label:'1а',art:[5403000,60]},
 '1-1b':{answer:3409,label:'1б',art:[1704500,500]},
 '1-2':{answer:4,label:'2'},
 '1-3a':{answer:970,label:'3а'},
 '1-3b':{answer:6095,label:'3б'},
 '1-4-star':{answer:50,label:'4*'},
};
const prefix='peterson-workbook-2-027-';
const nfmt=new Intl.NumberFormat('ru-RU');
const n=x=>nfmt.format(x);
const referencePrefix='peterson-ref2025-workbook-2-027-';
const REFERENCE27={
 "1-1a": {
  "exercise": "1.1а",
  "answer": 90050,
  "prompt": "5 403 000 : 60; запиши деление и проверь.",
  "visualKind": "division"
 },
 "1-1b": {
  "exercise": "1.1б",
  "answer": 3409,
  "prompt": "1 704 500 : 500; запиши деление и проверь.",
  "visualKind": "division"
 },
 "1-2": {
  "exercise": "1.2",
  "answer": 4,
  "prompt": "По справочному ориентиру: 150 человек, в каждом автобусе 40 мест. Сколько автобусов нужно как минимум?",
  "visualKind": "bar_model"
 },
 "1-3a": {
  "exercise": "1.3а",
  "answer": [
   9,
   7
  ],
  "prompt": "Сложи 6 дм 2 см 5 мм и 3 дм 45 мм; ответ запиши в дециметрах и сантиметрах.",
  "visualKind": "equations"
 },
 "1-3b": {
  "exercise": "1.3б",
  "answer": [
   6,
   95
  ],
  "prompt": "Найди разность 14 км 52 м и 7 км 957 м; ответ запиши в километрах и метрах.",
  "visualKind": "equations"
 },
 "1-4-star": {
  "exercise": "1.4*",
  "answer": 50,
  "prompt": "Группа из четырёх пони тяжелее четырёх одинаковых по массе косуль на 120 кг и легче семи косуль на 30 кг. Какова масса одной косули?",
  "visualKind": "sequence"
 }
};
// Separate year records. The shared illustration is only selected for these exact six reference cards.
function paper27Map(cards,year='2026'){
 const ref=year==='2025';
 if(!ref&&year!=='2026')return null;
 const map=new Map();
 if(cards.length!==Object.keys(PAPER27).length)return null;
 for(const [key,v] of Object.entries(PAPER27)){
  const id=(ref?referencePrefix:prefix)+key, expected=ref?REFERENCE27[key]:{exercise:v.label,answer:v.answer};
  const matches=cards.filter(c=>c.id===id);
  if(matches.length!==1)return null;
  const c=matches[0];
  if(c.exercise!==expected.exercise||JSON.stringify(c.answer)!==JSON.stringify(expected.answer))return null;
  if(ref&&(c.reference_year!==2025||c.mode!=='reference-2025'||c.book!=='workbook'||c.part!==2||c.page!==27||c.source_verified!==true||c.edition_verified!==false||c.prompt_summary!==expected.prompt||c.visualization?.kind!==expected.visualKind))return null;
  map.set(key,c);
 }
 return map;
}
export function paper27Ready(cards,year='2026'){return !!paper27Map(cards,year);}
// Five/seven printed grid lines suffice if subtraction by zero is not repeated on paper.
// Every zero remains in the quotient and in the accessible worked trace.
export function longDivisionPaper(dividend,divisor){
 if(!Number.isSafeInteger(dividend)||!Number.isSafeInteger(divisor)||dividend<1||divisor<1)throw new RangeError('whole positive operands required');
 const digits=String(dividend);
 let carry=0, quotient='', started=false;
 const steps=[];
 for(let i=0;i<digits.length;i++){
  const chunk=10*carry+Number(digits[i]);
  const digit=Math.floor(chunk/divisor), product=digit*divisor;
  carry=chunk-product;
  if(digit||started||i===digits.length-1){
   started=true;quotient+=digit;steps.push({end:i,chunk,digit,product,remainder:carry});
  }
 }
 const rows=[{text:digits,end:digits.length-1,start:0,row:0}];
 let row=1;
 for(const [index,s] of steps.filter(s=>s.digit!==0).entries()){
  if(index>0)rows.push({text:String(s.chunk),end:s.end,start:s.end+1-String(s.chunk).length,row:row++});
  rows.push({text:String(s.product),end:s.end,start:s.end+1-String(s.product).length,row:row++,subtract:true});
 }
 rows.push({text:String(carry),end:digits.length-1,start:digits.length-String(carry).length,row});
 return {rows,steps,quotient,remainder:carry};
}
// Page-27 teaching choice: remove only paired trailing zeros, never internal zeros.
export function cancelPaper27Zeros(a,b){
 if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<1||b<1)throw new RangeError('whole positive operands required');
 let x=a,y=b,count=0;
 while(x%10===0&&y%10===0){x/=10;y/=10;count++;}
 return {a:x,b:y,count};
}
// The value above a subtraction digit is its value after regrouping.
function paperMarks(a,b,sign){
 const digits=String(a).split('').reverse().map(Number), bs=String(b).split('').reverse().map(Number);
 const marks={};
 if(sign==='−'){
  for(let i=0;i<digits.length;i++) if(digits[i]<(bs[i]||0)){
   let k=i+1;while(k<digits.length&&digits[k]===0)k++;
   if(k===digits.length)break;
   digits[k]--;marks[k]=digits[k];
   while(--k>i){digits[k]=9;marks[k]=9;}
   digits[i]+=10;marks[i]=digits[i];
  }
 }else{
  const k=sign==='×'?Number(String(b).replace(/0+$/,'')):0;
  let carry=0;
  if(sign==='×'&&k>9)return marks;
  for(let i=0;i<digits.length;i++){
    carry=Math.floor(((sign==='×'?digits[i]*k:digits[i]+(bs[i]||0))+carry)/10);
    if(carry&&i+1<digits.length)marks[i+1]=carry;
  }
 }
 return marks;
}
const notes={
 bus:['150 : 40 = 3 (ост. 30)','3 + 1 = 4 (авт.)','Ответ: 4 автобуса.'],
 roe:['120 + 30 = 150 (кг) — масса 3 косуль.','150 : 3 = 50 (кг).','Ответ: 50 кг.'],
};

export function renderPaper27(E,cards,year='2026',onReveal){
 const S=(cls,...content)=>E('span',{class:cls},content);
 const byKey=paper27Map(cards,year);
 if(!byKey)return [];
 const reference=year==='2025';
 const lesson=(key,caption,hint)=>E('a',{class:'p27-task-link',href:'lesson.html?'+new URLSearchParams({mode:reference?'reference-2025':'2026',id:byKey.get(key).id,from:reference?'virtual-workbook-ref':'virtual-workbook'}),
   'aria-label':'Задание '+byKey.get(key).exercise+'. '+hint},caption);
 const subtitle=(idx,text)=>E('h2',{id:'p27-task-'+idx},S('p27-num',reference?'1.'+idx:idx),text);
 const area=(idx,...body)=>E('section',{class:'p27-zone','aria-labelledby':'p27-task-'+idx},body);
 const solution=(text,cls)=>E('span',{class:'p27-ink '+cls,'data-p27-answer':'',hidden:''},text);
 const grid=(id,lines,rows=3)=>E('div',{class:'p27-grid p27-written','data-p27-grid':id,'data-rows':rows},lines.map((l,i)=>
  E('span',{class:'p27-row p27-ink','data-p27-answer':'',hidden:'','data-line':i+1},l)));
 const answerLine=(key,expr,result)=>E('div',{class:'p27-expression'},lesson(key,expr,expr),
  E('span',{class:'p27-answer-space'},solution(result,'p27-inline')));
 const angle=(a,b,key,worked=false)=>{
  const d=longDivisionPaper(a,b), bar=String(a).length+2;
  const expanded=d.steps.map(s=>s.chunk+':'+b+' — цифра '+s.digit+
   (s.digit?' в частном; '+s.chunk+' − '+s.product+' = '+s.remainder: ' в частном')).join('. ');
  const rowCells=(r,i)=>Array.from(r.text,(char,j)=>E('span',{
   class:'p27-dotdigit'+(r.subtract?' p27-under':'')+(i===0?' p27-angle-top':''),
   style:'grid-column:'+(r.start+j+2)+';grid-row:'+(r.row+1),
   'data-p27-answer':i>0?'':null,hidden:i>0?'':null,'aria-hidden':'true'
  },char));
  return E('div',{class:'p27-angle','data-p27-angle':key,'data-p27-worked':worked?'true':'false',
   'data-p27-answer':worked?'':null,'data-p27-unrevealed':!worked?'':null,hidden:worked?'':null,
   role:'group','aria-label':n(a)+' разделить на '+b},

   (worked?d.rows:d.rows.slice(0,1)).map(rowCells),(worked?d.rows:[]).filter(r=>r.subtract).map(r=>E('span',{
    class:'p27-dotdigit p27-minus',style:'grid-column:'+(r.start+1)+';grid-row:'+(r.row+1),
    'data-p27-answer':'',hidden:'','aria-hidden':'true'},'−')),
   E('span',{class:'p27-angle-rule','aria-hidden':'true',style:'grid-column:'+bar+'/14'}),
   Array.from(String(b),(digit,j)=>E('span',{class:'p27-angle-digit p27-angle-top',style:'grid-row:1;grid-column:'+(bar+j),'aria-hidden':'true'},digit)),
   worked?Array.from(d.quotient,(digit,j)=>E('span',{class:'p27-angle-digit p27-angle-quotient','data-p27-answer':'',hidden:'','aria-hidden':'true',style:'grid-row:2;grid-column:'+(bar+j)},digit)):null,
   worked?E('span',{class:'vw-sr-only','data-p27-answer':'',hidden:''},'Частное '+d.quotient+'. '+expanded+'. Остаток '+d.remainder+'.'):null);
 };
 const pair=(a,b,key,label)=>{
  const d=cancelPaper27Zeros(a,b);
  const mark=x=>{
   const text=n(x);
   return S('p27-reduction-number',text.slice(0,-d.count),E('del',{class:'p27-cancel'},text.slice(-d.count)));
  };
  return E('div',{class:'p27-reduction-pair'},
    E('p',{class:'p27-reduction-line p27-ink','data-p27-answer':'',hidden:'',
         'aria-label':label+' Убираем '+(d.count===1?'по одному нулю':'по два нуля')+' и получаем '+n(d.a)+' разделить на '+d.b},
      label+' ',mark(a),' : ',mark(b),' = ',S('p27-reduction-number',n(d.a)),' : ',n(d.b)),
    angle(a,b,key),angle(d.a,d.b,key,true));
 };
 const operation=(key,a,b,sign,result,unit='')=>{
  const numbers=[String(a),String(b),String(result)], count=Math.max(...numbers.map(t=>t.length))+1;
  const marks=paperMarks(a,b,sign);
  const spoken=sign==='×'?'умножить на':sign==='+'?'плюс':'минус';
  return E('div',{class:'p27-op',style:'--op-columns:'+count,'data-p27-operation':key,role:'group',
   'aria-label':'Поле письменных вычислений'},
   Object.entries(marks).map(([col,v])=>E('span',{class:'p27-pencil-mark',style:'grid-row:1;grid-column:'+(count-Number(col)),'data-p27-answer':'',hidden:'','aria-hidden':'true'},String(v))),
   numbers.flatMap((t,r)=>Array.from(t,(digit,j)=>E('span',{
    class:'p27-dotdigit'+(r===1?' p27-under':''),
    style:'grid-row:'+(r+2)+';grid-column:'+(count-t.length+j+1),
    'data-p27-answer':'',hidden:'','aria-hidden':'true'
   },digit))),
   E('span',{class:'p27-dotdigit p27-op-sign','data-p27-answer':'',hidden:'','aria-hidden':'true'},sign),
   E('span',{class:'p27-op-rule','data-p27-answer':'',hidden:'','aria-hidden':'true'}),
   E('span',{class:'vw-sr-only','data-p27-answer':'',hidden:''},n(a)+' '+spoken+' '+n(b)+' равно '+n(result)+(unit?' '+unit:'')));
 };
 const operations=(key,...ops)=>E('div',{class:'p27-op-grid '+(key==='verify'?'p27-verify-grid':''),'data-p27-grid':key,'data-rows':3},ops);
 const storyWork=(id,lines,division,other,why)=>E('div',{class:'p27-story-work'},
  grid(id,lines),
  E('div',{class:'p27-story-method','data-p27-answer':'',hidden:''},
   E('p',{class:'p27-work-caption'},why),
   E('div',{class:'p27-story-sums'},division,other)));
 const directions=E('div',{class:'p27-intro'},
   E('p',{},'Нажми на номер или условие, чтобы решить задание отдельно.'),
   E('button',{type:'button',class:'p27-toggle primary','aria-pressed':'false','aria-controls':'p27-written-page'},'Показать решение'));
 const letter=E('div',{class:'p27-paper','id':'p27-written-page'},
  E('style',{},`
   .kb-virtual-workbook .p27-paper [hidden]{display:none!important}
   .kb-virtual-workbook .p27-paper .p27-op{grid-template-rows:repeat(4,var(--pc))}
   .kb-virtual-workbook .p27-paper :is(.p27-op-rule,.p27-op-sign){grid-row:3}
   .kb-virtual-workbook .p27-paper .p27-pencil-mark{align-self:end;text-align:center;color:#874225;font:italic 600 max(11px,calc(var(--pc)*.55))/1.1 system-ui;font-variant-numeric:tabular-nums}
   .kb-virtual-workbook .p27-paper .p27-story-method{--pc:clamp(17px,4.35vw,25px)}
   .kb-virtual-workbook .p27-work-caption{margin:.5em 0;line-height:1.55}
   .kb-virtual-workbook .p27-story-sums{display:flex;flex-wrap:wrap;align-items:flex-start;gap:var(--pc)}
   .kb-virtual-workbook .p27-story-sums :is(.p27-angle,.p27-op){background-image:linear-gradient(to right,var(--vp-rule) 1px,transparent 1px),linear-gradient(to bottom,var(--vp-rule) 1px,transparent 1px);background-size:var(--pc) var(--pc)}
   .kb-virtual-workbook .p27-story-sums .p27-angle{grid-template-columns:repeat(8,var(--pc));grid-template-rows:none;grid-auto-rows:var(--pc)}
   .kb-virtual-workbook .p27-story-sums .p27-angle-rule{grid-column:5/9!important}
   [data-paper-ink=pen] .p27-paper :is(.p27-row,.p27-inline,.p27-reduction-line){font-family:var(--paper-writing-font,'Kubo Note'),cursive;color:var(--paper-ink-color,var(--vp-action))}
   html[data-kubo-theme=child] .kb-virtual-workbook .p27-paper .p27-pencil-mark{color:#eec399}
   @media(forced-colors:active){.kb-virtual-workbook .p27-paper .p27-pencil-mark{color:CanvasText}}
  `),
  area('1',
   subtitle('1','Раздели уголком и сделай проверку'),
   answerLine('1-1a','а) 5 403 000 : 60 =','90 050'),
   answerLine('1-1b','б) 1 704 500 : 500 =','3 409'),
   E('p',{class:'p27-check-title','data-p27-answer':'',hidden:''},'Сначала зачеркни одинаковое число нулей в конце обоих чисел. Затем раздели уголком.'),
   E('div',{class:'p27-angle-grid p27-reduced-grid','data-p27-grid':'division','data-rows':7},pair(...PAPER27['1-1a'].art,'a','а)'),pair(...PAPER27['1-1b'].art,'b','б)')),
   E('p',{class:'p27-check-title'},'Проверка'),
   operations('verify',operation('check-a',90050,60,'×',5403000),operation('check-b',3409,500,'×',1704500))),
  area('2',
   subtitle('2','Задача про экскурсию'),
   E('div',{class:'p27-story'},lesson('1-2','В автобусе 40 мест. На экскурсию едут 150 человек. Сколько автобусов надо заказать?','задача про автобус'),
    E('img',{src:'assets/virtual/p27-bus.webp',alt:'',width:'540',height:'244',decoding:'async'})),
   storyWork('buses',notes.bus,angle(150,40,'bus-division',true),operation('bus-add',3,1,'+',4),'В трёх автобусах поместятся 120 человек. Для остальных 30 нужен ещё один автобус.')),
  area('3',
   subtitle('3','Выполни действия'),
   answerLine('1-3a','а) 6 дм 2 см 5 мм + 3 дм 45 мм =','9 дм 7 см'),
   answerLine('1-3b','б) 14 км 52 м − 7 км 957 м =','6 км 95 м'),
   operations('length',operation('measure-a',625,345,'+',970,'мм'),operation('measure-b',14052,7957,'−',6095,'м'))),
  area('4*',
   subtitle('4*','Задача про массу'),
   E('div',{class:'p27-story p27-last'},lesson('1-4-star','Четыре пони тяжелее четырёх косуль на 120 кг, но легче семи косуль на 30 кг. Звери одного вида весят одинаково. Сколько весит одна косуля?','задача про массу косули'),
    E('span',{class:'vp-mass','aria-hidden':'true'},
     S('vp-mass-row',S('vp-mass-bar vp-mass-a'),'4 косули'),
     S('vp-mass-row',S('vp-mass-bar vp-mass-b'),'4 пони'),
     S('vp-mass-row',S('vp-mass-bar vp-mass-c'),'7 косуль'))),
   storyWork('deer',notes.roe,operation('deer-add',120,30,'+',150,'кг'),angle(150,3,'deer-division',true),'Между четырьмя и семью косулями разница в три косули. Масса этих трёх косуль равна сумме двух разниц: 120 + 30 кг.')));
 const button=directions.querySelector('button');
 button.addEventListener('click',()=>{
  const show=button.getAttribute('aria-pressed')!=='true';
  for(const entry of letter.querySelectorAll('[data-p27-answer]'))entry.hidden=!show;
  for(const entry of letter.querySelectorAll('[data-p27-unrevealed]'))entry.hidden=show;
  button.textContent=show?'Скрыть решение':'Показать решение';
  button.setAttribute('aria-pressed',String(show));letter.toggleAttribute('data-p27-revealed',show);
  if(show&&typeof onReveal==='function')onReveal();
 });
 return [directions,letter];
}
