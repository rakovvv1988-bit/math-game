const phase=(page,title,lesson,first,tasks)=>({subject:'world',kind:'workbook',year:2025,editionYear:2025,part:1,page,title,lesson,lessonLabel:'§ '+lesson+'. '+title,section:'Приложение',first,tasks});
const partial=coverageNote=>({partial:true,coverage:'partial-reference',coverageNote});
const br='1px solid currentColor', box='border:'+br+';border-radius:.7rem;padding:.42rem;text-align:center;min-width:0;overflow-wrap:anywhere';
const grid='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8.6rem),1fr));gap:.5rem;max-width:680px';
const grid3='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.4rem;max-width:680px';
function svg(e,body,alt,w=140,h=106){
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:100%;height:auto;max-width:'+w+'px;display:block;margin:.25rem auto'});
}
function table(e,headers,rows,aria){
 return e('table',{style:'border-collapse:collapse;width:100%;max-width:730px;table-layout:fixed','aria-label':aria},
  e('thead',{},e('tr',{},...headers.map(h=>e('th',{scope:'col',style:'text-align:left;padding:.38rem;border:'+br+';overflow-wrap:anywhere'},h)))),
  e('tbody',{},...rows.map(row=>e('tr',{},...row.map((cell,i)=>e(i===0?'th':'td',{...(i===0?{scope:'row'}:{}),style:'padding:.35rem;text-align:left;border:'+br+';overflow-wrap:anywhere;font-weight:'+(i===0?600:400)},cell||' '))))));
}
const fields=(e,n,label)=>e('div',{'aria-label':label,style:'max-width:630px'},...Array.from({length:n},()=>e('div',{style:'border-bottom:'+br+';min-height:1.55rem;opacity:.62'},' ')));

const booklet=p=>top+'page-1-'+p;
const printSources=p=>[booklet(p),booklet(83),booklet(84),mdk];
const sourceWarning='Назначение листа видно в сопоставимом печатном издании 2023 года. Отдельный снимок этого номера из тиража 2025 года не найден.';
const art={
 fish:'<path d="M22 57q28-25 64-9l25-13-3 19 3 19-25-13Q52 78 22 57Z" fill="#9fb4a3"/><path d="M55 45l15-12 17 14M48 51l17 12"/><circle cx="32" cy="55" r="2" fill="#384b54"/>',
 boar:'<path d="M25 57q8-30 47-27 21 3 30 23l-5 16h-9l-3 15h-7l-4-17H55l-4 17h-9l-1-21-19 6-8-6 4-9Z" fill="#806b63"/><path d="M36 44l4-17 13 9M96 51l11-6 7 3"/><circle cx="28" cy="53" r="2" fill="#33384c"/>',
 star:'<path d="m64 23 10 23 26-11-18 25 17 22-27-7-8 22-8-22-27 7 17-22-18-25 26 11z" fill="#dda16d"/><circle cx="64" cy="62" r="7" fill="#edc58b"/>',
 shark:'<path d="M18 64q14-15 38-20l18-20 1 17q14 1 27 9l18-16-3 19 3 18-20-10-37 12-29 1z" fill="#9ab0bd"/><path d="M58 67l22 10 3-14"/><circle cx="27" cy="61" r="2" fill="#354455"/>',
 dolphin:'<path d="M18 61q8 1 19-12 15-24 44-16l12-14 3 18q-19 28-37 32l-7 12-2-12H38q-9-3-15 0z" fill="#8bbecb"/><path d="M76 37q12-9 24-1l12 6-9 10-10-5"/><circle cx="46" cy="48" r="2" fill="#374b64"/>',
 frog:'<path d="M34 67q-5-7 7-14-2-11 13-13 12-11 25-2 6 6 7 14t13 12l-9 9-17-1-16 7H36l-9-5z" fill="#91aa69"/><circle cx="68" cy="42" r="4" fill="#f3d288"/><circle cx="68" cy="42" r="2" fill="#384a4e"/><path d="M44 60q12-8 19 3"/>',
 cray:'<path d="M55 49q11-10 21 2l9 23-10 12-18-4-6-20z" fill="#bd856e"/><path d="M58 51 46 39 36 42m15-3-11-9-10 3-7 10 7 9 10-3m35 0 12-11 10 1m-15 1 9-11 11 2 8 8-7 10-10-1 M51 63l-16 6m17 1-13 8m42-19 15 7m-12 3 14 9 m-38-11 17-3 m-13 11 16-3"/>',
 car:'<path d="M23 60h15l14-17h39l12 17h11v18H23z" fill="#db8e78"/><circle cx="45" cy="79" r="8" fill="#465766"/><circle cx="94" cy="79" r="8" fill="#465766"/><path d="M51 58h38L84 47H60z M13 39q19 0 31 16 M12 30q23 2 32 14"/>',
 factory:'<path d="M20 86V55l22-8 20 9 20-10 22 10v30z" fill="#ecd09b"/><path d="M80 53 84 25h11l5 29 M92 21q-8-4-1-10 12-3 16 6 M33 67h12m10 0h12m10 0h12M34 77h11m11 0h11m11 0h11"/>',
 town:'<path d="M23 86V41h24v45 M47 86V27h31v59 M78 86V49h25v37Z" fill="#adc4c9"/><path d="M30 50h10m-10 11h10m-10 11h10 M54 36h17m-17 13h17m-17 13h17m-17 13h17 M85 58h12m-12 11h12m-12 10h12"/>',
 barn:'<path d="m20 58 45-23 45 23v27H20z" fill="#d9a681"/><path d="M20 58h90M45 85V63h41v22M59 35V20h24v21 M55 20h33 M26 77h11m56 0h11"/>',
 tent:'<path d="M25 80 66 29l44 51z" fill="#d9af72"/><path d="M66 31v49m-9-19 9-12 9 12v19 M20 88h13m55 0h26 M28 91h10m76 0 10 4"/>',
 mouse:'<path d="M24 69q4-13 16-14 16-23 38-13 26 9 13 22-16 19-49 10z" fill="#a89685"/><circle cx="46" cy="50" r="7" fill="#d4ab9b"/><circle cx="35" cy="61" r="2" fill="#372f3c"/><path d="M91 59q30 10 22 25t-25 3"/>',
 mustelid:'<path d="M19 54q-1-14 13-15 13-1 23 8 10-7 23-6t26 9l9 14-9 4-10-11-18-5-11 15-11-5-3-8-16 4z" fill="#a48362"/><circle cx="26" cy="45" r="2" fill="#353c4e"/>',
 slugs:'<path d="M23 67q14-1 26-21 7 0 10 12 23-1 40 14H23z M36 83q18-1 32-19 11 9 30 11l10 10H36z" fill="#b59579"/><path d="M52 48l-4-8m8 9 4-9m14 28 5-9 m1 12 6-8"/>'
};
const aquatic=['Морская звезда','Акула','Щука','Дельфин','Лягушка','Речной рак'];
const scenes=['Мытьё машины','Промышленное предприятие','Городские дома','Животноводческая ферма','Лагерь у воды'];
const soil=['Вода','Перегной','Растворённые соли','Кислород воздуха','Соли'];
const plant=['Кислород','Кислород','Кислород','Вода','Сахар и крахмал','Углекислый газ','Углекислый газ','Углекислый газ','Растворённые соли'];
const set=(e,keys,names)=>e('div',{style:grid,'aria-label':'Справочные карточки приложения'},...keys.map((key,i)=>e('figure',{style:box+';margin:0;border-style:dashed'},svg(e,'<rect x="2" y="2" width="124" height="96" rx="14" fill="#eaf0dc"/><g stroke="#506272" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+art[key]+'</g>',names[i],128,100),e('figcaption',{},names[i]))));
const tags=(e,labels)=>e('div',{style:grid,'aria-label':'Таблички приложения'},...labels.map(n=>e('span',{style:box+';border-style:dashed'},n)));
function extra(page,pageRole,title,reading,extra={}){return {...phase(page,title,null,0,[]),first:null,lessonLabel:'Приложение',pageRole,readingOnly:true,reading,...extra,...partial(sourceWarning)};}
const reverse=(p,previous)=>extra(p,'appendix-reverse','Приложение · оборот',[{title:'Оборот листа приложения',paragraphs:['На обороте нет самостоятельного задания. Карточки находятся на предыдущем листе.']}],{continuationOf:{page:previous,label:'К карточкам на стр. '+previous}});
export const worldWorkbook2025Part1Page77=extra(77,'appendix','Приложение · карточки к стр. 10 и 23',[
 {title:'К странице 10',paragraphs:['Две карточки для задания о природных сообществах.'],illustration:e=>set(e,['fish','boar'],['Щука','Кабан'])},
 {title:'К странице 23',paragraphs:['Карточки животных для работы со схемами водоёмов.'],illustration:e=>set(e,['star','shark','fish','dolphin','frog','cray'],aquatic)}
],{relatedPages:[10,23]});
export const worldWorkbook2025Part1Page78=reverse(78,77);
export const worldWorkbook2025Part1Page79=extra(79,'appendix','Приложение · карточки к стр. 27, 30, 34 и 45',[
 {title:'К странице 27',paragraphs:['Пять ситуаций, в которых может загрязняться вода.'],illustration:e=>set(e,['car','factory','town','barn','tent'],scenes)},
 {title:'К странице 30',paragraphs:['Пять табличек для схемы почвы.'],illustration:e=>tags(e,soil)},
 {title:'К странице 34',paragraphs:['Девять табличек к схеме дыхания и питания растений. Повторы нужны для разных мест на схеме.'],illustration:e=>tags(e,plant)},
 {title:'К странице 45',paragraphs:['Три картинки для задания о цепях питания.'],illustration:e=>set(e,['mouse','mustelid','slugs'],['Грызун','Мелкий хищный зверёк','Слизни'])}
],{relatedPages:[27,30,34,45]});
export const worldWorkbook2025Part1Page80=reverse(80,79);
export const worldWorkbook2025Part1Pages77to80={77:worldWorkbook2025Part1Page77,78:worldWorkbook2025Part1Page78,79:worldWorkbook2025Part1Page79,80:worldWorkbook2025Part1Page80};
const ref=(p,type,notes,back)=>({...checked(p,[],printSources(p),notes,true),locators:printSources(p),sourceYears:[2023],sourceYearNotExact:true,referenceType:type,...(back?{continuationFromPage:back}:{})});
