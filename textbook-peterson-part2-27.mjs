// Textbook part 2 p27, not workbook p27. Factual arithmetic and selection order checked against the 2022-labelled source image.
// The four story excerpts are represented by short original summaries, not copied dialogue.
const left=[
 ['А','(40 − 27) × 4','Мишутка рассказывает невероятную историю о том, как на него во время купания напала акула.','shark',['40 − 27 = 13','13 × 4 = 52']],
 ['Б','160 − (94 + 46) : 2','Девочка читает по букварю и при чтении ставит «ты» вместо «я» в словах.','primer',['94 + 46 = 140','140 : 2 = 70','160 − 70 = 90']],
 ['В','(650 − 400) : 5','Ребята спорят, как произносить слово «шишки». Рассказчик уверен, что его вариант правильный, но тоже ошибается.','cone',['650 − 400 = 250','250 : 5 = 50']],
 ['Г','50 : 2 + 7 × 9','Школьники остались в классе вместо физкультуры, а потом сами захотели прыгать через парты.','desk',['50 : 2 = 25','7 × 9 = 63','25 + 63 = 88']]
];
const right=[
 [1,'18 + 27 : 3 × 8','Л. Пантелеев',['27 : 3 = 9','9 × 8 = 72','18 + 72 = 90']],
 [2,'36 : 2 + 34','Н. Носов',['36 : 2 = 18','18 + 34 = 52']],
 [3,'22 × (120 : 30)','В. Голявкин',['120 : 30 = 4','22 × 4 = 88']],
 [4,'80 : 16 × 10','В. Драгунский',['80 : 16 = 5','5 × 10 = 50']]
];
const icon=(alt,body)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="72" height="55" viewBox="0 0 72 55"><rect width="72" height="55" rx="11" fill="#eaf0ee"/>'+body+'</svg>'),alt,width:72,height:55});
export const part2Page27Artwork={
 p2p27_shark:icon('Акула в море','<path d="M7 39q6-5 12 0t12 0t12 0t12 0t10 0M6 45q6-5 12 0t12 0t12 0t12 0t10 0" fill="none" stroke="#6597b2" stroke-width="2.4" stroke-linecap="round"/><path d="M19 35q14-5 21-22q10 7 11 22Z" fill="#6c8ca4" stroke="#466a83" stroke-width="2"/>'),
 p2p27_primer:icon('Открытая книга','<path d="M9 38V14q14-5 27 4q13-9 27-4v24q-15-5-27 4q-12-9-27-4Z" fill="#ffefc9" stroke="#92745e" stroke-width="2"/><path d="M36 19v20m-21-19 13 3m-13 3 13 3m17-6 13-3m-13 9 13-3" stroke="#92745e" stroke-width="1.5" stroke-linecap="round" fill="none"/>'),
 p2p27_cone:icon('Шишка и веточка','<path d="M11 21q16-10 33-10m-15 2-7-8m3 11-11 0m18-4 4-6m-2 7 12 3" fill="none" stroke="#50856b" stroke-width="2.5" stroke-linecap="round"/><path d="M35 21q9-7 18 2q6 8-7 21q-12-8-11-23Z" fill="#c19d6b" stroke="#8a6c58" stroke-width="2"/><path d="m38 24 6 4 7-4m-12 5 7 4 7-4m-12 6 5 3 5-3" fill="none" stroke="#8a6c58" stroke-width="1.3"/>'),
 p2p27_desk:icon('Две школьные парты','<path d="M9 21h22l-2 7H8Zm29 0h24l-2 7H37Z" fill="#e6c390" stroke="#8b6f58" stroke-width="2"/><path d="M11 28v13m16-13v13m13-13v13m18-13v13M28 12q8-10 17 0m-4-1 5 2 0-5" fill="none" stroke="#6b7b82" stroke-width="2" stroke-linecap="round"/>')
};
const pictures=(e)=>e('div',{class:'textbook-literary-cards',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:12px;align-items:start'},
 e('section',{style:'display:grid;gap:8px','aria-label':'Примеры с сюжетами'},
  ...left.map(([letter,expr,plot,pic])=>e('article',{style:'border:1px solid currentColor;border-radius:12px;padding:10px;display:grid;gap:4px'},e('div',{style:'display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap'},e('strong',{},letter+'. '+expr),e('img',{...part2Page27Artwork['p2p27_'+pic],style:'display:block;max-width:100%;height:auto'})),e('p',{style:'margin:0'},plot)))),
 e('section',{style:'display:grid;gap:8px','aria-label':'Примеры с авторами'},
  ...right.map(([number,expr,author])=>e('article',{style:'border:1px solid currentColor;border-radius:12px;padding:10px;display:grid;gap:4px'},e('strong',{},number+'. '+expr),e('p',{style:'margin:0'},author)))));
export const part2Page27={title:'Деление круглых чисел углом',lesson:11,first:11,tasks:[
{prompt:'Литературная викторина «С улыбкой». Найди пары примеров с одинаковым значением. Так ты узнаешь автора каждого эпизода; затем назови произведение.',items:[],illustration:pictures,
 work:[...left.flatMap(([l,,,,arith])=>[l+':',...arith]),...right.flatMap(([r,,,arith])=>[r+':',...arith]),
 'А ↔ 2 (52): Николай Носов, «Фантазёры».',
 'Б ↔ 1 (90): Леонид Пантелеев, «Буква „ты“».',
 'В ↔ 4 (50): Виктор Драгунский, «Заколдованная буква».',
 'Г ↔ 3 (88): Виктор Голявкин, «Больные».'],
 steps:['Сначала вычисли действия в скобках, затем умножение и деление, после них сложение и вычитание.','Сопоставляй карточки по значению выражения, а не по тому, на какой строке они стоят. Например, у А и 2 получается 52.']
}
]};
export const pagePart2_27=part2Page27;
