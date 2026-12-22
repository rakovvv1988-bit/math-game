// Плешаков · Окружающий мир, учебник, ч. 1 · с. 59. Современная пагинация, не сверка печатного экземпляра 2025.
function cycle(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="510" height="173" viewBox="0 0 510 173"><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5 0 7z" fill="#6a95ab"/></marker></defs><rect width="510" height="173" rx="17" fill="#eaf3ef"/><rect x="11" y="12" width="148" height="148" rx="10" fill="#f3f5e9" stroke="#a3b8b2"/><path d="M31 49h107l-10 10H40z" fill="#b9d1d6" stroke="#829ba8" stroke-width="2"/><path d="M54 108h57l-4 30H58zm3 11h51" fill="#a2c6cd" stroke="#7696a2" stroke-width="2"/><g fill="#86acba"><path d="M61 65q-8 12 0 16 9-5 0-16m24 8q-8 12 0 16 9-5 0-16m20-8q-8 12 0 16 9-5 0-16"/></g><path d="M173 132q48-20 99-2t105-2 117-6v40H173z" fill="#a5c7c7"/><path d="M321 123l53-76 25 31 16-13 65 54q-79 22-159 4z" fill="#9eb398"/><path d="M358 70l16-23 23 29-19-7-8 6z" fill="#f1f3ea"/><path d="M226 51q9-14 24-9 10-17 30-7 15-6 28 9 10-2 15 7-25 16-97 0zm107-11q11-12 26-8 12-14 28-5 21-4 26 10-26 13-80 3z" fill="#c1d5d9"/><g fill="none" stroke="#6a95ab" stroke-width="2.8" marker-end="url(#arrow)"><path d="M229 121V63m68-20q28-16 51-9m28 19v41m14-41v47m-44 35q-37 18-96 6"/></g></svg>';
 return e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:.75rem 0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Две схемы: капли на холодной тарелке над тёплой водой и условный круговорот воды от водоёма к облакам и обратно',width:510,height:173,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'}),
   e('figcaption',{},'Учебная демонстрация и условная модель круговорота.'));
}
const practice='Наблюдаем с учителем';
export const worldTextbook2025Part1Page59={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:59,volume:'world-textbook-1',
 title:'Превращения и круговорот воды',section:'Эта удивительная природа',lesson:null,partial:true,first:1,
 introParagraphs:['Вода испаряется с поверхности рек, озёр, морей и почвы. В воздухе поэтому есть невидимый водяной пар.',
  'Вода при замерзании расширяется. Поэтому в заполненной трубе при сильном морозе может появиться трещина: лёд занимает больший объём, чем жидкая вода.'],
 sections:[{id:'practice',title:practice,technicalNumbers:[1],unnumbered:true}],
 tasks:[{number:1,displayNumber:'',unnumbered:true,section:practice,sectionId:'practice',
  prompt:'Учитель показывает опыт: над тёплой водой находится холодная тарелка. На её нижней стороне появляются капли. Объясни, откуда они взялись.',
  work:['Часть воды испарилась. Возле холодной тарелки водяной пар охладился и превратился обратно в жидкие капли. Это конденсация.'],
  steps:['Для объяснения назови два перехода: жидкая вода → пар → жидкая вода. Самостоятельно не нагревай посуду.']}
 ],
 afterTasks:[{after:1,kind:'reading',title:'Круговорот воды',text:'Когда капли на холодной поверхности увеличиваются, они падают. Это упрощённая модель одного участка круговорота: испарение, охлаждение и возвращение воды. На следующем листе этот процесс описан для природы.',illustration:cycle}]
};
