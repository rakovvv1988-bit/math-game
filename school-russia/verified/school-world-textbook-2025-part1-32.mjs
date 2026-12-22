// Плешаков · Окружающий мир, учебник, ч. 1 · с. 32. Начало №1; продолжение на с. 33. Современная пагинация, не сверка печатного экземпляра 2025.
function organisms(e){
 const cards=[
  ['Мухомор','<path d="M37 67l2-31h9l3 31z" fill="#f3e7d2"/><path d="M17 38q6-23 27-23 20 1 27 23z" fill="#bc5f55" stroke="#a7544d" stroke-width="2"/><g fill="#f7ead6"><circle cx="32" cy="27" r="2"/><circle cx="42" cy="21" r="2"/><circle cx="53" cy="28" r="3"/><circle cx="24" cy="35" r="1.8"/><circle cx="61" cy="34" r="2"/></g>'],
  ['Стрекоза','<path d="M44 27q-31-18-29-4 3 10 29 10-28 1-28 9 2 9 29-8 22 17 26 9 5-9-24-11 27-1 27-10-3-15-30 5" fill="#cfe5df" stroke="#70969b" stroke-width="1.4"/><path d="M44 29v34" stroke="#82624a" stroke-width="5" stroke-linecap="round"/><circle cx="44" cy="24" r="5" fill="#596b65"/>'],
  ['Лисичка','<path d="M29 65l11-35h9l12 35q-12 9-32 0z" fill="#d9a551"/><path d="M20 31q-1-12 8-11 5-11 17-6 10-7 16 6 14-1 9 12-9 12-24 10-13 3-26-11z" fill="#e1a058" stroke="#ba7d43" stroke-width="2"/><path d="M26 32q17 7 39 0" fill="none" stroke="#f4c778" stroke-width="2"/>'],
  ['Кузнечик','<path d="M25 51q9-22 37-21l10 11-27 21z" fill="#83a663" stroke="#608356" stroke-width="2"/><path d="M25 54l-9-10m23 12 15-2-2 17m-21-19-6 15m38-31 13-21m-9 23 14-14" stroke="#587459" stroke-width="2.2" stroke-linecap="round"/><circle cx="66" cy="40" r="2.1" fill="#3c5956"/>'],
  ['Волк','<path d="M21 21l18 11 15-1 13-11 7 27 9 12-28 8-28-9-14-14z" fill="#99a2a3" stroke="#677481" stroke-width="2"/><path d="M27 49l18 8 20-3-10 13-19-5z" fill="#e3e1d6"/><path d="M39 42h1m17 0h1m16 13h7" stroke="#394857" stroke-width="3" stroke-linecap="round"/>'],
  ['Ель','<path d="M43 69V52" stroke="#866848" stroke-width="5"/><path d="M43 13l-15 22h7L22 48h8L15 63h56L57 48h7L51 35h8z" fill="#66916e" stroke="#527c5b" stroke-width="2"/>'],
  ['Подорожник','<path d="M44 69Q18 70 14 54 28 41 44 66 40 35 33 30 49 15 50 65 67 34 78 46 69 70 46 69" fill="#83a470" stroke="#628c65" stroke-width="2"/><path d="M45 66V21m4 45 12-34m-25 34-10-28" stroke="#6b7953" stroke-width="2"/><path d="M45 13v13m16-2v12m-35-5v12" stroke="#927858" stroke-width="3"/>'],
  ['Тигр','<path d="M24 37q-8-16 5-18l10 9 12-1 10-8q14 1 8 18 12 23-5 30-18 10-38 0-13-7-2-30z" fill="#dca15e" stroke="#93694f" stroke-width="2.2"/><path d="M31 35l8 6m-15 1 11 5m21-11-8 6m19 0-9 6m-14-18v9" stroke="#5d4a47" stroke-width="3" stroke-linecap="round"/><path d="M30 59q9-12 15-6 11-5 16 6-14 16-31 0" fill="#f0ddba"/><path d="M37 48h1m13 0h1m-8 9h3" stroke="#544842" stroke-width="2.8" stroke-linecap="round"/>']
 ];
 return e('div',{'aria-label':'Восемь организмов в печатном порядке',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...cards.map(([name,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.3rem;margin:0;text-align:center'},
    e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="88" height="82" viewBox="0 0 88 82"><rect width="88" height="82" rx="12" fill="#e9f2e7"/>'+shape+'</svg>'),alt:'',width:88,height:82}),e('figcaption',{},name))));
}
const review='Проверим себя';
export const worldTextbook2025Part1Page32={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:32,volume:'world-textbook-1',
 title:'Проверим себя и оценим свои достижения',section:'Как устроен мир',lesson:null,partial:true,first:1,
 introParagraphs:['Ответь устно. После выполнения сверь ответы со страницами для самопроверки в учебнике и посчитай, сколько ответов верны. Таблица для оценки находится на с. 153.'],
 sections:[{id:'review',title:review,technicalNumbers:[1]}],
 tasks:[{number:1,section:review,sectionId:'review',continuedOn:33,
  prompt:'Ученики распределяли восемь живых организмов на царства. Посмотри на рисунки и на начало их ответов; продолжение и варианты выбора находятся на с. 33.',
  illustration:organisms,
  work:['Верный ответ — Б, Нина.','Растения: подорожник и ель. Грибы: мухомор и лисичка. Животные: стрекоза, кузнечик, волк и тигр.'],
  steps:['Серёжа ошибся, отнеся грибы к растениям. Ира отделила насекомых от животных, хотя насекомые — одна из групп животных. Нина сохранила правильные три группы.']}
 ],
 afterTasks:[{after:1,kind:'reading',text:'Начало ответов учеников. Серёжа поместил подорожник, ель, мухомор и лисичку среди растений, а стрекозу, волка, тигра и кузнечика — среди животных. У Нины список начинается с растений: подорожник и ель. Дальше задание продолжается на с. 33.'}]
};
