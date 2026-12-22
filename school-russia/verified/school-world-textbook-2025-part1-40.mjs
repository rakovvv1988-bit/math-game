// Плешаков · Окружающий мир, учебник, ч. 1 · с. 40. Современная пагинация, не сверка печатного экземпляра 2025.
function taurus(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="510" height="174" viewBox="0 0 510 174"><rect width="510" height="174" rx="18" fill="#385679"/><g fill="#b9ccdc"><circle cx="40" cy="21" r="1"/><circle cx="62" cy="51" r="1.3"/><circle cx="112" cy="35" r="1"/><circle cx="430" cy="140" r="1.2"/><circle cx="405" cy="78" r="1"/><circle cx="345" cy="105" r="1"/><circle cx="355" cy="24" r="1"/><circle cx="454" cy="79" r="1.2"/><circle cx="94" cy="125" r="1.2"/><circle cx="133" cy="154" r="1"/><circle cx="473" cy="25" r="1.3"/></g><path d="M56 52L134 73 190 96 244 112 262 82 206 57 150 31M244 112L309 140" fill="none" stroke="#d4e4ee" stroke-width="2"/><g fill="#f3e7bc"><circle cx="56" cy="52" r="3.3"/><circle cx="134" cy="73" r="2.8"/><circle cx="190" cy="96" r="5.3" fill="#f1bc86"/><circle cx="244" cy="112" r="3.1"/><circle cx="262" cy="82" r="3.3"/><circle cx="206" cy="57" r="2.5"/><circle cx="150" cy="31" r="3.1"/><circle cx="309" cy="140" r="2.7"/><circle cx="352" cy="46" r="2.4"/><circle cx="363" cy="41" r="2.8"/><circle cx="375" cy="46" r="2.5"/><circle cx="372" cy="56" r="2.6"/><circle cx="360" cy="54" r="2.3"/><circle cx="379" cy="58" r="2"/><circle cx="349" cy="55" r="1.8"/></g><g fill="#ffefb6" font-family="system-ui,sans-serif" font-size="13"><text x="109" y="119">Альдебаран</text><text x="388" y="47">Плеяды</text></g></svg>';
 return e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:.75rem 0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Условный рисунок созвездия Тельца с оранжевой звездой Альдебаран и группой Плеяд',width:510,height:174,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'}),
   e('figcaption',{},'Созвездие Телец · условная схема, не карта для навигации'));
}
const review='Проверь себя';
export const worldTextbook2025Part1Page40={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:40,volume:'world-textbook-1',
 title:'Звёздное небо — Великая книга Природы',section:'Эта удивительная природа',lesson:null,partial:true,first:1,
 introParagraphs:['Рядом с Орионом можно найти Большого Пса. Его Сириус — самая яркая звезда ночного неба. Названия Ориона и Большого Пса напоминают о древнегреческих рассказах об охотнике и его собаке.',
  'С другой стороны от Ориона находится Телец. Оранжевый Альдебаран условно изображают как глаз быка. Рядом заметны Плеяды — группа звёзд в созвездии Тельца. Число звёзд, которые удаётся различить, зависит в том числе от ясности и темноты неба.'],
 introIllustration:taurus,
 sections:[{id:'review',title:review,technicalNumbers:[1,2,3]}],
 afterTasks:[{after:3,kind:'summary',text:'Астрономы выделяют 88 созвездий. В этом уроке показаны Малая Медведица с Полярной звездой, Большой Пёс с Сириусом и Телец с Альдебараном.'}],
 tasks:[
  {number:1,section:review,sectionId:'review',prompt:'Как подготовиться к наблюдению за звёздным небом?',
   work:['Выбери ясный вечер, выходи вместе со взрослым, найди место без ярких фонарей и возьми карту неба или атлас. На месте сначала определи северную сторону, чтобы ориентироваться.'],
   steps:['Чтобы читать карту, пользуйся слабым фонариком. Для поиска севера в наших широтах полезно найти Полярную звезду.']},
  {number:2,section:review,sectionId:'review',prompt:'Назови созвездия, с которыми познакомились в этом уроке.',
   work:['Малая Медведица, Большой Пёс и Телец.'],
   steps:['Большая Медведица и Орион здесь тоже упомянуты, но служат уже знакомыми ориентирами для поиска.']},
  {number:3,section:review,sectionId:'review',prompt:'Какие отдельные звёзды названы в уроке?',
   work:['Полярная звезда, Сириус и Альдебаран.'],
   steps:['Запомни парами: Полярная — Малая Медведица; Сириус — Большой Пёс; Альдебаран — Телец. Плеяды — скопление, а не одна звезда.']}
 ]
};
