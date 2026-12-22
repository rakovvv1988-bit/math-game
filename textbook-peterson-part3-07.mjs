const wrap=(body,alt,w,h)=>({src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="14" fill="#eef5fb"/>'+body+'</svg>'),alt,width:w,height:h});
const txt=(x,y,n,s=14)=>'<text x="'+x+'" y="'+y+'" font-size="'+s+'">'+n+'</text>';
const tgroup=(nodes)=>'<g fill="#274658" text-anchor="middle" font-family="system-ui,sans-serif">'+nodes+'</g>';
const bird=(x,y,body,wing)=>'<g transform="translate('+x+' '+y+')"><path d="M-21 -10q17-15 29 5l20 1-13 9q-8 12-28 1l-9 5 5-10z" fill="'+body+'"/><path d="M-17 1Q-9-24 16-21 7-5-3 5" fill="'+wing+'"/><circle cx="17" cy="-2" r="1.3" fill="#284254"/></g>';
const ostrich='<g transform="translate(226 48)"><ellipse rx="23" ry="15" fill="#a87d66"/><path d="M12-6q15-9 8-22l13-5" fill="none" stroke="#bc957d" stroke-width="8" stroke-linecap="round"/><path d="M-6 10l-7 11 8 9m15-19 6 12 11 2" fill="none" stroke="#855832" stroke-width="3"/><path d="M31-33l9 1-7 4" fill="#dc9665"/></g>';
const fish='<g transform="translate(334 47)"><path d="M-28 0L-44-11l7 14-7 11 16-8Q-12 21 11 9L34 0 11-2Q-8-16-28 0Z" fill="#58a1c4"/><path d="M-13 0-5-19 5-4Z" fill="#3c7999"/><circle cx="10" cy="3" r="1.7" fill="#21364b"/></g>';
const nature=wrap(bird(54,48,'#9b7955','#d1ac7d')+bird(136,47,'#586e84','#93aab6')+ostrich+fish+tgroup(txt(52,104,'Воробей')+txt(138,104,'Сапсан')+txt(228,104,'Страус')+txt(332,104,'Меч-рыба')),
 'Четыре животных из задачи: воробей и сапсан летят, страус бежит, меч-рыба плывёт.',391,120);
const border='padding:.35em .52em;text-align:center;border:1px solid color-mix(in srgb,currentColor 30%,transparent);white-space:nowrap;';
const grid=(e,rows,label,firstRow=true)=>e('table',{'aria-label':label,style:'width:max-content;border-collapse:collapse;font-variant-numeric:tabular-nums;'},
 e('tbody',{},...rows.map((r,i)=>e('tr',{},...r.map((v,j)=>e((!i&&firstRow)?'th':'td',{style:border,...((!i&&firstRow)?{scope:'col'}:{})},v))))));
const duo=[[
 ['60 км','?','3 ч'],['?','9 м/мин','40 мин'],['75 дм','3 дм/с','?']],[
 ['48 м','2 м/мин','?'],['540 дм','?','18 с'],['?','64 км/ч','4 ч']]];
const fill=[[['60 км','20 км/ч','3 ч'],['360 м','9 м/мин','40 мин'],['75 дм','3 дм/с','25 с']],
 [['48 м','2 м/мин','24 мин'],['540 дм','30 дм/с','18 с'],['256 км','64 км/ч','4 ч']]];
const twoTables=(e,done)=>e('div',{style:'display:flex;flex-wrap:wrap;gap:.65rem;overflow-x:auto;'},...(done?fill:duo).map((r,i)=>
 e('div',{},e('p',{},i?'б)':'а)'),grid(e,[['s','v','t'],...r],(done?'Ответы ':'Таблица ')+(i?'б':'а')))));
const ray=(done=false)=>{
 const x=n=>24+n*21;
 const arcs=(done?Array.from({length:7},(_,i)=>i):[0,1]).map(i=>'<path d="M'+x(2*i)+' 69q21-24 42 0m-8-1 8 1-4-7" fill="none" stroke="#8f4a6b" stroke-width="1.8"/>').join('');
 const ticks=Array.from({length:17},(_,i)=>'<path d="M'+x(i)+' 65v9" stroke="#38556b"/>'+(i%2===0?'<circle cx="'+x(i)+'" cy="69" r="2" fill="#38556b"/>'+tgroup(txt(x(i),92,String(i),12)):'')).join('');
 return wrap('<path d="M24 69H376m-7-5 7 5-7 5M24 48H66m-7-5 7 5-7 5" fill="none" stroke="#38556b" stroke-width="1.8"/>'+tgroup(txt(45,34,'2 км/ч',13)+txt(364,97,'км',12))+arcs+ticks,
 'Числовой луч от 0 до 16 км. Одна дуга — перемещение на два километра за час.'+(done?' Семь дуг доводят плот до отметки 14.':' Показаны первые два шага плота: от 0 до 2 и от 2 до 4.'),391,111);
};
const raftTable=(e,done)=>grid(e,[['Время (t, ч)','1','3','5','7','t'],['Расстояние (s, км)',...(done?['2','6','10','14','2 · t']:Array(5).fill('\u00a0'))]],done?'Таблица с расстояниями':'Таблица для заполнения');
const raft=(e,done)=>e('div',{style:'max-width:100%;overflow-x:auto;'},
 e('img',{...ray(done),style:'display:block;max-width:100%;height:auto;'}),
 ...(done?[]:[e('p',{},'Сколько километров проплывёт плот за 1 ч, 3 ч, 5 ч, 7 ч и t ч? Заполни в тетради таблицу и запиши формулу, которая связывает s и t.')]),
 raftTable(e,done));
export const part3Page07Artwork={'p3p07-nature':nature};
export const part3Page07={title:'Решение задач',lesson:3,first:1,art:{1:'p3p07-nature'},tasks:[
 {prompt:'Назови величины, которыми описывают движение, и объясни, что означают скорости в этих четырёх случаях.',items:['а) Воробей летит примерно со скоростью 40 км/ч.','б) Сапсан по условию может развивать скорость до 200 км/ч.','в) Африканский страус не летает, зато бегает со скоростью до 72 км/ч.','г) Скорость меч-рыбы в задаче — 100 км/ч.'],
 work:['Движение описывают скорость v, время t и пройденный путь s.','Если скорость постоянна, за час воробей пролетает примерно 40 км, сапсан при указанной скорости — 200 км, страус пробегает до 72 км, а меч-рыба проплывает 100 км.'],
 steps:['Скорость в км/ч показывает, сколько километров тело прошло бы за один час с этой неизменной скоростью. Это не утверждение, что животное обязательно движется так целый час.']},
 {prompt:'Найди недостающие числа в двух таблицах, используя формулу пути s = v · t.',items:[],illustration:e=>twoTables(e,false),workedIllustration:e=>twoTables(e,true),
 work:['а)','60 : 3 = 20','9 · 40 = 360','75 : 3 = 25','Ответы: 20 км/ч, 360 м, 25 с.','б)','48 : 2 = 24','540 : 18 = 30','64 · 4 = 256','Ответы: 24 мин, 30 дм/с, 256 км.'],
 steps:['Чтобы найти путь, умножь скорость на время. Чтобы найти скорость, раздели путь на время. Чтобы найти время, раздели путь на скорость.','В каждой строке проверяй единицы: например, если скорость в дм/с и расстояние в дм, время получается в секундах.']},
 {prompt:'Плот плывёт со скоростью 2 км/ч. Нарисуй числовой луч в тетради и покажи продвижение плота.',items:[],illustration:e=>raft(e,false),workedIllustration:e=>raft(e,true),
 work:['2 · 1 = 2','2 · 3 = 6','2 · 5 = 10','2 · 7 = 14','Формула: s = 2 · t, где t — число часов, s — число километров.'],
 steps:['Один час — это один шаг на 2 км по лучу. За три часа будет три шага и так далее.']},
 {prompt:'Реши четыре задачи о движении.',items:['а) Космический корабль летит со скоростью 9 км/с. За сколько секунд он преодолеет 441 км?','б) Окунь плывёт со скоростью 80 м/мин. Сколько метров он проплывёт за 8 мин?','в) Подводная лодка прошла 228 км за 6 ч. Какова её скорость?','г) Улитка ползёт со скоростью 5 м/ч. Сколько часов ей нужно, чтобы преодолеть 35 м?'],
 work:['441 : 9 = 49','Ответ а): 49 с.','80 · 8 = 640','Ответ б): 640 м.','228 : 6 = 38','Ответ в): 38 км/ч.','35 : 5 = 7','Ответ г): 7 ч.'],
 steps:['Для а) и г) найди время, разделив путь на скорость. Для б) умножь скорость на время. Для в) раздели путь на время.']}
 ]};
