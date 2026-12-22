const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const letters=['а','б','в','г','д','е','ж','з'];
const first=[[25,6],[250,60],[2500,600],[25000,6000]];
const last=[[855,6],[1219,3],[540,70],[320,60],[80120,90],[267040,50],[392000,300],[400600,800]];
const pairText=([a,b])=>fmt(a)+' : '+fmt(b);
const factorFor=(a,b)=>{let f=1;while(a%(f*10)===0&&b%(f*10)===0)f*=10;return f;};
function split(a,b){
 const factor=factorFor(a,b),reducedA=a/factor,reducedB=b/factor;
 const digits=[...String(reducedA)].map(Number),stages=[];
 let r=0,started=false;
 digits.forEach((digit,i)=>{
  const partial=r*10+digit;
  const q=Math.floor(partial/reducedB),used=q*reducedB;
  r=partial-used;
  if(q!==0||started||i===digits.length-1){started=true;stages.push({i,partial,q,used,rest:r});}
 });
 return {a,b,factor,reducedA,reducedB,stages,q:Number(stages.map(s=>s.q).join('')),r,remainder:r*factor};
}
function angleText(plan){
 const a=String(plan.reducedA),b=String(plan.reducedB),q=String(plan.q);
 const field=(n,i)=>String(n).padStart(i+2,' ').padEnd(a.length+2,' ');
 const dash=n=>'─'.repeat(String(n).length);
 const {stages}=plan;
 const rows=[' '+a+' │ '+b];
 stages.forEach(({i,used,partial},idx)=>{
  if(idx>0)rows.push(field(partial,i));
  const digits=field(used,i).replace(/ (?=\d)/,'−');
  rows.push(digits+(idx===0?'├'+ '─'.repeat(Math.max(b.length,q.length)+2):''));
  rows.push(field(dash(Math.max(used,partial)),i)+(idx===0?'│ '+q:''));
 });
 rows.push(field(plan.r,a.length-1));
 return rows.join('\n');
}
function art(e,w,h,body,alt){
 const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#f3f5ef"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(source),width:String(w),height:String(h),alt,style:'display:block;max-width:100%;height:auto;margin:.4rem auto;'});
}
const cards=e=>art(e,221,61,
 [10,100,1000].map((n,i)=>'<g transform="translate('+(15+i*58)+' '+(21-i*4)+')"><rect width="55" height="28" rx="4" fill="#e1eef1" stroke="#7193a0"/><text x="27" y="19" text-anchor="middle" fill="#a6646e" font-size="15" font-family="sans-serif">'+n+'</text></g>').join(''),'Три карточки: 10, 100, 1000.');
const spinner=e=>art(e,124,80,'<g transform="translate(61 41) rotate(-17)"><ellipse rx="39" ry="23" fill="#d2a06b" stroke="#966b4d" stroke-width="2"/><ellipse rx="27" ry="15" fill="#efcb86" stroke="#966b4d"/><ellipse rx="16" ry="9" fill="#a5c7ad" stroke="#886b52"/><circle r="4" fill="#e5c874"/><path d="M-1 0v-24" stroke="#6b827e" stroke-width="3"/><path d="M-40 5l-13 8m93-23 13-9" stroke="#93b3b0" stroke-dasharray="3 4"/></g>',
 'Декоративная раскрашенная юла.');
const cook=e=>art(e,190,103,'<g stroke="#6f8291" stroke-width="1.5"><path d="M20 88h146" fill="none" stroke="#b09b78" stroke-width="3"/><path d="M30 79q-3-15 6-16l46 1q8 6 2 17Z" fill="#dba59b"/><ellipse cx="83" cy="73" rx="7" ry="10" fill="#edc0b0"/><ellipse cx="93" cy="80" rx="8" ry="4" fill="#e9b29f"/><ellipse cx="108" cy="82" rx="8" ry="4" fill="#e9b29f"/><path d="M103 61q8-11 24-9l9 23-22 4Z" fill="#dce8dc"/><circle cx="128" cy="41" r="13" fill="#eec7a0"/><path d="M114 32q-6-10 5-11 3-10 13-4 9-2 12 7l-4 11Z" fill="#e2ece9"/><path d="M114 60 97 70" fill="none" stroke-width="3"/><path d="M90 73l11-12" fill="none" stroke-width="3"/></g>',
 'Повар нарезает ломтики рядом с примером.');
const anglePanel=(e,a,b,withCaption=true)=>{
 const p=split(a,b);
 return e('figure',{style:'margin:0;min-width:0;'},
  ...(withCaption?[e('figcaption',{},pairText([a,b])+(p.factor>1?' → '+pairText([p.reducedA,p.reducedB]):''))]:[]),
  e('pre',{class:'textbook-written-stack',style:'margin:.25rem 0;'},angleText(p)),
  ...(p.factor>1?[e('p',{style:'margin:.18rem 0;'},'Остаток: '+fmt(p.r)+' × '+fmt(p.factor)+' = '+fmt(p.remainder)+'.')]:[]));
};
const allAngles=(e,list)=>e('div',{style:'display:flex;flex-wrap:wrap;gap:.55rem;justify-content:center;align-items:flex-start;margin:.45rem 0;'},...list.map(([a,b])=>anglePanel(e,a,b)));
function statements(e){
 const rows=[[14,5],[140,50],[1400,500],[14000,5000]].map(([a,b])=>{const p=split(a,b);return e('li',{},pairText([a,b])+' = '+p.q+' (ост. '+fmt(p.remainder)+')');});
 return e('section',{class:'p82-rule',style:'margin:.5rem 0;'},e('h5',{},'Как меняются частное и остаток'),
  e('p',{},'Если оба числа увеличить или уменьшить в 10, 100, 1 000 и так далее раз, частное останется тем же, а остаток изменится во столько же раз.'),
  e('div',{style:'display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;'},e('ul',{style:'margin:.2em 0;'},...rows),cards(e)));
}
function textbookExample(e){
 return e('div',{},e('div',{style:'display:flex;align-items:center;flex-wrap:wrap;gap:.5em;'},anglePanel(e,254,4,false),
  e('div',{},e('p',{},'254 : 4 = 63 (ост. 2).'),e('p',{},'Проверка: 63 · 4 + 2 = 254.')),spinner(e)),
  e('p',{},'б) Выполни деление 25 400 : 400 с остатком. Найди более короткий способ вычисления и сформулируй вывод.'));
}
function exampleRule(e){
 return e('div',{},e('p',{},'Образец: 58 000 : 700 = 82 (ост. 600).'),e('div',{style:'display:flex;align-items:center;flex-wrap:wrap;gap:.5em;'},
  anglePanel(e,58000,700),e('div',{},e('strong',{},'Проверка'),
   e('p',{},'82 × 700 = 57 400'),e('p',{},'57 400 + 600 = 58 000')),cook(e)));
}
const workRows=(list,identified=false)=>list.flatMap(([a,b],i)=>{
 const p=split(a,b),used=p.q*b;
 return [(identified?letters[i]+') ':'')+pairText([a,b])+' = '+fmt(p.q)+' (ост. '+fmt(p.remainder)+')',
  fmt(p.q)+' × '+fmt(b)+' = '+fmt(used),
  fmt(used)+' + '+fmt(p.remainder)+' = '+fmt(a)];
});
export const verificationPart2_31={first:first.map(([a,b])=>split(a,b)),last:last.map(([a,b])=>split(a,b)),round:split(25400,400),example:split(58000,700)};
export const pagePart2_31={title:'Деление круглых чисел с остатком',lesson:13,first:1,ruleAfter:2,
 rule:'Если делимое и делитель оканчиваются нулями, можно убрать у обоих одинаковое количество конечных нулей. Частное запиши без изменений. К остатку припиши столько нулей, сколько убрал у каждого из двух исходных чисел.',
 ruleIllustration:exampleRule,
 tasks:[
 {prompt:'Выполни четыре деления с остатком и проверь их. Сравни частные и остатки, затем сформулируй вывод.',items:first.map(pairText),illustration:statements,workedIllustration:e=>allAngles(e,first),
  work:[...workRows(first),'Вывод: частное везде 4; остатки 1, 10, 100 и 1 000 растут во столько же раз, во сколько выросли оба числа.'],
  steps:['Сначала найди наибольшее произведение 6 на целое число, не превышающее 25. Это 6 × 4 = 24, остаток 1.','После умножения делимого и делителя на один и тот же множитель частное прежнее. При проверке остаток нужно брать уже в исходном масштабе.']},
 {prompt:'а) Посмотри на деление уголком. Назови делимое, делитель, частное и остаток. Объясни, откуда взялась проверка.',items:[],illustration:textbookExample,workedIllustration:e=>allAngles(e,[[25400,400]]),
  work:['а) Делимое 254, делитель 4, частное 63, остаток 2.','63 × 4 = 252','252 + 2 = 254',
   'б) Уберём по два конечных нуля: вместо 25 400 : 400 считаем 254 : 4.','254 : 4 = 63 (ост. 2).','В исходном делении остаток увеличиваем в 100 раз.','2 × 100 = 200','Ответ: 25 400 : 400 = 63 (ост. 200).','63 × 400 = 25 200','25 200 + 200 = 25 400'],
  steps:['Проверка: частное умножаем на делитель и прибавляем остаток. Получаем исходное делимое, а остаток должен быть меньше делителя.','Для исходных круглых чисел частное остаётся 63, но остаток нужно вернуть в прежний масштаб: 200, а не 2.']},
 {prompt:'Выполни каждое деление с остатком и проверь полученный результат.',items:last.map(([a,b],i)=>letters[i]+') '+pairText([a,b])),workedIllustration:e=>allAngles(e,last),
  work:workRows(last,true),
  steps:['Если оба числа оканчиваются нулями, сократи их поровну, например 540 : 70 → 54 : 7. Частное 7 не изменится, а остаток после сокращения, 5, превращается в 50.','В каждом примере проверь в исходных единицах: делитель × частное + остаток = делимое. Остаток не должен достигать делителя.']}
 ]};
