// Плешаков · Окружающий мир, учебник, ч. 1 · с. 62. Современная пагинация, не сверка печатного экземпляра 2025.
function scenes(e){
 const art=[
  ['Водоём возле источника загрязнения','<path d="M0 54q51-14 102 0t105 0v55H0z" fill="#a2c6c8"/><path d="M0 52q34-30 89-11t118-14v21q-49 14-99 5T0 61z" fill="#a8bd98"/><ellipse cx="93" cy="79" rx="52" ry="12" fill="#8f9a87"/><ellipse cx="100" cy="79" rx="30" ry="7" fill="#6e817a"/><path d="M29 70h34m63 23h56m-37-23h47" stroke="#d4e4dc" stroke-width="2"/>'],
  ['Левая часть модели: мойка машины, мусор и стоки фермы','<path d="M130 109q14-26 77-59v59z" fill="#89b1c2"/><path d="M17 63l12-14h26l14 14v12H17z" fill="#bb816e" stroke="#926e61" stroke-width="2"/><circle cx="27" cy="75" r="5" fill="#667679"/><circle cx="59" cy="75" r="5" fill="#667679"/><path d="M58 76l15 5 31 1 36 17" stroke="#777e74" stroke-width="3" fill="none"/><path d="M149 38l30-13 25 12v23h-55z" fill="#c6a887" stroke="#9e8976" stroke-width="2"/><path d="M145 39l34-14 28 13" stroke="#a27e6d" stroke-width="4"/><path d="M151 64q-10 12-29 17" fill="none" stroke="#777e74" stroke-width="3"/><g fill="#a5987c"><rect x="113" y="52" width="8" height="6" rx="1"/><rect x="122" y="59" width="6" height="4" rx="1"/><rect x="128" y="66" width="5" height="4" rx="1"/></g>']
 ];
 return e('div',{'aria-label':'Две свои сцены по иллюстрациям печатного листа',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([title,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="207" height="109" viewBox="0 0 207 109"><rect width="207" height="109" rx="12" fill="#edf2e8"/>'+shape+'</svg>'),alt:'',width:207,height:109}),e('figcaption',{},title))));
}
export const worldTextbook2025Part1Page62={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:62,volume:'world-textbook-1',
 title:'Берегите воду!',section:'Эта удивительная природа',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[
  {title:'Что происходит при загрязнении',paragraphs:['Загрязнение водоёма может навредить животным, растениям и людям, в том числе всему живому у берега.']},
  {kind:'rule',title:'Внимание: не пей воду из водоёма',paragraphs:['Не пей воду прямо из пруда, озера или реки. Даже когда она выглядит прозрачной, в ней могут быть микроорганизмы и примеси.']},
  {title:'Как охраняют воду от загрязнения',paragraphs:[
   'Сточные воды очищают в специальных сооружениях. Часть загрязнений отделяют фильтрами и другими способами. На некоторых этапах микроорганизмы помогают разлагать часть загрязняющих веществ.',
   'Некоторые предприятия очищают часть своей воды и используют её снова. Так они могут брать меньше свежей воды и уменьшать объём стоков.'
  ],illustration:scenes}
 ]
};
