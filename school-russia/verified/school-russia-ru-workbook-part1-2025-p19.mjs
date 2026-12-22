const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const phrases=['на осенний карнавал','в солнечный день','на опушке леса','разноцветные осинки','собрались на опушке','елового леса','собрались на карнавал'];
const links=[['карнавал','какой?','осенний'],['день','какой?','солнечный'],['на опушке','чего?','леса'],['осинки','какие?','разноцветные'],['собрались','где?','на опушке'],['леса','какого?','елового'],['собрались','куда?','на карнавал']];
const full='В солнечный день разноцветные осинки собрались на опушке елового леса на осенний карнавал.';
export const pageRuWorkbookPart1_2025_19={...base,page:19,title:'Словосочетание',section:'Предложение',first:40,tasks:[
 {number:40,title:'Кто собрался на осенний карнавал',prompt:'В каждой паре поставь крестик над главным словом и стрелку к зависимому. Составь и запиши предложение, а затем придумайте в паре короткий текст про осенний карнавал на лесной полянке.',
 items:phrases,illustration:e=>e('div',{},e('p',{},'Напечатанный пример: карнавал × → осенний.'),lines(e,3)),
 work:[full,...links.map(([a,q,b])=>a+' × → '+q+' → '+b),
 'Пример текста: На полянке устроили осенний карнавал. Осинки надели пёстрые наряды. Ветер подхватил листья, и они закружились над травой.'],
 steps:['Ставь крестик над словом, от которого задаёшь вопрос. Одинаковые слова из разных пар не нужно повторять: они помогают собрать одно цельное предложение.'],
 workedIllustration:e=>ruled(e,full)},
 {number:41,title:'Три вопроса о птицах',prompt:'Определи вид каждого предложения, поставь нужные знаки. Запиши ответ на один вопрос и устно разбери его по членам предложения (учебник, стр. 142).',
 items:['У какой птицы длинный хвост _','У какой птицы красивый хвост _','Какая птица выводит птенцов зимой _','Слова для справок: клёст, павлин, сорока.'],
 illustration:e=>lines(e,1),work:['Все три предложения вопросительные. В конце каждого нужен вопросительный знак.','Ответы по порядку: сорока, павлин, клёст.','Разбор на выбор: «Клёст выводит птенцов зимой». Подлежащее — «клёст», сказуемое — «выводит». Выводит кого? птенцов. Выводит когда? зимой.'],
 steps:['Сначала подбери к каждому вопросу подходящее слово из списка. Записывать нужно только один ответ, полным предложением.'],
 workedIllustration:e=>e('p',{},e('u',{},'Клёст'),' ',e('span',{style:'text-decoration:underline double;'},'выводит'),' птенцов зимой.')}
]};
