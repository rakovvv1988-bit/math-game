function chainDiagram(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const rows=[['Осина','Заяц','Волк'],['Дуб','Лесная мышь','Сова']];
 const symbols=[['🌿','🐇','🐺'],['🌰','🐁','🦉']];
 return e('div',{'aria-label':'Две цепи питания',style:'display:grid;gap:.55rem;margin:1rem 0'},...rows.map((row,i)=>{
 const items=row.map((label,j)=>'<g transform="translate('+(25+j*190)+' 18)"><rect width="165" height="76" rx="14" fill="'+['#dbe9cd','#eddfc9','#dce5db'][j]+'"/><text x="82" y="38" text-anchor="middle" font-size="27">'+symbols[i][j]+'</text><text x="82" y="61" text-anchor="middle" font-size="15" font-family="system-ui,sans-serif" fill="#43574b">'+label+'</text></g>').join('');
 return picture(row.join(' → '),596,112,'<rect width="596" height="112" rx="17" fill="#f2eddb"/>'+items+'<path d="M194 55h15l-6-4m181 4h15l-6-4" fill="none" stroke="#79927d" stroke-width="3"/>');
 }));
}
const lab='Работа с цепями питания';
export const worldTextbook2025Part1Page95={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:95,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Цепи питания',
introParagraphs:['Цепь питания показывает, от какого организма пища и энергия переходят к следующему.'],
introIllustration:chainDiagram,
reading:[{kind:'reading',paragraphs:['В примерах леса осина кормит зайца, а зайца может поймать волк. Жёлуди дуба ест лесная мышь, а на мышь охотится сова. Осина → заяц → волк. Дуб → лесная мышь → сова.','В этих цепях первым звеном являются растения, вторым растительноядные, а следующим — хищники. В природе организмы связаны сразу несколькими цепями, образующими сеть.']}],
sections:[{id:'study',title:lab,technicalNumbers:[1,2]}],
tasks:[
{number:1,section:lab,sectionId:'study',prompt:'Составьте модели обеих цепей из учебника. Проверьте друг друга по рисунку и тексту, при необходимости переставьте карточки.',work:['Осина → заяц → волк. Дуб → лесная мышь → сова.'],steps:['Начни с растения. Подпиши растительноядное и хищника.','Проверь направление стрелки: от того, кого едят, к тому, кто ест.']},
{number:2,section:lab,sectionId:'study',prompt:'Прочитай с. 96. Приведи отдельно признаки, помогающие животным добывать пищу, и признаки защиты от врагов.',work:['Добывание пищи: у лисы — слух, тихие шаги и зубы; у совы — зрение при слабом свете, мягкое оперение, когти и клюв. Защита: быстрый бег и сезонная окраска зайца-беляка, иглы ежа, отбрасывание хвоста некоторыми ящерицами, маскировка кузнечика и предупреждающая окраска божьей коровки.'],steps:['Для каждого примера объясни пользу конкретного признака: белая шерсть делает зайца-беляка менее заметным на снегу.']}]
};
