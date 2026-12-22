const groups=[[ [56,7],[54,9],[45,5] ],[[68,2],[42,3],[96,4]],[[84,12],[91,13],[77,11]],[[35,8],[29,6],[17,4]],[[72,17],[80,15],[57,18]]];
const names=['а','б','в','г','д'];
const short=[[37,16],[49,16],[68,16],[82,16]];
const solve=([n,d])=>({n,d,q:Math.floor(n/d),r:n%d,used:n-n%d});
const notation=({n,d,q,r})=>n+' : '+d+' = '+q+(r?' (ост. '+r+')':'');
const img=(e,c,alt,w,h)=>e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#faf6e9"/>'+c+'</svg>'),alt,width:String(w),height:String(h),style:'display:block;max-width:100%;height:auto;margin:.5rem auto;'});
const ray=e=>img(e,'<path d="M16 24h378l-10-6m10 6-10 6" fill="none" stroke="#35566d" stroke-width="2"/>'+
 Array.from({length:11},(_,i)=>'<path d="M'+(18+i*35)+' 20v8" stroke="#35566d"/><text x="'+(18+i*35)+'" y="46" text-anchor="middle" fill="#243b55" font-family="system-ui,sans-serif" font-size="12">'+i*16+'</text>').join(''),
 'Числовой луч от нуля вправо; отметки через 16 единиц от 0 до 160.',405,54);
const codes=[[96,125,81,51,72],[31,81,35,25,52],[96,35,80,56,12]];
const keyRows=[
 ['Р','72 − 37',35,['72 − 37 = 35']],
 ['И','500 − 475',25,['500 − 475 = 25']],
 ['Л','18 · 4 + 0',72,['18 · 4 = 72','72 + 0 = 72']],
 ['Я','25 · 5 − 0',125,['25 · 5 = 125','125 − 0 = 125']],
 ['Ф','49 : 7 · 8',56,['49 : 7 = 7','7 · 8 = 56']],
 ['А','6 · 8 : 4',12,['6 · 8 = 48','48 : 4 = 12']],
 ['Д','64 : 8 · 12',96,['64 : 8 = 8','8 · 12 = 96']],
 ['О','96 : 24 · 20',80,['96 : 24 = 4','4 · 20 = 80']],
 ['С','7 · 9 − 8 · 4',31,['7 · 9 = 63','8 · 4 = 32','63 − 32 = 31']],
 ['Т','54 : 6 + 9 · 8',81,['54 : 6 = 9','9 · 8 = 72','9 + 72 = 81']],
 ['Е','35 · 2 − 38 : 2',51,['35 · 2 = 70','38 : 2 = 19','70 − 19 = 51']],
 ['Ж','94 : 2 + 70 : 14',52,['94 : 2 = 47','70 : 14 = 5','47 + 5 = 52']]
];
const key=new Map(keyRows.map(([l,,n])=>[n,l]));
export const words71=codes.map(row=>row.map(n=>key.get(n)).join(''));
const birds=(e)=>img(e,
 '<rect x="14" y="20" width="104" height="65" rx="8" fill="#f3ddb0"/><rect x="128" y="20" width="104" height="65" rx="8" fill="#dbe8c7"/><rect x="242" y="20" width="104" height="65" rx="8" fill="#cfe4ee"/>'+
 '<g stroke="#534746" stroke-width="1.5"><path d="M49 66l-3 13m14-13 5 12" /><ellipse cx="57" cy="55" rx="26" ry="15" fill="#a16d4f"/><path d="M69 56q-3-16 7-24 6-6 14 0l8 3-10 4q-5 3-5 16z" fill="#a9b5b4"/><path d="M38 52q14-10 29 1-13 9-29-1z" fill="#d6b187"/></g>'+
 '<path d="M147 20h14v65h-14z" fill="#916c4c"/><path d="M159 58q7-15 17-11l7-10 7 3q5 8-7 12l-7 14-9 12-4-1 6-16z" fill="#303c46"/><path d="M158 47l17-4-11-3z" fill="#574c45"/><path d="M168 56l10-6-4 9z" fill="#fcf5e6"/><path d="M176 42q5-7 11-2l-5 4z" fill="#d95f57"/><path d="M167 72l7-9-3 11z" fill="#d95f57"/>'+
 '<path d="M261 45q30-6 42 13l-2-9q10-15 24-19-2 17-13 29l8 8-14-2-8 9 2-10q-12-9-39-19z" fill="#234f71"/>',
 'Три рисунка птиц для сопоставления: слева крупная птица на лугу, в центре птица на стволе, справа птица с узкими крыльями в полёте.',360,104);
function task10Art(e){
 const cell='padding:.18em .3em;min-width:1.55em;border:1px solid currentColor;text-align:center;';
 return e('div',{},
 e('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;'},...codes.map((row,i)=>e('table',{style:'border-collapse:collapse;font-variant-numeric:tabular-nums;'},e('caption',{},'Слово '+(i+1)),e('tbody',{},
 e('tr',{},...row.map(n=>e('td',{style:cell},n))),e('tr',{},...row.map(()=>e('td',{style:cell},'·'))))))),
 birds(e));
}
function angles(e,examples){
 return e('div',{style:'display:flex;flex-wrap:wrap;justify-content:start;gap:.65rem;'},...examples.map(ex=>{
  const {n,d,q,r,used}=solve(ex), a=String(n);
  const pretty=' '+a+' │ '+d+'\n−'+String(used).padStart(a.length)+' ├──\n '+('─'.repeat(a.length))+' │ '+q+'\n '+String(r).padStart(a.length);
  return e('figure',{class:'tb-angle',style:'margin:.25rem 0;'},e('figcaption',{},notation({n,d,q,r})),e('pre',{class:'textbook-written-stack'},pretty));
 }));
}
const part8='Группы а–в делятся без остатка. В г–д укажи частное и остаток.';
export const page71={title:'Решение задач',lesson:24,first:8,tasks:[
 {prompt:'Выполни деление. Для каждой группы объясни, какой приём вычисления здесь подходит.',items:groups.flatMap((col,i)=>col.map(([n,d])=>names[i]+') '+n+' : '+d)),workedIllustration:e=>angles(e,groups.slice(3).flat()),
 work:groups.flatMap((col,i)=>[names[i]+')',...col.map(ex=>notation(solve(ex)))]),
 steps:['а) Используй таблицу умножения.','б) Разложи число на части, которые удобно разделить. Например, 68 = 60 + 8.','в) Подбери частное умножением: 12 · 7 = 84, поэтому 84 : 12 = 7.','г–д) Найди наибольшее произведение делителя на целое число, которое ещё не превосходит делимое. Разность даст остаток, всегда меньший делителя.']},
 {prompt:'а) По числовому лучу перечисли двузначные числа, кратные 16. б) Для каждого примера запиши частное и остаток. в) Выучи найденные кратные и проверь себя с напарником.',items:short.map(([n,d])=>n+' : '+d),illustration:ray,workedIllustration:e=>angles(e,short),
 work:['а) {16; 32; 48; 64; 80; 96}.','б)',...short.map(ex=>notation(solve(ex))),'в) Назови шесть чисел по памяти и попроси напарника сверить список.'],
 steps:['Раздели отметки на подходящие двузначные и лишние: 0 не двузначное число, а начиная со 112 числа уже трёхзначные.','Например, 37 = 16 · 2 + 5. Поэтому частное равно 2, а остаток — 5.']},
 {prompt:'Вычисли значения выражений и получи ключ «число — буква». Расшифруй три слова, сопоставь названия с рисунками и найди в энциклопедии или Интернете сведения о птицах.',
 items:keyRows.map(([letter,expr])=>letter+': '+expr),illustration:task10Art,
 work:[...keyRows.flatMap(([l,,n,lines])=>['Буква '+l+' — '+n+'.',...lines]),'Ответ: '+words71.join(', ')+'.','Слева — дрофа, в центре — дятел, справа — стриж.','Большой пёстрый дятел барабанит клювом по дереву. Чёрный стриж ловит насекомых в полёте. Дрофа живёт на открытых участках, например в степях и на полях.'],
 steps:['Вычисли все примеры. Умножение и деление выполняются раньше сложения и вычитания. Операции одного уровня выполняются слева направо.','Заменяй каждое число в строке буквой из ключа и читай слева направо.']},
 {prompt:'A состоит из натуральных чисел не меньше 5, но меньше 9. Перечисли их в фигурных скобках.',items:[],work:['A = {5; 6; 7; 8}.'],steps:['Пятёрка входит, потому что она равна 5. Девятка не входит: число должно быть строго меньше 9.']},
 {prompt:'Предложи способ разбить все слова русского языка на части. Подойдут ли две части: существительные и слова на букву М? Объясни.',items:[],
 work:['Например, можно разбить по первой букве: каждое слово попадёт ровно в одну буквенную группу.','Предложенные две части не образуют разбиение. «Мост» — и существительное, и слово на М. «Бежать» не попадает ни в одну из двух частей.'],
 steps:['Проверь, что каждое слово оказалось в какой-нибудь части и что ни одно слово не пришлось посчитать дважды.']}
 ]};
export const remainderChecks71=[...groups.flat(),...short].map(solve);
