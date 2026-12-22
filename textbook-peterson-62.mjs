// Reading page p62. Older printed p62 identifies the sections; the 2022 page index lists no exercises.
// All prose is original; Roman numeral conversions and place values are mathematical facts.
const svg=(e,w,h,body,alt)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="14" fill="#faf6eb"/><g text-anchor="middle" fill="#294a53" font-family="system-ui,sans-serif">'+body+'</g></svg>'),alt,width:String(w),height:String(h),style:'display:block;max-width:100%;height:auto;margin:.65rem auto;'});
const t=(x,y,n,z=15)=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'">'+n+'</text>';
const roman=[['I',1],['V',5],['X',10],['L',50],['C',100],['D',500],['M',1000]];
const romanArt=e=>svg(e,451,101,roman.map(([r,n],i)=>{const x=37+63*i;return '<rect x="'+(x-27)+'" y="12" width="54" height="62" rx="7" fill="#dbe9de" stroke="#718b83"/>'+t(x,36,r,19)+t(x,60,n,13);}).join('')+t(225,91,'Римские знаки и их значения',13),'I — 1, V — 5, X — 10, L — 50, C — 100, D — 500, M — 1000.');
const zeroArt=e=>svg(e,387,118,['Сотни','Десятки','Единицы'].map((name,i)=>{const x=64+129*i;const n=[2,0,7][i];return '<rect x="'+(x-51)+'" y="12" width="102" height="72" rx="7" fill="'+(['#dbe9de','#eed8aa','#dbe9de'][i])+'" stroke="#718b83"/>'+t(x,34,name,13)+t(x,68,n,26);}).join('')+t(192,104,'207 = 200 + 0 + 7',16),'В числе 207 две сотни, ни одного десятка и семь единиц; ноль стоит на месте десятков.');
export const page62={title:'Как люди научились считать',lesson:21,readingOnly:true,tasks:[],
 reading:[
 {title:'Римские цифры',paragraphs:[
  'Римские числа записывают особыми знаками. Если знаки идут от большего к меньшему, их значения складывают: XXVII — это 10 + 10 + 5 + 1 + 1, то есть 27.',
  'В некоторых парах меньший знак перед большим нужно вычесть. Поэтому IV означает 4, IX — 9, а XC — 90. Число MMXIV соединяет оба приёма: 1000 + 1000 + 10 + 4 = 2014.',
  'Римская запись встречается и сейчас, например в номерах глав и обозначениях веков. Для обычных вычислений в столбик удобнее десятичная запись с разрядами.'],illustration:romanArt},
 {title:'Открытие нуля',paragraphs:[
  'В позиционной записи важно, где именно стоит цифра. В числе 207 цифра 2 обозначает две сотни, а 7 — семь единиц. Между ними ноль показывает, что десятков нет. Если убрать ноль, останется 27, но двойка уже будет означать два десятка.',
  'Ноль позволяет отмечать пустой разряд, не меняя места остальных цифр. Одним и тем же набором цифр можно записывать очень разные, в том числе очень большие числа.'],illustration:zeroArt}
 ]};
