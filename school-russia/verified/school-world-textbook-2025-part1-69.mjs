function soilTypes(e){
 const info=[['Подзолистая почва',['#604f43','#e4debf','#ae715e'],'Светлый слой под тёмной верхушкой'],['Чернозём',['#321f1d','#64443a','#c1a175'],'Толстый тёмный верхний слой'],['Болотная почва',['#63463a','#8e634c','#6c463c'],'Хорошо заметный торфянистый слой'],['Луговая почва',['#48392b','#866f50','#b98f63'],'В верхней части заметны корни трав']];
 return e('div',{'aria-label':'Четыре типа почв',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.6rem;margin:.75rem 0'},...info.map(([name,colors,desc],i)=>{
 const art=colors.map((c,j)=>'<path d="M7 '+(13+j*35)+' Q39 '+(13+j*35+(j===0?0:8))+' 68 '+(14+j*35)+' T113 '+(18+j*35)+'V'+(j===2?130:54+j*35)+'H7Z" fill="'+c+'"/>').join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="120" height="138" viewBox="0 0 120 138"><rect width="120" height="138" rx="14" fill="#eedec9"/>'+art+(i===3?'<path d="M28 17l6 27-4 14m28-42 6 27 9 10m18-36-5 27 7 11" fill="none" stroke="#dac49c" stroke-width="2"/>':'')+'</svg>';
 return e('figure',{style:'margin:0;text-align:center'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:desc,width:120,height:138,style:'width:100%;height:auto;max-width:9rem'}),e('figcaption',{},(i+1)+'. '+name));
 }));
}
const search='Краеведение';
export const worldTextbook2025Part1Page69={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:69,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,"title":"Какие бывают почвы",companionPage:68,
introIllustration:soilTypes,introIllustrationBeforeText:true,
introParagraphs:['Почвы различаются: у подзолистых в разрезе часто заметен светлый горизонт. У чернозёма мощный тёмный слой, богатый органическим веществом. В болотной почве может быть много торфа, а в луговой хорошо заметен дёрн, образованный корнями трав.'],
sections:[{id:'local',title:search,unnumbered:true,technicalNumbers:[1]}],
tasks:[{number:1,displayNumber:'',unnumbered:true,section:search,sectionId:'local',prompt:'По краеведческому источнику узнай, какие почвы есть в твоём крае. Сделай записи и объясни, что может им угрожать.',work:['План записи: край, найденный тип почвы, где он встречается и что ему угрожает. Примеры угроз: выдувание распаханной почвы, смыв верхнего слоя, мусор и загрязнённые стоки.'],steps:['Начни с местной библиотеки, краеведческого музея или почвенной карты региона.','Не переноси перечень почв со страницы на свой край без проверки. Объясни одну связь: например, без защитного покрова ветер легче уносит почвенные частицы.']}]
};
