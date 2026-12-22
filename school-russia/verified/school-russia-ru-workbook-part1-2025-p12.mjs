const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const dialogue=['— Здравствуй, Лена!','— Привет, Максим!'];
export const pageRuWorkbookPart1_2025_12={...base,page:12,title:'Обращение',section:'Предложение',first:24,tasks:[
 {number:24,title:'Диалоги из двух сказок',prompt:'Прочитай диалоги в тетради. Назови сказки, определи виды предложений, подчеркни обращения и объясни знаки препинания.',
 items:['1. Встреча на дороге: приветствия, вопрос о цели поездки, ответ о битве с Чудом-юдом и защите родной земли.',
 '2. В зимнем лесу: два вопроса девушке, не холодно ли ей, и её эмоциональный ответ.'],
 work:['1. «Иван — крестьянский сын и Чудо-юдо». Обращения: «добрые молодцы», «дедушка». Приветствия восклицательные; затем вопросительное невосклицательное (?) и повествовательное невосклицательное (.).',
 '2. «Морозко». Обращения: «девица», «красная», «голубчик Морозушко». Два вопросительных невосклицательных предложения (?), затем повествовательное восклицательное (!).'],
 steps:['Приветствия «Здорово» и «Здравствуй» здесь этикетные реплики, а не указание что-то сделать. По интонации оба восклицательные. Тире ставится перед новой репликой; вторая фраза Морозко продолжает ту же реплику.',
 'В каждом случае обращение стоит в конце, перед ним — запятая. В рассказе о цели поездки запятыми разделены перечисленные действия. В последней реплике «Ой» — междометие, поэтому после него тоже запятая.'],
 workedIllustration:e=>e('div',{},e('p',{},'Сказка 1: ',e('u',{},'добрые молодцы'),', ',e('u',{},'дедушка'),'.'),e('p',{},'Сказка 2: ',e('u',{},'девица'),', ',e('u',{},'красная'),', ',e('u',{},'голубчик Морозушко'),'.'))},
 {number:25,title:'Приветствие с обращениями',prompt:'В паре придумайте и запишите диалог-приветствие из двух предложений. В обеих репликах используй обращение. Объясни знаки.',items:[],illustration:e=>lines(e,2),work:dialogue,
 steps:['Каждая реплика — с новой строки и начинается с тире. Имена «Лена» и «Максим» называют тех, к кому обращаются, поэтому перед ними запятые. Восклицательные знаки передают радость от встречи.'],
 workedIllustration:e=>e('div',{},...dialogue.map(t=>ruled(e,t)))}
]};
