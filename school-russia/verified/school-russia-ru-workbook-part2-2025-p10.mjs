const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const mk=(e,w,k)=>e('span',{style:'text-decoration:underline '+(k===2?'double':'solid')+';','aria-label':w+(k===2?', сказуемое':', подлежащее')},w);
const songWords=['з_ре','дв_ре','к_ню','з_прягай','ч_рную','з_млицу','з_сей','пш_ницу','_вёс','п_р_ботай'];
const filled=['заре','дворе','коню','запрягай','чёрную','землицу','засей','пшеницу','овёс','поработай'];
const inanim=['заре','день','дворе','сено','плужочек','землицу','пшеницу','овёс','ячмень','день'];
export const pageRuWorkbookPart2_2025_10={...base,page:10,title:'Одушевлённые и неодушевлённые имена существительные',section:'Имя существительное',first:15,tasks:[
 {number:15,title:'По паре синонимов',prompt:'В словаре синонимов на стр. 152 учебника найди по одной паре одушевлённых и неодушевлённых существительных и запиши.',
 items:['Одушевлённые: _____.','Неодушевлённые: _____.'],
 work:['Одушевлённые: лётчик — пилот. Неодушевлённые: ложь — обман.'],
 steps:['Синонимы близки по значению. В первой паре оба слова отвечают на «кто?», во второй — на «что?». Можно выбрать другие подходящие пары из словаря.'],
 workedIllustration:e=>e('div',{},ruled(e,'Одушевлённые: лётчик — пилот.'),ruled(e,'Неодушевлённые: ложь — обман.'))},
 {number:16,title:'Зверобой и зверобой',prompt:'На стр. 154 учебника найди оба значения омонима «зверобой». Запиши толкования и подчеркни одушевлённое существительное.',items:['Зверобой¹ — _____.','Зверобой² — _____.'],
 work:['Зверобой¹ — охотник на зверей. Зверобой² — травянистое растение с жёлтыми цветками.'],
 steps:['Охотник — это «кто?», растение — «что?». Подчёркиваем только первое из двух слов.'],
 workedIllustration:e=>e('div',{},e('p',{},e('u',{},'Зверобой¹'),' — охотник на зверей.'),ruled(e,'Зверобой² — травянистое растение с жёлтыми цветками.'))},
 {number:17,title:'Имена существительные в народной песне',prompt:'Впиши буквы в песне из тетради. Подчеркни неодушевлённые существительные. Одушевлённые выпиши в начальной форме.',
 items:['Ориентир: Ванюша встаёт на заре, кормит коня, пашет землю и сеет хлебные злаки.','Слова с пропусками: '+songWords.join(', ')+'.'],illustration:e=>lines(e,1),
 work:[filled.join(', ')+'.','Неодушевлённые в порядке текста: '+inanim.join(', ')+'.','Одушевлённые в начальной форме: Ванюша, конь.'],
 steps:['«Коню» меняем на «конь», потому что начальная форма отвечает на «кто?». «Ванюша» уже стоит в начальной форме. «День» встречается дважды: в песне отмечаем оба вхождения.'],
 workedIllustration:e=>e('div',{},e('p',{},...inanim.flatMap((w,i)=>[e('u',{},w),i===inanim.length-1?'.':', '])),ruled(e,'Ванюша, конь.'))}
]};
