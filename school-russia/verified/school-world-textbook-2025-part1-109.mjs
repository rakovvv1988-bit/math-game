function doubles(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const rows=[
 ['Белый гриб','Желчный гриб','#a58161','#b49371','#e8d8ae','#d0a18a'],
 ['Опёнок осенний','Ложноопёнок кирпично-красный','#a98757','#ae7763','#d9cdac','#85836d'],
 ['Шампиньон','Бледная поганка','#d5c6ad','#b4b99e','#935f65','#e6e2d4']
 ];
 const draw=(name,cap,under,pairNo,side)=>e('figure',{style:'margin:0;text-align:center'},
 picture(name+' — схематический учебный рисунок.',146,97,'<rect width="146" height="97" rx="11" fill="#e9ead8"/><path d="M66 49q-8 23-5 41h24q2-26-6-41z" fill="#ddc9aa"/><path d="M34 46q39-29 78 0v15H34z" fill="'+under+'"/><path d="M29 49q8-30 41-34 34 3 48 32-32 12-89 2z" fill="'+cap+'"/>'+(pairNo===1&&!side?'<path d="M61 68q13 5 24-1" stroke="#f0e2ca" stroke-width="4"/>':'')+(pairNo===2&&side?'<path d="M58 90q13 4 25-2l3-12-10 5-9-5-8 4z" fill="#eeecdf"/>':'')),e('figcaption',{},name));
 return e('div',{'aria-label':'Три пары грибов для сравнения по рисункам, не для определения съедобности',style:'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.5rem;margin:.75rem 0'},...rows.map(([a,b,c1,c2,u1,u2],i)=>e('div',{style:'display:grid;gap:.45rem;min-width:0'},draw(a,c1,u1,i,0),draw(b,c2,u2,i,1))));
}
export const worldTextbook2025Part1Page109={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:109,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Сравнение грибов-двойников',readingOnly:true,tasks:[],companionPage:108,
reading:[{title:'Пары 1 и 2 в учебнике',paragraphs:['В первой паре учебник сравнивает белый и желчный грибы. На картинках по-разному показаны нижняя сторона шляпки и рисунок на ножке. Во второй сравнивают осенний опёнок и кирпично-красный ложноопёнок: видны различия нижней стороны шляпки и ножки.','Третья пара уже изображена здесь, а её пояснение находится на с. 110. Это сравнение учебных иллюстраций, а не определитель съедобности. Не пробуй дикие грибы и не выполняй с ними проверки вкуса или запаха.'],illustration:doubles}]
};
