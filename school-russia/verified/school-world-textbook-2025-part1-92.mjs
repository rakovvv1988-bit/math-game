function birds(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const birds=[['tit',86,53,-15,1],['tit',190,46,3,1],['nut',92,128,-30,1],['sparrow',235,127,7,1],['sparrow',310,78,-22,.68],['sparrow',393,44,15,.7],['nut',377,135,-13,1],['tit',470,93,0,1],['sparrow',548,66,2,1.15]];
 const glyph=(bird,x,y,a,sc)=>{
  const palette={tit:['#8e9b65','#e6c46a','#424d49','#f1e8cc'],nut:['#7896aa','#d9af96','#6f8998','#eee4ce'],sparrow:['#9a735e','#d1b294','#896754','#e3c9aa']}[bird];
  return '<g transform="translate('+x+' '+y+') rotate('+a+') scale('+sc+')"><path d="M-16 5-34 11l-2-9 21-7" fill="'+palette[0]+'"/><ellipse rx="21" ry="12" fill="'+palette[1]+'"/><path d="M-13 4q6-19 24-12L0 8z" fill="'+palette[0]+'"/><circle cx="16" cy="-6" r="10" fill="'+palette[2]+'"/><path d="M25-7 36-4 24-2" fill="#806b56"/><ellipse cx="16" cy="-2" rx="5" ry="3" fill="'+palette[3]+'"/><circle cx="19" cy="-8" r="2" fill="#3c423e"/></g>';
 };
 return picture('Группа птиц для подсчёта: синицы, поползни и воробьи на ветках и в полёте.',600,179,'<rect width="600" height="179" rx="16" fill="#d9e7e6"/><path d="M16 87Q146 54 220 65m-178 95q65-45 119-35l112 24m50 18 98-30 84-34" fill="none" stroke="#a58d72" stroke-width="8" stroke-linecap="round"/>'+birds.map(b=>glyph(...b)).join(''));
}
const lab='Классификация животных';
export const worldTextbook2025Part1Page92={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:92,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Позвоночные животные и виды птиц',
introParagraphs:['Рыбы живут в воде, дышат жабрами и двигаются плавниками; многие покрыты чешуёй. Земноводные, например лягушки и тритоны, обычно имеют влажную кожу. Для многих их видов жизнь начинается в воде, а взрослые могут жить и на суше.','У пресмыкающихся сухие чешуйки или щитки, у черепах — панцирь. Птиц отличают перья. Млекопитающие кормят детёнышей молоком, у многих есть шерсть.'],
sections:[{id:'study',title:lab,technicalNumbers:[1,2]}],
tasks:[
{number:1,section:lab,sectionId:'study',prompt:'Придумай задание на классификацию животных для другой команды и оцени её ответы.',work:['Пример: разложи по группам сороку, крота, лягушку, щуку, ящерицу и стрекозу. Ответы: птица, млекопитающее, земноводное, рыба, пресмыкающееся, насекомое.'],steps:['Попроси назвать не только группу, но и один признак для каждого ответа.']},
{number:2,section:lab,sectionId:'study',prompt:'На рисунке найди большую синицу, обыкновенного поползня и домового воробья. Посчитай, сколько птиц каждого вида и сколько всего; сверь с разделом самопроверки.',work:['3 большие синицы, 2 обыкновенных поползня, 4 домовых воробья. Всего 3 + 2 + 4 = 9 птиц.'],steps:['Посчитай отдельно птиц с тёмной головой и жёлтой грудкой, с серо-голубой спинкой и с бурой окраской.','Не пропусти воробьёв в полёте. Название каждого вида состоит здесь из двух слов.'],illustration:birds}]
};
