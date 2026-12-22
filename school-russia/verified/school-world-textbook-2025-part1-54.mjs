// Плешаков · Окружающий мир, учебник, ч. 1 · с. 54. Современная пагинация, не сверка печатного экземпляра 2025.
function waterInLife(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="510" height="156" viewBox="0 0 510 156"><rect width="510" height="156" rx="18" fill="#ecf1e7"/><path d="M0 126q71-20 142-5t140 0 228 3v32H0z" fill="#bccfaf"/><ellipse cx="343" cy="87" rx="78" ry="49" fill="#84a477" stroke="#688763" stroke-width="2.5"/><path d="M270 79q57-29 142 6m-138 16q52-29 131 4m-119-43q56-20 110 4m-102 49q50-22 98 0" fill="none" stroke="#507962" stroke-width="5"/><circle cx="158" cy="55" r="26" fill="#dfa986"/><path d="M133 54q1-27 21-26 15 0 22 17-11-3-15-9-11 13-27 13" fill="#80665e"/><path d="M114 122q4-39 45-39 39 1 43 39z" fill="#8bb1b9"/><path d="M134 121l-11 16m54-15 17 15" stroke="#b28570" stroke-width="8" stroke-linecap="round"/><circle cx="149" cy="56" r="2" fill="#514955"/><circle cx="165" cy="56" r="2" fill="#514955"/><path d="M152 65q5 4 9 0" fill="none" stroke="#9e7767" stroke-width="1.8"/></svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Самостоятельная иллюстрация к сравнению: ребёнок и арбуз',width:510,height:156,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
}
const discussion='Вспомни';
export const worldTextbook2025Part1Page54={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:54,volume:'world-textbook-1',
 title:'Вода',section:'Эта удивительная природа',lesson:null,partial:true,first:1,
 introParagraphs:['Тема урока — почему вода важна для жизни и как с помощью опытов исследуют её свойства.'],
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1],unnumbered:true}],
 tasks:[{number:1,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
  prompt:'Где в природе встречается вода? Как она помогает жить растениям, животным и людям?',
  work:['Вода есть в морях, озёрах, реках, почве, в облаках, снеге и льду, а также внутри организмов. Люди и животные нуждаются в воде, а растения получают её из почвы и расходуют для роста.'],
  steps:['Выбери одно живое существо и объясни на его примере: рыбе вода нужна как среда, а дереву — как часть условий для роста.']}
 ],
 afterTasks:[
  {after:1,kind:'reading',title:'Вода и жизнь',text:'Вода входит в состав живых организмов. Сок арбуза или апельсина — это вода с растворёнными веществами. В учебнике предложена грубая оценка для тела человека: массу разделить на 3 и умножить на 2. Например, для условных 30 кг получается около 20 кг воды. Это не измерение: доля воды различается у разных людей.',illustration:waterInLife},
  {after:1,kind:'reading',text:'Организм регулярно теряет и восполняет воду, получая её и с питьём, и с пищей. Для многих организмов вода служит средой обитания. Одним нужна солёная вода, другим — пресная.'}
 ]
};
