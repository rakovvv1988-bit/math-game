// Плешаков · Окружающий мир, учебник, ч. 1 · с. 36. Современная пагинация, не сверка печатного экземпляра 2025.
function feederChoices(e){
 return e('ol',{'aria-label':'Три схемы связей между природой и человеком',style:'display:grid;gap:.45rem;padding:0;list-style:none;margin:.75rem 0'},
   ...[['А','→'],['Б','←'],['В','⇄']].map(([letter,arrow])=>e('li',{style:'display:grid;grid-template-columns:1.75em minmax(0,1fr) 2em minmax(0,1fr);gap:.3rem;align-items:center;text-align:center'},
    e('strong',{},letter+')'),
    e('span',{style:'border:1px solid currentColor;border-radius:.45rem;padding:.3em'},'природа'),
    e('span',{'aria-label':arrow==='→'?'стрелка от природы к человеку':arrow==='←'?'стрелка от человека к природе':'две противоположные стрелки'},arrow),
    e('span',{style:'border:1px solid currentColor;border-radius:.45rem;padding:.3em'},'человек'))));
}
function species(e){
 const art=[
  ['А','Морские коровы','<path d="M0 64Q31 57 59 64t61 0v34H0z" fill="#9dc3cc"/><path d="M22 69q13-20 47-19 20 1 29 10l10-7-2 12 3 8-11-8q-8 9-30 11l-8 12-10-4 3-7q-25 1-31-8z" fill="#7f8f90" stroke="#5d737d" stroke-width="2"/><circle cx="32" cy="65" r="2" fill="#3c4448"/>'],
  ['Б','Странствующий голубь','<path d="M13 85l99-15" stroke="#987d68" stroke-width="4"/><path d="M29 70q12-19 30-22 5-15 18-14 8 1 12 8l17 3-17 5q0 17-22 28-14 4-28 2l-15 10z" fill="#849999" stroke="#626e77" stroke-width="2"/><path d="M39 72l22-17 14 4q-5 12-30 17z" fill="#6a8390"/><circle cx="81" cy="42" r="1.8" fill="#3c4448"/>'],
  ['В','Зубр','<path d="M22 60q2-12 17-21 25-16 51-6l12 9 2 20-10 10-2 18h-8l-1-17-20 2-1 16h-9l-2-22-12 6-14-2z" fill="#9b7a59" stroke="#6e5847" stroke-width="2"/><path d="M26 54q-14 3-12 13 3 15 16 15 9-3 13-13 2-11-10-17z" fill="#82684e"/><path d="M29 55q0-9 10-12m-14 12q-10-3-9-10" fill="none" stroke="#6e5847" stroke-width="2.5"/><circle cx="22" cy="66" r="1.6" fill="#3c4448"/>']
 ];
 return e('div',{'aria-label':'Три вида животных на выбор',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([key,name,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.3rem;margin:0;text-align:center'},
    e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="98" viewBox="0 0 120 98"><rect width="120" height="98" rx="12" fill="#ebf2e7"/>'+shape+'</svg>'),alt:'',width:120,height:98}),e('figcaption',{},key+') '+name))));
}
const review='Проверим себя';
export const worldTextbook2025Part1Page36={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:36,volume:'world-textbook-1',
 title:'Проверим себя и оценим свои достижения',section:'Как устроен мир',lesson:null,partial:true,first:8,
 sections:[{id:'review',title:review,technicalNumbers:[8,9,10]}],
 tasks:[
  {number:8,section:review,sectionId:'review',
   prompt:'Ребята сделали кормушки и подкармливали птиц. Прилетавшие птицы радовали ребят, когда они наблюдали за ними. Какая из схем показывает обе связи?',
   illustration:feederChoices,
   work:['В) Две противоположные стрелки между природой и человеком.'],
   steps:['Люди помогают птицам: человек влияет на природу. Птицы приносят людям радость: природа влияет на человека.']},
  {number:9,section:review,sectionId:'review',
   prompt:'Саша ел в лесу конфеты и бросал обёртки в траву, думая, что их там не заметят. Полина забрала обёртки домой и выбросила в мусорное ведро. Кто поступил ответственно?',
   items:['А) Саша.','Б) Полина.'],
   work:['Б) Полина. Она не оставила мусор в лесу.'],
   steps:['Если мусора не видно, он всё равно остаётся в природе. Обёртку лучше унести с собой до места, где её можно выбросить.']},
  {number:10,section:review,sectionId:'review',
   prompt:'История какого из этих видов животных даёт пример ответственного отношения людей к природе?',
   illustration:species,
   work:['В) Зубр. Люди сохранили оставшихся зубров и восстановили популяции, выпуская животных на охраняемых территориях.'],
   steps:['Странствующий голубь и стеллерова морская корова исчезли. В истории зубра, наоборот, охрана и возвращение животных в природу помогли виду восстановиться.']}
 ]
};
