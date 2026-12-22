function insectTimeline(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const rows=[['Бабочка','Яйцо','Гусеница','Куколка','Взрослая бабочка'],['Кузнечик','Яйцо','Молодая личинка','Линьки и рост','Взрослый кузнечик']];
 const icons=[['◦','🐛','◒','🦋'],['◦','🦗','🦗','🦗']];
 return e('div',{'aria-label':'Две модели развития насекомых',style:'display:grid;gap:.55rem;margin:1rem 0'},...rows.map(([name,...row],i)=>{
 const art=row.map((label,j)=>'<g transform="translate('+(9+j*147)+' 29)"><rect width="137" height="68" rx="12" fill="'+(i?'#e4ecd5':'#ece4d3')+'"/><text x="68" y="'+(j===0?37:30)+'" text-anchor="middle" font-size="'+(i&&j===1?20:26)+'">'+icons[i][j]+'</text><text x="68" y="56" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" fill="#4a584b">'+label+'</text></g>').join('');
 return picture(name+': '+row.join(' → '),600,108,'<rect width="600" height="108" rx="15" fill="#f3eedc"/><text x="300" y="21" font-family="system-ui,sans-serif" font-size="16" text-anchor="middle" fill="#485944">'+name+'</text>'+art);
 }));
}
const recall='Вспомни', lab='Работа в команде';
export const worldTextbook2025Part1Page98={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:98,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Размножение и развитие животных',
introParagraphs:['Сравним, как разные животные размножаются и как растёт их потомство. Используем рисунки и модели стадий развития.'],
sections:[{id:'recall',title:recall,unnumbered:true,technicalNumbers:[1]},{id:'study',title:lab,technicalNumbers:[2,3,4,5]}],
tasks:[
{number:1,displayNumber:'',unnumbered:true,section:recall,sectionId:'recall',prompt:'Вспомни, видел ли ты заботу животных о потомстве.',work:['Пример: взрослые птицы приносят корм птенцам, утка ведёт утят, млекопитающие кормят малышей молоком.'],steps:['Расскажи о своём наблюдении или честно приведи пример из фильма или книги.']},
{number:2,displayNumber:'1',section:lab,sectionId:'study',prompt:'Выберите группу животных и по рисункам восстановите размножение и развитие её представителей.',work:['Если выбраны насекомые: бабочка развивается из яйца через гусеницу и куколку. У кузнечика из яйца выходит молодая особь, несколько раз линяет и вырастает без стадии куколки.'],steps:['Прочитай подписи к схеме слева направо. Выпиши стадии по порядку.']},
{number:3,displayNumber:'2',section:lab,sectionId:'study',prompt:'Дополни наблюдения по иллюстрациям сведениями из текста.',work:['Например, из текста на с. 99 можно добавить: гусеница крапивницы питается крапивой, а молодые кузнечики растут, сбрасывая старую наружную оболочку.'],steps:['Запиши один факт, который нельзя извлечь только из рисунка.']},
{number:4,displayNumber:'3',section:lab,sectionId:'study',prompt:'Подготовьте короткое сообщение о развитии выбранных животных.',work:['Пример структуры: «Группа — насекомые. Представители — бабочка и кузнечик. Оба появляются из яиц, но у бабочки есть стадия куколки, а у кузнечика нет».'],steps:['Расскажите по схеме: название, начало развития, последовательность стадий, одно важное различие.']},
{number:5,displayNumber:'4',section:lab,sectionId:'study',prompt:'Сравните сообщения разных команд и назовите сходства и различия в развитии животных.',work:['И бабочка, и лягушка проходят заметное превращение, но стадии разные. У птиц и многих пресмыкающихся зародыш развивается в яйце, а у большинства млекопитающих детёныш рождается живым.'],steps:['Сравни не меньше двух групп; отдельно отметь начало развития, вид молодого организма и заботу о потомстве.']}],
afterTasks:[{after:5,kind:'reading',title:'Размножение и развитие насекомых',illustration:insectTimeline}]
};
