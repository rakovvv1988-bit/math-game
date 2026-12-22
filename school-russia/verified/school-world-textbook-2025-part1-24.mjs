// Плешаков · Окружающий мир, учебник, ч. 1 · с. 24. Современная пагинация, не сверка печатного экземпляра 2025.
function island(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="510" height="180" viewBox="0 0 510 180"><rect width="510" height="180" rx="18" fill="#dbeef1"/><path d="M0 123q58-41 114-19t108-5q72-52 135-7t153-1v52H0z" fill="#a5be9a"/><path d="M0 146q78 12 156 0t165 0 189 0v34H0z" fill="#8fbbd1"/><g fill="#fdf9ea" stroke="#71928b" stroke-width="2"><circle cx="87" cy="72" r="37"/><circle cx="210" cy="107" r="36"/><circle cx="382" cy="78" r="55"/></g><g stroke-linecap="round"><path d="M73 80l28-18m-22 13-14-19m22 13 3-17m-9 23 22 17m-28-14 3 12m14-20 12 4" stroke="#795b4e" stroke-width="2"/><path d="M89 71q-8-26-16-16-3 10 16 16m1 0q1-23 10-17 3 8-10 17" fill="#dae9ea" stroke="#75919a" stroke-width="1.5"/><g transform="rotate(-24 210 108)"><ellipse cx="210" cy="111" rx="10" ry="17" fill="#8e694e" stroke="#664d43" stroke-width="2"/><circle cx="210" cy="94" r="5" fill="#654b3f"/><path d="M207 92l-7-8m13 8 7-8m-19 18-11-6m11 14-13 0m14 7-9 9m26-24 10-6m-10 14 12 0m-13 7 9 9" stroke="#664d43" stroke-width="1.6"/></g><path d="M346 82q20-26 46-17 19 6 24 20-9 13-29 12-15 1-28-7-20 2-36 9 8-14 23-17z" fill="#789677" stroke="#466b62" stroke-width="3"/><path d="M375 94l-12 15-13-3m40-10 10 13 12-4m-43-36-11-9-13 2" fill="none" stroke="#466b62" stroke-width="4"/><circle cx="405" cy="82" r="2" fill="#303c4c"/><path d="M254 111h60m-9-6 10 6-10 6" fill="none" stroke="#bc7f4e" stroke-width="3"/></g></svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'На фоне острова показаны комар, таракан и ящерица. Стрелка ведёт от таракана к ящерице; схема продолжается на следующем листе.',width:510,height:180,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
}
export const worldTextbook2025Part1Page24={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:24,volume:'world-textbook-1',
 title:'Что такое экология',section:'Как устроен мир',lesson:null,partial:true,first:1,
 introParagraphs:['В этом уроке познакомимся с экологией и окружающей средой. Связи в природе и влияние человека на неё можно показывать на схемах.'],
 sections:[{id:'discussion',title:'Подумай',technicalNumbers:[1],unnumbered:true}],
 tasks:[{number:1,displayNumber:'',unnumbered:true,section:'Подумай',sectionId:'discussion',
  prompt:'Объясни своими словами, что означает слово «экология».',
  work:['Экология — наука о том, как организмы связаны между собой и с тем, что их окружает.'],
  steps:['Например, растению нужны свет и вода, а насекомое может питаться этим растением. Эколог изучает в том числе такие связи.']}
 ],
 afterTasks:[{after:1,kind:'reading',title:'История с комарами и кошками',text:'В рассказе об острове люди пытались избавиться от комаров. Комаров стало меньше, зато спустя время развелись крысы и начали поедать зерно. Почему получилось так, станет понятно из продолжения рассказа и схемы на следующей странице.',illustration:island}]
};
