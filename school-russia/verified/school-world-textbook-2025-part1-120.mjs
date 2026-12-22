function aquaticFlower(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 return picture('Водное растение с плавающими округлыми листьями и небольшими светлыми цветками.',260,175,'<rect width="260" height="175" rx="15" fill="#d3e6e3"/><path d="M0 101q106-9 260 0v74H0z" fill="#b4d7d4"/><g fill="#8cae81" stroke="#789b72" stroke-width="2"><path d="M115 113q-36-41-63-16-9 32 63 16l-20-8zM150 103q48-34 75-10 11 28-75 10l23-9zM111 128q-58 6-59 31 37 15 59-31l-19 10zM135 130q62 7 64 34-30 12-64-34l18 11z"/></g><path d="M126 136q-15-50-14-89m18 87q13-56 34-79m-37 80-24 26m24-26 22 32m-24-33-2 39" fill="none" stroke="#789b72" stroke-width="3"/><g fill="#f3ede0"><path d="M111 47q-17-12-5-21 10-3 10 12 6-23 16-14 4 9-11 20 17-3 14 8-11 5-24-5z"/><path d="M165 58q-20-13-7-19 9-3 10 10 5-19 15-12 5 7-11 18 16 0 13 8-8 7-20-5z"/></g>');
}
function lifeSteps(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const rows=[
 ['<ellipse cx="57" cy="39" rx="8" ry="15" fill="#bead8a"/><path d="M56 26v25m-3-24-2 23m9-23 1 24" stroke="#e0cba3" stroke-width="1"/>','<path d="M34 61q29-13 47-46" fill="none" stroke="#83a171" stroke-width="4"/><g fill="#81996b" stroke="#586b4d" stroke-width="1.5"><circle cx="47" cy="51" r="7"/><circle cx="55" cy="44" r="7"/><circle cx="62" cy="36" r="7"/><circle cx="69" cy="27" r="7"/><circle cx="76" cy="19" r="7"/></g>','<path d="M27 16q37-10 67 5M63 16v13" stroke="#829870" stroke-width="4" fill="none"/><path d="M54 31q9-9 17 0l6 12-10 19-13-7-5-14z" fill="#a88a6e"/><path d="M52 39l18 1m-20 7 19 1m-16 7 15 1" stroke="#d1ad8d" stroke-width="2"/>','<text x="60" y="46" text-anchor="middle" font-size="35">🦋</text>'],
 ['<g fill="#e1ead5" stroke="#819b85" stroke-width="2"><circle cx="52" cy="31" r="8"/><circle cx="68" cy="29" r="8"/><circle cx="43" cy="44" r="8"/><circle cx="59" cy="44" r="8"/><circle cx="75" cy="43" r="8"/><circle cx="53" cy="56" r="8"/><circle cx="68" cy="56" r="8"/></g><path d="M51 31h1m17-2h1m-27 15h1m15 0h1m15-1h1m-23 13h1m14 0h1" stroke="#526850" stroke-width="4" stroke-linecap="round"/>','<path d="M27 58q17-19 34-15 17-28 37-18 25 21-8 26-21-9-33 0-19 16-30 7z" fill="#8f956c"/><circle cx="96" cy="33" r="2" fill="#455a4a"/>','<path d="M27 58q17-19 34-15 17-28 37-18 25 21-8 26-21-9-33 0-19 16-30 7z" fill="#88996e"/><path d="M78 42 65 61l-11 0m35-17-2 15 11-2" stroke="#72885f" stroke-width="5"/><circle cx="96" cy="33" r="2" fill="#455a4a"/>','<text x="60" y="46" text-anchor="middle" font-size="35">🐸</text>']
 ];
 const color=['#efead4','#d4e6df'];
 return e('div',{'aria-label':'Две последовательности рисунков',style:'display:grid;gap:.45rem;margin:.75rem 0'},...rows.map((row,i)=>{
 const art=row.map((shape,j)=>'<g transform="translate('+(21+j*141)+' 8)"><rect width="121" height="65" rx="11" fill="'+color[i]+'"/>'+shape+'</g>').join('');
 return picture('Ряд '+(i+1),600,82,'<rect width="600" height="82" rx="12" fill="#e7ecd9"/>'+art);
 }));
}
const review='Проверим себя';
export const worldTextbook2025Part1Page120={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:120,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,title:'Проверим себя: растения и развитие животных',first:9,
introParagraphs:['Продолжение №8 со с. 119: кто правильно составил цепь? А) Витя, Б) Оля, В) Дина. Модели и разбор находятся на с. 119.'],
sections:[{id:'review',title:review,technicalNumbers:[9,10]}],
tasks:[
{number:9,section:review,sectionId:'review',prompt:'Определи растение на рисунке по атласу и выясни, кто из ребят прав.',items:['А) Серёжа — купальница.','Б) Полина — ежеголовник.','В) Витя — стрелолист.','Г) Ира — водокрас.'],work:['Г) Ира. Это водокрас.'],steps:['У водокраса плавающие округлые листья с выемкой и небольшие белые цветки. У стрелолиста листья часто стреловидные, у ежеголовника другой вид листьев и соцветий, у купальницы — жёлтый цветок.'],illustration:aquaticFlower},
{number:10,section:review,sectionId:'review',prompt:'О чём рассказывают два ряда рисунков?',items:['А) О способах питания.','Б) О развитии животных.','В) О цепях питания.','Г) О классификации животных.'],work:['Б) О развитии животных. Вверху стадии развития бабочки, внизу — лягушки.'],steps:['В каждом ряду меняется один организм по мере роста: от яйца или икры до взрослой особи. Это не последовательность поедания разных организмов.'],illustration:lifeSteps}
]
};
