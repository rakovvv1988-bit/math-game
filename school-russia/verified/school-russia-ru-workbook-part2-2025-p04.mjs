const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const gaps=['именами _____','имён _____','именами _____','обозначаются _____','употребляются _____'];
const words=['В','костяном','горшочке','сладенькая','каша','варилась','на','солнце'];
const result='В костяном горшочке сладенькая каша варилась на солнце.';
const pot=e=>glyph(e,'Горшочек и лёгкий пар над ним','<path d="M56 34c-16-9 12-10 4-20m15 19c-17-12 15-13 9-27" fill="none" stroke="#90a5ba" stroke-width="2.5"/><path d="M35 44q32-8 64 0c-5 5-6 7-5 13 3 16-10 22-27 21S37 72 40 56q2-6-5-12Z" fill="#ab6752" stroke="#784b47" stroke-width="2"/><ellipse cx="67" cy="44" rx="33" ry="5" fill="#e1ae78" stroke="#784b47" stroke-width="2"/><path d="M47 64q16 6 37 0" fill="none" stroke="#c58d6f" stroke-width="2"/>');
export const pageRuWorkbookPart2_2025_04={...base,page:4,title:'Что такое части речи?',section:'Части речи',first:2,tasks:[
 {number:2,title:'Пять пропущенных названий',prompt:'Прочитай объяснение Л. Тростенцовой в тетради. Впиши пять названий частей речи в нужной форме.',
 items:['Слова, называющие предметы, являются '+gaps[0]+'.','Признаки предметов передают с помощью '+gaps[1]+'.','Количество предметов обозначается '+gaps[2]+'.','Действия предметов '+gaps[3]+'.','Чтобы указать на предмет, не называя его, '+gaps[4]+'.'],
 work:['Существительными, прилагательных, числительными, глаголами, местоимения.'],
 steps:['Сопоставь каждое значение с вопросом: кто? что?; какой?; сколько?; что делать? Местоимение может заменить название предмета: не «девочка», а «она». Учитывай слова перед пропуском, чтобы выбрать окончание.']},
 {number:3,title:'Загадка про костяной горшочек',prompt:'Вставь четыре буквы, объясни написание. Собери и запиши предложение-загадку и отгадку. Укажи части речи и подчеркни главные члены предложения.',
 items:['В к_стяном горшочке, слад_нькая каша, в_рилась на со_нце.'],
 illustration:e=>e('div',{},pot(e),lines(e,2),e('p',{},'(_____)')),
 work:[result,'Отгадка: орех, имя существительное.','Части речи по порядку: предлог, прилагательное, существительное, прилагательное, существительное, глагол, предлог, существительное.','Основа: каша варилась.'],
 steps:['Костяной — кость, сладенькая — суффикс -еньк-, варилась — варка, солнце — солнечный (л слышится). Отгадка: скорлупа ореха похожа на твёрдый горшочек, ядро — на то, что внутри.'],
 workedIllustration:e=>e('div',{},e('p',{},words.slice(0,4).join(' ')+' ',mark(e,'каша',1),' ',mark(e,'варилась',2),' на солнце.'),ruled(e,'(Орех.)'))}
]};
