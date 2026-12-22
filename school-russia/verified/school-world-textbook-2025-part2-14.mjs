// Плешаков · Окружающий мир, учебник, ч. 2 · с. 14. Современная пагинация, не сверка печатного экземпляра 2025.
function signs(e,cards){
 return e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...cards.map(([label,mark])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="82" viewBox="0 0 100 82">'+mark+'</svg>'),alt:'',width:100,height:82}),e('figcaption',{},label))));
}
const sq='<rect x="17" y="8" width="66" height="65" rx="4" fill="#528eb6"/>';
const wide='<rect x="3" y="18" width="94" height="49" rx="3" fill="#528eb6"/>';
const whiteText='fill="#faf8ef" font-family="system-ui,sans-serif" text-anchor="middle"';
const darkText='fill="#344959" font-family="system-ui,sans-serif" text-anchor="middle"';
const walker='<circle cx="50" cy="24" r="4" fill="#f8fbf2"/><path d="M49 32l-2 12m-1-11-8 9m11-7 8 7m-10 2-8 11m8-11 9 10" fill="none" stroke="#f8fbf2" stroke-width="4" stroke-linecap="round"/>';
const steps='<path d="M23 63h14v-5h13v-5h14v-5h14" fill="none" stroke="#f8fbf2" stroke-width="3"/>';
function info(e){return signs(e,[
 ['Подземный пешеходный переход',sq+walker+steps],
 ['Надземный пешеходный переход',sq+'<g transform="translate(100 0) scale(-1 1)">'+walker+steps+'</g>'],
 ['Рекомендуемая скорость',sq+'<text x="50" y="54" font-size="31" '+whiteText+'>50</text>'],
 ['Указатель направлений',wide+'<g '+whiteText+' font-size="8"><text x="50" y="35">↑ Н. Новгород</text><text x="50" y="47">← Юрьев-Польский 5</text><text x="50" y="59">Владимир →</text></g>'],
 ['Указатель расстояний',wide+'<g '+whiteText+' font-size="8"><text x="50" y="33">Зеленоград 14</text><text x="50" y="46">Тверь 142</text><text x="50" y="59">С.-Петербург 698</text></g>'],
 ['Наименование объекта','<rect x="12" y="22" width="76" height="18" rx="2" fill="#faf8ef" stroke="#344959"/><rect x="12" y="48" width="76" height="18" rx="2" fill="#528eb6"/><text x="50" y="34" font-size="9" '+darkText+'>ул. Обуха</text><text x="50" y="60" font-size="9" '+whiteText+'>р. Нара</text>'],
 ['Направление объезда','<g fill="#e8cd79" stroke="#46616c"><rect x="10" y="12" width="79" height="17" rx="3"/><rect x="10" y="33" width="79" height="17" rx="3"/><rect x="10" y="54" width="79" height="17" rx="3"/></g><g '+darkText+' font-size="10"><text x="50" y="24">↑ Объезд</text><text x="50" y="45">Объезд →</text><text x="50" y="66">← Объезд</text></g>'],
 ['Парковка (парковочное место)',sq+'<text x="50" y="62" font-size="52" '+whiteText+'>P</text>']
]);}
const serviceBase='<rect x="23" y="6" width="54" height="70" rx="4" fill="#528eb6"/><rect x="29" y="13" width="42" height="41" rx="1" fill="#faf8ef"/>';
function service(e){return signs(e,[
 ['Автозаправочная станция',serviceBase+'<path d="M41 49V20h17v29z" fill="#344959"/><rect x="45" y="24" width="9" height="8" fill="#faf8ef"/><path d="M41 30h-5c-1 0-4 14 0 17 2 2 5 1 5-2" fill="none" stroke="#344959" stroke-width="2.5"/>'],
 ['Место отдыха',serviceBase+'<path d="M56 19l-8 12h4l-8 9h6l-7 8h19l-5-8h4l-6-9h5z" fill="#344959"/><path d="M35 44h10m-9 0v5m8-5v5" stroke="#344959" stroke-width="2.5" stroke-linecap="round"/>'],
 ['Пункт питания',serviceBase+'<path d="M44 21v29m-4-29v9h8v-9m10 30V21q7 6 6 17h-6" fill="none" stroke="#344959" stroke-width="2.7" stroke-linecap="round"/>'],
 ['Пункт медицинской помощи',serviceBase+'<path d="M46 22h8v9h9v8h-9v9h-8v-9h-9v-8h9z" fill="#c95850"/>']
]);}
export const worldTextbook2025Part2Page14={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:14,volume:'world-textbook-2',
 title:'Дорожные знаки',section:'Наша безопасность',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[
  {title:'Информационные знаки',paragraphs:['Они сообщают о местах, направлениях, расстояниях и некоторых особенностях движения. Указатели часто прямоугольные или квадратные; цвет зависит от вида знака.'],illustration:info,illustrationBeforeText:true},
  {title:'Знаки сервиса',paragraphs:['Эти знаки подсказывают, где можно заправиться, отдохнуть, поесть или получить медицинскую помощь.'],illustration:service,illustrationBeforeText:true}
 ]
};
