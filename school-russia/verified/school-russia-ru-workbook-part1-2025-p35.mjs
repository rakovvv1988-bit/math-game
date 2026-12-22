const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const verify=(p,t,n,images)=>{const v=verification(p,t,n);return {...v,provenance:{...v.provenance,reference2025ImagesVerified:images,note:v.provenance.note+((t.every(k=>images.includes(k)))?'':' Отдельные изображения вкладки 2025 недоступны; полный состав, условия и нумерация сверены с печатным листом и независимым указателем.')}};};
const root=(e,a,b='',c='')=>e('span',{},a,e('span',{style:'border-top:1px solid currentColor;border-radius:12px 12px 0 0;','aria-label':'Корень '+b},b),c);
const pieces=['-к-','-ищ-','рыб-','-оньк-','-н-','-ин-','-ак','-а','-ый'];
const fish=[['а','водное животное, дышащее жабрами'],['ка','небольшая рыба'],['ища','очень большая рыба'],['онька','ласковое название рыбы'],['ина','отдельная рыба, обычно крупная'],['ак','тот, кто ловит рыбу'],['ный','относящийся к рыбе или сделанный из неё']];
const family=[
 ['лес',['','лес','ной'],['','лес','ник'],['','лес','ничий']],
 ['цвет',['','цвет','ной'],['','цвет','истый'],['','цвет','астый']],
 ['корм',['','корм','ить'],['при','корм',''],['','корм','ушка']],
 ['свет',['','свет','ить'],['','свет','лячок'],['','свет','лый']]
];
const odd=[['Часовщик','часть','часы',1,'час'],['Циркуль','цирк','циркач',0,'цирк'],['Репа','репка','репейник',2,'реп'],['Масса','маслёнка','масло',0,'масл']];
const bank=e=>e('div',{style:'display:flex;flex-wrap:wrap;gap:.45rem;'},...pieces.map(t=>e('span',{style:'border:1px solid var(--sheet-line,currentColor);padding:.2rem .4rem;'},t)));
export const pageRuWorkbookPart1_2025_35={...base,page:35,title:'Однокоренные слова',section:'Слово в языке и речи',first:84,tasks:[
 {number:84,title:'Собери слова с корнем «рыб-»',prompt:'Составь из данных частей однокоренные слова, запиши и объясни их значения. Отметь общий корень дугой.',
 items:[],illustration:e=>e('div',{},bank(e),lines(e,2)),
 work:fish.map(([b,s])=>'Рыб'+b+' — '+s+'.'),
 steps:['Общая часть всех этих слов — «рыб-». Последние части могут добавлять смысл размера или ласки, а «рыбак» называет человека, который ловит рыбу.'],
 workedIllustration:e=>e('p',{},...fish.flatMap(([b],i)=>[root(e,'','рыб',b),i===fish.length-1?'.':', ']))},
 {number:85,title:'Четыре семьи слов',prompt:'Для каждого исходного слова подбери родственные и запиши столбиком. Выдели общий корень.',
 items:[],illustration:e=>e('div',{style:'display:grid;grid-template-columns:repeat(4,1fr);gap:.4rem;'},...family.map(([w])=>e('div',{},ruled(e,w),lines(e,3)))),
 work:family.map(([w,...rows])=>w+' — '+rows.map(r=>r.join('')).join(', ')+'.'),
 steps:['Общий корень должен совпадать не только буквами, но и смыслом. Например, «свет» и «светлячок» связаны с освещением, а «цвет» и «цветной» — с окраской.'],
 workedIllustration:e=>e('div',{style:'display:grid;grid-template-columns:repeat(4,1fr);gap:.4rem;'},...family.map(([w,...rows])=>e('div',{},e('p',{},root(e,'',w)),...rows.map(r=>e('p',{},root(e,...r))))))},
 {number:86,title:'По одному лишнему слову',prompt:'В каждой тройке подчеркни лишнее слово и объясни выбор. У двух оставшихся слов отметь общий корень.',
 items:odd.map(r=>r.slice(0,3).join(', ')+'.'),work:['Лишние: часть, циркуль, репейник, масса.','Корни у оставшихся пар: час-, цирк-, реп-, масл-.'],
 steps:['«Часть» — доля, а «часовщик» и «часы» связаны со временем. «Циркуль» — инструмент, а «цирк» и «циркач» связаны с представлением. Репейник — другое растение: не репа. Масса и масло не связаны по смыслу.'],
 workedIllustration:e=>e('div',{},...odd.map(([a,b,c,i,r])=>e('p',{},...[a,b,c].flatMap((w,j)=>[j===i?e('u',{},w):root(e,'',w.slice(0,r.length),w.slice(r.length)),j===2?'.':', ']))))}
]};
