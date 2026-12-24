const phase=(page,title,lesson,first,tasks)=>({subject:'world',kind:'workbook',year:2025,editionYear:2025,part:1,page,title,lesson,lessonLabel:'§ '+lesson+'. '+title,section:'Мы и наше здоровье',first,tasks});
const partial=coverageNote=>({partial:true,coverage:'partial-reference',coverageNote});
const br='1px solid currentColor', box='border:'+br+';border-radius:.7rem;padding:.42rem;text-align:center;min-width:0;overflow-wrap:anywhere';
const grid='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8.6rem),1fr));gap:.5rem;max-width:680px';
const grid3='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.4rem;max-width:680px';
function svg(e,body,alt,w=140,h=106){
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:100%;height:auto;max-width:'+w+'px;display:block;margin:.25rem auto'});
}
function table(e,headers,rows,aria){
 return e('table',{style:'border-collapse:collapse;width:100%;max-width:730px;table-layout:fixed','aria-label':aria},
  e('thead',{},e('tr',{},...headers.map(h=>e('th',{scope:'col',style:'text-align:left;padding:.38rem;border:'+br+';overflow-wrap:anywhere'},h)))),
  e('tbody',{},...rows.map(row=>e('tr',{},...row.map((cell,i)=>e(i===0?'th':'td',{...(i===0?{scope:'row'}:{}),style:'padding:.35rem;text-align:left;border:'+br+';overflow-wrap:anywhere;font-weight:'+(i===0?600:400)},cell||' '))))));
}
const fields=(e,n,label)=>e('div',{'aria-label':label,style:'max-width:630px'},...Array.from({length:n},()=>e('div',{style:'border-bottom:'+br+';min-height:1.55rem;opacity:.62'},' ')));

const organs=[['Головной мозг',150,34,214,24],['Лёгкие',128,82,16,64],['Сердце',156,94,214,77],['Печень',130,115,16,111],['Желудок',168,124,214,128],['Кишечник',147,153,16,158]];
function body(e,solved){
 const human='<g fill="#f3d9bd" stroke="#674b4e" stroke-width="2"><circle cx="149" cy="33" r="20"/><path d="M139 50L124 55Q111 57 107 70L91 126Q88 135 97 136L121 98L120 153L125 216Q126 223 134 222L148 166L162 222Q170 223 172 215L176 152L175 98L200 136Q209 136 206 126L190 69Q186 57 174 55L158 50Z"/></g>';
 const inside='<g stroke="#674b4e" stroke-width="1.4"><path fill="#ce8194" d="M136 29Q137 20 145 22Q153 18 158 24Q166 25 162 33Q166 40 158 42L141 41Q133 39 136 29Z"/><path fill="#d58a97" d="M146 67Q136 57 124 78Q119 93 123 99Q132 102 145 92Z M151 67Q158 58 171 78Q177 91 172 98Q164 101 153 94Z"/><path fill="#af3852" d="M153 82Q160 78 163 84Q174 84 167 95L155 105Q146 97 147 91Q144 84 153 82Z"/><path fill="#a96c57" d="M122 110Q133 103 151 109L151 116Q141 123 123 122Z"/><path fill="#e69f60" d="M163 111Q158 123 152 125Q158 137 169 132Q178 124 173 116Z"/><path fill="none" stroke="#b87791" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="M138 137H160V160H135V142H153V153H142"/></g>';
 const pointers=organs.map(([name,x,y,tx,ty],i)=>{const near=tx<150?tx+72:tx-6;return '<path d="M'+x+' '+y+' L'+near+' '+ty+'" fill="none" stroke="#41496c" stroke-width="1.4"/><circle cx="'+x+'" cy="'+y+'" r="2" fill="#41496c"/><text x="'+tx+'" y="'+(ty-4)+'" fill="#262b43" font-size="12" font-family="sans-serif">'+(solved?name:'')+ '</text><path d="M'+tx+' '+ty+'h73" stroke="#8c93a8" stroke-width="'+(solved?0:1)+'"/>';}).join('');
 return svg(e,'<rect x="1" y="1" width="305" height="228" rx="15" fill="#f9f4e9"/>'+human+inside+pointers,solved?'Схема с подписями шести внутренних органов':'Схема внутренних органов с шестью линиями для подписей',307,230);
}
const names=['Пищеварительная','Кровеносная','Нервная'];
const systems=[
 [names[0],'Рот, глотка, пищевод, желудок, кишечник, печень','Перерабатывает пищу; питательные вещества всасываются.'],
 [names[1],'Сердце и сосуды','Обеспечивает движение крови, которая переносит кислород и питательные вещества.'],
 [names[2],'Головной и спинной мозг, нервы','Передаёт сигналы и согласует работу органов.']
];
const bodyTable=(e,solved)=>table(e,['Система','Основные органы','Работа системы'],solved?systems:names.map(n=>[n,'','']),'Три системы органов');
const senses=['Зрение','Слух','Обоняние','Вкус','Осязание'];
const parts=['Глаза','Уши','Нос','Язык','Кожа'];
const scrambledParts=['Язык','Кожа','Глаза','Уши','Нос'];
const signTitles=['Книга и лампа','Громкость','Перечёркнутый дым','Горячая еда','Острые предметы','Ладони и мыло','Экран на расстоянии','Не вставлять предметы в ухо'];
const signs=[
 '<path d="M25 51Q43 43 57 54Q68 44 87 49V77Q70 72 57 80Q43 73 25 78Z M57 54v26 M46 42l10-17h19 M68 25v10 M62 39h13"/>',
 '<path d="M25 47h13l16-12v39L38 63H25z M65 44q13 10 0 23 M72 38q21 16 0 36"/><path stroke="#b73553" d="M26 78l53-47"/>',
 '<path d="M33 76h45 M44 75v-9h24v9 M44 58q-10-9 5-15t2-16 M58 55q12-9 2-17"/><path stroke="#b73553" d="M29 79l53-47"/>',
 '<path d="M25 58h61q-4 23-30 23T25 58z M41 51q-8-7 0-13t1-13 M56 51q-8-7 0-13t1-13 M71 51q-8-7 0-13t1-13"/>',
 '<path d="M27 67l20-12 25-18 17 2-12 17-28 9-17 13z"/><path stroke="#b73553" d="M30 78l49-47"/>',
 '<path d="M30 66q10-11 20-6l12 5 11-2q8 2 3 8l-24 11-22-5z M41 48h24v-10H41z M50 30h2 M60 26h2"/>',
 '<path d="M25 34h54v32H25z M38 72h29 M52 66v6 M33 80h40 M32 76l-5 4 5 4 M72 76l5 4-5 4"/>',
 '<path d="M35 64c-14-20 1-35 16-32q13 4 12 16c-1 14-9 13-13 22q-5 10-13 4 M69 58l16-14 M84 44l-5-5"/><path stroke="#b73553" d="M29 81l52-49"/>'
];
const sign=(e,i)=>svg(e,'<rect x="3" y="3" width="100" height="86" rx="16" fill="#f4ead8"/><g fill="none" stroke="#435576" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+signs[i]+'</g>',signTitles[i],106,92);
const tiles=(e,labels,entries=null)=>e('div',{style:grid,'aria-label':'Карточки органов чувств'},...labels.map((n,i)=>e('figure',{style:box+';margin:0'},entries?sign(e,entries[i]):e('div',{style:'min-height:4.7rem;border:1px dashed currentColor;border-radius:.5rem;opacity:.5','aria-label':'Место для рисунка'}),e('figcaption',{},n))));
const groups60=[
 ['🥁 🐦 🔊','Барабан, птица и колонки','Уши'],
 ['📺 📖 💡','Экран, книга и настольная лампа','Глаза'],
 ['🍳 ☕ 🍦','Сковорода с едой, чашка и мороженое','Язык'],
 ['♨️ 🥶 ✂️ 🧼','Горячий утюг, замёрзший ребёнок, ножницы и мыло','Кожа']
];
function coded(e,solved){
 return e('div',{},e('div',{style:grid,'aria-label':'Четыре группы рисунков'},...groups60.map(([icons,title,organ],i)=>e('figure',{style:box+';margin:0'},e('div',{'aria-hidden':'true',style:'font-size:1.55rem;line-height:1.4'},icons),e('figcaption',{},(i+1)+'. '+title+(solved?' → '+organ:''))))),solved?null:e('p',{},'Варианты для соединения: глаза, язык, кожа, уши.'));
}
export const worldWorkbook2025Part1Page57={...phase(57,'Организм человека',23,1,[
 {number:1,prompt:'Запиши вопросы о теле человека и о том, как беречь здоровье. Ищи ответы, пока изучаешь раздел «Мы и наше здоровье».',work:'Мои вопросы и ответы. Пример: как мозг помогает мне двигать рукой? Зачем спать по ночам?',steps:['Сформулируй то, что интересно именно тебе.','Первый пример: от мозга к мышцам идут сигналы по нервам.','Второй пример: во время сна организм отдыхает, а сон помогает вниманию и памяти.'],illustration:e=>fields(e,4,'Вопросы, ответы ищем во время уроков')},
 {number:2,prompt:'Посмотри, куда ведут указатели, и подпиши внутренние органы.',work:'Слева сверху вниз: лёгкие, печень, кишечник. Справа сверху вниз: головной мозг, сердце, желудок.',steps:['Найди головной мозг внутри головы.','В груди — лёгкие и сердце; в животе ниже — печень, желудок и кишечник.','На рисунке человек стоит лицом к нам: его правая сторона видна слева.'],illustration:e=>body(e,false),workedIllustration:e=>body(e,true)},
 {number:3,prompt:'С помощью учебника дополни определение системы органов. Таблица к этому же номеру находится на следующем листе.',work:'Система органов — это органы, которые работают вместе и выполняют общую задачу.',steps:['Например, сердце и сосуды совместно обеспечивают движение крови.','На с. 58 уже названы три системы. Для каждой впиши её органы и объясни, что они делают.'],illustration:e=>fields(e,1,'Система органов — это…')}
]),coverage:'source-verified',coverageNote:'Три задания и шесть указателей проверены по выбранной версии 2025 года. Таблица из №3 открывается на стр. 58.'};
export const worldWorkbook2025Part1Page58={...phase(58,'Организм человека',23,3,[
 {number:3,prompt:'Продолжи №3 со страницы 57: запиши, какие органы входят в каждую систему и что они делают.',work:'Пищеварительная — обработка пищи; кровеносная — движение крови; нервная — сигналы и согласование работы.',steps:['Отвечай на два вопроса в каждой строке: «Из чего состоит?» и «Что делает?».','Достаточно перечислить основные органы, а не все органы системы.'],illustration:e=>bodyTable(e,false),workedIllustration:e=>bodyTable(e,true)},
 {number:4,prompt:'С помощью учителя или другого взрослого измерь рост и массу тела. Запиши цель, приборы, порядок действий, дату, свои результаты и оценку работы.',work:'Пример записи, не норма и не данные реального ученика: 21.10, 134 см, 31 кг. Цель: научиться пользоваться ростомером и весами.',steps:['Измерь рост без обуви с помощью ростомера: стой прямо, взрослый поможет снять показание в сантиметрах.','Проверь, что весы стоят на ровном твёрдом полу. Встань в центр, запиши показание в килограммах.','Впиши свои результаты и дату в бумажную тетрадь. Не выкладывай эти данные в открытый доступ и не сравнивай свою массу с чужой.','Оцени работу: получилось ли измерить и записать оба показания? Попроси учителя проверить и оценить результат.'],illustration:e=>e('div',{},fields(e,3,'Цель, оборудование, порядок работы'),table(e,['Дата','Мой рост, см','Масса тела, кг'],[['','','']],'Личная запись замера'),fields(e,1,'Оценка выполненной работы'),e('p',{},'Попроси учителя проверить и оценить работу.')),workedIllustration:e=>e('div',{},e('p',{},'Условный пример записи, не образец роста или массы.'),table(e,['Дата','Мой рост, см','Масса тела, кг'],[['21.10','134','31']],'Пример записи результатов'),e('p',{},'Цель достигнута, если удалось правильно провести измерения и записать их с единицами. Работу проверяет учитель.'))}
]),coverage:'source-verified',coverageNote:'Проверено по развороту 57–58 выбранной версии 2025 года: сам источник относит таблицу №3 к стр. 58. Далее следует практическая работа №4.',continuationOf:{page:57,label:'К определению в №3 на стр. 57'}};
export const worldWorkbook2025Part1Page59=phase(59,'Органы чувств',24,1,[
 {number:1,prompt:'Придумайте и нарисуйте значки к правилам ухода за органами чувств. Если работаете группой, начните со своего органа и объясните значки классу.',work:'Один из наборов: книга с лампой, тихий звук, запрет дыма, не слишком горячая еда, защита кожи от острых предметов.',steps:['Глаза: читай при удобном освещении.','Уши: убавляй слишком громкий звук.','Нос: не подноси лицо к дыму или незнакомым веществам.','Язык: дай слишком горячей еде остыть.','Кожа: не трогай острые предметы без разрешения взрослого.'],illustration:e=>tiles(e,senses),workedIllustration:e=>tiles(e,parts,[0,1,2,3,4])}
]);
export const worldWorkbook2025Part1Page60={...phase(60,'Органы чувств',24,2,[
 {number:2,prompt:'Соедини пять чувств с соответствующими органами. Дополни определения обоняния и осязания и сверь записи с соседом.',work:'Зрение — глаза, слух — уши, обоняние — нос, вкус — язык, осязание — кожа. Обоняние — способность различать запахи. Осязание — способность ощущать прикосновения и свойства предметов с помощью кожи.',steps:['Обоняние помогает различать запахи.','Благодаря осязанию кожа чувствует прикосновения.','Проверь, использована ли каждая пара только один раз.'],illustration:e=>e('div',{},table(e,['Чувство','Орган: проведи линии'],senses.map((s,i)=>[s,scrambledParts[i]]),'Два столбца для соединения'),fields(e,2,'Место для двух определений')),workedIllustration:e=>table(e,['Чувство','Орган'],senses.map((s,i)=>[s,parts[i]]),'Ответы к пяти парам')},
 {number:3,prompt:'Расшифруй правила на рисунках и покажи стрелками, какого органа чувств касается каждое правило.',work:'Слева направо: 1 — уши; 2 — глаза; 3 — язык; 4 — кожа.',steps:['1. Птицу слышим ушами, как и барабан: когда звук слишком громкий, убавь его.','2. Глазами смотрим на экран и читаем книгу. При чтении нужно удобное освещение.','3. Языком чувствуем вкус. Дай горячей еде и напитку немного остыть.','4. Кожу защищай от ожогов, холода и порезов. Мыло нужно, чтобы мыть руки.'],illustration:e=>coded(e,false),workedIllustration:e=>coded(e,true)}
]),coverage:'source-verified',coverageNote:'Оба задания сверены с выбранной версией 2025 года. Рисунки переданы собственными значками.'};
export const worldWorkbook2025Part1Pages57to60={57:worldWorkbook2025Part1Page57,58:worldWorkbook2025Part1Page58,59:worldWorkbook2025Part1Page59,60:worldWorkbook2025Part1Page60};
