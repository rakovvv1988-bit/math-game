// Плешаков · Окружающий мир, учебник, ч. 1 · с. 41. Современная пагинация, не сверка печатного экземпляра 2025.
function atlasSketches(e){
 const art=[
  ['Медведь на фоне звёзд','<path d="M37 67q-5-23 13-27 21-15 58-3 15 3 19 23l-11 13-5 15h-9l-3-18H77l-8 17h-9l-3-18-14 3-10-4z" fill="#6d6f75"/><circle cx="47" cy="37" r="6" fill="#6d6f75"/><circle cx="44" cy="53" r="2" fill="#f3e7c9"/>'],
  ['Бык с рогами на фоне звёзд','<path d="M44 70q-9-24 13-33 34-13 67 5 10 16-2 28l-4 18h-10l-6-16H80l-7 16h-9l-3-15-13 4-14-4z" fill="#6d6f75"/><path d="M48 54Q31 54 28 41m30 7q-14 0-13-16" fill="none" stroke="#6d6f75" stroke-width="4" stroke-linecap="round"/>'],
  ['Большая собака на фоне звёзд','<path d="M45 77q-3-14 15-24 10-9 10-24l8-5 16 8 11 14-9 9-11-3q-3 14 8 19 17 7 11 19H68l-5-10-16 7z" fill="#6d6f75"/><path d="M100 79q20-1 24-19" fill="none" stroke="#6d6f75" stroke-width="5" stroke-linecap="round"/><circle cx="92" cy="40" r="2" fill="#f3e7c9"/>']
 ];
 return e('div',{'aria-label':'Три самостоятельные стилизации старинных изображений созвездий',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([alt,shape],i)=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="157" height="111" viewBox="0 0 157 111"><rect width="157" height="111" rx="12" fill="#f3e7c9"/><path d="M12 87q45-59 132-49m-119-26q71 15 110 87" stroke="#bcae91" stroke-width="1.2" fill="none"/>'+shape+'<g fill="#e1ae70"><circle cx="27" cy="24" r="2"/><circle cx="62" cy="42" r="2"/><circle cx="104" cy="54" r="2.5"/><circle cx="128" cy="75" r="2"/><circle cx="34" cy="94" r="2"/></g></svg>'),alt,width:157,height:111}),e('figcaption',{},'Изображение '+(i+1)))));
}
const homework='Задания для домашней работы (на выбор)';
export const worldTextbook2025Part1Page41={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:41,volume:'world-textbook-1',
 title:'Звёздное небо — Великая книга Природы',section:'Эта удивительная природа',lesson:null,partial:true,first:1,
 sections:[{id:'homework',title:homework,choice:true,technicalNumbers:[1,2,3]}],
 tasks:[
  {number:1,section:homework,sectionId:'homework',prompt:'Сделай модели изученных созвездий удобным способом: аппликацией, из пластилина или другим подходящим способом.',
   work:['Размести точки звёзд по образцу из атласа, соедини те, которые образуют знакомую фигуру. Подпиши название созвездия и одну яркую звезду.'],
   steps:['Например, для Малой Медведицы отметь семь звёзд, а на конце ручки ковша подпиши Полярную.']},
  {number:2,section:homework,sectionId:'homework',prompt:'Узнай изученные созвездия по изображениям в стиле старинного атласа.',
   illustration:atlasSketches,
   work:['1 — Малая Медведица. 2 — Телец. 3 — Большой Пёс.'],
   steps:['Сопоставь сюжет иллюстрации с названием созвездия. В старинном атласе фигуры помогали запомнить, какую группу звёзд искать.']},
  {number:3,section:homework,sectionId:'homework',prompt:'Вместе со взрослыми прочитай в атласе, как найти Полярную, и понаблюдай за ней. Определи с её помощью стороны горизонта.',
   items:['Узнай, в какой сезон и в какой части неба искать Орион, Большого Пса, Тельца и Плеяды, и проведи наблюдения.'],
   work:['Продли линию через две крайние звезды стенки большого ковша, от Мерака к Дубхе, примерно в пять раз. Она приведёт близко к Полярной. Встань к ней лицом: впереди примерно север, справа восток, слева запад, сзади юг.',
    'Для зимнего вечера в наших широтах удобен южный сектор. Найди пояс Ориона, ниже и левее по обычной ориентированной схеме — Сириус в Большом Псе, выше и правее — Телец и Плеяды. Точное положение на небе зависит от даты и времени.'],
   steps:['Попроси взрослого выставить на звёздной карте вашу дату, время и место. Запиши, что получилось увидеть. Если часть неба закрыта домами или облаками, перенеси наблюдение.']}
 ]
};
