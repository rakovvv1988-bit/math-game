// Плешаков · Окружающий мир, учебник, ч. 1 · с. 34. Современная пагинация, не сверка печатного экземпляра 2025.
function deer(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="510" height="170" viewBox="0 0 510 170"><rect width="510" height="170" rx="18" fill="#e1ebe0"/><path d="M0 114q71-23 141-12t148-6q129-31 221 1v30H0z" fill="#a3a774"/><path d="M0 132q98 11 172-1t162-3 176-1v43H0z" fill="#a0bac4"/><g stroke="#8e6d58" stroke-linecap="round" stroke-linejoin="round"><path d="M234 80q-16 8-29 31l-13 18 15 8 24-19 20-21" fill="#bd986f" stroke-width="2.5"/><path d="M196 126q-13-3-19 7-5 10 5 11 16 0 23-10" fill="#d2ab81" stroke-width="2.5"/><path d="M200 119l-15-14-12 0m18 8-1-12m3 16 2-17 8-11m-8 12 9 2" fill="none" stroke-width="2.8"/><path d="M243 96l-7 32-14 17m37-41-3 23 5 13m68-40-8 27 3 19m14-43 6 24-9 15" fill="none" stroke="#96795f" stroke-width="7"/><path d="M234 75q18-25 79-19 47 4 41 28-4 18-34 25-53 13-84-7-11-8-2-27z" fill="#c89c72" stroke-width="3"/><g fill="#e9d8b7" stroke="none"><circle cx="257" cy="73" r="3"/><circle cx="272" cy="70" r="3"/><circle cx="289" cy="68" r="3"/><circle cx="309" cy="71" r="3"/><circle cx="326" cy="77" r="3"/><circle cx="264" cy="85" r="3"/><circle cx="283" cy="83" r="3"/><circle cx="302" cy="85" r="3"/><circle cx="321" cy="90" r="3"/></g><circle cx="189" cy="132" r="1.5" fill="#453e44" stroke="none"/></g><path d="M148 149q31-9 67-1m115 9q20-6 44-1" fill="none" stroke="#ceddde" stroke-width="2"/></svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Пятнистый олень наклонился к воде и пьёт',width:510,height:170,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
}
const review='Проверим себя';
export const worldTextbook2025Part1Page34={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:34,volume:'world-textbook-1',
 title:'Проверим себя и оценим свои достижения',section:'Как устроен мир',lesson:null,partial:true,first:4,
 sections:[{id:'review',title:review,technicalNumbers:[4,5,6]}],
 tasks:[
  {number:4,section:review,sectionId:'review',prompt:'Кто верно назвал науку, изучающую внутренний мир человека?',
   items:['А) Серёжа назвал биологию.','Б) Таня выбрала экологию.','В) Нина назвала психологию.'],
   work:['В) Нина. Внутренний мир, чувства, мысли и поведение изучает психология.'],
   steps:['Биология изучает живые организмы. Экология исследует их связи друг с другом и со средой. Для вопроса об особенностях внутреннего мира подходит психология.']},
  {number:5,section:review,sectionId:'review',prompt:'Кто наиболее полно описал место человека в мире?',
   items:['А) Денис: человек относится к природе.','Б) Коля: человек живёт в обществе.','В) Даша совместила оба признака.'],
   work:['В) Даша. Человек — часть живой природы и одновременно член общества.'],
   steps:['Из первого ответа не видно, как мы связаны с другими людьми. Из второго не видно, что мы сами живые организмы. Третий включает оба признака.']},
  {number:6,section:review,sectionId:'review',continuedOn:35,
   prompt:'Какой схемой можно показать связь на рисунке? Варианты учеников напечатаны дальше, на с. 35.',
   illustration:deer,
   work:['А) Оля. На рисунке вода нужна оленю, поэтому подходит стрелка от неживой природы к живой.'],
   steps:['Вода относится к неживой природе, олень — к живой. Стрелка показывает, что вода влияет на животное: оно пьёт её.']}
 ]
};
