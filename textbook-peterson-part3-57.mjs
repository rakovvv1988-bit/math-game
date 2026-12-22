const line='#426e77';
const art=(w,h,alt,content)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="#faf7ef"/>'+content+'</svg>'),alt,width:w,height:h});
const elephants=art(191,53,'Большие и маленькие слоны.','<path d="M22 39V24q0-12 17-12 13 0 17 10h10q7 2 7 11 0 8-7 8v-6h-5v7h-8v-8H35v8h-8v-7m49 4V28q0-9 13-9 10 0 13 7h8q5 1 5 7 0 6-5 7v-4h-4v7h-6v-8H87v8h-6v-6m41 2v-8q0-8 12-8 9 0 12 6h7q5 0 5 6 0 5-4 5v-4h-4v5h-5v-6h-10v6h-6v-5" fill="#b9d7d2" stroke="'+line+'" stroke-width="1.5"/>');
const faces=art(135,45,'Условные портреты людей и буква Я.','<circle cx="20" cy="21" r="10" fill="#edc595"/><circle cx="46" cy="22" r="10" fill="#edc595"/><circle cx="72" cy="21" r="10" fill="#efd4ab"/><path d="M11 17q8-11 17-1m9 2q8-11 17-1m9 0q8-11 17-1" stroke="#ad7159" stroke-width="3" fill="none"/><text x="109" y="35" text-anchor="middle" fill="#b65c51" font-family="system-ui" font-size="29" font-weight="750">Я</text>');
const relation=art(124,48,'Запись x меньше 10.','<text x="62" y="35" text-anchor="middle" fill="#b65c51" font-family="system-ui" font-size="28" font-weight="700">x &lt; 10</text>');
export const part3Page57Artwork={p3p57elephants:elephants,p3p57faces:faces,p3p57relation:relation};
export const part3Page57Key=[
 [['П','12 − 4 + 7',15],['О','9 + 3 − 6',6],['Ч','30 − 4 − 0',26],['Т','51 − 7 + 5',49],['И','82 − 42 + 3',43],['Г','56 − 50 + 8',14],['А','300 + 6',306],['К','300 + 60',360],['Ъ','300 + 600',900]],
 [['Ц','830 − 30',800],['Ы','830 − 800',30],['Р','954 − 4',950],['М','954 − 50',904],['Е','954 − 900',54],['Н','203 + 70',273],['Ь','592 + 8',600],['Й','358 + 6',364],['Д','462 − 5',457]],
 [['Ё','215 + 40',255],['Ж','215 + 400',615],['С','215 + 4',219],['Л','300 − 7',293],['В','498 + 8',506],['Я','241 + 116',357],['Б','678 − 235',443],['Ш','529 + 12',541],['У','453 − 16',437]]
];
export const part3Page57Rows=[
 [[26,43,219,293,6],[357],'—',[904,54,273,600,541,54]],
 ['elephants',[457,54,219,357,49,43],'.'],
 [[49,54,443,54],[293,54,14,360,6],[904,54,273,357]],
 ['faces',[273,306,364,49,43],'.'],
 [[273,6],[54,219,293,43],[443,437,360,506,54],'«',[357],'»'],
 [[15,950,43,360,306,615,54,541,600],[950,357,457,6,904]],
 ['relation',[506,219,49,306,49,600],','],
 [[357],[506,219,255],'—',[6,49,54,800],',',[43],[49,30],','],
 [[43],[443,306,443,437,541,360,306],',',[43],[904,306,49,600],'.']
];
const narr={elephants,faces,relation};
const key=Object.fromEntries(part3Page57Key.flat().map(([l,s,n])=>[n,l]));
const cell='border:1px solid #8da7a9;padding:.16rem .25rem;text-align:center;min-width:1.55rem;font-variant-numeric:tabular-nums';
const word=(e,nums,filled)=>e('table',{style:'border-collapse:collapse;line-height:1.2','aria-label':'Числа: '+nums.join(', ')},
 e('thead',{},e('tr',{},...nums.map(n=>e('th',{scope:'col',style:cell},String(n))))),
 e('tbody',{},e('tr',{},...nums.map(n=>e('td',{style:cell},filled?key[n]:' ')))));
const layout=(e,filled)=>e('div',{},
 e('div',{style:'display:flex;align-items:flex-start;gap:.45rem;flex-wrap:wrap'},...part3Page57Key.map((group,i)=>e('table',{style:'border-collapse:collapse;line-height:1.2','aria-label':'Буквы и примеры, группа '+(i+1)},
 e('tbody',{},...group.map(([l,s,n])=>e('tr',{},e('th',{scope:'row',style:cell},l),e('td',{style:cell},s+(filled?' = '+n:'')))))))),
 e('div',{style:'margin-top:.7rem;max-width:100%;overflow:auto'},...part3Page57Rows.map(row=>e('div',{style:'display:flex;align-items:center;gap:.28rem;flex-wrap:wrap;margin:.23rem 0'},
 ...row.flatMap(part=>Array.isArray(part)?[word(e,part,filled)]:narr[part]?(filled?[]:[e('img',{...narr[part],style:'max-width:100%;height:auto'})]):[e('span',{},part)])))));
export const part3Page57={title:'Решение задач',lesson:25,first:12,tasks:[
 {prompt:'* Вычисли значения выражений. Подставь буквы вместо чисел в клетках, прочитай загадку и найди отгадку.',items:[],illustration:e=>layout(e,false),workedIllustration:e=>layout(e,true),work:['Сложение и вычитание с одинаковым приоритетом выполняй слева направо. Для шифра под каждым числом запиши букву с таким же значением. Например, для Ч результат 26.'],steps:['Начало шифра: 26 → Ч, 43 → И, 219 → С, 293 → Л, 6 → О. Дальше читай по клеткам.','241 + 116 = 357.','678 − 235 = 443.','453 − 16 = 437.','В загадке спрятано число 7. Если рядом с «я» поставить слово «семь», получится «семья», поэтому отгадка — 7 и игра слов «семь я».']}
 ]};

