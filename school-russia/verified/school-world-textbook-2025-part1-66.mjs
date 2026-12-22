function soilScene(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const labels=['Медведка','Личинка жука','Сверчок','Крот','Многоножка','Жаба','Лесная мышь','Дождевой червь'];
 const glyphs=['🦗','🐛','🦗','◇','≋','🐸','🐁','🪱'];
 const art=labels.map((_,i)=>{const x=90+(i%4)*140,y=98+Math.floor(i/4)*82;return '<circle cx="'+x+'" cy="'+y+'" r="27" fill="#edddc3"/><text x="'+x+'" y="'+(y+7)+'" text-anchor="middle" font-size="21">'+glyphs[i]+'</text><text x="'+(x+26)+'" y="'+(y-14)+'" font-size="18" fill="#fff5da" font-weight="bold">'+(i+1)+'</text>';}).join('');
 return e('figure',{style:'margin:1rem 0'},picture('Схема почвенного разреза: восемь её обитателей указаны в подписи.',600,250,'<rect width="600" height="250" fill="#f3f0ce"/><path d="M0 60Q130 35 260 55T600 55V250H0Z" fill="#957558"/><path d="M0 65Q130 43 260 63T600 63" fill="none" stroke="#7ea577" stroke-width="14"/><path d="M14 130Q90 150 178 122T375 143T584 112M36 210Q160 162 226 196T390 195T587 193" fill="none" stroke="#c1a383" stroke-width="10" stroke-linecap="round"/>'+art),e('figcaption',{},labels.map((a,i)=>(i+1)+'. '+a).join(' · ')));
}
const start='Вспомни',look='Рассмотри рисунок';
export const worldTextbook2025Part1Page66={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:66,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,"title":"Что такое почва",
introParagraphs:['Узнаем, как устроена почва, какие почвы встречаются и почему их нужно беречь. Опыты помогут увидеть части почвы, а схема покажет, что из неё берут растения.'],
sections:[{id:'recall',title:start,unnumbered:true,technicalNumbers:[1]},{id:'picture',title:look,unnumbered:true,technicalNumbers:[2]}],
tasks:[
{number:1,displayNumber:'',unnumbered:true,section:start,sectionId:'recall',prompt:'Вспомни сад, огород или школьный участок. Опиши почву: цвет, влажность, рыхлость или плотность.',work:['Пример наблюдения: почва на грядке была тёмно-коричневой, влажной после дождя и легко рассыпалась.'],steps:['Назови место. Отдельно укажи цвет, влажность и состояние на ощупь либо по наблюдению.']},
{number:2,displayNumber:'',unnumbered:true,section:look,sectionId:'picture',prompt:'По рисунку объясни, что такое почва, зачем она растениям и животным и кто в ней живёт.',work:['Почва — верхний плодородный слой земли. Растения укореняются в ней и получают воду и питательные вещества. Для червей, кротов, насекомых и других животных почва — место обитания или укрытие.'],steps:['Назови, что делают в почве корни. По номерам рисунка перечисли животных.']}],
afterTasks:[{after:2,kind:'reading',paragraphs:['Почва — верхний слой земли, способный обеспечивать рост растений. Эту способность называют плодородием.'],illustration:soilScene}]
};
