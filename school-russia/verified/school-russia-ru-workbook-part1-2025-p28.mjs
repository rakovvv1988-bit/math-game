const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const cats=['Комнатные растения','Спортивные товары','Детские игрушки','Дикие животные'];
const groups=[['фиалка','фикус','герань','алоэ'],['мяч','скакалка','коньки','обруч'],['кукла','кубики','юла','пирамидка'],['волк','рысь','заяц','белка']];
const forms=[
 ['ваза','глиняная ваза','ваза из глины','какая? → глиняная; из чего? → из глины'],
 ['дом','кирпичный дом; деревянный дом','дом из кирпича; дом из дерева','какой? → кирпичный или деревянный; из чего? → из кирпича или из дерева'],
 ['воротник','меховой воротник','воротник из меха','какой? → меховой; из чего? → из меха']
];
const example='На столе стояла глиняная ваза.';
export const pageRuWorkbookPart1_2025_28={...base,page:28,title:'Как отличить словосочетание от слова?',section:'Слово и словосочетание',first:65,tasks:[
 {number:65,title:'Четыре группы предметов',prompt:'К каждому общему названию подбери и запиши несколько подходящих примеров.',
 items:cats.map(c=>c+': _____.'),work:cats.map((c,i)=>c+': '+groups[i].join(', ')+'.'),
 steps:['Общее название называет целую группу, а пример — один предмет из неё. Могут подойти и другие примеры.'],
 workedIllustration:e=>e('div',{},...cats.map((c,i)=>ruled(e,c+': '+groups[i].join(', ')+'.')))},
 {number:66,title:'Из чего сделаны ваза, дом и воротник',prompt:'Выбери материал из скобок и составь словосочетание с предлогом и без него. Покажи стрелкой связь слов. Из одного словосочетания составь предложение.',
 items:['Образец: компот (ягоды, орехи) — ягодный компот, компот из ягод.','Ваза (песок, глина) — _____.','Дом (кирпич, дерево) — _____.','Воротник (пряжа, мех) — _____.'],
 illustration:e=>lines(e,4),work:forms.map(([_,a,b])=>a+'; '+b+'.').concat([example]),
 steps:['Для дома подходят оба материала. Стрелка идёт от главного слова к зависимому: ваза → какая? → глиняная; ваза → из чего? → из глины. Так же отметь «дом» и «воротник».'],
 workedIllustration:e=>e('div',{},...forms.map(([m,a,b,dep])=>e('div',{},ruled(e,a+'; '+b+'.'),e('p',{},m+' × → '+dep+'.'))),ruled(e,example))}
]};
