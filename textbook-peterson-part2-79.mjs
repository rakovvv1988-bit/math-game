const examples=[
 {equation:'x + 28 = 53',operation:'x = 53 − 28',answer:'x = 25',component:'Слагаемое',instruction:'Из суммы вычти известное слагаемое.'},
 {equation:'y − 34 = 26',operation:'y = 26 + 34',answer:'y = 60',component:'Уменьшаемое',instruction:'К разности прибавь вычитаемое.'},
 {equation:'35 − z = 19',operation:'z = 35 − 19',answer:'z = 16',component:'Вычитаемое',instruction:'Из уменьшаемого вычти разность.'},
 {equation:'7 · a = 56',operation:'a = 56 : 7',answer:'a = 8',component:'Множитель',instruction:'Раздели произведение на известный множитель.'},
 {equation:'b : 23 = 4',operation:'b = 23 · 4',answer:'b = 92',component:'Делимое',instruction:'Умножь делитель на частное.'},
 {equation:'90 : c = 5',operation:'c = 90 : 5',answer:'c = 18',component:'Делитель',instruction:'Раздели делимое на частное.'}
];
const cell='border:1px solid #8da7a9;padding:.35rem .5rem;vertical-align:top';
const showTable=e=>e('div',{style:'max-width:100%;overflow-x:auto'},
 e('table',{style:'width:100%;border-collapse:collapse;line-height:1.35;table-layout:auto;font-size:.95em','aria-label':'Примеры решения простых уравнений'},
  e('thead',{},e('tr',{},e('th',{scope:'col',style:cell},'№'),e('th',{scope:'col',style:cell},'Уравнение и решение'),e('th',{scope:'col',style:cell},'Как найти неизвестное'))),
  e('tbody',{},...examples.map((r,i)=>e('tr',{},
   e('th',{scope:'row',style:cell},String(i+1)),
   e('td',{style:cell+';min-width:7.75rem'},r.equation,e('br',{}),r.operation,e('br',{}),r.answer),
   e('td',{style:cell},e('strong',{},r.component+'. '),r.instruction))))));
export const part2Page79={title:'Уравнения',lesson:34,first:1,ruleAfter:1,
 rule:'Уравнение — равенство с неизвестной переменной, значение которой нужно найти. Корень уравнения — значение, при котором после подстановки равенство верно. Например, корень x + 2 = 5 — число 3, потому что 3 + 2 = 5. Решить уравнение — найти все его корни или показать, что их нет. Если неизвестен один компонент действия, уравнение называют простым. В таблице — способы решения простых уравнений.',
 ruleIllustration:showTable,
 tasks:[{prompt:'Выбери уравнения среди этих записей и объясни, что у них общего.',
 items:['x + 15','3 · y = 9','8 − n = 6','a · b · c','b < 24','t : 6 = 4','12 − 3 = 9','z + 7 = 11'],
 work:['Проверь два признака: есть знак равенства и есть переменная, значение которой нужно найти.'],
 steps:['Уравнения: 3 · y = 9; 8 − n = 6; t : 6 = 4; z + 7 = 11.','У каждого есть знак = и неизвестная переменная.','x + 15 и a · b · c — выражения без знака сравнения; b < 24 — неравенство; 12 − 3 = 9 — числовое равенство без неизвестного.']}
]};
export const part2Page79Examples=examples;
