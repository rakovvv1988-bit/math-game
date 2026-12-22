const natureSymbols = [
  { icon: 'flowers', name: 'Растения', alt: 'цветок' },
  { icon: 'fungus', name: 'Грибы', alt: 'гриб' },
  { icon: 'hare', name: 'Животные', alt: 'заяц' },
  { icon: 'bacteria', name: 'Бактерии', alt: 'мельчайшие палочки под увеличением' }
];
const shapes = {
  flowers:'<path d="M37 50V26M37 45Q24 46 21 37Q30 34 37 40M38 42Q48 33 55 38Q50 46 38 47" fill="none" stroke="#367b4c" stroke-width="3"/><g fill="#e27794"><circle cx="37" cy="17" r="7"/><circle cx="45" cy="24" r="7"/><circle cx="40" cy="32" r="7"/><circle cx="31" cy="30" r="7"/><circle cx="29" cy="21" r="7"/></g><circle cx="37" cy="25" r="5" fill="#ffe27a"/>',
  fungus:'<path d="M31 34h12l3 15q1 7-9 7t-9-7z" fill="#f3deb7" stroke="#956948" stroke-width="2"/><path d="M12 34Q14 15 37 15Q61 15 62 34Q38 44 12 34" fill="#ba6d43" stroke="#80452f" stroke-width="2"/><path d="M17 35Q38 30 58 35" fill="none" stroke="#f8d8a6" stroke-width="2"/>',
  hare:'<ellipse cx="34" cy="44" rx="22" ry="12" fill="#9e8d7f"/><path d="M40 29Q31 6 38 5Q43 4 47 27M49 28Q49 4 56 6Q60 8 55 30" fill="#9e8d7f" stroke="#78675e" stroke-width="2"/><ellipse cx="52" cy="34" rx="12" ry="10" fill="#bba99b"/><circle cx="56" cy="32" r="2" fill="#29231d"/><circle cx="12" cy="41" r="6" fill="#dfd0c0"/>',
  bacteria:'<circle cx="37" cy="34" r="24" fill="#e2f5ee" stroke="#3b7c77" stroke-width="2"/><g fill="none" stroke="#397e72" stroke-width="5" stroke-linecap="round"><path d="m23 30 6-7m8 16 6-8m3-9 6 5m-29 17 6 3m19 0 3-6"/></g><path d="m53 52 12 10" stroke="#3b6176" stroke-width="6" stroke-linecap="round"/>'
};
function icon(e, key, alt) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="74" height="66" viewBox="0 0 74 66" aria-hidden="true">' + shapes[key] + '</svg>';
  return e('img', {src:'data:image/svg+xml,'+encodeURIComponent(svg), alt, width:'74', height:'66'});
}
function kingdoms(e, solved) {
  return e('figure', {style:'margin:0;max-width:620px'},
    e('figcaption', {style:'margin:0 0 0.65rem;font-weight:650;text-align:center'}, 'Царства живой природы'),
    e('div', {style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:0.6rem'},
      ...natureSymbols.map(({icon:key, name, alt}) => e('div', {style:'display:grid;justify-items:center;gap:0.2rem;padding:0.3rem 0.25rem 0.5rem;border:1px solid currentColor;border-radius:0.65rem'},
        icon(e,key,alt),
        e('span', {style:'min-width:5.25rem;min-height:1.55rem;text-align:center;border-bottom:1px solid currentColor', 'aria-label':solved?name:'Место для ответа'}, solved?name:'')
      ))
    )
  );
}
export const worldWorkbook2025Part1Page03 = {
  subject:'world', kind:'workbook', year:2025, editionYear:2025, part:1, page:3,
  title:'Природа', lesson:1, lessonLabel:'§ 1. Природа', section:'Как устроен мир', first:1,
  tasks:[
    { number:1, prompt:'Расскажи, что для тебя значит природа и что тебе в ней особенно нравится. Запиши свою мысль.',items:[],
      work:['Для меня природа — это лес, река и всё живое вокруг. Больше всего мне нравится слушать птиц у реки.'],
      steps:['Это личный ответ: назови то, что ты замечаешь вокруг, и расскажи, что тебе самому в этом нравится.']},
    { number:2, prompt:'Рассмотри четыре условных рисунка. По ним подпиши царства живой природы в схеме.',items:[],
      illustration:e=>kingdoms(e,false),workedIllustration:e=>kingdoms(e,true),
      work:['Цветы → растения; гриб → грибы; заяц → животные; мельчайшие организмы на последнем рисунке → бактерии.'],
      steps:['Цветы, гриб и зайца можно узнать по внешнему виду. Последний рисунок показывает бактерии под увеличением.']},
    { number:3, prompt:'По атласу «От земли до неба» запиши не меньше трёх примеров для каждой группы.',items:['а) Растения.','б) Животные.','в) Грибы.'],
      work:['а) Берёза, одуванчик, сосна.','б) Белка, воробей, бабочка-крапивница.','в) Белый гриб, подберёзовик, сыроежка.'],
      steps:['Подойдёт любой верный набор: проверь, что в каждой строке не менее трёх разных представителей.']}
  ]
};
