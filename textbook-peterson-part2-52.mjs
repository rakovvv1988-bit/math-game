const months=[
 ['Январь',31,'зима'],['Февраль',28,'зима'],['Март',31,'весна'],['Апрель',30,'весна'],['Май',31,'весна'],['Июнь',30,'лето'],
 ['Июль',31,'лето'],['Август',31,'лето'],['Сентябрь',30,'осень'],['Октябрь',31,'осень'],['Ноябрь',30,'осень'],['Декабрь',31,'зима']
];
const isLeap=y=>y%4===0&&(y%100!==0||y%400===0);
const samples=[1600,2000,2400,1900,2100,2200];
function art(e,W,H,body,alt){
 const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="#faf8ef"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(source),width:String(W),height:String(H),alt,style:'display:block;max-width:100%;height:auto;margin:.35rem auto;'});
}
function scribe(e){
 const arches='<path d="M37 99V34q0-24 22-24t22 24v65Z" fill="#d9e8d4" stroke="#688b86" stroke-width="2"/><path d="M59 12v86M38 40h42m-42 17h42m-42 18h42" stroke="#8ba49b"/><path d="M38 56h20v18H38zm22-15h20v15H60zm0 34h20v19H60z" fill="#e6c982"/>';
 const desk='<path d="M74 95h112l-19 18H52z" fill="#dcc396" stroke="#977f67" stroke-width="1.5"/><path d="m87 96 34-3 15 11-35 3z" fill="#f3edda" stroke="#82929c"/><path d="M156 94V42m-7 53h15m-4-56q4-6-4-11-7 6-4 11z" fill="#e8c97e" stroke="#a78b59" stroke-width="1.5"/>';
 const person='<path d="M87 91q-5-25 18-34 25-1 35 33z" fill="#b9a2c5" stroke="#7b7095"/><circle cx="105" cy="48" r="13" fill="#e7bc9a" stroke="#9e7d72"/><path d="M94 42q-3-13 9-17 13 1 17 10l5 8z" fill="#cd8793" stroke="#a47985"/><path d="M99 77 91 89l-12-17m16 20-17-23" fill="none" stroke="#7a8297" stroke-width="2"/><path d="M90 91 77 65l-2-9 10 5 5 23" fill="#b5c3b0" stroke="#819384"/>';
 return art(e,220,123,arches+person+desk,'Писец при свече с пером и календарём, стилизованная иллюстрация к реформе календаря.');
}
const dateCards=e=>e('figure',{style:'margin:.4em 0;'},e('figcaption',{},'Как менялись даты при переходе на новый календарь'),
 e('ul',{style:'margin:.25rem 0;padding-inline-start:1.35rem;'},
  e('li',{},'В 1582 году там, где реформу приняли сразу: 4 октября → 15 октября.'),
  e('li',{},'В России в 1918 году: 31 января → 14 февраля.')));
const sky=e=>art(e,177,80,'<g stroke="#829b9a" fill="none" stroke-width="1.5"><ellipse cx="92" cy="39" rx="66" ry="27"/><path d="m136 59 12 3-5-11" stroke-linecap="round"/></g>'+
 '<circle cx="90" cy="39" r="16" fill="#efcb75" stroke="#bd9b56"/><circle cx="133" cy="19" r="8" fill="#83b8d5" stroke="#557e8f"/><path d="M129 16l4-1 5 4-2 2-3-1-2 2-2-3z" fill="#c1d69b"/>',
 'Схема обращения Земли вокруг Солнца.');
const seasonColor={'зима':'#8fc5e1','весна':'#e5af7e','лето':'#8ec5a0','осень':'#c3a9d1'};
function yearRail(e){
 const tiles=e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(5.2rem,1fr));gap:.37em;'},
  ...months.map(([name,days,season])=>e('div',{style:'display:grid;gap:.12em;justify-items:center;border:1px solid #8098a5;border-top:.3em solid '+seasonColor[season]+';border-radius:.5em;padding:.35em .14em;text-align:center;'},
   e('strong',{},name),e('span',{},days+' '+(days%10===1?'день':'дней')),
   e('small',{},season),...(name==='Февраль'?[e('small',{},'29 в високосном')]:[]))));
 return e('figure',{style:'margin:.45em 0;'},e('figcaption',{},'12 месяцев календарного года: 365 дней в обычном году'),
  tiles,e('p',{},'Астрономический год чуть длиннее: примерно на четверть суток. Поэтому в високосном феврале добавляют один день. Для круглых годов действует исключение, описанное выше.'),sky(e));
}
function historyIllustration(e){
 return e('div',{},scribe(e),dateCards(e));
}
export const verificationPart2_52={months,plainYear:months.reduce((a,m)=>a+m[1],0),leapExamples:samples.map(n=>[n,isLeap(n)]),cycleLeapCount:Array.from({length:400},(_,i)=>i+1).filter(isLeap).length};
const units='Время показывает, сколько длится событие. Год связан с оборотом Земли вокруг Солнца, а сутки — с её вращением вокруг своей оси.';
export const pagePart2_52={title:'Меры времени. Календарь',lesson:21,readingOnly:true,tasks:[],rule:units,ruleAfter:0,variantNote:'Краткое изложение материала учебника.',
 reading:[
  {title:'Григорианский календарь',paragraphs:[
   'В 1582 году папа Григорий XIII ввёл новый календарь. В местах, где его приняли сразу, за 4 октября последовало 15 октября. Так исправили отставание календаря на десять дней.',
   'Обычно високосным бывает год, число которого делится на 4. Но если оно заканчивается двумя нулями, год високосный только тогда, когда число сотен делится на 4. Например, 1600, 2000 и 2400 — високосные, а 1900, 2100 и 2200 — обычные.',
   'За 400 лет в новом календаре на три високосных года меньше, чем в старом. Поэтому расхождение с сезонами растёт гораздо медленнее: примерно одни сутки за 3 300 лет вместо одних суток за 128 лет.',
   'В России гражданский календарь изменили в 1918 году: после 31 января сразу наступило 14 февраля. Тогда разница между двумя календарями составляла 13 дней. Например, 2 февраля по старому счёту соответствует 15 февраля по новому.',
   'Предлагались и другие календари, чтобы сделать счёт месяцев и недель удобнее. Эти предложения не стали общепринятыми.'],illustration:historyIllustration},
  {title:'Меры времени',paragraphs:[
   'Время позволяет измерить длительность события.',
   'Год связан с одним оборотом Земли вокруг Солнца. Сутки связаны с одним оборотом Земли вокруг её оси.'],illustration:yearRail}
 ]};
