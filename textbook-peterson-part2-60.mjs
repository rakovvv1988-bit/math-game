const ink='#29425b',blue='#36738a',warm='#a05e44';
const text=(x,y,n,s=15,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-family="system-ui,sans-serif" font-size="'+s+'">'+n+'</text>';
const svg=(w,h,alt,content)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="#faf7ef"/>'+content+'</svg>'),alt,width:w,height:h});
const shift=(x,y,s)=>'<g transform="translate('+x+' '+y+')">'+s+'</g>';
const polar=(t,r)=>[Math.sin(t*Math.PI/180)*r,-Math.cos(t*Math.PI/180)*r];
const oneLine=(a,b,c,width)=>'<path d="M'+a.join(' ')+'L'+b.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+width+'" stroke-linecap="round"/>';
const timePositions=(h,m)=>[(h%12)*30+m/2,m*6];
const dial=(h,m)=>{
 const [hr,min]=timePositions(h,m);
 const ticks=Array.from({length:60},(_,i)=>oneLine(polar(i*6,56),polar(i*6,i%5===0?48:53),blue,i%5===0?1.8:1));
 const numerals=Array.from({length:12},(_,i)=>{const [x,y]=polar(i*30,39); return text(x,y+4,i||12,12);});
 return '<circle r="60" fill="#fffdf7" stroke="'+blue+'" stroke-width="2"/>'+ticks.join('')+numerals.join('')+
 oneLine([0,0],polar(hr,28),warm,3.8)+oneLine([0,0],polar(min,45),blue,2.4)+'<circle r="3" fill="'+ink+'"/>';
};
const sunClock=svg(386,127,'Упрощённая схема египетских солнечных часов: Солнце освещает выступ, от него падает тень на длинную планку с зарубками.',
 '<circle cx="69" cy="33" r="13" fill="#f3c45f"/><path d="M69 12V6m0 54v-6m-20-21h-7m54 0h-7m-34-14-6-6m34 34 6 6m-6-34 6-6m-34 34-6 6" stroke="#cf9142" stroke-width="2" stroke-linecap="round"/>'+
 '<path d="M88 93l84-45 147 24-63 39Z" fill="#f5d992" stroke="#a97a45" stroke-width="1.7"/><path d="M145 84l25-36 19 41Z" fill="#daaa63" stroke="#a87943" stroke-width="1.4"/><path d="M170 48l19 41 93 9Z" fill="#796f76" fill-opacity=".29"/>'+
 [0,1,2,3,4,5].map(i=>'<path d="M'+(188+i*17)+' '+(75+i*3)+'l-12 9" stroke="#a87943" stroke-width="1.25"/>').join('')+text(309,49,'зарубки',14)+text(280,119,'тень',13)
);
const model=svg(390,151,'На циферблате 12 больших отметок и минутные деления. Короткая часовая стрелка показывает 2 часа; длинная минутная стоит на 12.',
 shift(79,75,dial(2,0))+text(252,53,'12 больших делений',15,blue)+text(252,81,'между ними 5 минут',15,blue)+text(252,109,'1 круг минутной = 60 мин',14));
const times=[[4,15],[9,48],[15,55],[22,10]];
const clockAnswers=svg(351,306,'Четыре циферблата показывают 4:15, 9:48, 15:55 и 22:10. Часовая стрелка в зависимости от минут смещается между часовыми отметками.',times.map(([h,m],i)=>{
 const x=88+i%2*174,y=68+Math.floor(i/2)*148;
 return shift(x,y,dial(h,m))+text(x,y+77,h+':'+String(m).padStart(2,'0'),14);
}).join(''));
export const part2Page60Artwork={p2p60sun:sunClock,p2p60dial:model};
export const part2Page60={title:'Часы',lesson:25,first:1,preludeReading:[
 {title:'Из истории часов',paragraphs:[
 'Солнечные часы показывали время по тени и работали только днём. На одной из египетских моделей тень от выступа двигалась по планке с зарубками. Около полудня планку разворачивали, чтобы тень снова попадала на шкалу. Так отмеряли шесть дневных часов до полудня и ещё шесть после.',
 'Позже время стали измерять водой, песком и механизмами, а затем появились и электронные часы: им солнечный свет не нужен.'
 ],illustration:sunClock},
 {title:'Как читать циферблат',paragraphs:[
 'На обычных часах 12 больших делений. Короткая часовая стрелка проходит от одного такого деления до следующего за час. Длинная минутная за этот же час делает полный оборот.',
 'Разделим 60 минут на 12 одинаковых промежутков и получим 5 минут. Поэтому между соседними большими отметками минутная стрелка проходит пять маленьких промежутков по одной минуте.'
 ],illustration:model}
],tasks:[
 {prompt:'Сравни движение большой и маленькой стрелок между двумя, тремя и n большими штрихами, если n = 4, 6, 9, 12. За какое время каждая делает полный оборот?',items:[],work:['Считай промежутки, а не только штрихи. От первого до второго штриха один промежуток. От первого до n-го их n − 1.'],steps:[
 ...[2,3,4,6,9,12].map(n=>'Между '+n+' штрихами: '+(n-1)+' промеж.; минутная — '+5*(n-1)+' мин, часовая — '+(n-1)+' ч.'),
 'Минутная стрелка идёт полный круг за 60 минут, часовая — за 12 часов.'
 ]},
 {prompt:'Покажи заданное время на модели часов.',items:['4 ч 15 мин','9 ч 48 мин','15 ч 55 мин','22 ч 10 мин'],solutionArt:clockAnswers,work:['Сначала поставь длинную стрелку на нужное минутное деление. Короткую поставь между соседними часовыми цифрами, ближе к следующей, если час почти закончился.'],steps:['4:15: длинная на 3, короткая немного после 4.','9:48: длинная на третьей минутной отметке после 9; короткая между 9 и 10, ближе к 10.','15:55: длинная на 11, короткая почти дошла от 3 до 4.','22:10: длинная на 2, короткая немного после 10.']}
]};
export const part2Page60Angles=times.map(([h,m])=>timePositions(h,m));
