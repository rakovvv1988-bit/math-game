const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const list=['город','Курск','шофёр','шорты','сметана','пшеница','грабли','мёд','учитель','ножницы','север','сорока','свёкла','жмурки','ёж','петух'];
const pair=[['город','города'],['шофёр','шофёры'],['учитель','учителя'],['сорока','сороки'],['ёж','ежи'],['петух','петухи']];
const onlyOne=['Курск','сметана','пшеница','мёд','север','свёкла'];
const onlyMany=['шорты','грабли','ножницы','жмурки'];
const verse=[['серебро','ед. ч.'],['огни','мн. ч.'],['блёстки','мн. ч.'],['мир','ед. ч.'],['серебра','ед. ч.'],['жемчугах','мн. ч.'],['берёзки','мн. ч.']];
export const pageRuWorkbookPart2_2025_17={...base,page:17,title:'Число имён существительных',section:'Имя существительное',first:31,tasks:[
 {number:31,title:'Какие существительные меняются по числам',prompt:'Определи число каждого слова и распредели слова по трём группам: оба числа, только единственное, только множественное. Для первой группы запиши форму другого числа.',
 items:[list.join(', ')+'.'],illustration:e=>lines(e,2),
 work:['Только единственное: '+onlyOne.join(', ')+'.','Только множественное: '+onlyMany.join(', ')+'.','Два числа: '+pair.map(([a,b])=>a+' — '+b).join('; ')+'.'],
 steps:['В списке все слова из первой группы стоят в единственном числе. «Ножницы» обозначают один предмет, но грамматическая форма у слова множественная. Имя одного города «Курск» в этом значении имеет только единственное число.'],
 workedIllustration:e=>e('div',{},...pair.map(([a,b])=>ruled(e,a+' — '+b+'.')))},
 {number:32,title:'Зимняя картина у В. Брюсова',prompt:'Прочитай стихотворение и опиши воображаемую картину. Назови существительные, которые меняются по числам. Подпиши число слов в отрывке и отметь знакомые орфограммы.',
 items:['Краткий ориентир: зимняя берёзовая роща кажется серебряной, деревья блестят, будто в жемчугах.','Существительные для разбора в порядке текста: '+verse.map(t=>t[0]).join(', ')+'.'],
 work:['Пример картины: берёзки после снегопада сверкают на свету, как будто их украсили бусинками.',
 ...verse.map(([w,n])=>w+' — '+n+'.'),'Меняются по числам: огонь — огни, блёстка — блёстки, мир — миры, жемчуг — жемчуга, берёзка — берёзки. «Серебро» в значении материала здесь только в единственном числе.'],
 steps:['«Серебра» — форма единственного числа после «из». В «огни» безударная о проверяется словом «о́гненный», в «блёстки» т — «блёсток». «Жемчуг» сверяем по словарю; в «берёзки» з слышно в «берёза».']}
]};
