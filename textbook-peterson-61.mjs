// Historical reading: old printed sequence between folios 60 and 62, and the 2022 no-exercises index.
const illustration61=e=>{
 const entries=[[61,'18','8 единиц','#f2e0bd'],[171,'82','8 десятков','#d7ebe5'],[281,'875','8 сотен','#dbe7f0']];
 const cards=entries.map(([x,n,label,c])=>'<rect x="'+(x-47)+'" y="12" width="94" height="65" rx="9" fill="'+c+'"/><text x="'+x+'" y="43" font-size="24" font-weight="650">'+n.replace('8','<tspan fill="#a34048">8</tspan>')+'</text><text x="'+x+'" y="65" font-size="13">'+label+'</text>').join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="342" height="89" viewBox="0 0 342 89"><rect width="342" height="89" rx="12" fill="#faf7ec"/><g text-anchor="middle" fill="#274254" font-family="system-ui,sans-serif">'+cards+'</g></svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:'Цифра 8 выделена: в 18 она означает 8 единиц, в 82 — 8 десятков, в 875 — 8 сотен.',width:'342',height:'89',style:'display:block;max-width:100%;height:auto;margin:.65rem auto;'});
};
export const page61={title:'Как люди научились считать',lesson:21,readingOnly:true,tasks:[],
 reading:[{title:'Почему место цифры важно',illustration:illustration61,paragraphs:[
 'В позиционной записи значение цифры зависит от её места. Цифра 8 в числе 18 означает восемь единиц, в 82 — восемь десятков, а в 875 — восемь сотен.',
 'У вавилонян место знака тоже имело значение, но соседний разряд был больше в 60 раз, а не в 10. Например, три группы по 60 и ещё 25 единиц дают 205. Если в записи никак не отметить пустой разряд, её труднее прочитать.',
 'Для записи чисел использовали и буквы. На Руси особая черта над буквой, которую называли титлом, помогала показать, что перед читателем не слово, а число. Разные буквы могли обозначать единицы, десятки или сотни.'
 ]}]
};
