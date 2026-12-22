function wildPlants(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const names=['Сон-трава','Купальница','Волчье лыко','Кувшинка','Подснежник','Ятрышник','Водяной орех'];
 const colors=['#8b75a1','#d9af58','#bc84a4','#eee4c6','#f3eee1','#ad7893','#e7e0c3'];
 return e('div',{'aria-label':'Семь подписанных примеров дикорастущих растений',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(5.5rem,1fr));gap:.5rem;margin:.75rem 0'},...names.map((name,i)=>{
 const art=i===3?'<ellipse cx="53" cy="70" rx="36" ry="14" fill="#76a17f"/><path d="M52 72Q7 26 37 34l14 18Q71 20 83 40 77 63 52 72z" fill="'+colors[i]+'"/>':i===6?'<path d="M50 72 24 52 42 39l15 10 21-15 15 19-35 22z" fill="#729869"/><circle cx="58" cy="52" r="7" fill="'+colors[i]+'"/>':'<path d="M55 86Q48 56 56 38m-2 36-16-19m17 18 22-18" fill="none" stroke="#668f69" stroke-width="4"/>'+(i===2||i===5?'<g fill="'+colors[i]+'"><ellipse cx="56" cy="33" rx="10" ry="7"/><ellipse cx="46" cy="43" rx="11" ry="7"/><ellipse cx="65" cy="48" rx="10" ry="7"/><ellipse cx="56" cy="59" rx="9" ry="7"/></g>':'<path d="M55 46Q24 35 37 21 49 10 58 24 68 10 76 25 80 38 55 46z" fill="'+colors[i]+'"/><circle cx="57" cy="31" r="5" fill="#c2a365"/>');
 return e('figure',{style:'margin:0;text-align:center'},picture(name,112,96,'<rect width="112" height="96" rx="13" fill="#e7ecdc"/>'+art),e('figcaption',{},(i+1)+'. '+name));
 }));
}
const recall='Вспомни',look='Объясни';
export const worldTextbook2025Part1Page84={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:84,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Охрана растений',
introParagraphs:['Узнаем, отчего растения становятся редкими и как можно сохранять их и места, где они растут.'],
sections:[{id:'recall',title:recall,unnumbered:true,technicalNumbers:[1]},{id:'reason',title:look,unnumbered:true,technicalNumbers:[2]}],
tasks:[
{number:1,displayNumber:'',unnumbered:true,section:recall,sectionId:'recall',prompt:'Вспомни, чем растения важны для людей и животных. Назови растения Красной книги России и растения своего края, нуждающиеся в охране.',work:['Растения дают пищу и укрытия, а при фотосинтезе выделяют кислород. Пример редкого растения из федерального перечня, встречающегося и в Новосибирской области: венерин башмачок крупноцветковый. Если ты из другого края, проверь его Красную книгу.'],steps:['Различай федеральный и региональный перечни. Проверяй полное видовое название, а не только общее слово вроде «подснежник».']},
{number:2,displayNumber:'',unnumbered:true,section:look,sectionId:'reason',prompt:'Докажи, что растения нужно охранять.',work:['Если исчезнет привычный для животных вид растения или будет уничтожено место его роста, обитатели могут лишиться пищи и укрытий. Сохранять нужно и растения, и участки, где они растут.'],steps:['Приведи причину и следствие: например, строительство разрушает участок леса → лесные растения и условия их жизни исчезают. Соотнеси с поведением: не срывай и не выкапывай дикорастущие растения.']}],
afterTasks:[{after:2,kind:'reading',paragraphs:['Растения необходимы живой природе. При хозяйственных работах, например строительстве дороги через лес, можно разрушить места их обитания. На схеме показаны примеры дикорастущих растений, а не единый федеральный список.'],illustration:wildPlants}]
};
