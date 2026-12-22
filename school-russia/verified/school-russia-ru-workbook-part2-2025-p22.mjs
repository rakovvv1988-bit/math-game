const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const choices=['олень, портфель, вратарь, метель','тетрадь, ладонь, кровать, морковь','печать, рояль, картофель, календарь'];
const questions=['Что больше: Луна или Солнце?','Что выше: гора или холм?','Что меньше: океан или море?','Что шире: ручей или река?'];
const odd=[['Письмецо','ущелье','грязнуля','имя',2],['Дружба','умница','лилия','фамилия',1],['Тополь','дедушка','плакса','бегемот',2]];
export const pageRuWorkbookPart2_2025_22={...base,page:22,title:'Род имён существительных',section:'Имя существительное',first:43,tasks:[
 {number:43,title:'Мягкий знак и род существительного',prompt:'Отметь ряд, где все существительные женского рода. Укажи род в остальных рядах. Затем посчитай буквы и звуки в словах «рояль», «огонь» и объясни результат.',items:[],illustration:e=>checks(e,choices),
 work:['Вторая строка целиком женского рода. Первая: олень, портфель, вратарь — м. р.; метель — ж. р. Третья: печать — ж. р.; рояль, картофель, календарь — м. р.','Рояль: 5 букв, 5 звуков. Огонь: 5 букв, 4 звука.'],
 steps:['Буква ь звука не обозначает. В «рояль» я стоит после гласной и обозначает два звука [й’] и [а], компенсируя отсутствие отдельного звука у ь. В «огонь» лишнего звука нет.'],
 workedIllustration:e=>checks(e,choices,choices[1])},
 {number:44,title:'Четыре сравнения',prompt:'Назови род всех существительных в вопросах. Обсуди ответы в паре, затем запиши ответы на любые два вопроса.',
 items:questions,illustration:e=>lines(e,3),
 work:['Луна — ж. р., Солнце — ср. р.; гора — ж. р., холм — м. р.; океан — м. р., море — ср. р.; ручей — м. р., река — ж. р.','Ответы: Солнце больше Луны. Гора выше холма. Море меньше океана. Река шире ручья.'],
 steps:['Сначала определи род по «он мой», «она моя» или «оно моё». Для письменной части достаточно двух полных предложений.'],
 workedIllustration:e=>e('div',{},ruled(e,'Солнце больше Луны.'),ruled(e,'Море меньше океана.'))},
 {number:45,title:'Три лишних существительных',prompt:'Подчеркни лишнее существительное в каждой строке, объясни выбор и назови род других слов.',items:odd.map(row=>row.slice(0,4).join(', ')+'.'),
 work:['Лишние — грязнуля, умница, плакса. Это слова общего рода: так можно назвать и мальчика, и девочку.','В первой строке остальные слова среднего рода; во второй — женского; в третьей — мужского.'],
 steps:['Сравни: «он такой умница» и «она такая умница». Род остальных слов устойчив: «мой тополь», «моя лилия», «моё имя».'],
 workedIllustration:e=>e('div',{},...odd.map(([a,b,c,d,wrong])=>e('p',{},...[a,b,c,d].flatMap((w,i)=>[i===wrong?e('u',{},w):w,i===3?'.':', ']))))}
]};
