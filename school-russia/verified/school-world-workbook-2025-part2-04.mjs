// Pleshakov, 3rd grade, workbook, 2025 page-numbered reference, part 2 p.4.
const scenarios=['а) В доме начался пожар.','б) В квартире прорвало водопровод.','в) В комнате пахнет газом.'];
const choices=['Проветривание помещения','Выход по лестнице, без лифта','Закрытие вентиля подачи воды'];
const answers=[1,2,0];
const images=[
 {name:'Плита и её ручки',alt:'Кухонная газовая плита с ручками.',value:3,
  body:'<rect x="36" y="23" width="72" height="66" rx="8" fill="#acc6d8" stroke="#516b84" stroke-width="2"/><rect x="41" y="53" width="62" height="29" rx="4" fill="#dbeaf3"/><g fill="#4a6582"><circle cx="49" cy="39" r="4"/><circle cx="65" cy="39" r="4"/><circle cx="81" cy="39" r="4"/><circle cx="97" cy="39" r="4"/></g><path d="M75 26v14m0 0 7 6" stroke="#c36d59" stroke-width="2" fill="none"/>'},
 {name:'Покрывало над пламенем',alt:'Покрывало рядом с небольшим пламенем. Это сюжет учебного рисунка, не указание ребёнку тушить пожар.',value:1,
  body:'<path d="M44 79q-4-10 6-23-1 8 7 10 5-7 9-18 17 10 16 21 5-2 7-10 13 14 8 20z" fill="#df7857" stroke="#aa503d" stroke-width="2"/><path d="M37 34q15 8 30 0t36 5l-7 22q-9-6-22-1t-34-4z" fill="#6188ba" stroke="#43658f" stroke-width="2"/>'},
 {name:'Текущая вода и вентиль',alt:'Вода льётся из крана; рядом показан водопроводный вентиль.',value:2,
  body:'<path d="M38 35h57v22m-28-22V21m-13 0h26" fill="none" stroke="#476e8d" stroke-width="7" stroke-linecap="round"/><circle cx="67" cy="35" r="9" fill="#a4cfe0" stroke="#39788e" stroke-width="2"/><path d="M95 60v10m-7-8v13m14-13v8" stroke="#599ec3" stroke-width="3" stroke-linecap="round"/><ellipse cx="92" cy="87" rx="23" ry="5" fill="#b9dded"/>'}
];
function drawing(e,{body,alt}){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="144" height="104" viewBox="0 0 144 104"><rect x="3" y="3" width="138" height="98" rx="15" fill="#edf6fa"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:'144',height:'104',style:'display:block;max-width:100%;height:auto'});
}
function pictureCards(e,done){
 return e('div',{'aria-label':'Три ситуации для нумерации',style:'display:flex;flex-wrap:wrap;gap:.45rem'},
  ...images.map(img=>e('figure',{style:'margin:0;max-width:145px;text-align:center'},drawing(e,img),
   e('figcaption',{},img.name+' · ',e('span',{style:'display:inline-block;border:1px solid currentColor;border-radius:50%;min-width:1.28em;min-height:1.28em;','aria-label':done?'Ответ '+img.value:'Место для номера'},done?String(img.value):' ')))));
}
function match(e,done){
 const list=parts=>e('ul',{style:'padding-inline-start:1.15em;margin:.2rem 0'},...parts.map(t=>e('li',{},t)));
 return e('div',{'aria-label':done?'Готовые соответствия':'Ситуации и действия для соединения стрелками',style:'display:flex;flex-wrap:wrap;gap:.95rem'},
  ...(done?[list(scenarios.map((x,i)=>x+' → '+choices[answers[i]]))]:[list(scenarios),list(choices)]));
}
export const worldWorkbook2025Part2Page04={
 subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:4,title:'Огонь, вода и газ',lesson:1,lessonLabel:'§ 1. Огонь, вода и газ',section:'Наша безопасность',first:3,
 tasks:[
  {number:3,prompt:'Соедини каждую ситуацию с подходящим действием. Устно добавь, что ещё важно сделать.',items:[],
   illustration:e=>match(e,false),workedIllustration:e=>match(e,true),
   work:['а) При пожаре, если есть безопасный выход, спускаются по лестнице, а не в лифте.','б) При аварии водопровода перекрывают подачу воды.','в) В условии задания запаху газа соответствует знак проветривания.'],
   steps:['При пожаре сразу зови взрослых; из безопасного места звони 101 или 112. Не возвращайся за вещами.','При протечке сообщи взрослому или диспетчеру; не трогай розетки и приборы рядом с водой.','При запахе газа не зажигай огонь, не трогай выключатели и не звони из комнаты. Не ищи источник газа и не задерживайся ради проветривания. Выйди и снаружи позвони 104 или 112.']},
  {number:4,prompt:'Пронумеруй три рисунка: 1 — пожар, 2 — авария водопровода, 3 — утечка газа.',items:[],
   illustration:e=>pictureCards(e,false),workedIllustration:e=>pictureCards(e,true),
   work:['Слева направо: 3, 1, 2.'],
   steps:['Плита напоминает об опасности газа, пламя — о пожаре, кран с текущей водой — об аварии водопровода. По картинкам определяем номера, а не повторяем действия самостоятельно.']}
 ]};
