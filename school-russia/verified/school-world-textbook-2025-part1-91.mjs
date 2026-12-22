function woodland(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const labels=['Цапля','Белка','Уж','Поползень','Жаба','Черепаха','Ящерица'];
 const icons=['','🐿','🐍','🐦','🐸','🐢','🦎'];
 return e('div',{'aria-label':'Животные у лесного водоёма',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(6rem,1fr));gap:.5rem;margin:.75rem 0'},...labels.map((n,i)=>e('figure',{style:'margin:0;text-align:center'},picture(n,120,83,'<rect width="120" height="83" rx="12" fill="'+(i===0||i===4||i===5?'#d9e8dd':'#e6ecd5')+'"/>'+(i?'<text x="60" y="55" font-size="34" text-anchor="middle">'+icons[i]+'</text>':'<path d="M34 57q29-5 24-23-3-15 12-17l24 2-21 7-2 12q-3 15-25 23m10-4-10 15m30-13 1 15" fill="none" stroke="#719295" stroke-width="5"/>')),e('figcaption',{},n))));
}
export const worldTextbook2025Part1Page91={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:91,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Иглокожие, ракообразные, паукообразные и насекомые',readingOnly:true,tasks:[],companionPage:90,
reading:[{title:'Четыре группы животных',paragraphs:['К иглокожим относятся морские звёзды, морские ежи, морские лилии и морские огурцы. К ракообразным — раки, крабы и креветки.','У взрослых паукообразных обычно четыре пары ходильных ног; примеры — пауки, скорпионы, сенокосцы. У взрослых насекомых три пары ног; к насекомым относятся жуки, бабочки, стрекозы, пчёлы и мухи.'],illustration:woodland}]
};
