const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const verify=(p,t,n,images)=>{const v=verification(p,t,n);return {...v,provenance:{...v.provenance,reference2025ImagesVerified:images,note:v.provenance.note+((t.every(k=>images.includes(k)))?'':' Отдельные изображения вкладки 2025 недоступны; полный состав, условия и нумерация сверены с печатным листом и независимым указателем.')}};};
const mark=(e,t,k)=>e('span',{style:'text-decoration:underline '+(k===2?'double':'solid')+';','aria-label':t+(k===2?', сказуемое':', подлежащее')},t);
const words=['Румяное ябл_ко','_____ т_варищ','_____ м_роз','_____ вет_р','_____ к_ртина','_____ л_пата','_____ д_рога','_____ обл_ко'];
const phrases=['румяное яблоко','надёжный товарищ','сильный мороз','порывистый ветер','красивая картина','удобная лопата','широкая дорога','белое облако'];
const verbs=[['Что делать?','пробовать'],['Что сделал?','заварил'],['Что сделал?','пересолил'],['Что делать?','расхлёбывать']];
export const pageRuWorkbookPart1_2025_33={...base,page:33,title:'Части речи',section:'Слово в языке и речи',first:78,tasks:[
 {number:78,title:'Существительные и подходящие признаки',prompt:'Вставь пропущенные буквы и объясни их написание. Добавь к существительным подходящие прилагательные. Запиши предложение с любым сочетанием.',
 items:words,illustration:e=>lines(e,1),
 work:[phrases.join(', ')+'.','Пример предложения: «В саду над дорожкой висело румяное яблоко».'],
 steps:['Пропуски: о, о, о, е, а, о, о, а. Эти школьные словарные написания нужно запомнить и при сомнении сверять в словаре. Прилагательное согласуй с существительным: «белое облако», но «белая лопата».'],
 workedIllustration:e=>ruled(e,'В саду над дорожкой висело румяное яблоко.')},
 {number:79,title:'Что хотел сказать автор «Заповеди повара»',prompt:'По стихотворению А. Усачёва определи главную мысль. Объясни выделенные выражения и слово «заповедь». Подчеркни глаголы и запиши перед каждым вопрос.',
 items:['Ориентир: повар сам приготовил слишком солёную кашу; в конце поэт сравнивает происходящее с рецептом жизни.','Для толкования: «кашу заварил», «самому расхлёбывать», «заповедь».'],
 illustration:e=>e('div',{},e('p',{},'(Что делать?) пробовать, _____'),lines(e,1)),
 work:['Главная мысль: за свои поступки и последствия нужно отвечать самому. «Заварить кашу» — начать хлопотное дело. «Расхлёбывать» — исправлять последствия, разбираться с неприятностями. «Заповедь» — важное правило, которого придерживаются.','Глаголы: '+verbs.map(([q,v])=>'('+q+') '+v).join(', ')+'.'],
 steps:['Два глагола называют уже совершившееся действие, к ним вопрос «что сделал?». «Пробовать» и «расхлёбывать» — неопределённые формы, к ним вопрос «что делать?».'],
 workedIllustration:e=>e('div',{},...verbs.map(([q,v])=>e('p',{},'('+q+') ',e('u',{},v),'.')))}
]};
