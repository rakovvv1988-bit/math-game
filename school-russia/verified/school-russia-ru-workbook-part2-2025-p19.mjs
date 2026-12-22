const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const sources=['лестница','чувство','магазин','лошадь','журавль','полотенце','автобус','зеркало','скамейка','варенье','молния','комбайн','гвоздь','вермишель','сообщение'];
const rows=[
 ['М. р.', [['магази́н',''],['жура́вль',''],['авто́бус',''],['комба́йн',''],['гво́здь','']]],
 ['Ж. р.', [['ле́стниц','а'],['ло́шадь',''],['скаме́йк','а'],['мо́лни','я'],['вермише́ль','']]],
 ['Ср. р.', [['чу́вств','о'],['полоте́нц','е'],['зе́ркал','о'],['варе́нь','е'],['сообще́ни','е']]]
];
const ends=(e,w)=>e('span',{style:'display:inline-grid;place-items:center;min-width:.75em;border:1px solid var(--sheet-line,currentColor);','aria-label':w?'Окончание '+w:'Нулевое окончание'},w||'∅');
export const pageRuWorkbookPart2_2025_19={...base,page:19,title:'Род имён существительных',section:'Имя существительное',first:36,tasks:[
 {number:36,title:'Она, он или оно',prompt:'В каждой строке запиши название рода и приведи пример существительного этого рода.',items:['Она: _____ род (_____).','Он: _____ род (_____).','Оно: _____ род (_____).'],
 work:['Она — женский род (тарелка). Он — мужской род (дядя). Оно — средний род (окно).'],
 steps:['Для проверки можно подставить сочетания «она моя», «он мой», «оно моё». Не полагайся только на последнюю букву: «дядя» оканчивается на -я, но это мужской род.']},
 {number:37,title:'Три колонки по родам',prompt:'Распредели существительные по родам, поставь ударения, выдели окончания и проверь работу в паре.',
 items:[sources.join(', ')+'.'],
 illustration:e=>e('div',{},...rows.map(([t])=>e('div',{},ruled(e,t+' _____'),lines(e,1)))),
 work:rows.map(([t,words])=>t+' '+words.map(([stem,end])=>stem+end+' (окончание '+(end?'-'+end:'нулевое')+')').join(', ')+'.'),
 steps:['Род определяй по словам «мой», «моя», «моё» или по местоимению. Мягкий знак в «гвоздь», «журавль», «лошадь», «вермишель» не является окончанием; у этих форм окончание нулевое.'],
 workedIllustration:e=>e('div',{},...rows.map(([t,words])=>e('p',{},t+' ',...words.flatMap(([b,w],i)=>[b,ends(e,w),i===words.length-1?'.':', ']))))}
]};
