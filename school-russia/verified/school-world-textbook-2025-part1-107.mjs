function mushroomStructure(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const details=[
 '<path d="M28 52Q64 0 111 51l-9 13H40Z" fill="#ba7469"/><path d="M67 58q9 11 0 61l25 1q-9-34-4-62z" fill="#e8dcc5"/><g stroke="#cbb796" stroke-width="2"><path d="M78 115l-22 37m23-32 19 30m-21-19-40 7m46-4 38 6"/></g><g stroke="#5d6557" stroke-width="1"><path d="M102 32h83m-95 61h95m-72 45h72"/></g><g fill="#4a5146" font-size="11" font-family="system-ui,sans-serif"><text x="126" y="28">Шляпка</text><text x="128" y="89">Ножка</text><text x="132" y="134">Грибница</text></g>',
 '<path d="M152 9q-10 57 1 98h17l8-98" fill="#8f775c"/><path d="M163 99l-61 36m61-28 37 31m-45-24-87 12" stroke="#8f775c" stroke-width="7" stroke-linecap="round"/><path d="M24 70q24-34 56 1l-9 8H34zM69 56q16-26 38 0l-7 6H78z" fill="#a76b60"/><path d="M51 75l-2 40m40-55-1 48" stroke="#ecddc4" stroke-width="8"/><g stroke="#d6b787" stroke-width="2"><path d="M48 109l-20 31 62-13m-41-12 54 28m-15-39 24 31 20-16m-44-11 60 18m-99-9 115 24"/><path d="M89 123l-15 25m45-18 20 14"/></g>'
 ];
 return e('div',{'aria-label':'Строение шляпочного гриба и изображение грибницы возле дерева',style:'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;margin:.75rem 0'},...details.map((a,i)=>e('figure',{style:'margin:0;text-align:center'},
 picture(i===0?'Шляпка, ножка и грибница':'Грибница около корней дерева',215,155,'<rect width="215" height="155" rx="13" fill="#e5e9d5"/><path d="M0 113h215v42H0z" fill="#ac896c"/>'+a),e('figcaption',{},'Рисунок '+(i+1)))));
}
const recall='Вспомни',look='Рассмотри рисунки';
export const worldTextbook2025Part1Page107={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:107,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'В царстве грибов',
introParagraphs:['Изучим строение шляпочного гриба, роль грибов в природе и безопасное наблюдение за ними.'],
sections:[{id:'recall',title:recall,unnumbered:true,technicalNumbers:[1]},{id:'picture',title:look,unnumbered:true,technicalNumbers:[2]}],
tasks:[
{number:1,displayNumber:'',unnumbered:true,section:recall,sectionId:'recall',prompt:'Вспомни, что такое грибы. Если тебе случалось собирать их со взрослыми, назови встречавшиеся виды.',work:['Грибы — не растения и не животные, а отдельное царство организмов. Пример названий: подберёзовик, мухомор, шампиньон. Это не совет собирать или пробовать их.'],steps:['Если личного примера нет, назови известный по книге гриб и объясни, где видел его изображение.']},
{number:2,displayNumber:'',unnumbered:true,section:look,sectionId:'picture',prompt:'По рисунку 1 назови части гриба. Выскажи предположение о рисунке 2 и проверь его по тексту.',work:['1. У изображённого плодового тела есть шляпка и ножка; в почве видна сеть нитей — грибница. 2. Видно соседство нитей грибницы и корней дерева. У многих видов грибница образует связь с корнями.'],steps:['Отметь, где на картинке часть гриба над землёй и где нити под почвой. По тексту найди, какую пользу получают оба организма.'],illustration:mushroomStructure}],
afterTasks:[{after:2,kind:'reading',paragraphs:['У знакомых шляпочных грибов ножка и шляпка относятся к плодовому телу. Грибница — сеть тонких нитей. Грибы не создают пищу фотосинтезом. Многие питаются, разлагая остатки организмов, другие живут совместно с растениями. В учебном тексте приведена ориентировочная оценка числа известных грибов — около 100 тысяч видов; это не современная перепись.']}]
};
