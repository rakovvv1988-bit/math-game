const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:1,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const prep=(e,t)=>e('u',{},t);
const gaps=['в_ренье ___ м_лины','пр_ш_л ___ школы','д_ехать ___ гор_да','вх_дить ___ комн_ту','р_ботать ___ з_воде','сб_жать ___ лес_н_цы','п_к_таться ___ к_ньках','вышел ___ такси'];
const solved=[['варенье','из','малины'],['пришёл','из','школы'],['доехать','до','города'],['входить','в','комнату'],['работать','на','заводе'],['сбежать','с','лестницы'],['покататься','на','коньках'],['вышел','из','такси']];
const give=[['перешёл','через','мост'],['остановился','возле','дома'],['выбежал','из-под','крыльца'],['обошёл','вокруг','дерева']];
export const pageRuWorkbookPart1_2025_74={...base,page:74,title:'Предлоги в загадках и словосочетаниях',section:'Правописание частей слова',first:186,tasks:[
{number:186,title:'Три загадки с пропущенными предлогами',prompt:'Вставь предлоги и запиши отгадки. Найди антонимы в одной загадке и отметь их приставки.',items:['Рыба ___ море, а хвост ___ заборе.','___ неба пришёл, ___ землю ушёл.','___ соснами, ___ ёлками лежит мешок ___ иголками.'],
 work:['В море, на заборе — ковш; с неба, в землю — дождь; под соснами, под ёлками, с иголками — ёж.','Пришёл — ушёл: слова противоположны по смыслу, приставки при- и у-.'],
 steps:['Для места используй «в», «на», «под». Во второй загадке движение меняет направление: дождь приходит с неба и уходит в землю.'],workedIllustration:e=>e('div',{},...['Ковш.','Дождь.','Ёж.'].map(x=>ruled(e,x)))},
{number:187,title:'Пришёл из школы, вышел из такси',prompt:'Заполни пропущенные буквы и подходящие предлоги. Подчеркни предлоги и отметь приставки в глаголах.',items:gaps,
 work:[...solved.map(x=>x.join(' ')+'.'),'При- в «пришёл», до- в «доехать», в- в «входить», с- в «сбежать», по- в «покататься», вы- в «вышел».'],
 steps:['Приставка часть слова, предлог пишется отдельно: доехать до города, входить в комнату. «Лестница» пишется с непроизносимой т; «такси» не меняет формы.'],
 workedIllustration:e=>e('div',{},...solved.map(([a,b,c])=>e('p',{style:lineCss},a+' ',prep(e,b),' '+c+'.')))},
{number:188,title:'Глагол, предлог, существительное',prompt:'Придумай и запиши четыре сочетания из глагола и существительного с данными предлогами. С одним из них составь предложение устно.',items:['___ через ___.','___ возле ___.','___ из-под ___.','___ вокруг ___.'],illustration:e=>lines(e,4),
 work:[...give.map(x=>x.join(' ')+'.'),'Пример: котёнок выбежал из-под крыльца и догнал бабочку.'],
 steps:['После предлога должен стоять связанный с ним предмет: выбежал откуда? из-под крыльца. «Из-под» пишется через дефис как один предлог.'],workedIllustration:e=>e('div',{},...give.map(x=>ruled(e,x.join(' ')+'.')))}]};
