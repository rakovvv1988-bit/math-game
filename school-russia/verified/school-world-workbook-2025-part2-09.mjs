// Pleshakov, workbook 2025, part 2 p.9 reference continuation; not a separate 2025 scan.
const direction=path=>'<circle cx="36" cy="36" r="29" fill="#287eae"/><path d="'+path+'" fill="#fffdf7"/>';
const panel=(body,white=true)=>'<rect x="14" y="6" width="44" height="60" rx="3" fill="#287eae"/>'+(white?'<rect x="20" y="12" width="32" height="33" fill="#fffdf7"/>':'')+body;
const bus=(tram=false)=>'<path d="M24 28l5-6h15l5 4v11H24z" fill="#273542"/><path d="M29 24h5v5h-7zm8 0h8v5h-8z" fill="#fffdf7"/><g fill="#273542"><circle cx="30" cy="38" r="2.6"/><circle cx="44" cy="38" r="2.6"/></g>'+(tram?'<path d="m31 20 5-6 6 6m-15 20h20" fill="none" stroke="#273542" stroke-width="2"/>':'');
const groups=[
 {id:'в',group:'Предписывающие',signs:[
  {name:'Движение направо',body:direction('M19 54V35q0-9 9-9h16v-7l12 11-12 11v-7H29q-2 0-2 3v17z')},
  {name:'Движение налево',body:direction('M53 54V35q0-9-9-9H28v-7L16 30l12 11v-7h15q2 0 2 3v17z')},
  {name:'Движение прямо',body:direction('M32 55V31h-8l12-15 12 15h-8v24z')}
 ]},
 {id:'г',group:'Знаки особых предписаний',signs:[
  {name:'Место остановки трамвая',body:panel(bus(true))},
  {name:'Место остановки автобуса и (или) троллейбуса',body:panel(bus())},
  {name:'Пешеходный переход',body:'<rect x="9" y="9" width="54" height="54" rx="3" fill="#287eae"/><path d="M36 15 58 57H14z" fill="#fffdf7"/><circle cx="37" cy="31" r="3" fill="#273542"/><path d="m37 35-5 9 6 3 3 7m-9-10-5 9m9-17 6 6" fill="none" stroke="#273542" stroke-width="2.7" stroke-linecap="round"/><path d="M24 55h7m3 0h5m5 0h5" stroke="#273542" stroke-width="1.5"/>'}
 ]},
 {id:'д',group:'Знаки сервиса',signs:[
  {name:'Автозаправочная станция',body:panel('<path d="M24 20h15v20H24z" fill="#273542"/><path d="M27 23h9v7h-9z" fill="#fffdf7"/><path d="M39 33h5v4q4 3 4-2v-8l-3-3" fill="none" stroke="#273542" stroke-width="2"/>')},
  {name:'Пункт питания',body:panel('<path d="M28 17v12m-3-12v8q0 4 3 4t3-4v-8m-3 12v12m14-24v24m0-24q-5 6-5 14h5" fill="none" stroke="#273542" stroke-width="2"/>')},
  {name:'Пункт медицинской помощи',body:panel('<path d="M33 18h6v8h8v6h-8v8h-6v-8h-8v-6h8z" fill="#c5484a"/>')}
 ]}
];
function icon(e,sign){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72">'+sign.body+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:sign.name,width:'72',height:'72',style:'display:block;max-width:100%;height:auto'});
}
function signGroups(e,groups,done){
 return e('div',{'aria-label':'Ряды дорожных знаков',style:'display:grid;gap:.55rem'},
  ...groups.map(g=>e('section',{style:'padding:.35rem 0;border-bottom:1px solid currentColor', 'data-sign-group':g.id},
   e('p',{style:'margin:.25rem 0;'},g.id+') ',e('strong',{style:'display:inline-block;min-width:9ch;border-bottom:1px solid currentColor','aria-label':done?g.group:'Место для названия группы'},done?g.group:' ')),
   e('div',{style:'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem'},
    ...g.signs.map(s=>e('figure',{style:'margin:0;text-align:center;display:grid;justify-items:center;gap:.25rem;overflow-wrap:anywhere;'},
      done?icon(e,s):e('span',{style:'display:block;width:min(64px,95%);height:57px;border:1px solid currentColor;border-radius:.45rem','aria-label':'Место для знака'},' '),e('figcaption',{},s.name)))))));
}
export const worldWorkbook2025Part2Page09={
 subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:9,title:'Дорожные знаки',lesson:3,lessonLabel:'§ 3. Дорожные знаки',section:'Наша безопасность',first:1,
 coverage:'partial-reference',coverageNote:'Справочное продолжение разворота 8–9. Отдельная страница в указателе 2025 года не выделена.',
 continuationOf:{page:8,number:1,items:['в','г','д']},
 tasks:[
  {number:1,prompt:'Продолжение задания № 1 с предыдущей страницы. Подбери знаки для рядов в–д и подпиши их группы.',items:['Справочный разворот 8–9: в указателе 2025 года эти ряды показаны вместе с началом задания.'],
   illustration:e=>signGroups(e,groups,false),workedIllustration:e=>signGroups(e,groups,true),
   work:['в) Предписывающие: движение направо, налево и прямо.','г) Знаки особых предписаний: остановка трамвая; остановка автобуса и (или) троллейбуса; пешеходный переход.','д) Знаки сервиса: автозаправочная станция; пункт питания; пункт медицинской помощи.'],
   steps:['Белые стрелки на синем круге задают направление. Синие знаки остановок и перехода обозначают конкретные места с особым порядком движения.','Знаки сервиса подсказывают, где можно заправиться, поесть или обратиться за медицинской помощью.']}
 ]};
