function adaptations(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const row=[['Лиса','🦊','#dfcfb4'],['Божья коровка','🐞','#e5dec7'],['Сова','🦉','#ccdce6'],['Ящерица','🦎','#d7e6da'],['Ёж','🦔','#e9dcc8'],['Кузнечик','🦗','#d7e4bf'],['Заяц-беляк летом','🐇','#e3dfbf'],['Заяц-беляк зимой','🐇','#e4edef']];
 return e('div',{'aria-label':'Животные и их приспособления',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},...row.map(([name,icon,color],i)=>{
 const art=i<6?'<text x="60" y="62" font-size="40" text-anchor="middle">'+icon+'</text>':'<g fill="'+(i===6?'#ad8d72':'#faf7f0')+'" stroke="#8c8178" stroke-width="2"><ellipse cx="57" cy="63" rx="27" ry="15"/><circle cx="78" cy="45" r="13"/><path d="M72 35q-7-25 1-27 7 3 8 24m-2 2q2-26 8-24 5 4-2 24"/><circle cx="33" cy="62" r="7"/></g><circle cx="82" cy="43" r="2" fill="#574b43"/>';
 return e('figure',{style:'margin:0;text-align:center'},picture(name,120,93,'<rect width="120" height="93" rx="12" fill="'+color+'"/>'+art),e('figcaption',{},name));
 }));
}
export const worldTextbook2025Part1Page96={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:96,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Кто как приспособлен',companionPage:95,readingOnly:true,tasks:[],
reading:[{title:'Приспособления к добыванию пищи и к защите',paragraphs:['Лиса чутко слышит и подкрадывается тихо. Многим совам охотиться помогают зрение при слабом свете, слух, тихий полёт, когти и клюв.','У зайца-беляка белая зимняя окраска помогает слиться со снегом; быстрые ноги помогают убежать. Колючки защищают ежа, а некоторые ящерицы могут сбросить хвост, чтобы ускользнуть. Восстановившийся хвост не обязательно выглядит как прежний.','Зелёный кузнечик теряется на фоне травы. Яркие цвета многих божьих коровок предупреждают хищников, что добыча неприятна на вкус.'],illustration:adaptations}]
};
