const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const word=(e,s,role)=>e('span',{style:'text-decoration:underline;text-decoration-style:'+(role===2?'double':'solid')+';','aria-label':s+(role===2?', сказуемое':', подлежащее')},s);
const marked=(e,...parts)=>e('p',{},...parts.map(t=>Array.isArray(t)?word(e,...t):t));
const editionNote=(page,tasks,next,other)=>{const v=verification(page,tasks,next);return {...v,provenance:{...v.provenance,comparisonPrintedTasks:other,note:'Номера взяты по явной вкладке 2025 и независимо проверены по страницам указателя. Печатный снимок используется для сравнения формы. В другом тираже похожие упражнения могут иметь другие номера; физический экземпляр 2025 и тираж 2026 не подтверждены.'}};};
const pairs=['осветило поляну','солнышко осветило','осеннее солнышко','лесную поляну'];
export const pageRuWorkbookPart1_2025_18={...base,page:18,title:'Словосочетание',section:'Предложение',first:38,tasks:[
 {number:38,title:'Буквы, основы и словосочетания',prompt:'Вставь пропущенные буквы и объясни написание. Подчеркни четыре основы. Из первого и третьего предложений выпиши словосочетания с вопросами.',
 items:['На в_стоке заалела утренняя з_ря.','Ш_роко раскинулась з_лёная гладь океана.','М_дв_жата вес_ло играли на берегу р_ки.','В л_сной т_шине звонко тр_щали кузнечики.'],
 illustration:e=>e('div',{},e('p',{},'Пример, напечатанный в тетради: заалела (где?) на востоке.'),lines(e,4)),
 work:['Буквы по строкам: о, а; и, е; е, е, е, е; е, и, е.','Основы: заря заалела; гладь раскинулась; медвежата играли; кузнечики трещали.','1. Заалела (где?) на востоке; заря (какая?) утренняя.','3. Играли (как?) весело; играли (где?) на берегу; на берегу (чего?) реки.'],
 steps:['«Восток», «заря» и «медведь» при сомнении проверь в словаре; второе е в «медвежата» можно проверить словом «медве́дь». В «широко» ши пишется с и. Остальные проверяем: зе́лень, весе́лье, ре́ки, лес, тишь, треск.'],
 workedIllustration:e=>e('div',{},marked(e,'На востоке ',['заалела',2],' утренняя ',['заря',1],'.'),marked(e,'Широко ',['раскинулась',2],' зелёная ',['гладь',1],' океана.'),marked(e,['Медвежата',1],' весело ',['играли',2],' на берегу реки.'),marked(e,'В лесной тишине звонко ',['трещали',2],' ',['кузнечики',1],'.'))},
 {number:39,title:'Словосочетание или основа',prompt:'Отметь пару, которая не является словосочетанием. Из предложенных пар составь предложение, запиши его и подчеркни основу.',items:[],
 illustration:e=>e('div',{},checks(e,pairs),lines(e,1)),
 work:['«Солнышко осветило» — не словосочетание, а грамматическая основа.','Предложение из всех данных пар: «Осеннее солнышко осветило лесную поляну».'],
 steps:['Подлежащее и сказуемое вместе образуют основу предложения. От «осветило» спроси «что?» (поляну), от «поляну» — «какую?» (лесную), от «солнышко» — «какое?» (осеннее).'],
 workedIllustration:e=>e('div',{},checks(e,pairs,pairs[1]),marked(e,'Осеннее ',['солнышко',1],' ',['осветило',2],' лесную поляну.'))}
]};
