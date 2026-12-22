// Historical reading between printed folios 62 and 65. The 2022 page index has no exercises.
const powers=[['Тысяча',3],['Миллион',6],['Миллиард',9],['Триллион',12],['Квадриллион',15],['Квинтиллион',18]];
const digits=n=>'1'+' 000'.repeat(n/3);
const art63=e=>{
 const rows=powers.map(([name,n],i)=>{const y=53+24*i;return '<rect x="10" y="'+(y-16)+'" width="342" height="24" rx="4" fill="'+(i%2===0?'#e7eef0':'#faf7ed')+'"/><text x="18" y="'+y+'">'+name+'</text><text x="142" y="'+y+'" text-anchor="middle">'+n+'</text><text x="174" y="'+y+'">'+digits(n)+'</text>';}).join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="362" height="192" viewBox="0 0 362 192"><rect width="362" height="192" rx="12" fill="#faf7ed"/><g fill="#283f54" font-size="12" font-family="system-ui,sans-serif"><text x="18" y="24">Название</text><text x="142" y="24" text-anchor="middle">Нулей</text><text x="174" y="24">Запись числа</text>'+rows+'</g></svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:powers.map(([name,n])=>name+': '+n+' нулей; '+digits(n)).join('. ')+'.',width:'362',height:'192',style:'display:block;max-width:100%;height:auto;margin:.65rem auto;'});
};
export const page63={title:'Как люди научились считать',lesson:21,readingOnly:true,tasks:[],
 reading:[{title:'Ноль и большие числа',illustration:art63,paragraphs:[
 'Знак, отмечающий пустое место в числе, помог различать похожие записи. В 50 ноль показывает, что в числе пять десятков и нет отдельных единиц. В 507 он показывает, что между сотнями и единицами нет десятков.',
 'В вавилонских записях знак пустого места применяли внутри числа. Позже в Индии ноль стал частью десятичной записи вместе с остальными девятью цифрами. Благодаря этому на письме удобно обозначать даже очень большие числа.',
 'Тысяча — единица с тремя нулями, миллион — с шестью. В таблице каждая следующая ступень добавляет ещё одну тройку нулей. Индийский способ записи через арабоязычных учёных попал в Европу, поэтому привычные нам цифры называют арабскими.'
 ]}]
};
