const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const caps=(e,s)=>s.split(/(?=[А-ЯЁ])/u).flatMap(w=>w?[e('u',{},w[0]),w.slice(1)]:[]);
const addr=[['Край','Ясный'],['Область','Северная'],['Район','Луговой'],['Город','Светлолесье'],['Село','Тихое'],['Деревня','Озёрки'],['Улица','Солнечная'],['Проспект','Берёзовый'],['Площадь','Радужная'],['Дом №','7'],['Корпус','2'],['Квартира','5']];
const covers=(e,show)=>e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.6rem;'},...[['И. А. Крылов','Чиж и Голубь'],['А. П. Гайдар','Чук и Гек'],['А. С. Пушкин','Сказка о рыбаке и рыбке']].map(([a,b],i)=>e('figure',{style:'min-height:8rem;margin:0;padding:.6rem;border:2px solid var(--sheet-line,currentColor);border-radius:.5rem;'},e('p',{},show||i===1?a:'_____'),e('figcaption',{},show||i===0?b:'_____'))));
export const pageRuWorkbookPart2_2025_13={...base,page:13,title:'Собственные и нарицательные имена существительные',section:'Имя существительное',first:22,tasks:[
 {number:22,title:'Собственные имена в анкете',prompt:'Заполни в своей тетради поля собственными именами, а номера запиши цифрами. Подчеркни заглавные буквы собственных имён. На сайте ничего вводить не нужно.',
 items:['Фамилия _____, имя _____, отчество _____.'],
 illustration:e=>e('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.2rem .7rem;'},...addr.map(([k])=>ruled(e,k+' _____'))),
 work:['Вымышленный образец имени: Кузнецова Вера Павловна. Примеры названий и номеров ниже вымышлены и показывают только оформление.',...addr.map(([a,b])=>a+': '+b+'.')],
 steps:['Подчеркни первую букву имени, фамилии, отчества и каждого собственного названия. Слова «город», «улица» и «дом» сами по себе не имена собственные. В личной рабочей тетради заполняют только применимые поля.'],
 workedIllustration:e=>e('div',{},e('p',{},...caps(e,'Кузнецова Вера Павловна')),...addr.map(([a,b])=>e('p',{},a.toLowerCase()+': ',...(Number.isFinite(Number(b))?[b]:caps(e,b)),'.')))},
 {number:23,title:'Подписи на трёх книжных обложках',prompt:'На первой обложке допиши автора, на второй — название произведения. На третьей запиши название выбранной книги и автора. Имя и отчество автора пиши инициалами.',
 items:[],illustration:e=>covers(e,false),
 work:['И. А. Крылов — «Чиж и Голубь».','А. П. Гайдар — «Чук и Гек» (можно выбрать другое его произведение).','Пример для третьей обложки: А. С. Пушкин — «Сказка о рыбаке и рыбке».'],
 steps:['Инициалы — первые буквы имени и отчества, после каждой ставится точка. В связном тексте название книги пишем в кавычках; на обложке кавычки не обязательны.'],
 workedIllustration:e=>covers(e,true)}
]};
