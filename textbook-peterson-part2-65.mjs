// Peterson grade 3, 2022 page-linked edition, part 2, printed p. 65.
// Lesson 27: task №1 followed by an explanatory block with four worked examples.
function svg(w,h,body,alt){
 const text='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
 return {src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(text),alt,width:w,height:h};
}
const plane=svg(342,112,
 '<rect x="14" y="12" width="314" height="89" rx="26" fill="#edf8ff"/><path d="M37 69q4-9 13-7 6-10 14-1 7-1 9 6m199-36q6-10 16-6 7-10 17 2 7 0 10 5" fill="#fbffff" stroke="#a1c7d7" stroke-width="2" stroke-linecap="round"/>'+
 '<g stroke="#3b5567" stroke-width="2" stroke-linejoin="round"><path d="M193 52l-40-26 15-6 59 31z" fill="#fbdf98"/><path d="M264 52l16-18 12 1-4 23" fill="#fbdf98"/><path d="M75 58q15-9 29-8h168q15 0 17 10-11 13-52 15H105q-34 1-39-8 0-5 9-9z" fill="#e58e97"/><path d="M94 54l-14 8h30l8-8z" fill="#d4f5ff"/><path d="M161 72l-28 25 16 1 74-27z" fill="#fadb93"/><path d="M132 59h10m12 0h10m12 0h10m12 0h10m12 0h10m12 0h10" stroke="#fdfcf2" stroke-width="4" stroke-linecap="round"/><circle cx="203" cy="79" r="6" fill="#52717c"/></g>',
 'Иллюстрация к задаче: самолёт в небе над облаками.');
const chartLabels=['1 век','1 год','1 месяц','1 сутки','1 ч','1 мин','1 с'];
const links=['100','12','28–31','24','60','60'];
const chart=svg(570,111,
 '<rect x="4" y="4" width="562" height="102" rx="14" fill="#f3fbef"/>'+
 chartLabels.map((t,i)=>{
   const x=42+i*81;return '<rect x="'+(x-34)+'" y="41" width="68" height="26" rx="8" fill="#f9fff8" stroke="#81ba90"/><text x="'+x+'" y="59" text-anchor="middle" fill="#344b55" font-family="system-ui,sans-serif" font-size="12">'+t+'</text>';
 }).join('')+
 links.map((t,i)=>{
   const x=42+i*81;return '<path d="M'+x+' 67q40 23 81 0" fill="none" stroke="#789d91"/><text x="'+(x+40)+'" y="93" text-anchor="middle" fill="#4d6571" font-family="system-ui,sans-serif" font-size="11">'+t+'</text>';
 }).join('')+
 '<path d="M123 39q80-37 162 0" fill="none" stroke="#789d91"/><text x="204" y="18" text-anchor="middle" fill="#4d6571" font-family="system-ui,sans-serif" font-size="12">365 или 366</text>',
 'Переходы между единицами времени: в веке 100 лет, в году 12 месяцев и 365 или 366 суток, в месяце 28, 29, 30 или 31 сутки, в сутках 24 часа, в часе 60 минут, в минуте 60 секунд.');
const layout='display:flex;flex-wrap:wrap;gap:.45em .8em;align-items:flex-start;margin:.25em 0 .45em';
function stack(e,{label,lines,notes=[]}){
 return e('div',{role:'img','aria-label':label,style:'width:max-content;max-width:100%;display:inline-grid;gap:.08em;padding:.35em .6em;border:1px solid currentColor;border-radius:.45em;line-height:1.28;text-align:right;font:1rem/1.28 ui-monospace,monospace;font-variant-numeric:tabular-nums;'},
  ...notes.map(([h,m])=>e('div',{style:'display:grid;grid-template-columns:38% 62%;color:var(--notebook-annotation,#a4512e);font-size:.76em;text-align:center;'},e('span',{},h),e('span',{},m))),
  ...lines.map(([t,rule])=>e('div',{style:'white-space:pre;'+(rule?'border-top:1px solid currentColor;padding-top:.12em;':'')},t)));
}
const written={
 first:[{label:'24 умножить на 9 в столбик',lines:[[' 24'],['× 9'],['216',true]]},{label:'216 плюс 14 в столбик',lines:[['216'],['+14'],['230',true]]}],
 second:[{label:'19 умножить на 60 в столбик',lines:[['  19'],['× 60'],['1140',true]]},{label:'1140 плюс 28 в столбик',lines:[['1140'],['+ 28'],['1168',true]]}],
 third:[{label:'Вычитание с обменом: 17 ч 05 мин это 16 ч 65 мин; минус 9 ч 30 мин равно 7 ч 35 мин',notes:[['−1 ч','+60 мин']],lines:[[' 17 ч 05 мин'],[' 16 ч 65 мин'],['− 9 ч 30 мин'],['  7 ч 35 мин',true]]}],
 fourth:[{label:'Сложение: 5 ч 42 мин плюс 9 ч 36 мин равно 14 ч 78 мин, то есть 15 ч 18 мин',lines:[['  5 ч 42 мин'],['+ 9 ч 36 мин'],[' 14 ч 78 мин',true],[' 15 ч 18 мин']]}],
 flight:[{label:'11 ч 10 мин это 10 ч 70 мин; вычитаем 9 ч 35 мин, получается 1 ч 35 мин',notes:[['−1 ч','+60 мин']],lines:[[' 11 ч 10 мин'],[' 10 ч 70 мин'],['− 9 ч 35 мин'],['  1 ч 35 мин',true]]}]
};
function image(e,a){return e('img',{src:a.src,alt:a.alt,width:a.width,height:a.height,loading:'lazy',style:'display:block;max-width:100%;height:auto;margin:.2em 0 .5em'});}
function ruleArt(e){
 const entries=[
  ['В часах: 9 сут. 14 ч = 24 ч · 9 + 14 ч = 216 ч + 14 ч = 230 ч.',written.first],
  ['В минутах: 19 ч 28 мин = 60 мин · 19 + 28 мин = 1 140 мин + 28 мин = 1 168 мин.',written.second],
  ['17 ч 5 мин − 9 ч 30 мин = 16 ч 65 мин − 9 ч 30 мин = 7 ч 35 мин.',written.third],
  ['5 ч 42 мин + 9 ч 36 мин = 14 ч 78 мин = 15 ч 18 мин.',written.fourth]
 ];
 return e('div',{},image(e,chart),e('strong',{},'Примеры'),e('ol',{style:'padding-left:1.35em;'},...entries.map(([eq,stacks])=>e('li',{},e('p',{},eq),e('div',{style:layout},...stacks.map(x=>stack(e,x)))))));
}
export const part2Page65Artwork={p2p65Flight:plane};
export const part2Page65={
 title:'Преобразование единиц времени',lesson:27,first:1,
 ruleAfter:1,rule:'При переводе единиц времени не используй десятки, как в десятичной записи. Между часами и минутами, минутами и секундами переходят через 60, между сутками и часами — через 24. Из крупной единицы в мелкую переходят умножением, обратно — делением. При вычитании 1 ч можно обменять на 60 мин, а при сложении 60 мин заменить одним часом.',
 ruleIllustration:ruleArt,art:{1:'p2p65Flight'},
 tasks:[{prompt:'Самолёт отправился из Краснодара в Нижний Новгород в 9 ч 35 мин и прилетел в 11 ч 10 мин. Сколько длился полёт? Объясни, как обменять час на минуты при вычитании.',
  work:['11 ч 10 мин = 10 ч 70 мин','10 ч 70 мин − 9 ч 35 мин = 1 ч 35 мин','Ответ: 1 ч 35 мин.'],
  workedIllustration:e=>e('div',{style:layout},stack(e,written.flight[0])),
  steps:['Из 10 минут нельзя вычесть 35 минут. Возьми один час из 11 и добавь к минутам 60: остаётся 10 ч 70 мин.','Вычти отдельно: 70 − 35 даёт 35 минут, 10 − 9 даёт один час.','Проверь по времени: от 9:35 до 10:00 проходит 25 минут, до 11:00 ещё час, а до 11:10 ещё 10 минут.']}]
};
export const pagePart2_65=part2Page65;
