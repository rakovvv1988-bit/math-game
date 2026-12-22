// Textbook part 2 p18. Literate exercise rewritten; arithmetic data verified from full page photographs.
// The original complete word grids remain in the publisher's authorized preview.
const preview='https://files.lbz.ru/authors/matematika/6/peterson-mat-3-2-s3-22.pdf#page=16';
const entries=[
 ['Ф','48 − 38',['48 − 38 = 10']],
 ['А','54 + 9',['54 + 9 = 63']],
 ['Л','70 − 14',['70 − 14 = 56']],
 ['Т','24 + 36',['24 + 36 = 60']],
 ['Е','27 + 18',['27 + 18 = 45']],
 ['Р','28 : 4 × 30',['28 : 4 = 7','7 × 30 = 210']],
 ['У','450 : 5 × 2',['450 : 5 = 90','90 × 2 = 180']],
 ['М','81 : 9 × 80',['81 : 9 = 9','9 × 80 = 720']],
 ['П','400 × 2 : 100',['400 × 2 = 800','800 : 100 = 8']],
 ['О','140 : 70 × 10',['140 : 70 = 2','2 × 10 = 20']],
 ['К','15 × 4 : 10',['15 × 4 = 60','60 : 10 = 6']],
 ['Ч','560 : 7 × 4',['560 : 7 = 80','80 × 4 = 320']],
 ['И','50 × 60 : 100',['50 × 60 = 3 000','3 000 : 100 = 30']],
 ['Б','45 : (13 − 4)',['13 − 4 = 9','45 : 9 = 5']],
 ['С','8 × 8 − 6 × 7',['8 × 8 = 64','6 × 7 = 42','64 − 42 = 22']]
];
const sampleCodes=[[210,45,6,22],[6,63,210,63],[5,63,720,5,63,210,63]];
const labels=['а','б','в'];
const svg=(w,h,alt,parts)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="14" fill="#faf7ef"/>'+parts+'</svg>'),alt,width:w,height:h});
const txt=(x,y,n,z=16,ink='#263951')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+ink+'" font-family="system-ui,sans-serif" font-size="'+z+'">'+n+'</text>';
const shift=(x,y,body)=>'<g transform="translate('+x+' '+y+')">'+body+'</g>';
const codesArt=svg(295,170,'Три примера кодовых групп. '+sampleCodes.map((c,i)=>labels[i]+': '+c.join(', ')).join('; ')+'. Под числами строки для букв.',
 sampleCodes.map((c,i)=>shift(22,12+i*52,txt(6,23,labels[i]+')',15)+c.map((n,j)=>{
 const x=24+j*32;
 return '<rect x="'+x+'" y="0" width="32" height="36" fill="#fffdf3" stroke="#79918e"/><path d="M'+x+' 16h32" stroke="#79918e"/>'+txt(x+16,12,n,11);
 }).join(''))).join(''));
const matches=(wide,high)=>{
 const pitch=20, pieces=[];
 for(const y of [0,high*pitch])for(let i=0;i<wide;i++)pieces.push([i*pitch+2,y,0]);
 for(const x of [0,wide*pitch])for(let j=0;j<high;j++)pieces.push([x,j*pitch+2,90]);
 const draft=pieces.map(([x,y,ang])=>shift(x,y,'<g transform="rotate('+ang+')"><path d="M0 0h16" stroke="#ba8f54" stroke-width="3" stroke-linecap="round"/><circle cx="16" r="2.4" fill="#935b5d"/></g>')).join('');
 return shift(-wide*pitch/2,0,draft);
};
const allRects=svg(515,135,'Три рамки из спичек: одна на шесть, две на пять и три на четыре спички. В каждой рамке 14 спичек.',
 [[6,1],[5,2],[4,3]].map(([wide,high],i)=>{const x=[89,260,425][i];return shift(x,42,matches(wide,high))+txt(x,22,high+' × '+wide,16);}).join(''));
export const part2Page18Artwork={p2p18codeSamples:codesArt};
export const part2Page18SolutionArtwork={14:allRects};
export const part2Page18={title:'Решение задач',lesson:7,first:13,tasks:[
{prompt:'Литературная викторина «Волшебные слова». Вычисли значения примеров: число станет кодом буквы. Затем расшифруй три реплики и вспомни, кто их произносил.',items:entries.map(([c,x])=>c+' — '+x),
 illustration:e=>e('figure',{class:'textbook-code-preview'},e('img',{...codesArt,style:'display:block;max-width:100%;height:auto'}),e('figcaption',{},'На рисунке — первая группа каждой реплики. Остальные группы — ',e('a',{href:preview,target:'_blank',rel:'noopener noreferrer'},'на странице 18 в издательском просмотре'),'.')),
 work:[...entries.flatMap(([c,,lines])=>['Буква '+c+':',...lines]),
 'а) Первая группа: Р, Е, К, С. В учебной викторине реплика связана с Буратино.',
 'б) Первая группа: К, А, Р, А. Реплику говорит Мойдодыр из сказки Корнея Чуковского.',
 'в) В начале группы 5, 63, 720 соответствуют буквам Б, А, М. Реплику говорит Бастинда из «Волшебника Изумрудного города» Александра Волкова.'],
 steps:['Составь таблицу «число — буква». Например, 28 : 4 × 30 = 210, значит, в клетке 210 надо записать Р.','В выражениях сначала считай то, что в скобках. Если идут умножение и деление, считай слева направо.']
},
{prompt:'Составь из всех 14 спичек разные прямоугольники. Найди периметр и площадь каждого, если спичка имеет длину 5 см. Сравни результаты.',items:[],
 work:['На одну длинную и одну короткую стороны вместе нужно 7 спичек. Разные пары: 1 и 6, 2 и 5, 3 и 4.','14 × 5 = 70','Периметр каждой рамки: 70 см.','Стороны 5 и 30 см:','5 × 30 = 150','Площадь 150 см².','Стороны 10 и 25 см:','10 × 25 = 250','Площадь 250 см².','Стороны 15 и 20 см:','15 × 20 = 300','Площадь 300 см².','Ответ: три прямоугольника. Периметры равны, площади разные.'],
 steps:['Не считай повёрнутую рамку новой: 1 × 6 и 6 × 1 — один прямоугольник.','Из трёх вариантов больше всего площадь у рамки 15 × 20 см: у неё длина и ширина ближе всего друг к другу.']
}
]};
export const pagePart2_18=part2Page18;
