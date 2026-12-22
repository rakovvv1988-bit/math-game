const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const riddle=[
 'Ах, _____ трогайте меня: обожгу и без огня. (Крапива.)',
 'Горшочек умён, _____ дырочек в нём. (Голова.)',
 'Стоит старичок — _____ колпачок. (Подосиновик.)',
 'В воде _____ живём, без _____ пропадём. (Рыбы.)',
 '_____ роще _____ берёзки повстречались тёзки. (Подберёзовик.)',
 'Рос шар бел, дунул _____, _____ шар _____. (Одуванчик.)'
];
const puzzleAnswer=['не (частица)','семь (числительное)','красный (прилагательное)','мы (местоимение), воды (существительное)','в и у (предлоги)','ветер (существительное), и (союз), улетел (глагол)'];
const groups=[['Красный','кр_снота','покр_снеть'],['Место','м_стечко','мес_ный','пом_стить'],['П_сать','п_сьмо','переп_сать','зап_сать']];
export const pageRuWorkbookPart2_2025_05={...base,page:5,title:'Что такое части речи?',section:'Части речи',first:4,tasks:[
 {number:4,title:'Шесть загадок с пропусками',prompt:'В паре восстановите слова в шести загадках и объясните, к какой части речи относится каждое вставленное слово. Выполни разбор по составу выделенных слов.',
 items:riddle,
 work:[...puzzleAnswer.map((a,i)=>(i+1)+'. '+a+'.'),'Состав: голов-а (корень голов-, окончание -а); под-осин-ов-ик-∅; под-берёз-ов-ик-∅ (приставка под-, корни осин-/берёз-, суффиксы -ов-, -ик-, нулевое окончание).'],
 steps:['Сначала проверь смысл загадки. Укажи часть речи: «семь» отвечает на «сколько?», «красный» на «какой?», «улетел» на «что сделал?». «В» и «у» — предлоги, «и» связывает части предложения.'],
 workedIllustration:e=>e('div',{},...puzzleAnswer.map((a,i)=>ruled(e,(i+1)+'. '+a+'.')))},
 {number:5,title:'Однокоренные слова и части речи',prompt:'Вставь буквы. Обсуди, почему здесь три группы и как можно сгруппировать слова по-другому. Назови части речи слов в любой группе.',
 items:groups.map(a=>a.join(', ')+'.'),
 work:['Красный, краснота, покраснеть; место, местечко, местный, поместить; писать, письмо, переписать, записать.',
 'В каждом ряду — однокоренные слова: красн-, мест-, пис-. Другой способ: существительные (краснота, место, местечко, письмо), прилагательные (красный, местный), глаголы (покраснеть, поместить, писать, переписать, записать).'],
 steps:['Для «краснота» и «покраснеть» проверь «кра́сный». Для «местечко» и «поместить» — «ме́сто», для т в «местный» — «место». В словах о письме помогает «пи́шет» (в корне с и ш чередуются), также «пи́сьменный».']}
]};
