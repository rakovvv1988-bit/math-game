function labs(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const labels=['Пузырьки воздуха','Капли влаги','Перегной','Отстаивание частиц','След минеральных солей'];
 const icons=['● ○ ●','◌ ◌ ◌','▥','▦','•••'];
 const panels=labels.map((label,i)=>{const x=12+i*118;return '<rect x="'+x+'" y="12" width="104" height="105" rx="14" fill="#f0f3e5"/><path d="M'+(x+28)+' 42v46q0 12 13 12h24q13 0 13-12V42" fill="#add3cb" stroke="#608078" stroke-width="3"/><text x="'+(x+53)+'" y="77" text-anchor="middle" font-size="20" fill="#655a48">'+icons[i]+'</text>';}).join('');
 return e('figure',{style:'margin:1rem 0'},picture('Пять схем наблюдений за составом почвы.',600,132,panels),e('figcaption',{},labels.map((v,i)=>(i+1)+'. '+v).join(' · ')));
}
const practice='Практическая работа';
export const worldTextbook2025Part1Page67={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:67,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,"title":"Состав почвы",
introParagraphs:['Чтобы объяснить плодородие, нужно выяснить, что содержится в почве.'],
sections:[{id:'practice',title:practice,unnumbered:true,technicalNumbers:[1]}],
tasks:[{number:1,displayNumber:'',unnumbered:true,section:practice,sectionId:'practice',prompt:'Для каждого из пяти опытов назови цель, опиши, что наблюдали, и сформулируй вывод.',items:['Воздух в почве.','Вода в почве.','Перегной.','Песок и глина.','Растворённые минеральные соли.'],work:['1. Сухой комок в воде выпускает пузырьки: в порах был воздух.','2. При учительской демонстрации на холодном стекле появились капли: в почве есть влага.','3. При демонстрации нагретый образец изменился: в нём было органическое вещество — перегной.','4. В отстоявшейся смеси крупные песчинки оседают быстрее, более мелкие частицы глины остаются взвешенными дольше.','5. После испарения отфильтрованной воды остался след растворённых веществ, в том числе минеральных солей.'],steps:['В каждом опыте отдели наблюдение от вывода.','Опыты с нагреванием делает только учитель; самостоятельно не нагревай почву и не вдыхай дым. Если показ не проводится, используй рисунки и объясни ожидаемые наблюдения.']}],
afterTasks:[{after:1,kind:'reading',title:'Пять наблюдений',paragraphs:['Воздух виден по пузырькам, влага — по каплям, а минеральные частицы можно сравнить по тому, как они оседают.'],illustration:labs}]
};
