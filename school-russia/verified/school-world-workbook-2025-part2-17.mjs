function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
const stem='<path d="M50 72V24m0 32-19-9m19 12 19-9" stroke="#607e49" stroke-width="3"/><path d="M50 54q-18-27-27-13 3 19 27 13zm0 7q16-26 27-15-1 18-27 15z" fill="#639952"/>';
const car='<path d="M25 51h9l12-18h38l16 18h16v16H27z" fill="#6689a3" stroke="#435969" stroke-width="2"/><path d="M49 38h32l10 13H40z" fill="#c6e8ed"/><circle cx="47" cy="68" r="8" fill="#384651"/><circle cx="94" cy="68" r="8" fill="#384651"/><path d="M21 57l-14 3m12 4-10 5" stroke="#9e9c92" stroke-width="4" stroke-linecap="round"/>';
const factory='<path d="M21 69V48l25-13v13l21-13v13h19V24h13v45z" fill="#9d8179" stroke="#6b5b59" stroke-width="2"/><path d="M29 55h10v7H29zm21 0h10v7H50zm21 0h10v7H71z" fill="#efd394"/><circle cx="96" cy="16" r="8" fill="#999990"/><circle cx="112" cy="12" r="7" fill="#abada4"/>';
const human='<circle cx="63" cy="26" r="11" fill="#d5aa8b"/><path d="M48 50q15-24 30 0l-7 11 4 14H52l2-14z" fill="#5a9294"/><path d="m51 49-9 12m34-12 9 11" stroke="#d5aa8b" stroke-width="5"/>';
const pathways=['Воздух','Продукты питания','Вода'];
function node(e,txt){return e('span',{style:'border:1px solid currentColor;border-radius:.5rem;padding:.2rem .4rem;display:inline-block'},txt);}
function diagram(e,done){
 const cases=[
 ['А. Выхлопы автомобилей',car,'Выхлопные газы',done?'Воздух, которым дышит человек':'________',done?'Может пострадать здоровье':'________'],
 ['Б. Промышленные выбросы',factory,'Выбросы предприятий',done?'Загрязнение воздуха, воды или почвы':'________',done?'Могут пострадать растения и животные':'________']
 ];
 return e('div',{},...cases.map(([caption,shape,...labels])=>e('figure',{style:'margin:0 0 .6rem'},img(e,shape,caption,128,85),e('figcaption',{},caption),e('div',{style:'display:flex;flex-wrap:wrap;align-items:center;gap:.3rem'},...labels.flatMap((x,i)=>i?[e('span',{'aria-hidden':'true'},'→'),node(e,x)]:[node(e,x)])))),
 e('h4',{},'Как загрязняющие вещества попадают в организм'),e('div',{style:'display:grid;grid-template-columns: minmax(0,1fr) minmax(0,1fr);align-items:center;gap:.6rem;max-width:320px'},e('div',{style:'display:grid;gap:.25rem'},...pathways.map((x,i)=>e('div',{},node(e,done?x:'________'),e('span',{'aria-hidden':'true'},' →')))),img(e,human,'Организм человека',128,85)),
 ...(done?[]:[e('p',{},'Детали для модели: '+pathways.join(', ')+'.')]));
}
export const worldWorkbook2025Part2Page17={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:17,title:'Экологическая безопасность',lesson:6,lessonLabel:'§ 6. Экологическая безопасность',section:'Наша безопасность',first:1,
 tasks:[{number:1,prompt:'Поработайте в паре: продолжите схемы, соберите модель и закончите определение.',
 items:['1) Продолжите цепочки А и Б и объясните их устно.','2) Соберите из деталей приложения модель: как загрязняющие вещества попадают в организм человека?','3) Закончите определение экологической безопасности в повседневной жизни, сверившись с учебником.'],
 illustration:e=>diagram(e,false),workedIllustration:e=>diagram(e,true),
 work:['1А. Автомобильные выхлопы загрязняют воздух. Человек дышит этим воздухом, и это может повредить здоровью.','1Б. Выбросы предприятий могут загрязнять воздух, воду и почву. От загрязнения могут страдать растения и животные.','2. Три стрелки к человеку: воздух, продукты питания, вода.','3. Экологическая безопасность в повседневной жизни означает, что человек защищает своё здоровье от воздействия загрязнённой среды.'],
 steps:['Сначала назови источник загрязнения и куда оно попадает. Затем объясни, кто может пострадать.','На второй схеме каждая стрелка показывает отдельный путь попадания загрязняющих веществ в организм.']}]};
