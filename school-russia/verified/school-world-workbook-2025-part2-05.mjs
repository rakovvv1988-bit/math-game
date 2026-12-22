// Pleshakov, 3rd grade, workbook, 2025 page-numbered reference, part 2 p.5.
const scenes=[
 {kind:'side',key:'а',pos:'слева',safe:false,alt:'Двое детей балансируют на бордюре около дороги.'},
 {kind:'side',key:'а',pos:'справа',safe:true,alt:'Дети идут по тротуару вдали от его края.'},
 {kind:'cross',key:'б',pos:'слева',safe:true,alt:'На пешеходном светофоре красный. Дети стоят на тротуаре перед зеброй.'},
 {kind:'cross',key:'б',pos:'справа',safe:false,alt:'Дети остановились играть посреди зебры.'},
 {kind:'stop',key:'в',pos:'слева',safe:false,alt:'Дети играют рядом с остановкой у края проезжей части.'},
 {kind:'stop',key:'в',pos:'справа',safe:true,alt:'Дети спокойно сидят на скамейке у остановки, в стороне от дороги.'}
];
function person(x,y,c,pose){
 const arms=pose==='play'?'M-4 0l-10-6m18 6 10-7':'M-4 1l-6 7m14-7 6 7';
 const legs=pose==='sit'?'M-3 10v5h6v7m0-12 8 6v6':pose==='play'?'M-2 10l-5 13m9-13 9 10':'M-2 10l-3 12m7-12 3 12';
 return '<g transform="translate('+x+','+y+')"><circle cx="0" cy="-12" r="6" fill="#e1a584"/><path d="'+arms+' '+legs+'" fill="none" stroke="#304058" stroke-width="2.8" stroke-linecap="round"/><rect x="-6" y="-6" width="12" height="17" rx="4" fill="'+c+'"/></g>';
}
function sceneSvg(kind,safe){
 const pavement='<rect width="187" height="95" rx="11" fill="#dbeaf2"/><path d="M0 11h187v55H0z" fill="#e9e4d8"/><path d="M0 65h187m-187 3h187" stroke="#6c7788" stroke-width="2"/><path d="M0 69h187v26H0z" fill="#6e7885"/>';
 if(kind==='side')return pavement+'<rect x="3" y="13" width="25" height="41" fill="#f3bd91"/><rect x="13" y="19" width="8" height="12" fill="#cfdeeb"/><path d="M136 79h27l6 7h-44l2-7zm4-5h15l5 5h-24z" fill="#e19d63"/><circle cx="135" cy="87" r="3" fill="#3c4353"/><circle cx="158" cy="87" r="3" fill="#3c4353"/>'+
  (safe?person(61,32,'#597bab','walk')+person(97,33,'#956b9c','walk'):person(60,45,'#597bab','play')+person(100,45,'#956b9c','play'));
 if(kind==='cross')return pavement+
  [67,80,93,106,119].map(x=>'<path d="M'+x+' 72h8v20h-8z" fill="#fffdf3"/>').join('')+
  (safe?'<path d="M36 58V16" stroke="#526072" stroke-width="3"/><rect x="31" y="14" width="11" height="22" rx="4" fill="#475266"/><circle cx="36.5" cy="20" r="3" fill="#f07669"/><circle cx="36.5" cy="29" r="3" fill="#728294"/>'+person(84,36,'#df9f60','walk')+person(111,36,'#597bab','walk'):
   person(85,62,'#df9f60','play')+person(123,63,'#597bab','play'));
 return pavement+
  '<path d="M32 63V16H129V63M32 18h97" stroke="#51888c" stroke-width="4" fill="none"/><rect x="36" y="21" width="90" height="39" fill="#cee7e6"/><path d="M53 51h60m-53 0v9m43-9v9" stroke="#866553" stroke-width="3"/><path d="M144 62V21" stroke="#4a667e" stroke-width="2"/><rect x="138" y="15" width="13" height="12" rx="2" fill="#678fac"/>'+
  (safe?person(73,40,'#b67a9e','sit')+person(99,40,'#5d85a9','sit'):person(62,57,'#b67a9e','play')+person(107,58,'#5d85a9','play'));
}
function card(e,scene,done){
 const caption=scene.key+') '+scene.pos;
 const mark=done?(scene.safe?'зелёный':'красный'):'Место для отметки';
 const fill=done?(scene.safe?'#4b9865':'#c05258'):'transparent';
 const draw='<svg xmlns="http://www.w3.org/2000/svg" width="187" height="95" viewBox="0 0 187 95">'+sceneSvg(scene.kind,scene.safe)+'</svg>';
 return e('figure',{style:'margin:0;max-width:187px'},
  e('img',{src:'data:image/svg+xml,'+encodeURIComponent(draw),alt:scene.alt,width:'187',height:'95',style:'display:block;max-width:100%;height:auto'}),
  e('figcaption',{},caption+' ',e('span',{style:'display:inline-block;width:1em;height:1em;vertical-align:middle;border:1px solid currentColor;border-radius:50%;background:'+fill,'aria-label':mark}),
   ...(done?[e('span',{},' '+mark)]:[])));
}
function roadGrid(e,done){
 return e('div',{'aria-label':'Три пары рисунков о дороге',style:'display:grid;gap:.45rem'},
  ...[0,2,4].map(i=>e('div',{style:'display:grid;grid-template-columns:repeat(2,minmax(0,187px));gap:.5rem'},...scenes.slice(i,i+2).map(s=>card(e,s,done)))));
}
export const worldWorkbook2025Part2Page05={
 subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:5,title:'Чтобы путь был счастливым',lesson:2,lessonLabel:'§ 2. Чтобы путь был счастливым',section:'Наша безопасность',first:1,
 tasks:[
  {number:1,prompt:'Запиши три главных правила безопасного поведения пешехода.',items:[],
   work:['Ходи по тротуару или по дорожке, где разрешено идти пешеходам.','Переходи дорогу по обозначенному переходу; если есть подземный или надземный переход, пользуйся им.','Когда переход регулируется, дождись зелёного сигнала для пешеходов и убедись, что машины остановились.'],
   steps:['Три правила отвечают на вопросы: где идти, где переходить и что проверить перед переходом. Даже на зелёный важно убедиться, что переход безопасен.']},
  {number:2,prompt:'Рассмотри три пары рисунков. Отметь безопасное поведение зелёным кружком, опасное — красным.',items:[],
   illustration:e=>roadGrid(e,false),workedIllustration:e=>roadGrid(e,true),
   work:['а) Слева — красный, справа — зелёный.','б) Слева — зелёный, справа — красный.','в) Слева — красный, справа — зелёный.'],
   steps:['а) Нельзя играть на бордюре у машин; лучше идти по тротуару в стороне от края.','б) На красный ждут на тротуаре. Переход не место для игры и остановок без необходимости.','в) На остановке жди транспорт вдали от проезжей части. Подходи к дверям после полной остановки транспорта.']}
 ]};
