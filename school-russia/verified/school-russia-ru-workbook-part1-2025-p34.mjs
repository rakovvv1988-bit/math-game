const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const verify=(p,t,n,images)=>{const v=verification(p,t,n);return {...v,provenance:{...v.provenance,reference2025ImagesVerified:images,note:v.provenance.note+((t.every(k=>images.includes(k)))?'':' Отдельные изображения вкладки 2025 недоступны; полный состав, условия и нумерация сверены с печатным листом и независимым указателем.')}};};
const mark=(e,t,k)=>e('span',{style:'text-decoration:underline '+(k===2?'double':'solid')+';','aria-label':t+(k===2?', сказуемое':', подлежащее')},t);
const sentence=[['На','предлог'],['травинке','сущ.'],['греют','глагол'],['спинки','сущ.'],['золотые','прил.'],['паучки','сущ.']];
const nums=[4,5,7,6,8];
const pieces=['100лица','40а','3буна','7я','с3ж'];
const keys=['столица','сорока','трибуна','семья','стриж'];
export const pageRuWorkbookPart1_2025_34={...base,page:34,title:'Части речи',section:'Слово в языке и речи',first:80,tasks:[
 {number:80,title:'Предложение о паучках',prompt:'Подпиши часть речи над каждым словом, подчеркни грамматическую основу и выпиши словосочетания.',items:['На травинке греют спинки золотые паучки.'],illustration:e=>lines(e,2),
 work:['На — предлог; травинке, спинки, паучки — существительные; греют — глагол; золотые — прилагательное.','Основа: паучки греют. Словосочетания: греют (где?) на травинке; греют (что?) спинки; паучки (какие?) золотые.'],
 steps:['Найди, кто выполняет действие. Вопросом от сказуемого отличи предмет действия «спинки» от подлежащего «паучки». «На травинке» относится к глаголу.'],
 workedIllustration:e=>e('p',{style:'display:flex;flex-wrap:wrap;gap:.45rem;'},...sentence.map(([w,p],i)=>e('span',{style:'display:inline-grid;text-align:center;'},e('small',{},p),[2,5].includes(i)?mark(e,w,i===2?2:1):w)),'.')},
 {number:81,title:'Пять чисел словами',prompt:'Замени числа именами числительными и запиши каждое рядом с подходящим существительным.',items:nums.map(String),
 illustration:e=>e('div',{},ruled(e,'Четыре утёнка, _____'),lines(e,1)),
 work:['Четыре утёнка, пять мышат, семь цыплят, шесть щенят, восемь котят.'],
 steps:['Сохрани порядок: 4, 5, 7, 6, 8. После четырёх в образце «утёнка», после пяти и больше подходят формы «мышат», «цыплят» и подобные. Можно подобрать другие существительные.'],
 workedIllustration:e=>ruled(e,'Четыре утёнка, пять мышат, семь цыплят, шесть щенят, восемь котят.')},
 {number:82,title:'Пять числовых ребусов',prompt:'Расшифруйте ребусы в паре. Запиши слова и объясни их значения.',items:[],
 illustration:e=>e('div',{},e('p',{style:'display:flex;flex-wrap:wrap;gap:.45rem;'},...pieces.map(t=>e('span',{style:'border:1px solid var(--sheet-line,currentColor);padding:.25rem .4rem;'},t))),lines(e,1)),
 work:['Столица — главный город страны; сорока — птица; трибуна — место для выступающего или места для зрителей; семья — родные люди; стриж — быстрая птица с длинными узкими крыльями.'],
 steps:['Прочитай цифру словом: сто + лица; сорок + а; три + буна; семь + я; с + три + ж. «Трибуна» и «стриж» одинаково начинаются звуками «три» внутри ребуса.'],
 workedIllustration:e=>ruled(e,keys.join(', ')+'.')},
 {number:83,title:'Три вежливых слова',prompt:'Объясни, когда говорят эти слова. Спиши их и составьте в паре небольшой устный диалог с любыми из них.',
 items:['Извините. Пожалуйста. Спасибо.'],illustration:e=>lines(e,1),
 work:['«Извините» — когда просят прощения или вежливо обращаются к незнакомому. «Пожалуйста» — в просьбе или в ответ на благодарность. «Спасибо» — когда благодарят.','— Извините, пожалуйста, где вход в библиотеку? — За углом. — Спасибо! — Пожалуйста.'],
 steps:['Каждый раз подбирай слово под ситуацию: в просьбе вежливо сказать «пожалуйста», а после помощи поблагодарить.'],
 workedIllustration:e=>ruled(e,'Извините. Пожалуйста. Спасибо.')}
]};
