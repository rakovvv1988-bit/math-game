// Reading page p59. Content and pagination corroborated by the 2016 print; 2022 page index has no exercises.
// Original short explanations, not quoted from the textbook.
const comparison=e=>{
 const blocks=[['5 гроссов','5 × 144 = 720','#ecba82'],['8 дюжин','8 × 12 = 96','#94c4ab'],['6 отдельных','6','#afa9d4']];
 const panel=(x,[label,fact,color])=>'<g transform="translate('+x+' 0)"><rect x="3" y="12" width="118" height="62" rx="8" fill="'+color+'" fill-opacity=".4" stroke="#718b83"/><text x="62" y="38">'+label+'</text><text x="62" y="59">'+fact+'</text></g>';
 const content='<svg xmlns="http://www.w3.org/2000/svg" width="440" height="118" viewBox="0 0 440 118"><rect width="440" height="118" rx="14" fill="#faf6eb"/><g text-anchor="middle" fill="#294a53" font-size="15" font-family="system-ui,sans-serif">'+[8,158,308].map((x,i)=>panel(x,blocks[i])).join('')+'<text x="145" y="47">+</text><text x="295" y="47">+</text><text x="220" y="103">720 + 96 + 6 = 822</text></g></svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(content),alt:'Пять гроссов — 720, восемь дюжин — 96, ещё шесть. Вместе 822 предмета.',width:'440',height:'118',style:'display:block;max-width:100%;height:auto;margin:.65rem auto;'});
};
const fingers=e=>{
 const phalanges=[0,1,2,3].map((i)=>'<g transform="translate('+(43+i*49)+' 0)"><rect x="4" y="'+(22+5*Math.abs(1-i))+'" width="25" height="'+(80-5*Math.abs(1-i))+'" rx="12" fill="#f1caa4" stroke="#986e55"/>'+[45,66,87].map(y=>'<circle cx="16.5" cy="'+y+'" r="4" fill="#598b7c"/>').join('')+'</g>').join('');
 const content='<svg xmlns="http://www.w3.org/2000/svg" width="268" height="140" viewBox="0 0 268 140"><rect width="268" height="140" rx="14" fill="#faf6eb"/><path d="M58 93H215v15q0 17-70 17H99q-20 0-35-9L31 95q-12-10-6-20 6-7 14 2z" fill="#f1caa4" stroke="#986e55"/>'+phalanges+'</svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(content),alt:'Четыре пальца, кроме большого, с тремя отмеченными частями на каждом: всего 12 отметок.',width:'268',height:'140',style:'display:block;max-width:100%;height:auto;margin:.65rem auto;'});
};
export const page59={title:'Как люди научились считать',lesson:21,readingOnly:true,tasks:[],
 reading:[
 {title:'Дюжины и гроссы',paragraphs:[
 'Если группировать предметы по двенадцать, каждая полная группа называется дюжиной. Двенадцать дюжин составляют гросс: это 144 предмета. В торговле такими группами считали мелкие товары.',
 'Рассмотрим пять гроссов, восемь дюжин и шесть предметов без группы. Гроссы дают 720, дюжины — 96. Вместе с шестью отдельными предметами получается 822.'],illustration:comparison},
 {title:'Как помогает рука',paragraphs:[
 'Большим пальцем можно по очереди указывать на части четырёх других пальцев. Если отмечать по три места на каждом, получится двенадцать отметок. Число 12 встречается не только в таком счёте: например, в году двенадцать месяцев.'],illustration:fingers},
 {title:'Почему счёт бывает разным',paragraphs:[
 'В привычной записи новый разряд появляется после десяти единиц предыдущего. Но можно группировать и по другому числу. В двоичной системе группы образуют по две, а для записи достаточно цифр 0 и 1. Такой способ удобен для цифровой техники.']}
 ]};
