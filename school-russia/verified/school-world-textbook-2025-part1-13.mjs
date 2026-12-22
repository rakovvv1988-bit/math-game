// Плешаков · Окружающий мир, учебник, ч. 1 · с. 13. Современная пагинация, не сверка печатного экземпляра 2025.
function family(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="600" height="180" viewBox="0 0 600 180"><rect width="600" height="180" rx="20" fill="#faf2db"/><circle cx="87" cy="48" r="20" fill="#ffd278"/><path d="M0 164Q90 126 197 158T392 147Q490 124 600 162V180H0" fill="#cedfb3"/><g stroke-linecap="round" stroke-linejoin="round"><path d="M176 111l66-20 61 24 64-20 57 21" fill="none" stroke="#b37a5e" stroke-width="9"/><path d="M149 147l-5 25m24-25 6 25m69-57-10 56m26-54 15 54m82-54-9 54m26-54 11 54m32-26-8 26m24-26 8 26" stroke="#404e66" stroke-width="8"/><path d="M142 113h31l11 39h-54z" fill="#df9a5c"/><path d="M238 82h35l21 54h-78z" fill="#d7786e"/><rect x="345" y="89" width="39" height="56" rx="10" fill="#507998"/><rect x="404" y="113" width="38" height="38" rx="10" fill="#6c987c"/><g fill="#e1a275"><circle cx="156" cy="95" r="16"/><circle cx="256" cy="63" r="22"/><circle cx="364" cy="67" r="22"/><circle cx="423" cy="96" r="16"/></g><path d="M141 94q5-23 23-12m71-17q7-32 31-23l10 10m68 12q5-31 31-14m35 45q9-22 26-10" fill="none" stroke="#594d55" stroke-width="8"/></g></svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Самостоятельная иллюстрация: четверо членов семьи держатся за руки',style:'display:block;width:100%;height:auto;border-radius:1rem',width:600,height:180});
}
export const worldTextbook2025Part1Page13={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:13,volume:'world-textbook-1',
 title:'Общество',section:'Как устроен мир',lesson:null,partial:true,first:1,
 introParagraphs:['Тема урока — как устроено общество и какое место в нём занимает человек.'],
 sections:[{id:'discussion',title:'Вспомни и подумай',technicalNumbers:[1,2],unnumbered:true}],
 tasks:[
  {number:1,displayNumber:'',unnumbered:true,section:'Вспомни и подумай',sectionId:'discussion',
   prompt:'Вспомни, что такое семья и родословная, как составить семейное древо. Назови членов семьи, знакомые народы России и известные страны.',
   work:['Семья — близкие люди, которые заботятся друг о друге. Родословная рассказывает, кто с кем связан в семье, а древо показывает эти связи на схеме.','На схеме размести родственников по поколениям и соедини детей с родителями линиями. Названия можно записать для себя в тетради.','Примеры народов России: русские, татары, буряты. Примеры стран: Россия, Казахстан, Индия.'],
   steps:['Чтобы начать схему, подпиши себя и своих родителей, затем добавь их родителей — бабушек и дедушек. Это пример порядка; у разных семей схема будет разной.']},
  {number:2,displayNumber:'',unnumbered:true,section:'Вспомни и подумай',sectionId:'discussion',
   prompt:'Что такое общество и как можно представить его состав?',
   work:['Общество — это люди, живущие вместе и связанные друг с другом. В этом уроке его рассматривают через семью, народ и государство.'],
   steps:['Семья — понятный пример небольшой части общества. Если говорить обо всех людях Земли сразу, подойдёт слово «человечество».']}
 ],
 afterTasks:[{after:2,kind:'reading',text:'Человек связан с природой как живое существо, а с другими людьми — как участник общества. Всё человечество трудно представить сразу; проще начать с небольшой группы, например семьи.',illustration:family}]
};
