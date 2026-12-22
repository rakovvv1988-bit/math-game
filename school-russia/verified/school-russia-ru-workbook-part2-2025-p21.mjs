const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const pairs=[['Жареный к_ртоф_ль','жареный картофель','м. р.'],['новое пианино','новое пианино','ср. р.'],['яичный шампунь','яичный шампунь','м. р.'],['ш_рокое ш_ссе','широкое шоссе','ср. р.'],['ст_льной рельс','стальной рельс','м. р.'],['вкусное какао','вкусное какао','ср. р.'],['красивый тюль','красивый тюль','м. р.'],['ч_рный кофе','чёрный кофе','м. р.'],['извес_ная ф_мил_я','известная фамилия','ж. р.'],['русское имя','русское имя','ср. р.'],['мал_нькая мышь','маленькая мышь','ж. р.'],['красный п_м_дор','красный помидор','м. р.']];
const nouns=['уха','окунь','ёрш','пескарь','уклейка','уху','лук','картошка','соль','перчика'];
export const pageRuWorkbookPart2_2025_21={...base,page:21,title:'Род имён существительных',section:'Имя существительное',first:41,tasks:[
 {number:41,title:'Как назвать стихотворение об ухе',prompt:'Прочитай стихотворение Н. Кнушевицкой и запиши заголовок перед текстом. Подчеркни существительные мужского рода, для остальных укажи род.',
 items:[],illustration:e=>e('div',{},lines(e,1),e('p',{},'Ориентир: автор шутливо перечисляет, что кладут в уху. Имена существительные в порядке текста: '+nouns.join(', ')+'.')),
 work:['Вариант заголовка: «Вкусная уха».','Мужской род: окунь, ёрш, пескарь, лук, перчика (начальная форма «перчик»). Женский род: уха и её форма «уху», уклейка, картошка, соль.'],
 steps:['Слово «уха» женского рода, даже в форме «в уху». Для «перчика» сначала восстанови форму «перчик», затем подставь «он мой».'],
 workedIllustration:e=>e('div',{},ruled(e,'Вкусная уха'),e('p',{},...['окунь','ёрш','пескарь','лук','перчика'].flatMap((t,i)=>[e('u',{},t),i===4?'.':', '])))},
 {number:42,title:'Найди род по прилагательному',prompt:'Вставь пропущенные буквы и объясни написание. Укажи род каждого существительного по прилагательному, объясни «чёрный кофе» и запиши своё предложение с одним сочетанием.',
 items:pairs.map(t=>t[0]),illustration:e=>lines(e,2),
 work:pairs.map(([,w,r])=>w+' — '+r).concat(['Чёрный кофе — кофе без молока и сливок.','Пример: «Через реку протянулось широкое шоссе».']),
 steps:['«Картофель», «шоссе», «фамилия» и «помидор» сверяй по словарю. В «широкое» ши пишем с и; «стальной» проверяем «сталь»; «чёрный» — «чернеть»; т в «известная» — «известен»; «маленькая» пишем с суффиксом -еньк-.','Определи род по словам «какой?», «какая?», «какое?». В школьной записи «чёрный кофе» показывает мужской род, а «вкусное какао» — средний.'],
 workedIllustration:e=>e('div',{},...pairs.map(([,w,r])=>ruled(e,w+' — '+r)),ruled(e,'Вдоль реки тянулось широкое шоссе.'))}
]};
