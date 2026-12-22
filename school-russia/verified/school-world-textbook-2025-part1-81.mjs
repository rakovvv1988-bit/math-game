function fruitCards(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const cards=[
 ['Клён','<path d="M56 59Q16 65 9 23q29-13 51 24Q83 14 112 26 113 55 65 62Z" fill="#b89c67"/><circle cx="61" cy="58" r="8" fill="#826b4a"/>'],
 ['Берёза','<g fill="#cfa56c"><ellipse cx="48" cy="36" rx="18" ry="9"/><ellipse cx="73" cy="55" rx="18" ry="9"/><ellipse cx="44" cy="74" rx="18" ry="9"/></g><g fill="#79613e"><circle cx="47" cy="36" r="4"/><circle cx="74" cy="55" r="4"/><circle cx="42" cy="74" r="4"/></g>'],
 ['Липа','<path d="M25 25q53-15 58 16-14 17-64 4z" fill="#a5a66c"/><path d="M51 40l20 30m-20-30 6 36m-6-36 37 22" stroke="#84724e" stroke-width="2"/><g fill="#8d694a"><circle cx="72" cy="73" r="6"/><circle cx="58" cy="79" r="6"/><circle cx="89" cy="63" r="6"/></g>'],
 ['Череда','<path d="M44 76l22-42 12 4-20 45z" fill="#99764c"/><path d="M67 39l1-20m9 22 11-17m-23 3 6-7m14 11 8-3" stroke="#796043" stroke-width="3"/>'],
 ['Репейник','<circle cx="61" cy="53" r="24" fill="#92986b"/><path d="M57 26l-6-13q-4 0-5 5m27 10 8-12q5-1 6 4m-3 27 17-6q4 2 3 6m-20 16 15 7-3 6m-39 1-3 15m-16-30-14 6-3-7m16-21-13-10 3-6" fill="none" stroke="#65734e" stroke-width="3"/>'],
 ['Одуванчик','<path d="M60 76V35m0 0-29-11m29 11-16-18m16 18 2-23m-2 23 19-17m-19 17 29-8" stroke="#958e72" stroke-width="2"/><ellipse cx="60" cy="79" rx="5" ry="12" fill="#9b754b"/>']
 ];
 return e('div',{'aria-label':'Примеры плодов шести растений',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7.5rem,1fr));gap:.5rem;margin:.75rem 0'},...cards.map(([name,art])=>e('figure',{style:'text-align:center;margin:0'},picture(name,120,100,'<rect width="120" height="100" rx="14" fill="#e9e9d8"/>'+art),e('figcaption',{},name))));
}
const practice='Практическая работа', discuss='Подумай';
export const worldTextbook2025Part1Page81={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:81,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Как плоды путешествуют',
sections:[{id:'practice',title:practice,unnumbered:true,technicalNumbers:[1]},{id:'discuss',title:discuss,unnumbered:true,technicalNumbers:[2]}],
tasks:[
{number:1,displayNumber:'',unnumbered:true,section:practice,sectionId:'practice',prompt:'Рассмотри плоды клёна, липы, репейника и других растений. По их строению предположи, как они распространяются, и сверь с текстом.',work:['Плоды клёна, берёзы и липы могут уноситься ветром: у клёна и берёзы помогают крылатые части плода, у липы — тонкий прицветник. У одуванчика ветер подхватывает летучку. Репейник и череда цепляются за шерсть или одежду.'],steps:['Отметь лёгкие поверхности у плодов, переносимых ветром, и крючки или зубчики у цепляющихся плодов.','О смещении с материнского растения суди по строению; не пробуй неизвестные плоды.'],illustration:fruitCards},
{number:2,displayNumber:'',unnumbered:true,section:discuss,sectionId:'discuss',prompt:'Объясни, зачем плодам распространяться, и сверь объяснение с разделом самопроверки.',work:['Так семена попадают на новые участки. Не всем проросткам приходится делить небольшое пространство, свет, воду и минеральные вещества с материнским растением.'],steps:['Представь, что все семена упали в одном месте, затем сравни с расселением на разные места.']}],
afterTasks:[{after:1,kind:'reading',paragraphs:['Крылатые выросты, прицветники и летучки помогают переносу ветром. Крючки и зубчики позволяют плодам прикрепляться к животным или одежде и отцепляться в другом месте.']}]
};
