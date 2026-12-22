const marks=[['M0 10V-2m0 1q-9-2-9-10 5 4 9 2 4 2 9-2 0 8-9 10',2,1000],['M0 11V5Q7 5 7-2T0-9Q-7-9-7-3T0 3Q4 3 4-2T0-6Q-3-6-3-3T0 0',3,100],['M-6 8V-1q0-12 6-12t6 12V8',6,10],['M0-9V9',7,1]];
export const page60Example=marks.reduce((s,[,n,v])=>s+n*v,0);
function art(e){const groups=marks.map(([d,n,v],i)=>{const y=30+34*i;return '<g><rect x="14" y="'+(y-14)+'" width="342" height="28" rx="8" fill="#fbf4e3" stroke="#dac49e"/>'+Array.from({length:n},(_,j)=>'<path d="'+d+'" stroke="#32695e" stroke-width="2.1" fill="none" transform="translate('+(42+j*28)+' '+y+')"/>').join('')+'<text x="345" y="'+(y+5)+'" text-anchor="end">'+n+' × '+v+'</text></g>';}).join('');
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="370" height="185" viewBox="0 0 370 185"><rect width="370" height="185" rx="15" fill="#f3e7d0"/><g font-family="system-ui,sans-serif" font-size="15" fill="#283f54">'+groups+'<text x="345" y="169" text-anchor="end" font-weight="700">Всего 2 367</text></g></svg>';
return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:'Египетское число 2 367: два лотоса по 1000, три мотка верёвки по 100, шесть дуг по 10 и семь чёрточек по одной.',width:'370',height:'185',style:'display:block;max-width:100%;height:auto;margin:.65rem auto;'});}
export const page60={title:'Как люди научились считать',lesson:21,readingOnly:true,tasks:[],reading:[{title:'Первые цифры',illustration:art,paragraphs:[
 'Количество можно было передать метками: зарубками на дереве или кости, узелками на верёвке, рисунками на глине. Но для большого запаса неудобно делать отдельную метку на каждый предмет.',
 'В Древнем Египте одному знаку могли соответствовать сразу десять, сто или тысяча. Чтобы записать число, писец повторял знак столько раз, сколько в числе было таких групп. Это не те цифры, которые мы используем сегодня.',
 'На рисунке два знака тысячи, три знака сотни, шесть знаков десятка и семь знаков единицы. Если сложить их значения, получится 2 367.'
]}]};
