const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const verify=(p,t,n,images)=>{const v=verification(p,t,n);return {...v,provenance:{...v.provenance,reference2025ImagesVerified:images,note:v.provenance.note+((t.every(k=>images.includes(k)))?'':' Отдельные изображения вкладки 2025 недоступны; полный состав, условия и нумерация сверены с печатным листом и независимым указателем.')}};};
const root=(e,a,b='',c='')=>e('span',{},a,e('span',{style:'border-top:1px solid currentColor;border-radius:12px 12px 0 0;','aria-label':'Корень '+b},b),c);
const g=['б, в, __, д, __, з','__, к, л, м, __, п','__, с, __, __, __','ц, __, __, щ'];
const full=['б, в, г, д, ж, з','й, к, л, м, н, п','р, с, т, ф, х','ц, ч, ш, щ'];
const named=['Твёрдые: корова [к], [р], [в].','Мягкие: тюлень [т’], [л’], [н’].','Глухие: пост [п], [с], [т].','Звонкие: берёза [б’], [р’], [з].'];
const showcase=[['','кар','л'],['','кра','л'],['','кора','ллы'],['','клар','а'],['','клар','нет'],['у','кра','ла'],['','кар','']];
export const pageRuWorkbookPart1_2025_38={...base,page:38,title:'Слово и слог. Звуки и буквы',section:'Слово в языке и речи',first:93,tasks:[
 {number:93,title:'Согласные буквы и звуки',prompt:'Назови буквы и дополни список. Напиши четыре слова по порядку: все согласные твёрдые; все мягкие; все глухие; все звонкие.',
 items:[],illustration:e=>e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.5rem;'},e('div',{style:'border:1px solid var(--sheet-line,currentColor);padding:.3rem .6rem;'},...g.map(t=>e('p',{},t))),lines(e,4)),
 work:['Пропущены: г, ж, й, н, р, т, ф, х, ч, ш.',...named],
 steps:['Говорим о звуках, не о буквах. Звук бывает одновременно, например, твёрдым и звонким. Чтобы проверить слово, произнеси его вслух и отдельно назови каждый согласный.'],
 workedIllustration:e=>e('div',{},...full.map(t=>ruled(e,t)),...named.map(t=>ruled(e,t)))},
 {number:94,title:'Как из слов слышится крик вороны',prompt:'Прочитай стихотворение Ю. Кушака в тетради. Объясни вопросительные и восклицательные знаки. Узнай, что такое кларнет, произнеси звукосочетания, напоминающие крик вороны, и подчеркни соответствующие буквы.',
 items:['Краткий ориентир: у ворона спрашивают имя и про кораллы. Затем звучит рассказ о вороне Кларе и кларнете, а в конце — крик птицы.','Слова для наблюдения: Карл, крал, кораллы, Клара, кларнет, украла, кар.'],
 work:['Знак «?» ставим в вопросах о том, кто ворон и крал ли он кораллы. «!» — в выкриках, эмоциональном сообщении о кларнете и заключительном «Кар!».','Кларнет — духовой музыкальный инструмент, в котором звук получается с помощью трости.','В словах слышатся переклички с «кар»: кар, кра, кора, клар.'],
 steps:['Произнеси «Карл», «крал», «Клара» и «кларнет» подряд, а затем сравни с «кар». Это звуковая игра: звуки похожи, но не обязаны буквально повторять «кар» в одном порядке.'],
 workedIllustration:e=>e('p',{},...showcase.flatMap(([a,b,c],i)=>[a,e('u',{},b),c,i===showcase.length-1?'.':', ']))}
]};
