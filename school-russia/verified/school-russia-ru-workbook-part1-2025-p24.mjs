const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const given=['шалун','сладкоежка','птичка','плакать','зевака','лежать','клейкий','лягушка','валяться','птаха','озорник','реветь','лакомка','липучий','квакушка','ротозей'];
const synonymRows=[
 ['шалун','озорник','любит шалить'],
 ['сладкоежка','лакомка','любит сладкое или другие лакомства'],
 ['птичка','птаха','небольшая птица'],
 ['плакать','реветь','лить слёзы; «реветь» — обычно громко'],
 ['зевака','ротозей','стоит и глазеет или отвлекается'],
 ['лежать','валяться','находиться в лежачем положении; второе слово разговорное'],
 ['клейкий','липучий','легко прилипает'],
 ['лягушка','квакушка','квакающее земноводное']
];
const rank=[['Скорый','быстрый','стремительный'],['Громадный','огромный','большой'],['Бегать','лететь','мчаться']];
const rankNum=[[2,1,3],[3,2,1],[1,2,3]];
const oldRows=[['магазин','светлица','спать','врачевать'],['комната','лавка','лечить','почивать']];
const boxes=(e,show)=>e('div',{},...rank.map((a,i)=>e('p',{style:'display:flex;flex-wrap:wrap;gap:.45rem 1rem;'},...a.map((s,j)=>e('span',{},e('span',{style:'display:inline-grid;place-items:center;width:1.35rem;height:1.35rem;border:1px solid var(--sheet-line,currentColor);margin-inline-end:.28rem;','aria-label':show?'Номер '+rankNum[i][j]:'Пустая ячейка'},show?String(rankNum[i][j]):''),s)))));
export const pageRuWorkbookPart1_2025_24={...base,page:24,title:'Синонимы и антонимы',section:'Слово в языке и речи',first:53,tasks:[
 {number:53,title:'Восемь пар синонимов',prompt:'Составь пары из 16 слов и объясни, что общего в каждой. Подбери синоним к «баловник» и подчеркни слова, которые чаще звучат в разговоре.',items:[given.join(', ')+'.'],
 illustration:e=>e('div',{},ruled(e,'Шалун — озорник.'),lines(e,2)),
 work:[...synonymRows.map(([a,b,m])=>a+' — '+b+': '+m+'.'),'Баловник — шалун или озорник.','Явные разговорные варианты: птаха, реветь (громко плакать), зевака, ротозей, валяться, липучий, квакушка. «Сладкоежка» и «лакомка» тоже часто звучат в повседневной речи.'],
 steps:['Пары обозначают близкие, но не всегда совершенно одинаковые вещи. Для разговора мы часто выбираем более выразительное слово: «реветь» звучит сильнее, чем «плакать».'],
 workedIllustration:e=>e('div',{},...synonymRows.map(([a,b])=>ruled(e,a+' — '+b+'.')))},
 {number:54,title:'От обычного к самому сильному',prompt:'В каждой строке поставь в ячейках 1, 2 и 3 — от меньшей степени признака или действия к большей.',items:[],illustration:e=>boxes(e,false),
 work:['По смыслу: быстрый → скорый → стремительный; большой → огромный → громадный; бегать → лететь → мчаться.','В ячейках слева направо: 2, 1, 3 / 3, 2, 1 / 1, 2, 3.'],
 steps:['«Лететь» здесь значит «очень быстро двигаться», а «мчаться» подчёркивает предельную скорость. У «быстрого» и «скорого» смысл очень близок; показан принятый порядок этого упражнения.'],
 workedIllustration:e=>boxes(e,true)},
 {number:55,title:'Старые и современные слова',prompt:'Соедини синонимы. Подчеркни устаревшие слова и придумай устно предложение с любым из них.',
 items:[],illustration:e=>e('table',{style:'border-spacing:.5rem .3rem;','aria-label':'Четыре столбца для соединения пар'},e('tbody',{},...oldRows.map(row=>e('tr',{},...row.map(t=>e('td',{},t)))))),
 work:['Магазин — лавка; комната — светлица; спать — почивать; лечить — врачевать.','Подчеркни «лавка» в значении небольшого старинного магазина, «светлица», «почивать», «врачевать».','Пример: «В сказке царевна вышла в светлицу».'],
 steps:['Соединяй слова по смыслу. У «лавки» есть и другое значение — скамья. Здесь подходит именно значение торгового помещения.'],
 workedIllustration:e=>e('div',{},...['Магазин|лавка','Комната|светлица','Спать|почивать','Лечить|врачевать'].map(t=>{const [a,b]=t.split('|');return e('p',{},a+' → ',e('u',{},b),'.');}))}
]};
