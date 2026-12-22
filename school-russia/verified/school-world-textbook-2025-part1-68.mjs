function rootMap(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 return picture('Корни используют кислород почвенного воздуха и поглощают воду с растворёнными минеральными веществами. Разложение органики пополняет запас этих веществ.',600,260,'<rect width="600" height="260" rx="22" fill="#efe9d2"/><path d="M0 91h600v169H0z" fill="#d4ae83"/><path d="M312 118V49m0 65q-18 25-35 42m35-36q28 25 61 26m-59-26v61" fill="none" stroke="#789454" stroke-width="7" stroke-linecap="round"/><path d="M313 69q-70-61-93-20 39 30 93 20m0-4q60-68 100-50-23 51-100 50" fill="#679258"/><path d="M141 138h127l-12-7m190 7h-64l12-7M222 219h89l-14-7m80 7 11-56" fill="none" stroke="#663d33" stroke-width="3"/><g fill="#4a332c" font-family="system-ui,sans-serif" font-size="16"><text x="21" y="135">Кислород</text><text x="451" y="135">Вода + соли</text><text x="120" y="226">Перегной</text><text x="324" y="226">Минеральные вещества</text></g>');
}
const read='Сравни почвы';
export const worldTextbook2025Part1Page68={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:68,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,"title":"Почва и растения",
introParagraphs:['В почве есть воздух, вода, перегной, минеральные соли, песок и глина. Корни дышат: они используют кислород воздуха из пор почвы. Вода доставляет корням растворённые минеральные вещества.'],
introIllustration:rootMap,
reading:[{kind:'reading',paragraphs:['Почвенные микроорганизмы постепенно разлагают органическое вещество. Так часть питательных веществ становится доступна растениям. Черви и другие обитатели перемешивают почву и делают ходы, по которым проходят вода и воздух.']}],
sections:[{id:'compare',title:read,unnumbered:true,technicalNumbers:[1]}],
tasks:[{number:1,displayNumber:'',unnumbered:true,section:read,sectionId:'compare',prompt:'Сравни образцы на с. 69. Какой из них кажется самым плодородным? Объясни и проверь по тексту.',work:['Среди образцов на рисунке — № 2, чернозём. Он тёмный и обычно богат органическим веществом.'],steps:['Сравни все четыре подписи и образцы на с. 69. Цвет — полезная подсказка именно здесь, но сам по себе он не измеряет плодородие любой почвы.']}]
};
