// Петерсон · учебник 3 класс · часть 3 · с. 52: таблица и схема перерисованы.
const models=[
 ['Расстояние (s)','Скорость (v)','Время (t)','s','v','t'],
 ['Стоимость (C)','Цена (a)','Количество товара (n)','C','a','n'],
 ['Работа (A)','Производительность (w)','Время (t)','A','w','t'],
 ['Площадь прямоугольника (S)','Длина (a)','Ширина (b)','S','a','b'],
 ['Объём бассейна (V)','Скорость наполнения (a)','Время наполнения (t)','V','a','t'],
 ['Число квартир в доме (K)','Квартир на одном этаже (k)','Число этажей (n)','K','k','n'],
 ['Число мест в театре (T)','Мест в одном ряду (t)','Число рядов (n)','T','t','n'],
 ['Масса всего варенья (M)','Масса варенья в банке (m)','Число банок (n)','M','m','n'],
 ['Расход ткани на все платья (P)','Расход ткани на одно платье (p)','Число платьев (n)','P','p','n']
];
const expr=([,,,out,left,right])=>out+' = '+left+' × '+right;
const cell='border:1px solid currentColor;padding:.32rem .42rem;text-align:center;line-height:1.28';
const table=(e,solved)=>e('div',{},
 e('div',{style:'overflow-x:auto;margin:.5rem 0'},
  e('table',{'aria-label':'Связи величин в девяти ситуациях',style:'border-collapse:collapse;min-width:30rem;width:100%'},
   e('tbody',{},...models.map((r,i)=>e('tr',{},
    e('th',{scope:'row',style:cell+';font-weight:750'},String(i+1)),
    ...r.slice(0,3).map(x=>e('td',{style:cell},x)),
    e('td',{style:cell+';white-space:nowrap;font-weight:650', 'aria-label':!i||solved?expr(r):'Формула пока не заполнена'},!i||solved?expr(r):'?')))))),
 solved?'':e('p',{style:'margin:.55rem 0 0'},'Чем похожи эти записи? Замени их одной формулой, подходящей во всех девяти случаях.'));
const scheme=(e)=>{
 const rows=[...models.slice(0,4).map(r=>r.slice(3)),['a','b','c']];
 const code=rows.map(([out,left,right],i)=>{
  const y=30+i*28+(i===4?8:0),c=i===4?'#a13450':'#254a4d';
  return '<text x="31" y="'+y+'">'+out+'</text><text x="59" y="'+y+'">=</text><text x="87" y="'+y+'">'+left+'</text><text x="115" y="'+y+'">×</text><text x="143" y="'+y+'">'+right+'</text>';
 }).join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="174" height="172" viewBox="0 0 174 172"><rect x="1" y="1" width="172" height="170" rx="18" fill="#eaf7ed"/><rect x="18" y="11" width="26" height="149" rx="9" fill="#fff"/><rect x="74" y="11" width="26" height="149" rx="9" fill="#fff"/><rect x="130" y="11" width="26" height="149" rx="9" fill="#fff"/><path d="M22 125h132" stroke="#90b6a1" stroke-width="1"/><g text-anchor="middle" fill="#234349" font-family="monospace" font-size="18" font-weight="700">'+code+'</g></svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Путь s = v × t, стоимость C = a × n, работа A = w × t, площадь S = a × b. Общая запись: a = b × c.',width:'174',height:'172',style:'display:block;max-width:100%;height:auto;margin:.55rem 0'});
};
export const part3Page52Artwork={};
export const part3Page52={title:'Формула произведения',lesson:24,first:1,
 rule:'Формулы пути, стоимости, работы и другие можно записать одинаково: a = b × c. Это формула произведения. Чтобы найти один из множителей, делим произведение на другой: b = a : c или c = a : b. Делитель должен быть отличен от нуля.',
 ruleAfter:1,ruleIllustration:scheme,
 tasks:[{prompt:'Рассмотри величины в каждой строке. Запиши, какой формулой они связаны.',
  illustration:e=>table(e,false),workedIllustration:e=>table(e,true),
  work:models.map(expr),
  steps:['Путь — это скорость, умноженная на время; стоимость — цена за единицу, умноженная на количество товара. Работа равна производительности, умноженной на время.','Для площади прямоугольника умножаем длину на ширину. Объём воды равен тому, сколько воды поступает за единицу времени, умноженному на время наполнения.','Умножаем количество квартир на этаже на число этажей, число мест в ряду на число рядов. Аналогично находим общую массу варенья и расход ткани на все платья.','Во всех строках слева результат, справа два множителя. Общая запись: a = b × c.']}]};
export const pagePart3_52=part3Page52;
