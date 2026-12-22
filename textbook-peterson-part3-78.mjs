const svg=(w,h,alt,art)=>({width:w,height:h,alt,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="#f3f5ef"/>'+art+'</svg>')});
const img=(e,v)=>e('img',{...v,style:'display:block;max-width:100%;height:auto;'});
const tiles=Array.from({length:64},(_,i)=>'<rect x="'+(i%8)*15+'" y="'+Math.floor(i/8)*15+'" width="15" height="15" fill="'+((i%8+Math.floor(i/8))%2?'#b47a68':'#faf2d6')+'"/>').join('');
const outline='<rect x="0" y="0" width="120" height="120" fill="none" stroke="#79918e" stroke-width="2"/>';
const chess=svg(392,188,'Шахматная доска из 64 клеток, шахматная фигура и колосья пшеницы.',
 '<g transform="translate(20 30)">'+tiles+outline+'</g><g transform="translate(156 18)"><path d="M37 145h106l-5-14-13-3-7-32H62l-8 32-13 3z" fill="#cedce2" stroke="#6b8794" stroke-width="2"/>'+
 '<path d="M52 95h77l-14-24 9-9-3-20-19 10-13-26-12 26-21-9-1 20 9 10z" fill="#e1c4a4" stroke="#8a887c" stroke-width="2"/><path d="M71 75h38m-46 14h55M61 124h58" stroke="#7f8e93" stroke-width="1.5"/>'+
 '<circle cx="89" cy="21" r="6" fill="#cc9c73"/><path d="M158 145q14-53 40-86m-26 82q17-42 45-61" stroke="#a9a574" stroke-width="2" fill="none"/>'+
 [ [178,100],[185,90],[192,79],[199,70],[194,110],[201,101],[207,92],[215,83] ].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="3" ry="7" fill="#d9b36b" transform="rotate(39 '+x+' '+y+')"/>').join('')+'</g>');
const intro='По легенде, шахматы появились в Индии. Царю Шераму игра так понравилась, что он позвал её создателя, учёного по имени Сета. Царь хотел вознаградить его и разрешил самому выбрать награду.';
const request='Сета попросил пшеницу: за первую клетку шахматной доски одно зерно, за вторую два, за третью четыре, дальше восемь и шестнадцать. Так нужно пройти все 64 клетки, каждый раз удваивая число зёрен.';
const setup='Шераму показалось, что это скромная просьба: он был уверен, что хватит одного мешка. Сета отправился ждать у ворот. Вечером царь узнал, что придворные математики ещё считают. Он велел выдать награду к утру. Только утром ему доложили результат.';
export const verificationPart3_78={number:88,boardSquares:64,firstValues:[1,2,4,8,16],continuation:79};
export const pagePart3_78={title:'Легенда о шахматной игре',lesson:null,lessonLabel:'Повторение',readingOnly:true,tasks:[],
 variantNote:'Начало легенды. Продолжение на странице 79.',
 reading:[
  {title:'№88* · Сета и шахматы',paragraphs:[intro],illustration:e=>img(e,chess)},
  {title:'Необычная награда',paragraphs:[request,setup]}
 ]};
