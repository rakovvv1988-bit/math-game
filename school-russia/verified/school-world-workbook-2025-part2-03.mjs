// Pleshakov, 3rd grade, workbook, 2025 page-numbered reference, part 2 p.3.
const groups=[
 {label:'Пожар',names:['Позвать пожарных','Уйти через безопасный выход','На знаке: покрывало над небольшим пламенем'],icons:['101','выход','огонь']},
 {label:'Авария водопровода',names:['Сообщить взрослым или диспетчеру','На знаке: перекрыть воду','На знаке: место протечки'],icons:['звонок','вода','капля']},
 {label:'Запах газа',names:['Позвонить в газовую службу снаружи','На знаке: открытое окно','На знаке: закрытые ручки плиты','На знаке: закрытый газовый кран'],icons:['104','окно','плита','кран']}
];
function mark(e, icon, title) {
 const shapes={
 выход:'<rect x="17" y="13" width="21" height="29" fill="#69a98e"/><path d="M32 29h16m-6-5 5 5-5 5" stroke="#286454" stroke-width="2.5" fill="none"/>',
 огонь:'<path d="M21 39q-2-8 7-14-1 6 6 7 5-8 4-12 9 10 5 19z" fill="#eb7864"/><path d="M17 25q9-8 16-8t16 5" stroke="#476493" stroke-width="4" fill="none" stroke-linecap="round"/>',
 вода:'<path d="M10 31h46m-23-1V16m-9 0h18" stroke="#377f9b" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="33" cy="31" r="7" fill="#9cd2e2" stroke="#2b738c" stroke-width="2"/>',
 капля:'<path d="M33 15c-5 9-12 14-12 22 0 15 24 15 24 0 0-8-7-13-12-22z" fill="#81bdde" stroke="#3d7e9c" stroke-width="2"/>',
 окно:'<path d="M18 15h31v28H18zM33 15v28m-15-14h31" fill="#bce4ef" stroke="#507b90" stroke-width="2"/><path d="M18 15l11 6v17l-11 5z" fill="#f2dfa6" stroke="#7f7850" stroke-width="1.5"/>',
 плита:'<rect x="13" y="21" width="40" height="19" rx="4" fill="#e1e9ee" stroke="#526778" stroke-width="2"/><circle cx="24" cy="30" r="4" fill="#a5becd"/><circle cx="42" cy="30" r="4" fill="#a5becd"/>',
 кран:'<path d="M33 10v42" stroke="#c99f54" stroke-width="6"/><path d="M17 31h35" stroke="#45566e" stroke-width="5" stroke-linecap="round"/><circle cx="33" cy="31" r="5" fill="#f7e5a5"/>'
 };
 const body=shapes[icon]||'<path d="M19 18c-6 10 12 27 23 25l4-7-9-5-3 3c-6-3-7-6-8-10l4-3-4-7z" fill="#ca5f66"/>'+
  (icon==='звонок'?'':'<text x="36" y="22" text-anchor="middle" fill="#465878" font-weight="700" font-family="system-ui,sans-serif" font-size="12">'+icon+'</text>');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="66" height="59" viewBox="0 0 66 59"><rect x="2" y="2" width="62" height="55" rx="14" fill="#eef6fa"/>'+body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:title,width:'66',height:'59'});
}
function signGrid(e,answered){
 return e('section',{'aria-label':'Три строки для условных знаков',style:'display:grid;gap:.45rem'},
  ...groups.map(({label,names,icons})=>e('div',{style:'padding:.35rem;border-bottom:1px solid currentColor'},e('strong',{},label),
   e('div',{style:'display:flex;flex-wrap:wrap;gap:.38rem;margin-top:.35rem'},...icons.map((icon,i)=>
    answered?e('figure',{style:'margin:0;max-width:107px;text-align:center'},mark(e,icon,names[i]),e('figcaption',{},names[i])):
     e('span',{'aria-label':'Место для знака '+(i+1),style:'width:54px;height:46px;border:1px solid currentColor;border-radius:.45rem'}))))));
}
export const worldWorkbook2025Part2Page03={
 subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:3,title:'Огонь, вода и газ',lesson:1,lessonLabel:'§ 1. Огонь, вода и газ',section:'Наша безопасность',first:1,
 tasks:[
  {number:1,prompt:'Запиши примеры домашних опасностей, связанных с огнём, водопроводом и газом.',items:[],
   work:['Может начаться пожар, например если загорится занавеска.','Может лопнуть труба, и вода потечёт на пол.','При неисправности плиты или трубы в квартире может появиться запах газа.'],
   steps:['По одному случаю для каждой темы достаточно. Назови саму опасность и приведи пример, как её можно заметить.']},
  {number:2,prompt:'Подведи итог работы группы. Распредели условные знаки из приложения по трём строкам; проверь себя по учебнику, затем приклей знаки в тетради.',
   items:[],illustration:e=>signGrid(e,false),workedIllustration:e=>signGrid(e,true),
   work:['Пожар: вызов пожарных, безопасный выход, знак с покрывалом и пламенем.','Водопровод: звонок за помощью, вентили, протечка.','Газ: вызов газовой службы, открытое окно, ручки плиты, газовый кран.'],
   steps:['Свяжи картинку с опасностью по её деталям. Знаки с покрывалом, окном и кранами помогают узнать ситуации, но не означают, что ребёнок должен устранять аварию сам.',
    'В жизни при пожаре не пытайся тушить пламя: если выход свободен, уходи по лестнице и звони 101 или 112 из безопасного места. При запахе газа не трогай выключатели и выйди; звони 104 или 112 снаружи. При протечке позови взрослых.']}
 ]};
