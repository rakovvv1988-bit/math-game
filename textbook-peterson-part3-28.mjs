// Peterson grade 3, 2022 page-linked edition, part 3, printed p.28.
// Target photo resolves rule position and the 5 r./piece x 40 pieces row.
const initial=[
 [['360 р.','60 р./кг','?'],['?','5 р./шт.','40 шт.'],['950 р.','?','5 м']],
 [['840 р.','?','4 шт.'],['56 р.','8 р./л','?'],['?','70 р./кг','5 кг']]
];
const solutions=[
 [['360 р.','60 р./кг','6 кг'],['200 р.','5 р./шт.','40 шт.'],['950 р.','190 р./м','5 м']],
 [['840 р.','210 р./шт.','4 шт.'],['56 р.','8 р./л','7 л'],['350 р.','70 р./кг','5 кг']]
];
const box='border:1px solid currentColor;padding:.32em .45em;text-align:center;white-space:nowrap;min-width:2ch;';
const frame='display:flex;flex-wrap:wrap;gap:.45em 1em;margin:.4em 0;align-items:flex-start;max-width:100%;overflow-x:auto;';
function prices(e,done){
 return e('div',{style:frame},...(done?solutions:initial).map((table,k)=>
  e('table',{'aria-label':'Таблица '+['а','б'][k]+': стоимость, цена, количество',style:'border-collapse:collapse;font-variant-numeric:tabular-nums;'},
   e('caption',{style:'text-align:left;margin-bottom:.2em;'},['а)','б)'][k]),
   e('thead',{},e('tr',{},...['C','a','n'].map(t=>e('th',{scope:'col',style:box},t)))),
   e('tbody',{},...table.map((row,i)=>e('tr',{},...row.map((v,j)=>e('td',{style:box+(initial[k][i][j]==='?'?'color:var(--notebook-ink,#356388);font-weight:bold;':'')},v))))))));
}
function bookTable(e,done){
 return e('div',{style:frame},
  e('table',{'aria-label':'Количество и стоимость книг',style:'border-collapse:collapse;font-variant-numeric:tabular-nums;'},
   e('thead',{},e('tr',{},...['n, шт.',2,4,6,'n'].map(t=>e('th',{scope:'col',style:box},String(t))))),
   e('tbody',{},e('tr',{},e('th',{scope:'row',style:box},'C, р.'),...(done?['90','180','270','45 · n']:['','','','']).map(t=>
    e('td',t?{style:box+'font-weight:600;'}:{style:box,'aria-label':'Пропуск'},t||' '))))),
  e('div',{style:'border:1px solid currentColor;border-radius:.4em;padding:.35em .6em;'},e('div',{},'a = 45 р./шт.'),e('div',{},done?'C = 45 · n':'C = …')));
}
function ruleArt(e){
 const data=[['C = a · n','Стоимость: цена единицы × количество.'],['a = C : n','Цена единицы: стоимость ÷ количество.'],['n = C : a','Количество: стоимость ÷ цена единицы.']];
 return e('div',{style:'display:flex;flex-wrap:wrap;gap:.55em;margin:.4em 0;'},...data.map(([formula,hint])=>
  e('div',{style:'min-width:10em;padding:.38em .6em;border:1px solid currentColor;border-radius:.4em;'},e('strong',{},formula),e('div',{},hint))));
}
const marketSvg='<svg xmlns="http://www.w3.org/2000/svg" width="370" height="132" viewBox="0 0 370 132">'+
 '<rect x="14" y="12" width="342" height="106" rx="26" fill="#fff5da"/><circle cx="72" cy="38" r="13" fill="#f3c45d"/>'+
 '<g stroke="#546672" stroke-width="2" stroke-linejoin="round"><path d="M167 52h130v56H167z" fill="#daaa75"/><path d="M158 50l17-26h116l17 26z" fill="#f3ca84"/><path d="M165 39h137m-112-15-6 26m37-26-2 26m33-26 4 26m20-26 10 26" fill="none" stroke="#bc8174"/><path d="M177 73h110v19H177z" fill="#efcf98"/>'+
 '<path d="M213 72q3-15 19-16 17 1 19 16z" fill="#9bbeb5"/><circle cx="231" cy="48" r="10" fill="#efb68d"/><path d="M222 46q1-12 11-11 7 0 9 10l-12-5-7 6z" fill="#bc8c5f"/>'+
 '<circle cx="117" cy="63" r="13" fill="#f2bc94"/><path d="M105 63q0-19 18-16 9 1 10 11l-12-6-15 10z" fill="#d49d64"/><path d="M102 91q4-18 17-17 13 0 20 17z" fill="#91bdd0"/><path d="M111 91l-4 17m19-17 5 17m-30 0h8m21 0h8" fill="none" stroke-linecap="round"/>'+
 '<path d="M92 75h26v12H92z" fill="#efaca0"/><ellipse cx="92" cy="81" rx="4" ry="6" fill="#ffcbbb"/><path d="M145 83h15l4 15h-23z" fill="#eaba83"/><path d="M147 83q0-8 9-8l2 8" fill="none"/>'+
 '<path d="M186 70v-11h8v11zm74 2v-15h8v15z" fill="#e6ab8f"/><circle cx="276" cy="68" r="5" fill="#d29177"/></g></svg>';
export const part3Page28Artwork={p3p28Market:{width:370,height:132,alt:'Покупатель у прилавка с рулоном ткани и другими товарами.',src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(marketSvg)}};
export const part3Page28={
 title:'Формула стоимости',lesson:13,first:1,art:{1:'p3p28Market'},
 ruleAfter:1,rule:'Обозначим стоимость покупки через C, цену одной единицы товара через a, количество через n. Тогда C = a · n. Цена может быть указана за штуку, метр, килограмм или литр. Чтобы найти неизвестную цену или количество, раздели стоимость на другой известный множитель.',
 ruleIllustration:ruleArt,tasks:[
 {prompt:'Составь выражения для стоимости, вычисли их там, где даны числа, и объясни, что общего у трёх задач.',
  items:['а) Ручка стоит 17 р. Сколько заплатят за 5 таких ручек?','б) Метр ткани стоит 120 р. Сколько стоят 3 м?','в) Литр сока стоит a р. Сколько стоят n литров?'],
  work:['17 · 5 = 85','120 · 3 = 360','a · n — стоимость n литров в рублях.','а) 85 р.; б) 360 р.; в) a · n р.'],
  steps:['В каждом примере есть цена единицы товара, число таких единиц и полная стоимость.','Чтобы найти стоимость, умножь цену на количество. В третьем примере оставь буквенное выражение: числовых значений a и n нет.']},
 {prompt:'Пользуясь формулой C = a · n, найди неизвестные величины в двух таблицах.',
  illustration:e=>prices(e,false),workedIllustration:e=>prices(e,true),
  work:['360 : 60 = 6','5 · 40 = 200','950 : 5 = 190','840 : 4 = 210','56 : 8 = 7','70 · 5 = 350',
   'а) 6 кг; 200 р.; 190 р./м.','б) 210 р./шт.; 7 л; 350 р.'],
  steps:['Если неизвестно количество, раздели стоимость на цену одной единицы. Если неизвестна цена, дели стоимость на количество.','Если неизвестна стоимость, умножь цену единицы на количество: во второй строке таблицы а пять рублей за штуку умножаем на сорок штук.']},
 {prompt:'Книга стоит 45 р. Найди стоимость двух, четырёх, шести и n таких книг. Заполни таблицу и запиши формулу зависимости стоимости C от числа книг n.',
  illustration:e=>bookTable(e,false),workedIllustration:e=>bookTable(e,true),
  work:['45 · 2 = 90','45 · 4 = 180','45 · 6 = 270','C = 45 · n.'],
  steps:['Цена одной книги неизменна. В каждой колонке умножь 45 рублей на число книг.','В общем случае подставь в формулу цены a = 45. Получится C = 45 · n.']}
 ]
};
export const pagePart3_28=part3Page28;
