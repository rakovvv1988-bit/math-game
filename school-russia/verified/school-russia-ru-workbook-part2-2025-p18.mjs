const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const labels=['творог','шахматы','бутерброд','сливки','ноутбук','кофе'];
const picked=['творог','шахматы','сливки','кофе'];
const grid=(e,show)=>e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.3rem;'},...labels.map(w=>e('p',{},e('span',{'aria-label':show&&picked.includes(w)?'Отмечено':'Не отмечено'},show&&picked.includes(w)?'☑ ':'☐ '),w,show&&picked.includes(w)?(['творог','кофе'].includes(w)?' (ед. ч.)':' (мн. ч.)'):'')));
export const pageRuWorkbookPart2_2025_18={...base,page:18,title:'Число имён существительных',section:'Имя существительное',first:33,tasks:[
 {number:33,title:'Существительные только в одном числе',prompt:'Отметь слова, которые употребляются только в одном числе, и подпиши это число.',items:[],illustration:e=>grid(e,false),
 work:['Творог и кофе — только единственное; шахматы и сливки — только множественное. Бутерброд и ноутбук меняются по числам.'],
 steps:['Одно слово может обозначать продукт или игру, но грамматическое число определяется его формой. «Чашки кофе» не превращают само слово «кофе» во множественное число.'],
 workedIllustration:e=>grid(e,true)},
 {number:34,title:'Как дети назвали сметану',prompt:'По отрывку С. Лавровой назови общие звуки в придуманных словах и сравни их суффиксы. Подчеркни неодушевлённое существительное, которое употребляется только в одном числе, и укажи это число.',
 items:['Ориентир: две маленькие сестры называли сметану по-своему. Слова для сравнения: «сметанка», «супанька», «запитанка». В объяснении упомянуто «питание».'],
 work:['В придуманных словах повторяются звуки [к] и [а]; окончания звучат похоже. Суффиксы различаются: сметан-к-а, суп-аньк-а, за-пит-а-нк-а.','В образце подчёркиваем «питание» — неодушевлённое, единственное число. «Сметана» как название продукта тоже обычно употребляется только в единственном числе.'],
 steps:['Сходное звучание ещё не доказывает одинаковый суффикс. Сравни, от какого слова образовано каждое название: сметана, суп, питание.'],
 workedIllustration:e=>e('p',{},e('u',{},'питание'),' — ед. ч.')},
 {number:35,title:'Загадка с расписными крыльями',prompt:'Вставь недостающие буквы и выбери из скобок существительные нужного числа. Отгадку запиши перед загадкой.',
 items:[],illustration:e=>e('div',{},lines(e,1),e('p',{},'На б_льшой цв_тной _____ (к_вёр, к_вры); села _____ (эск_дрилья, эск_дрильи); расп_сные _____ (крыло, крыл_я).')),
 work:['большой, цветной, ковёр, эскадрилья, расписные, крылья.','Отгадка: бабочки. Цветной ковёр здесь напоминает цветочную поляну, «эскадрилья» — группу бабочек, а расписные полосы и пятна есть на крыльях.'],
 steps:['«Большой цветной» согласуется с «ковёр» в единственном числе. «Села» — сказуемое к слову «эскадрилья», тоже единственное. «Расписные» — форма множественного числа, значит нужны «крылья».'],
 workedIllustration:e=>e('div',{},ruled(e,'Бабочки'),ruled(e,'ковёр — эскадрилья — крылья'))}
]};
