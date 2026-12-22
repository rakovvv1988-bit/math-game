function movementAtlas(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const cards=[
 ['Скелет','<circle cx="60" cy="23" r="13" fill="#e4d8c6" stroke="#8f8c80" stroke-width="3"/><g fill="none" stroke="#b4a996" stroke-width="6" stroke-linecap="round"><path d="M60 36v59m-7 5-12 40m25-40 12 40M46 51 24 83m50-33 22 33"/><path d="M43 52q17 13 34 0m-34 7q16 13 34 0m-34 8q18 14 34 0m-32 19q15 22 31 0"/></g>'],
 ['Мышцы','<circle cx="60" cy="21" r="11" fill="#c9aa93"/><path d="M51 34h17l17 16 15 37-8 7-20-32-3 34 14 43-10 5-13-36-14 36-10-5 15-43-4-33-20 30-8-7 14-38z" fill="#bd897a"/><path d="M60 40v56m-8-40 8 4 9-4m-18 17h17m-17 8h17m-21 25-7 27m30-30 8 29" stroke="#ead1ba" stroke-width="2.5" fill="none"/>'],
 ['Позвоночник','<path d="M56 14q-10 21 5 38 15 16 2 38-17 26-9 40 4 10 5 14" stroke="#b3a896" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M54 23l12 3m-12 8 12 4m-8 6 13 1m-7 10 12 2m-11 8 13 2m-13 9 11 4m-19 6 12 4m-17 6 11 4m-15 6 10 3m-10 7 11 3" stroke="#827d73" stroke-width="2" fill="none"/>']
 ];
 return e('div',{'aria-label':'Три схемы опорно-двигательной системы',style:'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.45rem;margin:.75rem 0'},...cards.map(([name,art],i)=>e('figure',{style:'margin:0;text-align:center'},picture(name,120,157,'<rect width="120" height="157" rx="12" fill="#e7e9d8"/>'+art),e('figcaption',{},(i+1)+'. '+name))));
}
const recall='Выполни задания', look='Рассмотри рисунки';
export const worldTextbook2025Part1Page132={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:132,volume:'world-textbook-1',section:'Мы и наше здоровье',lesson:null,partial:true,first:1,title:'Опора тела и движение',
introParagraphs:['Сравним скелет и мышцы, чтобы понять, что поддерживает тело и помогает двигаться.'],
sections:[{id:'recall',title:recall,technicalNumbers:[1,2]},{id:'pictures',title:look,unnumbered:true,technicalNumbers:[3]}],
tasks:[
{number:1,section:recall,sectionId:'recall',prompt:'Осторожно ощупай голову, грудь, руки и ноги. Что можно почувствовать под кожей?',work:['В некоторых местах прощупываются твёрдые кости: например, череп или рёбра. Мягкие ткани, в том числе мышцы, тоже можно ощутить.'],steps:['Не дави сильно и не ощупывай место, если оно болит.']},
{number:2,section:recall,sectionId:'recall',prompt:'Вспомни, как удобно и правильно сидеть за столом.',work:['Опирайся спиной, если спинка есть, поставь ступни на пол или подставку, не сутулься над самой тетрадью и меняй позу время от времени.'],steps:['Настрой высоту стула вместе со взрослым так, чтобы было удобно держать плечи расслабленными.']},
{number:3,displayNumber:'',unnumbered:true,section:look,sectionId:'pictures',prompt:'Сравни рисунки 1 и 2. Что изображено и что делают скелет и мышцы?',work:['1 — скелет, опора тела и защита внутренних органов; 2 — мышцы, которые помогают двигаться. Отдельно под №3 показан позвоночник.'],steps:['Объясни примеры: череп защищает мозг, а мышцы руки приводят кости в движение.'],illustration:movementAtlas}],
afterTasks:[{after:3,kind:'reading',paragraphs:['Кости образуют скелет. Череп защищает головной мозг, позвоночник поддерживает тело и окружает спинной мозг. Мышцы помогают менять положение тела и двигаться.']}]
};
