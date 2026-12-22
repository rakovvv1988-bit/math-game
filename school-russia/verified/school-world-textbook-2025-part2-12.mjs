// Плешаков · Окружающий мир, учебник, ч. 2 · с. 12. Современная пагинация, не сверка печатного экземпляра 2025.
function signs(e,cards){
 return e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...cards.map(([label,mark])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="86" height="82" viewBox="0 0 86 82">'+mark+'</svg>'),alt:'',width:86,height:82}),e('figcaption',{},label))));
}
const triangle='<path d="M43 7L78 72H8z" fill="#fffbf1" stroke="#c95850" stroke-width="6" stroke-linejoin="round"/>';
const round='<circle cx="43" cy="41" r="31" fill="#fffbf1" stroke="#c95850" stroke-width="6"/>';
function warning(e){return signs(e,[
 ['Скользкая дорога',triangle+'<path d="M27 44l4-9 22 3 6 10-2 8-31-5z" fill="#384754"/><path d="M33 59q-8 4 5 7m13-5q-7 4 4 6" fill="none" stroke="#384754" stroke-width="2.8" stroke-linecap="round"/>'],
 ['Дорожные работы',triangle+'<circle cx="42" cy="35" r="4" fill="#384754"/><path d="M41 40l-5 12 7 11m-7-11-7 14m13-23 13 10-10 10m10-10 8 11" fill="none" stroke="#384754" stroke-width="4" stroke-linecap="round"/>'],
 ['Дикие животные',triangle+'<path d="M34 59l2-13 12-4 3-10m-3 10 6 9 2 13m-11-16-3 12m-5-14-7-5m21-9 7 4m-7-4-1-8m2 8 7-5" fill="none" stroke="#384754" stroke-width="3.5" stroke-linecap="round"/>'],
 ['Прочие опасности',triangle+'<path d="M43 31v21" stroke="#384754" stroke-width="8" stroke-linecap="round"/><circle cx="43" cy="62" r="4" fill="#384754"/>']
]);}
function prohibiting(e){return signs(e,[
 ['Въезд запрещён','<circle cx="43" cy="41" r="34" fill="#c95850"/><rect x="17" y="35" width="52" height="12" rx="1" fill="#fffbf1"/>'],
 ['Движение запрещено',round],
 ['Обгон запрещён',round+'<path d="M21 43l4-9h12l4 9v8H21z" fill="#c95850"/><path d="M47 43l4-9h12l4 9v8H47z" fill="#384754"/><path d="M25 42h12m14 0h12" stroke="#fffbf1" stroke-width="2"/>'],
 ['Подача звукового сигнала запрещена',round+'<path d="M24 47h13l19 8V28l-19 9H24z" fill="#384754"/><path d="M23 18l40 45" stroke="#c95850" stroke-width="5"/>']
]);}
const discussion='Вспомни и подумай';
export const worldTextbook2025Part2Page12={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:12,volume:'world-textbook-2',
 title:'Дорожные знаки',section:'Наша безопасность',lesson:null,partial:true,first:1,
 introParagraphs:['Тема урока — как различать группы дорожных знаков и понимать, что они сообщают участникам движения.'],
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1,2],unnumbered:true}],
 tasks:[
  {number:1,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Какие дорожные знаки ты знаешь? Обрати внимание на знаки по дороге в школу и запомни, что они означают.',
   work:['Примеры: знак «Пешеходный переход» обозначает место перехода, знак остановки помогает найти место посадки в автобус.'],
   steps:['По пути смотри на знаки только из безопасного места. Назови один знакомый знак и объясни, что он подсказывает.']},
  {number:2,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Какую работу выполняют дорожные знаки?',
   work:['Они предупреждают об опасности, запрещают или предписывают действия и сообщают полезную информацию. Это помогает людям согласованно двигаться.'],
   steps:['Сравни: «Скользкая дорога» предупреждает, а «Въезд запрещён» сообщает, что сюда въезжать нельзя.']}
 ],
 afterTasks:[
  {after:2,kind:'reading',text:'Знаки передают указания и сведения с помощью условных изображений. По назначению их разделяют на группы.'},
  {after:2,kind:'reading',title:'Предупреждающие знаки',text:'Такие знаки заранее обращают внимание на возможную опасность. У многих из них белый треугольник и красный край.',illustration:warning,illustrationBeforeText:true},
  {after:2,kind:'reading',title:'Запрещающие знаки',illustration:prohibiting,text:'Пояснение к этой группе продолжается на следующей странице.'}
 ]
};
