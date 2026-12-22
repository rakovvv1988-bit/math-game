const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const loose=['Лист_я в поле пож_лтели.','В класс вошла учит_льница.','В_сёлые б_льчата резвились у сосны.','На тр_винку сел з_лёный кузнечик.','В_дяной паук м_стерит домик из воздуха.'];
const rows=[
 [['Листья',1],' в поле ',['пожелтели',2],'.'],
 ['В класс ',['вошла',2],' ',['учительница',1],'.'],
 ['Весёлые ',['бельчата',1],' ',['резвились',2],' у сосны.'],
 ['На травинку ',['сел',2],' зелёный ',['кузнечик',1],'.'],
 ['Водяной ',['паук',1],' ',['мастерит',2],' домик из воздуха.']
];
const mark=(e,parts)=>e('p',{},...parts.map(t=>Array.isArray(t)?e('span',{style:'text-decoration:underline;text-decoration-style:'+(t[1]===2?'double':'solid')+';','aria-label':t[0]+(t[1]===2?', сказуемое':', подлежащее')},t[0]):t));
const diagram=(e,left,right)=>e('table',{style:'text-align:center;border-spacing:.65rem .15rem;','aria-label':'Схема зависимых членов: '+left+' и '+right},
 e('tbody',{},e('tr',{},e('th',{},'П.'),e('td',{},'—'),e('th',{},'Ск.')),
 e('tr',{},e('td',{},'↓ '+left),e('td',{}),e('td',{},'↓ '+right)),
 e('tr',{},e('td',{},'Вт. чл.'),e('td',{}),e('td',{},'Вт. чл.'))));
const pre=[['Белка',' в дупле орешки ','грызёт','.'],['С неба ','падал',' мокрый ','снежок','.'],['Краснеют',' гроздья ','рябины','.']];
const choices=e=>e('ul',{style:'list-style:none;padding-inline-start:0;'},...pre.map((row,i)=>e('li',{},e('span',{'aria-label':'Не отмечено'},'☐ '),...row.map((w,j)=>(i===1?[1,3]:[0,2]).includes(j)?e('strong',{},w):w))));
export const pageRuWorkbookPart1_2025_14={...base,page:14,title:'Главные и второстепенные члены предложения',section:'Предложение',first:28,tasks:[
 {number:28,title:'Грамматические основы и две схемы',prompt:'Вставь буквы и подчеркни главные члены в пяти предложениях. Найди и выпиши предложение к каждой из двух схем.',items:loose,
 illustration:e=>e('div',{},diagram(e,'какие?','где?'),diagram(e,'какой?','куда?'),lines(e,2)),
 work:['Буквы по строкам: ь, е; е; е, е; а, е; о, а.','Основы: листья пожелтели; учительница вошла; бельчата резвились; кузнечик сел; паук мастерит.','К первой схеме — №3, ко второй — №4.'],
 steps:['Бельчата какие? весёлые; резвились где? у сосны. Кузнечик какой? зелёный; сел куда? на травинку. Порядок слов в предложении может отличаться от расположения условных обозначений на схеме.'],
 workedIllustration:e=>e('div',{},...rows.map(r=>mark(e,r)),ruled(e,'Весёлые бельчата резвились у сосны.'),ruled(e,'На травинку сел зелёный кузнечик.'))},
 {number:29,title:'Найди ошибку в выделенной основе',prompt:'Отметь предложение, в котором основа выделена неверно. Перепиши его и подчеркни основу правильно.',items:[],
 illustration:e=>e('div',{},choices(e),lines(e,1)),
 work:['Ошибочно выделена основа в третьем предложении. Правильная основа: «гроздья краснеют».'],
 steps:['Краснеют что? Гроздья. «Гроздья» — подлежащее (одна линия), «краснеют» — сказуемое (две линии). «Рябины» поясняет гроздья: гроздья чего? рябины. Подчёркивать это слово как главный член нельзя.'],
 workedIllustration:e=>mark(e,[['Краснеют',2],' ',['гроздья',1],' рябины.'])}
]};
