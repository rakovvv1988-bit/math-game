const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const verify=(p,t,n,images)=>{const v=verification(p,t,n);return {...v,provenance:{...v.provenance,reference2025ImagesVerified:images,note:v.provenance.note+((t.every(k=>images.includes(k)))?'':' Отдельные изображения вкладки 2025 недоступны; полный состав, условия и нумерация сверены с печатным листом и независимым указателем.')}};};
const mark=(e,t,k)=>e('span',{style:'text-decoration:underline '+(k===2?'double':'solid')+';','aria-label':t+(k===2?', сказуемое':', подлежащее')},t);
const gaps=['д_ревне','_урьян (Б/б)','гор_да','_ышкин (М/м)','ж_л','_ошкин (К/к)','_ван (И/и)','д_р_вянном','д_мишке','пис_ма','_вану (И/и)','_онную (С/с)','ул_цу','_пальный'];
const types=['рассуждение','описание','повествование'];
const feathers=['чёрные','голубовато-серая','красное','короткий','толстый','чёрного'];
export const pageRuWorkbookPart1_2025_32={...base,page:32,title:'Части речи',section:'Слово в языке и речи',first:76,tasks:[
 {number:76,title:'Иван Кошкин и почтальон',prompt:'В отрывке Н. Стожковой выбери строчные и заглавные буквы, заполни остальные пропуски и объясни написание. В первом предложении подчеркни неодушевлённые собственные имена, в последнем — одушевлённое нарицательное.',
 items:['Ориентир: Иван Кошкин жил в деревне возле города, а почтальон приносил ему письма на одну из улиц спального района.','Слова с пропусками: '+gaps.join(', ')+'.'],
 work:['деревне, Бурьян, города, Мышкин, жил, Кошкин, Иван, деревянном, домишке, письма, Ивану, Сонную, улицу, спальный.','Первое предложение: Бурьян и Мышкин. Последнее: почтальон.'],
 steps:['Бурьян, Мышкин и Сонная — названия; Кошкин и Иван — фамилия и имя; поэтому пишем с заглавной. «Спальный» здесь не название. Для гласных помогают горо́док, де́рево/дере́вья и дом. В «жил» жи с и; в «письма» ь смягчает с. «Деревня» и «улица» — словарные.'],
 workedIllustration:e=>e('p',{},'Первое: ',e('u',{},'Бурьян'),', ',e('u',{},'Мышкин'),'. Последнее: ',e('u',{},'почтальон'),'.')},
 {number:77,title:'Узнай птицу по описанию',prompt:'Вставь пропущенные буквы, назови птицу и запиши её название как заголовок. Отметь тип текста. Подчеркни прилагательные и объясни, что они делают в этом тексте.',
 items:[],illustration:e=>e('div',{},lines(e,1),e('p',{},'У птицы верх г_ловы, крыл_я и хвост ч_рные. Спина голубовато-серая, брюшко красное. Клюв к_роткий, толстый, ч_рного цвета.'),checks(e,types)),
 work:['Заголовок: «Снегирь». Тип текста — описание.','головы, крылья, чёрные, короткий, чёрного.','Прилагательные: '+feathers.join(', ')+'. Они передают окраску и форму, помогают узнать птицу.'],
 steps:['Головы — го́ловы, короткий — ко́роток, чёрные — чернеть; в «крылья» нужен разделительный ь. В тексте перечисляются признаки птицы, а не последовательность событий.'],
 workedIllustration:e=>e('div',{},ruled(e,'Снегирь'),checks(e,types,'описание'),e('p',{},...feathers.flatMap((w,i)=>[e('u',{},w),i===feathers.length-1?'.':', '])))}
]};
