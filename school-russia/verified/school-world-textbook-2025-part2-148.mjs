const art=(e,panels)=>e('figure',{style:'margin:1rem auto'},e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.5rem'},...panels.map(([label,body])=>e('div',{style:'text-align:center'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="100" viewBox="0 0 160 100"><rect width="160" height="100" rx="8" fill="#ecf1db"/>'+body+'</svg>'),alt:label,width:160,height:100,style:'width:100%;height:auto;display:block'}),label))));
const frog=(color,spots,eye='#c68b32')=>'<path d="M3 83Q55 47 157 74L157 100H3Z" fill="#b9c9b0"/><path d="M33 76q12-22 35-20q-4-20 27-21q34-5 44 14q-1 13-27 17q-7 13-26 11m14-21q-12-10-25-3q-12 8 1 16l-24 8m58-10 5 10 16 1" stroke="#394a37" stroke-width="2.5" fill="'+color+'"/><ellipse cx="113" cy="40" rx="8" ry="7" fill="'+eye+'" stroke="#514631" stroke-width="2"/><path d="M109 40h8" stroke="#292b22" stroke-width="2"/><path d="M113 53q12 4 22-1" stroke="#465b41" fill="none"/>'+spots;
const dots='<g fill="#4a5843"><circle cx="87" cy="51" r="3"/><circle cx="96" cy="58" r="3"/><circle cx="73" cy="60" r="3"/><circle cx="78" cy="67" r="2"/><circle cx="102" cy="47" r="2"/></g>';
const tads='<g fill="#40705c"><ellipse cx="108" cy="63" rx="9" ry="5"/><path d="M103 62q-21-9-33 0q18-4 30 4Z"/><ellipse cx="117" cy="80" rx="9" ry="5"/><path d="M111 79q-21-10-32 0q18-4 30 4Z"/></g>';
const eggs=(string)=>'<rect y="20" width="160" height="80" fill="#c6e2d9"/>'+Array.from({length:15},(_,i)=>'<circle cx="'+(string?17+i*4:34+i%5*7)+'" cy="'+(string?38+8*Math.sin(i/2):34+Math.floor(i/5)*7)+'" r="3" fill="#dbe9c7" stroke="#506452" stroke-width="1"/>').join('')+tads;
const amphibians=e=>art(e,[
['1. Травяная лягушка',frog('#ad8e5f',dots)],
['2. Остромордая лягушка',frog('#a18a69',dots)],
['3. Озёрная лягушка',frog('#819b56',dots)],
['4. Прудовая лягушка',frog('#a2b666',dots)],
['5. Зелёная жаба',frog('#c2c593',dots)],
['6. Серая жаба',frog('#87856e',dots)],
['7. Икра и головастики жабы',eggs(true)],
['8. Икра и головастики лягушки',eggs(false)]
]);
export const worldTextbook2025Part2Page148={subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:148,volume:'world-textbook-2',section:'Страницы для чтения',lesson:null,partial:true,first:1,title:'Какие бывают лягушки и жабы',readingOnly:true,tasks:[],reading:[{title:'Земноводные: восемь рисунков',paragraphs:[],illustration:amphibians}]};
