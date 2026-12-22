// Pleshakov, workbook 2025, part 2 p.8; first half of a spread.
const danger=body=>'<path d="M36 8 67 62H5z" fill="#fffdf8" stroke="#bd4144" stroke-width="5.6" stroke-linejoin="round"/>'+body;
const limit=body=>'<circle cx="36" cy="36" r="28" fill="#fffdf8" stroke="#bd4144" stroke-width="5.7"/>'+body;
const car=(x,y,color)=>'<g transform="translate('+x+','+y+')"><path d="M1 7l4-6h10l4 6v8H1z" fill="'+color+'"/><path d="M6 3h8l2 4H4z" fill="#fbf8ee"/><path d="M4 13v4m13-4v4" stroke="'+color+'" stroke-width="3"/></g>';
const groups=[
 {id:'а',group:'Предупреждающие',signs:[
  {name:'Дорожные работы',body:danger('<circle cx="32" cy="31" r="3" fill="#333d4b"/><path d="m31 35 6 6 6 1m-6-1-3 9-7 6m7-6 7 6m-2-20 8 15m3 0 6 6H45z" fill="none" stroke="#333d4b" stroke-width="2.8" stroke-linecap="round"/>')},
  {name:'Дикие животные',body:danger('<path d="m17 48 10-10 14 2 4-10 5 1-3 8-4 5 5 9m-17-13-5 12m6-11 5 10m8-21-2-5m3 5 4-5" fill="none" stroke="#333d4b" stroke-width="3.3" stroke-linecap="round"/>')},
  {name:'Скользкая дорога',body:danger(car(27,30,'#313b49')+'<path d="M26 49q-8 7 2 8m16-9q-8 7 2 9" fill="none" stroke="#313b49" stroke-width="2.4"/>')}
 ]},
 {id:'б',group:'Запрещающие',signs:[
  {name:'Обгон запрещён',body:limit(car(16,28,'#bd4144')+car(37,28,'#313b49'))},
  {name:'Подача звукового сигнала запрещена',body:limit('<path d="M20 31h12l14-10v29L32 40H20z" fill="#344151"/><path d="M15 16 56 56" stroke="#bd4144" stroke-width="5"/>')},
  {name:'Въезд запрещён',body:'<circle cx="36" cy="36" r="29" fill="#bf4244"/><path d="M17 36h38" stroke="#fffdf8" stroke-width="8"/>'}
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
export const worldWorkbook2025Part2Page08={
 subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:8,title:'Обещание пешехода. Дорожные знаки',lesson:2,lessonLabel:'§ 2. Чтобы путь был счастливым / § 3. Дорожные знаки',section:'Наша безопасность',first:6,
 coverage:'partial-reference',coverageNote:'В справочном издании задания о знаках показаны на развороте 8–9. Здесь начало, продолжение — на следующем листе.',
 tasks:[
  {number:6,prompt:'Составь и запиши торжественное обещание пешехода.',items:[],
   work:['Я обещаю идти по тротуару и переходить дорогу по переходу. На переходе со светофором я дождусь зелёного сигнала, посмотрю по сторонам и убедюсь, что машины остановились. На остановке буду держаться в стороне от края дороги.'],
   steps:['Это пример, не единственно верный текст. Начни с «Я обещаю» и назови несколько конкретных безопасных привычек.']},
  {number:1,prompt:'Дорожные знаки, начало задания на развороте 8–9. Подбери и вырежи из приложения знаки для рядов а–б, подпиши группы. Приклей знаки после проверки учителем.',items:[],
   illustration:e=>signGroups(e,groups,false),workedIllustration:e=>signGroups(e,groups,true),
   work:['а) Предупреждающие: дорожные работы, дикие животные, скользкая дорога.','б) Запрещающие: обгон запрещён, подача звукового сигнала запрещена, въезд запрещён.'],
   steps:['В первом ряду знаки предупреждают о том, что может быть впереди. Во втором — сообщают о запрете.','Остальные три ряда того же задания разбираются отдельно на с. 9.']}
 ]};
