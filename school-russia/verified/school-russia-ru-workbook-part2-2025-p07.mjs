const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const mk=(e,w,k)=>e('span',{style:'text-decoration:underline '+(k===2?'double':'solid')+';','aria-label':w+(k===2?', сказуемое':', подлежащее')},w);
const rows=[
 ['п_сатель','учит_ль','Профессии','писатель, учитель, врач'],
 ['т_релка','блю_це','Посуда','тарелка, блюдце, чашка'],
 ['б_рёза','топ_ль','Деревья','берёза, тополь, клён'],
 ['з_мл_ника','ч_рника','Ягоды','земляника, черника, малина'],
 ['п_м_дор','_гурец','Овощи','помидор, огурец, морковь'],
 ['р_машка','гв_здика','Цветы','ромашка, гвоздика, тюльпан'],
 ['т_пор','м_л_ток','Инструменты','топор, молоток, пила'],
 ['в_юга','ин_й','Явления погоды','вьюга, иней, снег'],
 ['сн_гирь','с_рока','Птицы','снегирь, сорока, воробей']
];
const art=(e,show)=>e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(8rem,1fr));gap:.65rem;'},
 ...rows.map(([a,b,c,d])=>e('figure',{style:'margin:0;padding:.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:.7rem;'},e('figcaption',{},show?c:'_____'),e('p',{},show?d:a+' / '+b))));
const wordData=[['Гроздья','сущ.'],['рябины','сущ.'],['на','предлог'],['солнце','сущ.'],['горят','глагол']];
export const pageRuWorkbookPart2_2025_07={...base,page:7,title:'Что обозначают имена существительные?',section:'Имя существительное',lessonLabel:'Повторение',first:8,tasks:[
 {number:8,title:'Девять групп слов',prompt:'Вставь пропущенные буквы и сверь их по орфографическому словарю. Подпиши общую тему каждой группы и предложи ещё хотя бы одно существительное для каждой.',items:[],illustration:e=>art(e,false),
 work:rows.map(([a,b,c,d])=>c+': '+d+'.'),steps:['Сначала восстанови слово, затем реши, что общего у пары. У «вьюга» пишется разделительный ь; «блюдце» проверяется словом «блюдо». Последнее слово каждой группы в образце — дополнительный пример.'],workedIllustration:e=>art(e,true)},
 {number:9,title:'Гроздья рябины: части речи и члены предложения',prompt:'Подпиши над каждым словом часть речи. Подчеркни основу и скажи, каким членом предложения является каждое существительное.',items:['Гроздья рябины на солнце горят.'],
 work:['Гроздья, рябины, солнце — существительные; на — предлог; горят — глагол. Основа: гроздья горят.','Гроздья — подлежащее. Рябины поясняет слово «гроздья» (гроздья чего?). «На солнце» поясняет сказуемое (горят где?).'],
 steps:['Сначала найди то, о чём сообщается, и его действие. Затем задай вопросы к остальным существительным. «На» отдельно членом предложения не является.'],
 workedIllustration:e=>e('p',{style:'display:flex;flex-wrap:wrap;gap:.45rem;'},...wordData.map(([w,p],i)=>e('span',{style:'display:inline-grid;text-align:center;'},e('small',{},p),[0,4].includes(i)?mk(e,w,i===0?1:2):w)),'.')}
]};
