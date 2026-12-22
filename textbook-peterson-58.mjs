// Reading only. The adopted 2022 page locator identifies lesson 21 but has no numbered tasks.
const illustration58=e=>{
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="342" height="122" viewBox="0 0 342 122"><rect width="342" height="122" rx="14" fill="#faf7ec"/><g text-anchor="middle" fill="#274254" font-family="system-ui,sans-serif">'+[[61,5,'сотен','#efe1be'],[171,8,'десятков','#d7ebe5'],[281,6,'единиц','#dbe7f0']].map(([x,n,label,c])=>'<rect x="'+(x-43)+'" y="12" width="86" height="65" rx="9" fill="'+c+'"/><text x="'+x+'" y="43" font-size="26" font-weight="650">'+n+'</text><text x="'+x+'" y="65" font-size="13">'+label+'</text>').join('')+'<text x="171" y="105" font-size="16">500 + 80 + 6 = 586</text></g></svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:'Пять сотен, восемь десятков, шесть единиц: 500 + 80 + 6 = 586.',width:'342',height:'122',style:'display:block;max-width:100%;height:auto;margin:.65rem auto;'});
};
export const page58={title:'Как люди научились считать',lesson:21,readingOnly:true,tasks:[],
 reading:[{title:'Система счисления',illustration:illustration58,paragraphs:[
 'Когда предметов много, удобно считать группами. В десятичной системе десять единиц составляют десяток, а десять десятков — сотню. Запись 586 показывает сразу три количества: пять сотен, восемь десятков и шесть единиц.',
 'Не везде считали десятками. Были способы счёта группами по пять и по двадцать. След такого счёта есть во французском языке: название числа 80 буквально складывается из четырёх двадцаток.',
 'Группу из двенадцати предметов называют дюжиной. Это слово сохранилось, хотя сегодня числа обычно записывают в десятичной системе.'
 ]}]
};
