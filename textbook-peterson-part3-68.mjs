// Ch. 3, 2022 page-numbered reference: printed leaf 68.
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const cards=[[0,4,549],[0,8,20],[0,76,9],[0,318,690],[439,972,508],[5,2,16],[29,0,396],[4,7,0]];
const letters='абвгдежз';
const rows=['398760510823','589999095876','549376120098','995961000375','581023999799'];
const lengths=(n,p=()=>true)=>rows.flatMap((line,r)=>Array.from({length:line.length-n+1},(_,c)=>({r,c,x:line.slice(c,c+n)}))).filter(o=>o.x[0]!=='0'&&p(o.x)).sort((a,b)=>a.x.localeCompare(b.x));
const all4=lengths(4),diff4=lengths(4,x=>new Set(x).size===4);
const finds=[all4.at(-1),all4[0],lengths(3,x=>x[2]==='8')[0],lengths(4,x=>x[2]==='5').at(-1),lengths(5,x=>x[2]==='7').at(-1),diff4.at(-1),diff4[0]];
const compare=[[352,235],[4003,999],[7425,74000],[98,3060],[5300,5299],[82016,82106]];
const sums=[[305246,'−',21237],[524032,'+',78369],[4061497,'+',938708],[80000425,'−',536842],[23715926,'+',3276315],[944502483,'−',25360157],[726524996,'+',873475104],[120036705,'−',92759318]];
const result=(a,op,b)=>op==='+'?a+b:a-b;

function numberTable(e){
 const style='padding:.35rem .18rem;min-width:1.55ch;text-align:center;border:1px solid currentColor;font-variant-numeric:tabular-nums';
 return e('div',{style:'max-width:100%;overflow-x:auto;margin:.45rem 0'},
  e('table',{'aria-label':'Таблица цифр: читай соседние цифры строки слева направо',style:'border-collapse:collapse;'},
   e('caption',{},'Пример: во второй строке выделено 9 999.'),
   e('tbody',{},...rows.map((line,r)=>e('tr',{},...[...line].map((x,c)=>{
    const on=r===1&&c>=2&&c<=5;
    return e('td',{style:style+(on?';outline:1px dashed currentColor;outline-offset:-2px;font-weight:700':''),...(on?{'data-example':'9999'}:{})},x);
   }))))));
}
function compareTable(e,solved){
 const style='padding:.35rem .3rem;white-space:nowrap;vertical-align:middle;text-align:center;font-variant-numeric:tabular-nums';
 return e('div',{style:'max-width:100%;overflow-x:auto'},e('table',{'aria-label':'Пары чисел для сравнения'},e('tbody',{},
  ...[0,3].map(i=>e('tr',{},...compare.slice(i,i+3).map(([a,b])=>e('td',{style},fmt(a)+' ',e('span',{style:'display:inline-block;min-width:1.15em;border:1px solid currentColor;text-align:center;'},solved?(a>b?'>':a<b?'<':'='):' '),' '+fmt(b))))))));
}
function columnPlan(a,op,b){
 const last=result(a,op,b),width=Math.max(String(a).length,String(b).length,String(last).length);
 const toRow=x=>[...String(x).padStart(width,' ')];
 const top=toRow(a),bottom=toRow(b),carry=Array(width).fill(''),borrow=Array(width).fill(''),changed=Array(width).fill('');
 const raw=top.map(Number),v=bottom.map(Number),digits=Array(width).fill(0);
 let c=0;
 for(let i=width-1;i>=0;i--){
  if(op==='+'){
   const k=raw[i]+v[i]+c;digits[i]=k%10;c=Math.floor(k/10);
   if(c&&i>0)carry[i-1]=c;
  }else{
   if(raw[i]<v[i]){
    let j=i-1;while(j>=0&&raw[j]===0)j--;
    if(j<0)throw new Error('Вычитаемое больше уменьшаемого');
    for(let k=j;k<i;k++){raw[k]+=k===j?-1:9;borrow[k]='−1';changed[k]=raw[k];}
    raw[i]+=10;changed[i]=raw[i];
   }
   digits[i]=raw[i]-v[i];
  }
 }
 if(Number(digits.join(''))!==last)throw new Error('Проверка разрядов не прошла');
 return {top,bottom,carry,borrow,changed,answer:toRow(last)};
}
function wideColumn(e,a,op,b,idx){
 const p=columnPlan(a,op,b);
 const ann=(cells,kind)=>cells.some(v=>v!=='')?[[cells,kind,'',false]]:[];
 const matrix=[...ann(p.carry,'carry'),...ann(p.borrow,'borrow'),...ann(p.changed,'borrow'),[p.top,'operand','',false],[p.bottom,'operand',op,false],[p.answer,'answer','',true]];
 return e('div',{class:'tb-writing-stack-scroll'},e('table',{class:'tb-writing-stack'},
  e('caption',{},letters[idx]+') '+(op==='+'?'Сложение':'Вычитание')+' столбиком: '+fmt(a)+' '+op+' '+fmt(b)),
  e('tbody',{},...matrix.map(([cells,kind,sign,rule])=>e('tr',{class:'tb-writing-stack-row'+(rule?' tb-writing-stack-rule':'')+(['carry','borrow'].includes(kind)?' tb-writing-stack-note':''),'data-row-kind':kind},
   e('td',{class:'tb-writing-stack-sign','aria-hidden':'true'},sign),...cells.map(x=>e('td',{class:'tb-writing-stack-digit',style:'min-width:1em;text-align:center'},String(x))))))));
}
function cardArt(digits,alt){
 const x=[26,71,116];
 const boxes=digits.map((d,i)=>'<g transform="translate('+x[i]+',20) rotate('+[-9,0,9][i]+' 17 20)"><rect width="34" height="43" rx="8" fill="'+['#eef8ff','#f4e4f0','#d9efe8'][i]+'" stroke="#54718c" stroke-width="2"/><text x="17" y="31" text-anchor="middle" fill="#28405a" font-family="system-ui,sans-serif" font-weight="700" font-size="24">'+d+'</text></g>').join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="172" height="85" viewBox="0 0 172 85"><rect x="3" y="3" width="166" height="79" rx="17" fill="#edf6fa"/>'+boxes+'</svg>';
 return {src:'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg),alt,width:172,height:85};
}
const placeArt=cardArt(['4','0','9'],'Карточки с цифрами 4, 0 и 9.');
const tableArt=cardArt(['3','1','7'],'Карточки с цифрами, из которых составляют числа.');
const signArt=cardArt(['&lt;','=','&gt;'],'Карточки со знаками меньше, равно, больше.');
const actionArt=cardArt(['+','−','+'],'Карточки со знаками действий плюс, минус, плюс.');
const artImg=(e,art)=>e('img',{...art,style:'display:block;max-width:100%;height:auto'});
export const part3Page68Artwork={p3p68Place:placeArt,p3p68Actions:actionArt};
export const verificationPart3_68={rows,finds,sums,columnPlan};
export const part3Page68={title:'Повторение',lesson:null,lessonLabel:'Повторение',first:12,art:{12:'p3p68Place',17:'p3p68Actions'},tasks:[
 {prompt:'Запиши числа цифрами.',
 items:cards.map(([m,t,u],i)=>letters[i]+') '+[m?m+' млн':'',t?t+' тыс.':'',u?u+' ед.':''].filter(Boolean).join(' ')),
 work:cards.map(([m,t,u],i)=>letters[i]+') '+fmt(m*1000000+t*1000+u)),
 steps:['Собери число из классов миллионов, тысяч и единиц. После старшего класса каждая следующая группа занимает ровно три места.','Например, у 5 млн 2 тыс. 16 ед. группы записываются так: 5 | 002 | 016. Если в условии нет целого класса между указанными, запиши вместо него 000.']},
 {prompt:'Найди в таблице числа по условиям. Цифры каждого числа идут подряд слева направо в одной строке.',
 items:['а) Самое большое четырёхзначное.','б) Самое маленькое четырёхзначное.','в) Самое маленькое трёхзначное с единицами 8.','г) Самое большое четырёхзначное с десятками 5.','д) Самое большое пятизначное с сотнями 7.','е) Самое большое четырёхзначное с неповторяющимися цифрами.','ж) Самое маленькое четырёхзначное с неповторяющимися цифрами.'],
 illustration:e=>e('div',{},numberTable(e),artImg(e,tableArt)),
 work:finds.map(({r,c,x},i)=>letters[i]+') '+fmt(x)+' — строка '+(r+1)+', начиная с '+(c+1)+'-й клетки.'),
 steps:['У числа нужной длины первая цифра ненулевая. Начинай сравнение слева: у равных первых цифр переходи к следующим.','Для пункта г проверяй третью цифру четырёхзначного числа; для д — третью цифру пятизначного. В пунктах е и ж не бери число, в котором какая-либо цифра повторилась.']},
 {prompt:'Прочитай 28 057 000 094. Назови цифру в разряде единиц миллионов и число полных миллионов.',
 items:[],work:['28 | 057 | 000 | 094','Двадцать восемь миллиардов пятьдесят семь миллионов девяносто четыре.','Единицы миллионов: 7. Всего полных миллионов: 28 057.'],
 steps:['Разбей запись на тройки цифр, двигаясь справа налево. Класс миллионов — 057. Его правая цифра — 7.','Чтобы сосчитать полные миллионы, отбрось шесть цифр справа. Остаток 94 до следующего миллиона не дотягивает.']},
 {prompt:'Вставь между числами знак >, < или =.',items:[],
 illustration:e=>e('div',{},compareTable(e,false),artImg(e,signArt)),workedIllustration:e=>compareTable(e,true),
 work:compare.map(([a,b])=>fmt(a)+(a>b?' > ':a<b?' < ':' = ')+fmt(b)),
 steps:['Число с большим количеством цифр больше. Если длина одинаковая, сравнивай цифры слева до первой разницы.','Например, 82 016 и 82 106 совпадают в десятках тысяч и тысячах; в сотнях 0 < 1.']},
 {prompt:'Вычисли восемь выражений в столбик и проверь результаты на калькуляторе.',
 items:sums.map(([a,o,b],i)=>letters[i]+') '+fmt(a)+' '+o+' '+fmt(b)),
 work:sums.map(([a,o,b],i)=>letters[i]+') Ответ: '+fmt(result(a,o,b))),
 workedIllustration:e=>e('div',{},...sums.map(([a,o,b],i)=>wideColumn(e,a,o,b,i))),
 steps:['Выравнивай числа по правой клетке: единицы под единицами. Двигайся справа налево по разрядам.','В сложении записывай перенос маленькой цифрой слева сверху. В вычитании ставь −1 над разрядом, из которого заняли, и отдельно отмечай цифры после займа. При займе через нули промежуточные разряды становятся девятками.','Введи в калькулятор исходные выражения и сравни результаты с каждой строкой столбиком.']},
 {prompt:'Распиши порядок действий и вычисли выражение.',
 items:['(9 452 + 13 808) − (55 400 − 39 326) + 1 227 381'],
 work:['9 452 + 13 808 = 23 260','55 400 − 39 326 = 16 074','23 260 − 16 074 = 7 186','7 186 + 1 227 381 = 1 234 567','Ответ: 1 234 567.'],
 steps:['Сначала вычисли сумму в первых скобках и разность во вторых. Затем вычти результат вторых скобок из результата первых. Последним прибавь 1 227 381.']}
]};

