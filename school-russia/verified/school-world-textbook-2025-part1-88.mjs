function fauna(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const list=[['Лев','🦁'],['Лошадь','🐎'],['Длинноногая птица',''],['Слон','🐘'],['Жук','🪲'],['Заяц','🐇'],['Стрекоза',''],['Обезьяна','🐒'],['Черепаха','🐢'],['Рыба','🐟'],['Улитка','🐌'],['Муравей','🐜']];
 return e('div',{'aria-label':'Галерея разнообразия животных',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(6.5rem,1fr));gap:.5rem;margin:.75rem 0'},...list.map(([name,icon],i)=>{
 const art=icon?'<text x="60" y="58" text-anchor="middle" font-size="35">'+icon+'</text>':i===2?'<path d="M29 70q32-8 32-34-4-12 10-17l19 2-15 7-5 18q-8 25-31 25m13-3-9 14m26-16 2 15" fill="none" stroke="#788c97" stroke-width="5" stroke-linecap="round"/>':'<g fill="#cadfdd" stroke="#799d96" stroke-width="2"><ellipse cx="46" cy="36" rx="21" ry="7" transform="rotate(-25 46 36)"/><ellipse cx="75" cy="35" rx="21" ry="7" transform="rotate(25 75 35)"/><ellipse cx="42" cy="55" rx="17" ry="7" transform="rotate(20 42 55)"/><ellipse cx="78" cy="54" rx="18" ry="7" transform="rotate(-20 78 54)"/></g><path d="M60 27v45" stroke="#5d7d79" stroke-width="5" stroke-linecap="round"/>';
 return e('figure',{style:'margin:0;text-align:center'},picture(name,120,88,'<rect width="120" height="88" rx="12" fill="#e5ecdf"/>'+art),e('figcaption',{},name));
 }));
}
const recall='Вспомни';
export const worldTextbook2025Part1Page88={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:88,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Разнообразие животных',
introParagraphs:['Познакомимся с группами животных, научимся отличать их по признакам и пользоваться атласом-определителем.'],
sections:[{id:'recall',title:recall,unnumbered:true,technicalNumbers:[1]}],
tasks:[{number:1,displayNumber:'',unnumbered:true,section:recall,sectionId:'recall',prompt:'Вспомни известные тебе группы животных и назови их главные признаки.',work:['Млекопитающие кормят детёнышей молоком; у птиц есть перья; рыбы дышат жабрами и обычно имеют плавники; у взрослых насекомых три пары ног; у земноводных кожа обычно влажная, а у пресмыкающихся — сухие чешуйки или щитки.'],steps:['Используй признаки строения, а не только места обитания: например, летать могут не только птицы.','Найди на рисунках представителей нескольких групп и назови, как их узнал.']}],
afterTasks:[{after:1,kind:'reading',paragraphs:['Животные — это не только знакомые звери и птицы. К этому царству относятся и многие небольшие существа, например насекомые и улитки. Мысль продолжается на следующей странице.'],illustration:fauna}]
};
