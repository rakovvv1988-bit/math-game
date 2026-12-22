const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const verify=(p,t,n,images)=>{const v=verification(p,t,n);return {...v,provenance:{...v.provenance,reference2025ImagesVerified:images,note:v.provenance.note+((t.every(k=>images.includes(k)))?'':' Отдельные изображения вкладки 2025 недоступны; полный состав, условия и нумерация сверены с печатным листом и независимым указателем.')}};};
const root=(e,a,b='',c='')=>e('span',{},a,e('span',{style:'border-top:1px solid currentColor;border-radius:12px 12px 0 0;','aria-label':'Корень '+b},b),c);
const syll=['бе','се','да','до','ро','гу','ко','ро','та','ет','а','пе','сня','ра','бо','ту'];
const pairs=['за́мок','замо́к','воро́т','во́рот'];
const abc=Array.from('АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ',x=>x+x.toLowerCase());
export const pageRuWorkbookPart1_2025_36={...base,page:36,title:'Слово и слог. Звуки и буквы',section:'Слово в языке и речи',first:87,tasks:[
 {number:87,title:'Пословица из слогов',prompt:'Прочитай клетки, собери из слогов слова и запиши пословицу. Перед союзом «а» поставь запятую и объясни смысл.',
 items:[],illustration:e=>e('div',{},e('div',{style:'display:flex;flex-wrap:wrap;align-items:flex-start;gap:.15rem;'},...syll.map((t,i)=>e('span',{style:'border:1px solid var(--sheet-line,currentColor);padding:.25rem .4rem;margin-top:'+(i%2?'1rem':'0')+';'},t))),lines(e,2)),
 work:['Беседа дорогу коротает, а песня работу.','За разговором путь кажется короче, а с песней работать веселее и легче.'],
 steps:['Собери слоги слева направо. Во второй части слово «коротает» пропущено, но подразумевается. Перед «а» поставь запятую; допустимо и тире на месте пропущенного сказуемого: «а песня — работу».'],
 workedIllustration:e=>ruled(e,'Беседа дорогу коротает, а песня работу.')},
 {number:88,title:'Ударение меняет значение',prompt:'В стихотворении Л. Яхнина вставь пропущенные буквы и отметь ударения. Подчеркни слова, которые одинаково пишутся, но по-разному звучат и значат.',
 items:['Краткий ориентир: рассказчик увидел укреплённое здание, но дверь оказалась заперта. У входа стоял стрелок в богато украшенной одежде.','Слова с пропусками: з_ре, ч_дный, г_ре, дв_рях, стр_лок, ст_ит, зол_том.'],
 work:['заре́, чу́дный, горе́, дверя́х, стрело́к, стои́т, зо́лотом.','За́мок — здание, замо́к — запор на двери. Воро́т — форма слова «ворота» (у ворот), во́рот — часть одежды.','Другие слова с ударением: уви́дел, войти́, него́, смог, висе́л, расши́т.'],
 steps:['При чтении сначала определи значение, затем выбери ударение. Подчеркни обе пары, а не только слово «замок». Для пропусков помогают «го́ры», «дверь», «стре́лы», «сто́я», «позоло́та»; «чу» пишут с у, «заре» проверяй по словарю и правилу зар-/зор-.'],
 workedIllustration:e=>e('p',{},...pairs.flatMap((w,i)=>[e('u',{},w),i===pairs.length-1?'.':', ']))},
 {number:89,title:'Русский алфавит',prompt:'Запиши все русские буквы по порядку. Проверьте записи друг друга.',items:[],illustration:e=>e('div',{},ruled(e,'Аа, Бб, _____'),lines(e,2)),
 work:[abc.join(', ')+'.'],steps:['Всего 33 буквы. Проверь, что Ё идёт после Е, Й после И, а после Щ следуют Ъ, Ы, Ь.'],
 workedIllustration:e=>e('div',{},ruled(e,abc.slice(0,11).join(', ')),ruled(e,abc.slice(11,22).join(', ')),ruled(e,abc.slice(22).join(', ')))}
]};
