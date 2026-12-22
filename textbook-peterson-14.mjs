// Original drawings and concise independent walkthroughs; artefacts are never exported scans.
const palette={green:'#58ae53',yellow:'#f5ca45',pink:'#dc4c94',blue:'#49aada'};
const words={gs:'зелёный квадрат',gt:'зелёный треугольник',pt:'розовый треугольник',ys:'жёлтый квадрат',yt:'жёлтый треугольник',yc:'жёлтый круг',ps:'розовая звезда',bs:'голубой квадрат',bc:'голубой круг'};
const glyph={gs:['square','green'],gt:['triangle','green'],pt:['triangle','pink'],ys:['square','yellow'],yt:['triangle','yellow'],yc:['circle','yellow'],ps:['star','pink'],bs:['square','blue'],bc:['circle','blue']};
const shapes={circle:'<circle r="9"/>',triangle:'<path d="M0 -10 L10 8 H-10 Z"/>',square:'<rect x="-9" y="-9" width="18" height="18" rx="1"/>',star:'<path d="M0 -11 L3 -3 L11 -3 L5 2 L7 10 L0 5 L-7 10 L-5 2 L-11 -3 L-3 -3 Z"/>'};
function mark(k,x,y){const g=glyph[k];return g?'<g transform="translate('+x+' '+y+')" fill="'+palette[g[1]]+'" stroke="#253448" stroke-width="1.5">'+shapes[g[0]]+'</g>':'<text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" fill="#26354a" font-family="system-ui,sans-serif" font-size="21">'+k+'</text>';}
const input=(name,groups)=>({name,inside:groups[0],outside:groups[1]});
const diagrams={
 rule:input('B',[['2','m','gs'],['a','pt']]),
 task:input('A',[['8','b','ps'],['4','e','yc']]),
 worked:input('C',[['gt','10','ps'],['ys','d','5']])
};
const label=k=>words[k]||k;
export function diagram14(e,key){const d=diagrams[key];if(!d)return null;
 const ixs=[[128,59],[177,57],[152,84]],oxs=[[44,43],[270,76],[58,90]];
 const note='Диаграмма '+d.name+'. Внутри: '+d.inside.map(label).join(', ')+'. Снаружи: '+d.outside.map(label).join(', ')+'.';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="320" height="120" viewBox="0 0 320 120"><rect x="1" y="1" width="318" height="118" rx="16" fill="#faf7ec"/><ellipse cx="153" cy="68" rx="66" ry="38" fill="#edf3e6" stroke="#326452" stroke-width="2.6"/><text x="202" y="29" font-size="18" font-family="system-ui,sans-serif" fill="#23513d">'+d.name+'</text>'+d.inside.map((k,i)=>mark(k,...ixs[i])).join('')+d.outside.map((k,i)=>mark(k,...oxs[i])).join('')+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:note,width:'320',height:'120',style:'display:block;width:min(100%,320px);height:auto;margin:0.65em auto;'});
}
export const page14={
 title:'Диаграммы множеств: знаки ∈ и ∉', lesson:5,first:1,ruleAfter:1,
 variantNote:'На листе использован вариант печатного фрагмента с цветными фигурами. Если твой рисунок другой, сравни и форму, и цвет: особенно в №4.',
 rule:'Диаграмма Эйлера–Венна помогает увидеть, кто входит в множество. Замкни линию: элементы множества размести внутри, остальные показанные предметы оставь снаружи. Так, 2 ∈ B читается «два принадлежит B», а a ∉ B означает «буква a не принадлежит B».',
 tasks:[
 {prompt:'Назови все элементы B = {2; m; зелёный квадрат}. Дополни две фразы словами «принадлежит» или «не принадлежит».',items:['Число 2 … множеству B.','Буква a … множеству B.'],work:['Элементы B: число 2, буква m и зелёный квадрат.','Число 2 принадлежит множеству B.','Буква a не принадлежит множеству B.'],steps:['Прочитай список в скобках до конца: 2 есть, а буквы a там нет.']},
 {prompt:'Рассмотри границу A на рисунке. Вставь ∈ или ∉ вместо точек для каждого из шести элементов.',items:['b … A','8 … A','e … A','4 … A','жёлтый круг … A','розовая звезда … A'],work:['b ∈ A; 8 ∈ A.','e ∉ A; 4 ∉ A.','Жёлтый круг ∉ A, розовая звезда ∈ A.'],steps:['Если знак или фигура внутри линии, выбери ∈. Например, звезда внутри.','Если снаружи, выбери ∉. Жёлтый круг не входит в A, хотя тоже нарисован на листе.']},
 {prompt:'Начерти замкнутую линию для множества C. Расставь шесть элементов по условиям.',items:['Зелёный треугольник ∈ C','Жёлтый квадрат ∉ C','d ∉ C','10 ∈ C','Розовая звезда ∈ C','5 ∉ C'],work:['Внутрь C: зелёный треугольник, 10 и розовая звезда.','Снаружи: жёлтый квадрат, d и 5.'],steps:['Сначала помести три элемента со знаком ∈ внутрь. Для трёх оставшихся выбери место за линией.','Точная форма линии и порядок элементов не важны. Не ставь элемент на саму границу.']},
 {prompt:'M = {a; b; жёлтый треугольник; c; голубой квадрат}. Сравни каждый элемент ниже со списком, допиши знак и прочитай свою запись вслух. Здесь цвет фигуры важен.',items:['a … M','розовая звезда … M','голубой круг … M','зелёный треугольник … M','c … M','3 … M'],work:['a ∈ M: буква a принадлежит M.','Розовая звезда ∉ M: такой фигуры нет.','Голубой круг ∉ M: в списке голубой квадрат, а не круг.','Зелёный треугольник ∉ M: в списке треугольник жёлтый.','c ∈ M: буква c принадлежит M.','3 ∉ M: число 3 не принадлежит M.'],steps:['Совпасть должны и форма, и цвет. Две фигуры одного цвета могут быть разными элементами.','Для букв и чисел проверь, есть ли именно такой знак среди элементов M.']}
 ]};
function figstrip(e,keys){return e('div',{style:'display:flex;flex-wrap:wrap;gap:.45rem;align-items:center'},...keys.map(k=>{
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30">'+mark(k,15,15)+'</svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:label(k),width:'30',height:'30',style:'border-radius:8px;background:#faf7ec;'});
}));}
page14.ruleIllustration=e=>diagram14(e,'rule');
page14.tasks[0].illustration=e=>figstrip(e,['2','m','gs']);
page14.tasks[1].illustration=e=>diagram14(e,'task');
page14.tasks[2].illustration=e=>figstrip(e,['gt','ys','d','10','ps','5']);
page14.tasks[2].workedIllustration=e=>diagram14(e,'worked');
page14.tasks[3].illustration=e=>figstrip(e,['a','b','yt','c','bs']);
