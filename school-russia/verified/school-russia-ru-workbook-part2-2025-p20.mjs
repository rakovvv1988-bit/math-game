const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const options=['Имена существительные различаются по роду.','Имена существительные изменяются по родам.'];
const fable='Однажды Лебедь, Рак да Щука везти с поклажей воз взялись.';
export const pageRuWorkbookPart2_2025_20={...base,page:20,title:'Род имён существительных',section:'Имя существительное',first:38,tasks:[
 {number:38,title:'Различаются или изменяются?',prompt:'Отметь верное утверждение.',items:[],illustration:e=>checks(e,options),
 work:[options[0]],steps:['У каждого такого существительного свой постоянный род: «окно» среднего рода, «шкаф» мужского. Существительное может менять падеж и нередко число, но по родам не изменяется.'],
 workedIllustration:e=>checks(e,options,options[0])},
 {number:39,title:'Как представить русское приволье',prompt:'Прочитай стихотворение Ф. Савинова, опиши воображаемую картину. Объясни, как определить род каждого существительного, и укажи его.',
 items:['Краткий ориентир: широкие поля, нивы и просторы русской земли.','Существительные из текста: приволье, нивы, поля, раздолье, земля.'],
 work:['Можно представить просторные поля и едва заметный вдали горизонт.','Приволье и раздолье — ср. р. (оно); земля — ж. р. (она). Нивы → нива (ж. р.); поля → поле (ср. р.).'],
 steps:['Род нельзя узнать по одному только окончанию множественного числа. Сначала поставь такое слово в единственное число: «нива», «поле».']},
 {number:40,title:'Герои басни И. А. Крылова',prompt:'Назови басню. Спиши предложение, проверь его и подчеркни изученные орфограммы. Назови род каждого существительного.',
 items:[fable],illustration:e=>lines(e,2),
 work:['«Лебедь, Рак и Щука». Мужской род: Лебедь, Рак, воз. Женский род: Щука, поклажа (в тексте «с поклажей»).'],
 steps:['«Щу» пишем с у. Сравни: воз — возы, везти — везёт, лебедь — лебеди. Мягкий знак в «взялись» обозначает мягкость с; имена героев пишутся с заглавной.'],
 workedIllustration:e=>e('p',{},'Однажды Лебе',e('u',{},'дь'),', Рак да ',e('u',{},'Щу'),'ка ве',e('u',{},'з'),'ти с поклажей во',e('u',{},'з'),' взяли',e('u',{},'сь'),'.')}
]};
