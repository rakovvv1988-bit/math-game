function particles(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const first=Array.from({length:42},(_,i)=>'<circle cx="'+(23+(i%7)*15)+'" cy="'+(22+Math.floor(i/7)*15)+'" r="6" fill="#e2ead7" stroke="#789383"/>').join('');
 const second=[[32,28],[69,22],[101,37],[44,56],[84,59],[111,83],[29,82],[62,84]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="#d9e7d5" stroke="#729180"/><circle cx="'+(x+6)+'" cy="'+(y+6)+'" r="3" fill="#efe9d4" stroke="#809184"/>').join('');
 const third=[[22,36],[50,22],[74,47],[109,36],[34,75],[64,72],[94,86],[113,64]].map(([x,y],i)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="7" ry="4" transform="rotate('+(i%2?25:-28)+' '+x+' '+y+')" fill="#e0e9d8" stroke="#789383"/><ellipse cx="'+(x+10)+'" cy="'+(y+5)+'" rx="6" ry="4" fill="#e0e9d8" stroke="#789383"/>').join('');
 return e('div',{'aria-label':'Три панно с условными рисунками',style:'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.45rem;margin:.75rem 0'},...[first,second,third].map((art,i)=>picture('Панно '+(i+1),136,115,'<rect width="136" height="115" rx="11" fill="#f3efdf"/>'+art)));
}
const review='Проверим себя';
export const worldTextbook2025Part1Page116={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:116,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Проверим себя и оценим свои достижения',
introParagraphs:['Ответь устно. После выполнения сверь ответы со страницами для самопроверки, посчитай верные и оцени результат по таблице на с. 153.'],
sections:[{id:'review',title:review,technicalNumbers:[1,2,3]}],
tasks:[
{number:1,section:review,sectionId:'review',prompt:'Что показывают три панно? Выбери верное из объяснений ребят.',items:['А) Серёжа: тела.','Б) Таня: вещества.','В) Руслан: частицы.'],work:['В) Руслан. На схемах отдельными значками показаны частицы.'],steps:['На панно повторяются очень мелкие элементы. Ими можно объяснить строение вещества, но сами значки обозначают частицы.'],illustration:particles},
{number:2,section:review,sectionId:'review',prompt:'Кто верно описал поваренную соль, Ира или Коля?',items:['А) Ира: белые солёные крупинки; соль встречается под землёй, в морях и некоторых озёрах, её используют в пище.','Б) Коля: белые сладкие крупинки; вещество есть в растениях, его используют в пище.'],work:['А) Ира. Второе описание больше похоже на сахар, а не на поваренную соль.'],steps:['Сравни оба описания по свойствам и источникам. Не проверяй свойства неизвестных веществ на вкус.']},
{number:3,section:review,sectionId:'review',continuedOn:117,prompt:'Класс выяснял, что будет с поваренной солью в воде. Продолжение наблюдения и варианты ответа на с. 117.',work:['Г) Соль растворилась. Её частицы распределились среди частиц воды.'],steps:['То, что кристаллы перестали быть видны, не означает исчезновения соли или превращения её в воду. Для объяснения не нужна проба лабораторной жидкости на вкус.']}]
};
