// Плешаков · Окружающий мир, учебник, ч. 1 · с. 22. Современная пагинация, не сверка печатного экземпляра 2025.
function symbols(e){
 const art=[
  ['Еврейская автономная область','Мотив амурского тигра','<path d="M37 68q18-20 45-11l16-7 12 4 3 12-10 9-9-3-7 13m-11-8-7 12m-17-12-8 12m-6-20Q26 67 22 58" fill="#e2a853" stroke="#674a35" stroke-width="4" stroke-linecap="round"/><path d="M48 61l7 10m7-12 8 10m8-10 7 11m19-8h1" fill="none" stroke="#5b4135" stroke-width="3" stroke-linecap="round"/>'],
  ['Ненецкий автономный округ','Мотив пламени и орнамента','<path d="M79 79q-18-8-9-25l6 8q-2-12 6-28 1 11 8 20 12 16-11 25z" fill="#d97857"/><path d="M43 40l12 10 12-10m27 0 12 10 12-10M42 84l12-10 12 10m29 0 10-10 12 10" fill="none" stroke="#63948b" stroke-width="4" stroke-linejoin="round"/>']
 ];
 return e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.8rem;margin:.75rem 0'},...art.map(([title,alt,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="112" viewBox="0 0 160 112"><rect width="160" height="112" rx="14" fill="#ecf4ec"/>'+shape+'</svg>'),alt,width:160,height:112}),e('figcaption',{},title+' · детали герба'))));
}
export const worldTextbook2025Part1Page22={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:22,volume:'world-textbook-1',
 title:'Наша страна — Российская Федерация',section:'Как устроен мир',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[
  {title:'Севастополь и автономные регионы',paragraphs:['Севастополь стоит на берегу Чёрного моря, на Крымском полуострове. С его морской и военной историей связан знак «Золотая Звезда» на гербе города. Звание города-героя напоминает о событиях Великой Отечественной войны.','Справка о карте: в российской классификации Севастополь выделен как город федерального значения; Генеральная Ассамблея ООН подтвердила территориальную целостность Украины в международно признанных границах.','Автономия означает возможность самостоятельно решать часть своих дел. В учебнике названы одна автономная область и четыре автономных округа.']},
  {title:'Еврейская автономная область',paragraphs:['Этот регион расположен на юго-востоке азиатской части России, его административный центр — Биробиджан. На гербе изображён амурский тигр, редкое охраняемое животное.'],illustration:symbols},
  {title:'Ненецкий автономный округ',paragraphs:['Ненецкий автономный округ находится на севере европейской части России. Он является самостоятельным субъектом и входит в состав Архангельской области. Административный центр — Нарьян-Мар.']}
 ]
};
