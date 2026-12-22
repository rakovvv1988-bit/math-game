// Historical reading, not a worksheet or a formal rule.
// Introductory theme matches the 2022 page index; content sections corroborated by the 2016 print.
const svg=(e,markup,alt,w,h)=>e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="16" fill="#fcf5e6"/>'+markup+'</svg>'),alt,width:String(w),height:String(h),style:'display:block;max-width:100%;height:auto;margin:.65rem auto;'});
const sheep='<g stroke="#46616c" stroke-width="1.7" fill="#fffdf3"><path d="M-16 5q-8-4-1-11 0-7 8-7 5-6 10-1 7-5 11 2 8 0 8 7 3 8-7 12z"/><path d="M-10 5v9M9 5v9" fill="none"/><ellipse cx="16" cy="0" rx="6" ry="7" fill="#8f9c9b"/><circle cx="18" cy="-2" r="1" fill="#2c3c4b" stroke="none"/></g>';
const pair=(x,i)=>'<g transform="translate('+x+' 39)">'+sheep+'</g><path d="M'+x+' 58v26m-3-4 3 5 3-5" fill="none" stroke="#85926f" stroke-width="2"/><ellipse cx="'+x+'" cy="102" rx="13" ry="8" fill="'+['#b37854','#bd865b','#ab7151','#c28c65'][i]+'" stroke="#8e5c4c"/>';
const countingArt=e=>svg(e,[55,134,213,292].map(pair).join('')+'<path d="M28 117h288" stroke="#c1a790" stroke-width="2"/>','Четыре овцы и четыре счётные метки. Стрелка соединяет каждую овцу ровно с одной меткой.',346,132);
const tilesArt=e=>svg(e,'<g stroke="#7f5039" stroke-width="1.8"><path d="M57 37 37 79h42z" fill="#c68e62"/><circle cx="138" cy="60" r="23" fill="#d4a674"/><path d="M196 43h38l7 35h-45z" fill="#ae755a"/><path d="M282 47q-21 6-21 19 0 15 23 14 29-1 29-17-2-12-31-16z" fill="#c18d63"/></g><path d="M34 94h276" stroke="#c1a790" stroke-width="2"/>','Условные счётные метки из глины разной формы.',346,109);
export const page52={title:'Как люди научились считать',lesson:20,readingOnly:true,tasks:[],
 reading:[
 {title:'Арифметика каменного века',paragraphs:[
  'Считать понадобилось в обычной жизни: пастуху важно знать, сколько животных вернулось, а земледельцу — сколько запасов осталось.',
  'Стадо можно проверить без записи числа. При выходе каждой овце поставь в соответствие одну метку. На обратном пути убирай по метке за каждую вернувшуюся овцу. Если метка осталась, стадо вернулось не целиком.',
  'Для учёта запасов в древних земледельческих поселениях пользовались и глиняными жетонами. По форме можно было различать, что именно учитывали, например зерно или скот. Когда запасы складывали или расходовали, менялось и количество меток.'],illustration:countingArt},
 {title:'От счётных меток к названиям чисел',paragraphs:[
  'Носить и перекладывать много меток не всегда удобно. Слова помогают сообщить само количество: например, «четыре» подходит и для овец, и для кувшинов. Названия чисел позволили говорить о количестве отдельно от того, что считают.'],illustration:tilesArt}
 ]};
