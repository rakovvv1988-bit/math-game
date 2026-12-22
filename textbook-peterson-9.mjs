// Publisher-preview variant; no page-level verification for the physical 2022 printing.
const labels={plane:'самолёт',lorry:'грузовик',bus:'автобус',tram:'трамвай',dog:'собака',cat:'кошка',hare:'заяц',elephant:'слон',mouse:'мышь'};
const wheels='<g fill="#36475c"><circle cx="10" cy="24" r="3"/><circle cx="26" cy="24" r="3"/></g>';
const faces='<g fill="#283448"><circle cx="14" cy="17" r="1.25"/><circle cx="22" cy="17" r="1.25"/></g>';
const icons={
 plane:'<path d="M3 19l11-3 3-11 4-1-1 12 11-2 2 2-12 5-6 7-3 1 4-8-11 1z" fill="#6ba6cd" stroke="#30455b"/>',
 lorry:'<path d="M3 13h16v9H3z" fill="#e2a04a"/><path d="M19 11h7l5 7v5H19z" fill="#d66243"/><path d="M22 13h3l3 5h-6z" fill="#d8f1f8"/>'+wheels,
 bus:'<rect x="3" y="9" width="29" height="14" rx="4" fill="#e6bb41" stroke="#645237"/><path d="M6 12h5v5H6zm7 0h5v5h-5zm7 0h8v5h-8z" fill="#c5e9f2"/>'+wheels,
 tram:'<path d="m15 9 5-5 5 3-5 3" fill="none" stroke="#526778" stroke-width="2"/><rect x="3" y="10" width="29" height="14" rx="3" fill="#d76556"/><path d="M6 12h5v6H6zm7 0h6v6h-6zm8 0h8v6h-8z" fill="#d4edf3"/>'+wheels+'<path d="M3 28h29" stroke="#8794a2"/>',
 cat:'<path d="m8 16-1-10 9 5h5l8-5-1 11c0 12-20 12-20-1z" fill="#dc8d50" stroke="#72513d"/>'+faces+'<path d="m16 21 2 2 2-2" fill="#795344"/>',
 dog:'<path d="m10 11-5-3-3 10 5 3 4-6m13-5 5-2 4 11-5 2-6-6" fill="#8a5e48"/><ellipse cx="18" cy="18" rx="10" ry="9" fill="#d6af87"/>'+faces+'<ellipse cx="18" cy="21" rx="3" ry="2" fill="#534241"/>',
 hare:'<ellipse cx="13" cy="9" rx="3.1" ry="8" fill="#adc4ca" stroke="#738e9a"/><ellipse cx="22" cy="9" rx="3.1" ry="8" fill="#adc4ca" stroke="#738e9a"/><ellipse cx="18" cy="20" rx="10" ry="8" fill="#c6d6d5"/>'+faces+'<circle cx="18" cy="22" r="1.8" fill="#b27c80"/>',
 elephant:'<g fill="#9eabc8" stroke="#667b99"><ellipse cx="8" cy="17" rx="6" ry="9"/><ellipse cx="28" cy="17" rx="6" ry="9"/><ellipse cx="18" cy="17" rx="10" ry="9"/></g><path d="M18 20q4 13 10 6" fill="none" stroke="#899ab5" stroke-width="5" stroke-linecap="round"/>'+faces,
 mouse:'<g stroke="#758095" fill="#acb6c8"><circle cx="9" cy="12" r="6"/><circle cx="27" cy="12" r="6"/><path d="M8 16q10-11 20 0l-10 12z"/></g>'+faces+'<circle cx="18" cy="25" r="2" fill="#be8284"/>'
};
const img=k=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 32">'+icons[k]+'</svg>');
const fig=(caption,rows)=>({caption,rows});
export function comparisons(e,groups){return e('div',{class:'tb-sets'},...groups.map(g=>e('figure',{},e('figcaption',{},g.caption),...g.rows.map((row,i)=>e('div',{class:'tb-sets-row',role:'group','aria-label':'Ряд '+(i+1)},e('span',{class:'tb-sets-index','aria-hidden':'true'},String(i+1)),...row.map(k=>e('img',{src:img(k),alt:labels[k],width:'36',height:'32'})))))));}
export const page9={title:'Равные множества. Пустое множество',lesson:3,first:1,ruleAfter:1,
 variantNote:'На этом листе показан вариант с транспортом в №1 и квадратом в №2. Встречается также вариант с другими рисунками; сравни со своей книгой.',
 rule:'У двух равных множеств совпадает каждый элемент, а порядок перечисления роли не играет. Равенство обозначают знаком =, неравенство знаком ≠. Например, A = {малина; земляника; смородина}, B = {земляника; малина; смородина}. Поэтому A = B. Если в C взять смородину, малину и вишню, получится A ≠ C: земляники в C нет. Если к ягодам A добавить крыжовник и назвать этот набор D, получится A ≠ D.',
 tasks:[
 {prompt:'Сравни ряды на двух рисунках.',items:[],groups:[
   fig('а) Проверь в обе стороны: есть ли наверху предмет, которого нет внизу? А внизу такой, которого нет наверху?',[['plane','lorry','bus','tram'],['bus','tram','plane','lorry']]),
   fig('б) Найди животное, которому нет пары, и назови его ряд.',[['dog','cat','hare','elephant'],['elephant','hare','dog','mouse','cat']])],
 work:['а) Нет ни в первом, ни во втором ряду. Транспорт стоит в разном порядке, но в обоих рядах те же четыре вида.','б) Во втором ряду есть мышь, которой нет в первом. Все остальные животные встречаются и там, и там.'],
 steps:['Сначала найди в нижнем ряду пару каждому верхнему рисунку. Затем проверь в обратную сторону.','Одинаковое место в ряду не требуется: слон снизу первый, сверху последний.']},
 {prompt:'У множества D три элемента: {а; □; 5}. Верна ли запись D = {□; 5; а}? Сколькими разными способами можно перечислить эти элементы в фигурных скобках?',items:[],
 work:['Да, элементы не изменились.','С буквы: {а; □; 5} и {а; 5; □}.','С квадрата: {□; а; 5} и {□; 5; а}.','С цифры: {5; а; □} и {5; □; а}.','Итого 6 записей одного множества.'],
 steps:['Выбери первый элемент одним из трёх способов.','После этого остаются два элемента. Их можно записать сначала в одном порядке, потом в обратном.','По два порядка для каждого из трёх начал: 2 + 2 + 2 = 6.']},
 {prompt:'Сравни A = {0; 1; 2} с каждым набором. Запиши результат знаками и объясни свой выбор.',items:['B = {2; 0; 1}','C = {1; 0}','D = {3; 2; 1; 0}'],
 work:['A = B: в B тоже есть ноль, единица и двойка.','A ≠ C: в C не записана двойка.','A ≠ D: тройка есть в D, но её нет в A.'],
 steps:['Если нашёл элемент только в одном множестве, этого уже достаточно для знака ≠.','Для равенства проверь все элементы обоих множеств.']}
 ]};
