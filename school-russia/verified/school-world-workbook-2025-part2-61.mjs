function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const home=[["Озеро Байкал","Московский Кремль и Красная площадь"],["Золотые горы Алтая","Исторический центр Санкт-Петербурга"],["Вулканы Камчатки","Кижский погост"],["Остров Врангеля","Цитадель и старый город Дербента"]], abroad=[["Парки Канадских Скалистых гор · Канада","Афинский Акрополь · Греция"],["Национальный парк Игуасу · Аргентина","Абу-Симбел · Египет"],["Серенгети · Танзания","Тадж-Махал · Индия"],["Водопад Виктория · Замбия и Зимбабве","Великая Китайская стена · Китай"],["Большой Барьерный риф · Австралия","—"],["—","—"]];
function art(e,done){return e('div',{},table(e,['Объекты природы','Творения человека'],done?home:home.map(()=>['______','______']),'1. Объекты Всемирного наследия в России'),
 table(e,['Объекты природы','Творения человека'],done?abroad:abroad.map(()=>['______','______']),'2. Объекты Всемирного наследия за рубежом'));}
export const worldWorkbook2025Part2Page61={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:61,title:'Всемирное наследие',lesson:19,lessonLabel:'§ 19. Всемирное наследие',section:'Путешествие по городам и странам',first:3,tasks:[
 {number:3,prompt:'По карте Всемирного наследия в учебнике на с. 102–103 заполни две таблицы: для России и для других стран.',items:[],
 illustration:e=>art(e,false),workedIllustration:e=>art(e,true),
 work:['В таблицах — примеры с учебной карты. На ней также отмечены Ландшафты Даурии — один из возможных примеров природного наследия России и Монголии.','Озеро Байкал — природный объект. Кижский погост — памятник культуры. За рубежом, например, Большой Барьерный риф — природный объект, а Великая Китайская стена — культурный.'],
 steps:['Сначала найди объект на карте и посмотри на её условные знаки. Если примеров меньше, чем строк, не обязательно заполнять каждую.']},
 {number:4,prompt:'Назови ещё несколько объектов Всемирного наследия, расположенных в России.',items:[],
 work:['Примеры: Казанский кремль, исторический центр Ярославля, Плато Путорана, Девственные леса Коми, Троице-Сергиева лавра.'],
 steps:['Выбери объекты, которых ещё нет в твоих таблицах. Сверь название по списку ЮНЕСКО.']}
 ]};
