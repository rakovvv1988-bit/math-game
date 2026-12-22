function choicesChain(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const names=['Лесная мышь','Лисица','Орехи лещины'],icons=['🐁','🦊','🌰'];
 const models=[['Детали',[1,2,0]],['Витя',[0,1,2]],['Оля',[2,1,0]],['Дина',[2,0,1]]];
 return e('div',{'aria-label':'Детали и три модели цепи питания',style:'display:grid;gap:.45rem;margin:.75rem 0'},...models.map(([name,seq],i)=>e('figure',{style:'margin:0'},e('figcaption',{},name),
 picture(seq.map(n=>names[n]).join(i?' → ':'; '),600,93,'<rect width="600" height="93" rx="14" fill="#e6ecdb"/>'+seq.map((n,j)=>'<g transform="translate('+(25+j*190)+' 8)"><rect width="160" height="75" rx="12" fill="#f3eddb"/><text x="80" y="39" font-size="30" text-anchor="middle">'+icons[n]+'</text><text x="80" y="61" text-anchor="middle" font-size="14" font-family="system-ui,sans-serif" fill="#536756">'+names[n]+'</text></g>').join('')+(i?'<path d="M190 46h20l-7-6m177 6h20l-7-6" fill="none" stroke="#729885" stroke-width="4"/>':'')))));
}
const review='Проверим себя';
export const worldTextbook2025Part1Page119={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:119,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,title:'Проверим себя: группы и цепь питания',first:8,
introParagraphs:['Продолжение №7 со с. 118. А) Серёжа: 1–2 птицы, 3–4 пресмыкающиеся, 5–6 звери. Б) Даша: 1–2 птицы, 3–4 земноводные, 5–6 животные. В) Руслан: 1–2 птицы, 3–4 земноводные, 5–6 звери. Разбор №7 на с. 118.'],
sections:[{id:'review',title:review,technicalNumbers:[8]}],
tasks:[{number:8,section:review,sectionId:'review',prompt:'Кто верно собрал цепь из лисицы, орехов лещины и лесной мыши? Рассмотри три модели; варианты ответа завершают №8 на с. 120.',continuedOn:120,work:['В) Дина. Орехи лещины → лесная мышь → лисица.'],steps:['Мышь может есть орехи, а лисица может охотиться на мышь. Стрелка идёт от пищи к тому, кто её ест.'],illustration:choicesChain}]
};
