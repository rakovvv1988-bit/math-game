// Плешаков · Окружающий мир, учебник, ч. 1 · с. 58. Современная пагинация, не сверка печатного экземпляра 2025.
function states(e){
 const art=[
  ['Лёд',[[25,30],[47,18],[69,30],[69,55],[47,67],[25,55]]],
  ['Жидкая вода',[[33,31],[51,28],[65,40],[58,55],[43,54],[32,46]]],
  ['Водяной пар',[[19,19],[70,16],[47,40],[19,64],[77,65],[46,75]]]
 ];
 const blocks=art.map(([title,coords])=>{
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="95" height="90" viewBox="0 0 95 90"><rect width="95" height="90" rx="12" fill="#eaf3ef"/>'+coords.map(([x,y])=>'<g transform="translate('+x+' '+y+')" fill="#a2c6cd" stroke="#698fa1"><circle cx="-4" cy="-3" r="3.8"/><circle cx="4" cy="-3" r="3.8"/><circle cy="1" r="5.6"/></g>').join('')+'</svg>';
  return e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'',width:95,height:90,style:'max-width:100%;height:auto'}),e('figcaption',{},title));
 });
 const arr=()=>e('span',{'aria-label':'Стрелки в обе стороны',style:'font-size:1.55em;align-self:center;text-align:center'},'⇄');
 return e('div',{'aria-label':'Условные модели трёх состояний воды и переходов между соседними состояниями',style:'display:grid;grid-template-columns:1fr minmax(1.05rem,.18fr) 1fr minmax(1.05rem,.18fr) 1fr;gap:.2rem;margin:.75rem auto;max-width:31rem'},
   blocks[0],arr(),blocks[1],arr(),blocks[2]);
}
const discussion='Вспомни';
const study='Три состояния воды';
export const worldTextbook2025Part1Page58={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:58,volume:'world-textbook-1',
 title:'Превращения и круговорот воды',section:'Эта удивительная природа',lesson:null,partial:true,first:1,
 introParagraphs:['Тема урока — в каких состояниях встречается вода, как они сменяют друг друга и как показать круговорот моделью. Вспомни, что знаешь о снеге и льде.'],
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1,2,3]},{id:'study',title:study,technicalNumbers:[4],unnumbered:true}],
 tasks:[
  {number:1,section:discussion,sectionId:'discussion',prompt:'Из чего состоят облака?',
   work:['Из множества маленьких капель воды, кристалликов льда или смеси капель и кристалликов.'],steps:['Водяной пар сам по себе невидим. Видимое облако — капли воды и/или лёд.']},
  {number:2,section:discussion,sectionId:'discussion',prompt:'Почему из облаков идёт дождь?',
   work:['В облаке мелкие капли могут соединяться и расти. Когда они становятся достаточно крупными, они падают. Жидкие капли, достигшие земли, — дождь.'],steps:['Облако и дождь состоят из воды; заметно различаются размеры капель.']},
  {number:3,section:discussion,sectionId:'discussion',prompt:'Как образуется снег?',
   work:['В холодном облаке растут кристаллики льда. Они могут соединяться в снежинки и падать на землю, если по пути не растают.'],steps:['Снежинка — твёрдая вода, а не капля водяного пара.']},
  {number:4,displayNumber:'',unnumbered:true,section:study,sectionId:'study',prompt:'Подумай, в каких трёх состояниях вода встречается в природе.',
   work:['В жидком, твёрдом и газообразном: например, вода в реке, снег и лёд, невидимый водяной пар в воздухе.'],steps:['Одно и то же вещество может менять состояние при нагревании или охлаждении.']}
 ],
 afterTasks:[{after:4,kind:'reading',text:'При обычном давлении вода может замерзать около 0 °C. Снег и лёд — твёрдая вода. С мокрой доски вода постепенно испаряется и превращается в невидимый водяной пар. Двусторонние стрелки на схеме показывают, что такие переходы обратимы.',illustration:states}]
};
