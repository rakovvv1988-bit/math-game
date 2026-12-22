const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const verify=(p,t,n,images)=>{const v=verification(p,t,n);return {...v,provenance:{...v.provenance,reference2025ImagesVerified:images,note:v.provenance.note+((t.every(k=>images.includes(k)))?'':' Отдельные изображения вкладки 2025 недоступны; полный состав, условия и нумерация сверены с печатным листом и независимым указателем.')}};};
const mark=(e,t,k)=>e('span',{style:'text-decoration:underline '+(k===2?'double':'solid')+';','aria-label':t+(k===2?', сказуемое':', подлежащее')},t);
const categories=['Имя существительное','Имя прилагательное','Глагол','Местоимение'];
const examples=['книга, окно, собака','высокий, добрый, ясный','читать, рисовать, бежать','я, ты, он, она, мы'];
const fair=['подн_бесью','м_дведь','л_тит','м_дведь','л_тит','хв_стом','к_гтях','н_сёт','к_ровушку','ч_рно-пёструю','б_лохвостую'];
const hard=['Праз_н_к','_рех','_льбом','п_н_дельн_к','з_ря','п_года','тракт_р','ч_рный','пш_ница','с_рока','р_сунок'];
const accent=['пра́здник','оре́х','альбо́м','понеде́льник','заря́','пого́да','тра́ктор','чёрный','пшени́ца','соро́ка','рису́нок'];
export const pageRuWorkbookPart1_2025_31={...base,page:31,title:'Части речи',section:'Слово в языке и речи',first:73,tasks:[
 {number:73,title:'Примеры четырёх частей речи',prompt:'Для каждой части речи подбери и запиши свои слова.',items:categories.map(t=>t+': _____.'),work:categories.map((t,i)=>t+': '+examples[i]+'.'),steps:['Существительное называет предмет, прилагательное — признак, глагол — действие. Местоимение указывает на кого-либо, не называя его.'],workedIllustration:e=>e('div',{},...categories.map((t,i)=>ruled(e,t+': '+examples[i]+'.')))},
 {number:74,title:'Небылица о летающем медведе',prompt:'Вставь и объясни пропущенные буквы. Назови части речи всех слов и подчеркни одушевлённые существительные. «Да» в тексте выделено как союз.',
 items:['Ориентир: в небылице зверь оказался в небе и держит другое животное.','Слова с пропусками: '+fair.join(', ')+'.'],
 work:['Поднебесью, медведь, летит, медведь, летит, хвостом, когтях, несёт, коровушку, чёрно-пёструю, белохвостую.','Существительные: поднебесью, братцы, медведь, хвостом, ушками, лапками, когтях, коровушку. Прилагательные: чёрно-пёструю, белохвостую. Глаголы: летит, вертит, помахивает, несёт. Местоимение: он. Предлоги: по, во. Союз: да.',
 'Одушевлённые: «братцы», оба вхождения «медведь» и «коровушку».'],
 steps:['Для проверки помогают «не́бо», «полёт», «хвост», «ко́готь», «нёс» и «бе́лый». «Медведь» и «корова» проверь в словаре. В «чёрно-пёстрая» ё после ч проверяем словом «чернеть». Обращение «братцы» всё равно существительное и отвечает на «кто?».'],
 workedIllustration:e=>e('p',{},e('u',{},'братцы'),', ',e('u',{},'медведь'),', ',e('u',{},'медведь'),', ',e('u',{},'коровушку'),'.')},
 {number:75,title:'Ударение и лишнее слово',prompt:'Вставь пропущенные буквы, отметь ударение во всех словах и объясни, какое слово лишнее по части речи.',
 items:[hard.join(', ')+'.'],work:[accent.join(', ')+'.','Лишнее «чёрный»: имя прилагательное. Остальные слова — существительные.'],
 steps:['В «праздник» есть непроизносимая д, проверочное «празден». Буква ё в «чёрный» уже показывает ударение. Существительные отвечают на «кто?» или «что?», а «чёрный» — на «какой?».'],workedIllustration:e=>e('p',{},...accent.flatMap((w,i)=>[i===7?e('u',{},w):w,i===accent.length-1?'.':', ']))}
]};
