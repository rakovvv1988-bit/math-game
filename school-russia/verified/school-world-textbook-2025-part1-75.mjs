function speciesPicture(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const leaves='<path d="M0 55q-18-32-37-22 5 21 37 25m0 1q26-32 44-16-3 16-44 18" fill="#74976b"/>';
 const plant=(kind,x,y)=>'<g transform="translate('+x+' '+y+')">'+leaves+(kind==='clover'?'<path d="M0 56V13" stroke="#698b64" stroke-width="4"/><circle cy="12" r="14" fill="#c88a97"/><circle cx="-7" cy="5" r="6" fill="#dca2ac"/>':kind==='plantain'?'<path d="M0 58V10m10 46 7-43" stroke="#6b875d" stroke-width="4"/><path d="M0 26V9m17 17V12" stroke="#8f775e" stroke-width="8" stroke-linecap="round"/>':'<path d="M0 56-3 13m4 41 15-16" stroke="#74925f" stroke-width="4"/><circle cx="-3" cy="11" r="18" fill="#e0b448"/><circle cx="-3" cy="11" r="12" fill="#f2cc68"/>')+'</g>';
 const objs=[['plantain',65,103],['clover',134,85],['dandelion',237,67],['clover',295,117],['dandelion',397,69],['clover',464,94],['plantain',534,113]];
 return picture('Схема для подсчёта отдельных растений: одуванчик, подорожник и красный клевер.',600,210,'<rect width="600" height="210" rx="20" fill="#e9ecd8"/><path d="M0 164q141-25 320 0t280-6v52H0z" fill="#d6e5c4"/>'+objs.map(v=>plant(...v)).join(''));
}
const lab='Работа с растениями';
export const worldTextbook2025Part1Page75={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:75,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Группы и виды растений',
sections:[{id:'study',title:lab,technicalNumbers:[1,2,3]}],
tasks:[
{number:1,section:lab,sectionId:'study',prompt:'Распредели по группам розу, лиственницу, морскую капусту, клён и кедр. Придумай похожее задание для одноклассников.',work:['Роза и клён — цветковые; лиственница и кедр — хвойные; морская капуста — водоросль.'],steps:['Подумай, образует ли растение цветки и плоды, шишки или относится к водорослям.','Свой пример: распредели берёзу, пихту и папоротник орляк.']},
{number:2,section:lab,sectionId:'study',prompt:'Сравни одуванчик лекарственный, подорожник большой и клевер красный. Посчитай, сколько растений каждого вида и сколько всего; сверь с разделом самопроверки.',work:['Одуванчиков — 2, подорожников — 2, клевера — 3. Всего 2 + 2 + 3 = 7 растений.'],steps:['Не считай стебли и отдельные цветки: ищи самостоятельные растения.','Два слова в названии помогают уточнить, о каком виде идёт речь.'],illustration:speciesPicture},
{number:3,section:lab,sectionId:'study',prompt:'Прочитай приведённые данные и используй их, чтобы сравнить разнообразие групп растений.',work:['В приведённой подборке больше всего видов у цветковых, меньше всего — у хвойных. Числа приведены для сравнения по учебнику, а не для точного современного учёта.'],steps:['Сравни величины в одном порядке: цветковые, водоросли, мхи, папоротники, хвойные.']}],
afterTasks:[{after:3,kind:'reading',paragraphs:['Числа из учебного текста: цветковых — более 250 тыс. видов, водорослей — около 100 тыс., мхов — около 20 тыс., папоротников — более 10 тыс., хвойных — около 600. Это оценки, которые зависят от источников, даты и классификации.']}]
};
