// Textbook p66 lesson 22. 2022-labelled rule and table inspected; older paper p66 corroborates.
const svg=(w,h,alt,parts)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="#faf7ef"/>'+parts+'</svg>'),alt,width:w,height:h});
const txt=(x,y,n,z=15,c='#263951')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-family="system-ui,sans-serif" font-size="'+z+'">'+n+'</text>';
const nums=[805,980,8319,50000,86705,500000,813673,9721210,68045900,830000007,6982050165,84334217529,838527444412];
const groups=[[3512,6032,8907,6200,5555,8812],[12063,106727,30009,485226],[7396824,429157340,25571630748]];
const nfmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const scales=[['','',''],['тысяча','тысячи','тысяч'],['миллион','миллиона','миллионов'],['миллиард','миллиарда','миллиардов']];
const units=['','один','два','три','четыре','пять','шесть','семь','восемь','девять'];
const teens=['десять','одиннадцать','двенадцать','тринадцать','четырнадцать','пятнадцать','шестнадцать','семнадцать','восемнадцать','девятнадцать'];
const tens=['','','двадцать','тридцать','сорок','пятьдесят','шестьдесят','семьдесят','восемьдесят','девяносто'];
const hundreds=['','сто','двести','триста','четыреста','пятьсот','шестьсот','семьсот','восемьсот','девятьсот'];
const ending=n=>n%100>=11&&n%100<=14?2:n%10===1?0:n%10>=2&&n%10<=4?1:2;
function trip(n,f){
 let last=n%10,under100=n%100;return [hundreds[Math.floor(n/100)],...((under100>=10&&under100<=19)?[teens[under100-10]]:[tens[Math.floor(under100/10)],f&&last===1?'одна':f&&last===2?'две':units[last]])].filter(Boolean).join(' ');
}
function say(n){
 return nfmt(n).split(' ').map((s,i,a)=>{const k=a.length-i-1,d=Number(s);return d?[trip(d,k===1),scales[k][ending(d)]].filter(Boolean).join(' '):'';}).filter(Boolean).join(' ');
}
const names8=['единиц','десятков','сотен','тысяч','десятков тысяч','сотен тысяч','миллионов','десятков миллионов','сотен миллионов','миллиардов','десятков миллиардов','сотен миллиардов'];
const d8=n=>[...String(n)].reverse().flatMap((d,i)=>d==='8'?[{i,name:names8[i],value:8*10**i}]:[]).reverse();
const table=()=>{
 const dx=39, origin=23, width=dx*12;
 const heads=['Миллиарды','Миллионы','Тысячи','Единицы'].map((s,j)=>{const x=origin+j*dx*3;return '<rect x="'+x+'" y="12" width="'+dx*3+'" height="25" fill="'+['#d8e6e2','#f1e0c3','#d8e6e2','#f1e0c3'][j]+'"/>'+txt(x+1.5*dx,30,s,13);}).join('');
 const rows=nums.map((n,r)=>[...String(n).padStart(12,' ')].map((s,j)=>txt(origin+(j+.5)*dx,80+23*r,s||' ',15)).join('')).join('');
 const v=Array.from({length:13},(_,j)=>'<path d="M'+(origin+dx*j)+' 37v329" stroke="'+(j%3?'#c5c6bf':'#7a8e8f')+'" stroke-width="'+(j%3?1:1.6)+'"/>').join('');
 const h=Array.from({length:15},(_,j)=>'<path d="M'+origin+' '+(45+j*23)+'h'+width+'" stroke="#b3bfbc"/>').join('');
 return svg(514,382,'Таблица из 13 чисел: '+nums.map(nfmt).join('; ')+'. Разряды разделены на классы миллиардов, миллионов, тысяч и единиц.',heads+h+v+Array.from({length:12},(_,j)=>txt(origin+(j+.5)*dx,56,['сот.','дес.','ед.'][j%3],11)).join('')+rows);
};
export const page66Artwork={p66table:table()};
const glabels=['а','б','в'];
const show=n=>nfmt(n)+' — '+say(n)+'; классов: '+Math.ceil(String(n).length/3)+', разрядов: '+String(n).length+'.';
export const page66={title:'Нумерация многозначных чисел',lesson:22,first:2,ruleAfter:0,rule:'Отделяй классы справа налево, по три цифры. Слева назови число в каждом классе и название класса. Нулевой класс пропускают; название класса единиц не произносят. Пример: 26 092 718 586 — двадцать шесть миллиардов девяносто два миллиона семьсот восемнадцать тысяч пятьсот восемьдесят шесть. Сокращения ед., дес., тыс. пишутся с точкой, а млн, млрд, трлн — без точки.',art:{2:'p66table'},tasks:[
{prompt:'Прочитай все числа в таблице. Для каждой восьмёрки назови её разряд и значение.',items:[],work:nums.map(n=>nfmt(n)+' — '+say(n)+'. '+(d8(n).length?d8(n).map(({name,value})=>'8 '+name+' = '+nfmt(value)).join('; ')+'.':'Цифры 8 нет.')),steps:['В каждом числе прежде всего найди границы троек цифр.','Одна и та же цифра 8 может означать 80, 800, 8 000 и другие числа. Это зависит от места. Если восьмёрок несколько, уточни значение каждой.']},
{prompt:'Прочитай числа. Для каждого определи число классов и разрядов. Найди то, у которого в разряде десятков тысяч записана цифра 5.',items:groups.map((g,i)=>glabels[i]+') '+g.map(nfmt).join('; ')),work:[...groups.flatMap((g,i)=>[glabels[i]+')',...g.map(show)]),'Ответ на последний вопрос: 429 157 340. В классе тысяч 157: одна сотня тысяч, пять десятков тысяч, семь единиц тысяч.'],steps:['Разряд — отдельное место цифры, поэтому число разрядов равно числу цифр в записи.','Класс — группа из трёх разрядов. Крайний левый класс может быть неполным.','Разряд десятков тысяч — пятая цифра справа.']}
]};
