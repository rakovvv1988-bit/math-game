// Плешаков · Окружающий мир, учебник, ч. 1 · с. 42. Современная пагинация, не сверка печатного экземпляра 2025.
function groups(e){
 const card='border:1px solid currentColor;border-radius:.65rem;padding:.45rem;text-align:center';
 return e('figure',{'aria-label':'Схема: тела делятся на естественные и искусственные',style:'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;margin:.75rem 0;text-align:center'},
   e('strong',{style:card+';grid-column:1/-1;justify-self:center;min-width:8em'},'Тела'),
   e('div',{'aria-hidden':'true'},'↙'),e('div',{'aria-hidden':'true'},'↘'),
   e('div',{style:card},e('strong',{},'Естественные тела'),e('br',{}),'Тела природы'),
   e('div',{style:card},e('strong',{},'Искусственные тела'),e('br',{}),'Созданные человеком'));
}
const discussion='Вспомни и подумай';
export const worldTextbook2025Part1Page42={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:42,volume:'world-textbook-1',
 title:'Тела, вещества, частицы',section:'Эта удивительная природа',lesson:null,partial:true,first:1,
 introParagraphs:['Тема урока — как отличать тела, вещества и частицы, группировать их и проверять предположения с помощью опытов и моделей.'],
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1,2],unnumbered:true}],
 tasks:[
  {number:1,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Вспомни, на какие группы можно разделить предметы вокруг нас.',
   work:['Предметы могут возникать в природе или создаваться человеком. Например, камень — природный объект, карандаш сделан человеком.'],
   steps:['Чтобы разделить предметы, выбери один признак. В этом уроке подходит вопрос: предмет возник в природе или его сделал человек?']},
  {number:2,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Назови по схеме две группы тел. Приведи свои примеры для обеих.',
   illustration:groups,
   work:['Естественные тела: камень, дерево, птица, Луна. Искусственные тела: проволока, чашка, карандаш.'],
   steps:['Птицу не изготовил человек, поэтому она относится к естественным телам. Проволока сделана человеком, даже если исходный металл получен из природы.']}
 ],
 afterTasks:[
  {after:1,kind:'reading',title:'Тела и вещества',text:'Телом можно назвать отдельный предмет или живой организм. Камень и дерево — тела. Звезда, планета и Луна тоже тела; их называют небесными.'},
  {after:2,kind:'reading',text:'Тело состоит из веществ. Кусочек сахара — тело, а сахар — вещество. Проволока — тело, алюминий — вещество, из которого она изготовлена. В одном теле может быть много веществ: например, в растении есть вода, сахар, крахмал и другие вещества.'}
 ]
};
