// Peterson grade 3, 2022 page-linked edition, part 2, printed p. 81.
// Full target photo corroborated by the independent source. The target locator's
// p.81 HTML erroneously reproduces the statements actually found on p.82.
function svg(w,h,body,alt){
 const text='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
 return {src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(text),alt,width:w,height:h};
}
function weights(x,w,h,kg){
 return '<path d="M'+(x+2)+' '+(74-h)+'h'+(w-4)+'l2 '+(h-1)+'h-'+w+'z" fill="#89adbd" stroke="#354d5d" stroke-width="2"/>'+
  '<path d="M'+(x+w*.31)+' '+(74-h)+'v-5h'+(w*.38)+'v5" fill="#b9c9cc" stroke="#354d5d" stroke-width="2"/>'+
  '<text x="'+(x+w/2)+'" y="69" fill="#213a48" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12">'+kg+'</text>';
}
const balance=svg(370,132,
 '<rect x="12" y="10" width="346" height="111" rx="26" fill="#edf7f4"/><g stroke="#354d5d" stroke-width="2" stroke-linejoin="round"><path d="M65 98h240v13H65z" fill="#edc681"/>'+
 '<path d="M158 99q2-18 25-18 23 0 25 18z" fill="#edc681"/><path d="M94 91h186m-186 0V79m186 12V79m-98 13v-9" fill="none" stroke-width="4"/>'+
 '<path d="M46 74h108l-12 9H58zm172 0h105l-10 9h-85z" fill="#8ec3cf"/>'+
 '<path d="M67 71q-20-4-10-19 7-8 9 2-1 5 1 7l12 4" fill="none" stroke="#d88a55" stroke-width="4" stroke-linecap="round"/>'+
 '<path d="M71 72q-1-18 7-23-1-7 2-15l8 6q6-2 12 0l6-6q4 7 3 16 6 6 3 22z" fill="#f3a978"/>'+
 '<path d="M87 49h1m13 0h1m-13 6 3 2 3-2" fill="none" stroke-linecap="round"/></g>'+
 '<text x="94" y="69" fill="#213a48" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-style="italic">x</text>'+
 weights(119,17,18,'2')+weights(238,26,34,'5')+weights(275,21,25,'3'),
 'Равновесие: слева кот массой x и гиря 2 кг, справа гири 5 кг и 3 кг.');
const pencilDiagram=svg(480,134,
 '<rect x="6" y="6" width="468" height="122" rx="17" fill="#fff6e3"/><g stroke="#3b5567" stroke-width="2"><path d="M33 53q0-15 14-15h274q14 0 14 15M33 73h302m-302-4v8m105-8v8m197-8v8" fill="none"/>'+
 [[370,19,'#ec9aa7'],[398,28,'#9ccda8'],[424,40,'#edc576']].map(([x,y,c])=>'<g transform="translate('+x+' '+y+') rotate(25)"><path d="M0 5h14v67L7 83 0 72z" fill="'+c+'"/><path d="m0 72 7 11 7-11z" fill="#f7dfb3"/><path d="m5 79 2 4 2-4" fill="none"/></g>').join('')+
 '</g><g font-family="system-ui,sans-serif" font-size="14" text-anchor="middle" fill="#364b57"><text x="184" y="29">10 · 21</text><text x="85" y="65">взяли</text><text x="235" y="65">осталось</text><text x="85" y="99">7</text><text x="235" y="99">y</text></g>',
 'Карандашная задача: весь запас 10 × 21; одну часть, 7 карандашей, взяли; другая часть y осталась.');
function ruleArt(e){
 const steps=['Вычисли числовое выражение.','Установи, какой компонент действия неизвестен.','Вспомни и примени правило для этого компонента.','Выполни вычисления.','Если нужна проверка, подставь ответ в исходное уравнение.','Запиши ответ.'];
 return e('div',{},
  e('strong',{},'Пример с карандашами'),
  e('p',{},'У класса 21 коробка по 10 карандашей, из них взяли 7. Сколько карандашей осталось?'),
  e('img',{src:pencilDiagram.src,alt:pencilDiagram.alt,width:pencilDiagram.width,height:pencilDiagram.height,loading:'lazy',style:'display:block;max-width:100%;height:auto'}),
  e('p',{},'Пусть осталось y карандашей. Вместе с семью взятыми это и есть первоначальный запас.'),
  e('p',{},'7 + y = 10 · 21 → 7 + y = 210 → y = 210 − 7 → y = 203.'),
  e('p',{},'Осталось 203 карандаша.'),
  e('strong',{},'Порядок решения'),
  e('ol',{},...steps.map(t=>e('li',{},t))));
}
export const part2Page81Artwork={p2p81Balance:balance};
export const part2Page81={
 title:'Упрощение записи уравнений',lesson:35,first:1,
 ruleAfter:1,rule:'Если в уравнении есть числовое выражение без неизвестной, вычисли его и запиши вместо выражения одно число. Так новое уравнение можно привести к уже знакомому виду. Затем найди неизвестный компонент по правилу.',
 ruleIllustration:ruleArt,art:{1:'p2p81Balance'},tasks:[
 {prompt:'Объясни по весам, откуда взялось уравнение. Что в нём нового, как его решить и какой вывод можно сделать?',
  items:['x + 2 = 5 + 3'],
  work:['5 + 3 = 8','x + 2 = 8','8 − 2 = 6','x = 6','Проверка: 6 + 2 = 5 + 3, обе стороны равны 8.','Масса кота — 6 кг.'],
  steps:['Весы в равновесии: у кота на чаше гиря 2 кг, напротив стоят гири 5 кг и 3 кг.','Справа не одно число, а сумма двух известных чисел. Вычисли её и замени на 8.','Чтобы найти неизвестное слагаемое, вычти 2 из суммы 8.']},
 {prompt:'Реши шесть уравнений и объясни, что находишь после упрощения правой части.',
  items:['а) m − 49 = 34 + 7','б) a + 23 = 5 · 8','в) x : 7 = 18 : 3','г) 4 · n = 9 + 15','д) 36 − b = 70 − 62','е) 56 : a = 2 · 4'],
  work:[
   'а) m − 49 = 41','34 + 7 = 41','41 + 49 = 90','m = 90','90 − 49 = 41',
   'б) a + 23 = 40','5 · 8 = 40','40 − 23 = 17','a = 17','17 + 23 = 40',
   'в) x : 7 = 6','18 : 3 = 6','6 · 7 = 42','x = 42','42 : 7 = 6',
   'г) 4 · n = 24','9 + 15 = 24','24 : 4 = 6','n = 6','4 · 6 = 24',
   'д) 36 − b = 8','70 − 62 = 8','36 − 8 = 28','b = 28','36 − 28 = 8',
   'е) 56 : a = 8','2 · 4 = 8','56 : 8 = 7','a = 7','56 : 7 = 8'
  ],
  steps:['а) Уменьшаемое: сложи разность и вычитаемое.','б) Слагаемое: вычти известное слагаемое из суммы.','в) Делимое: умножь частное на делитель.','г) Множитель: раздели произведение на известный множитель.','д) Вычитаемое: вычти разность из уменьшаемого.','е) Делитель: раздели делимое на частное.']}
 ]
};
export const pagePart2_81=part2Page81;
