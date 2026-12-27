// Standalone worked-solution diagrams. Original visual aids derived only from existing
// arithmetic facts; not facsimiles of textbook illustrations or clean-leaf content.
const ink='#29425b',teal='#356e78',green='#a5d6c5',amber='#ecd08a',paper='#faf7ef';
const txt=(x,y,n,s=14,anchor='middle',fill=ink)=>'<text x="'+x+'" y="'+y+'" font-size="'+s+'" text-anchor="'+anchor+'" fill="'+fill+'" font-family="system-ui,sans-serif">'+n+'</text>';
const rect=(x,y,w,h,fill,stroke=teal)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.2"/>';
const line=(x,y,X,Y,stroke=teal,dash='')=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" fill="none" stroke="'+stroke+'" stroke-width="1.6" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
const svg=(w,h,alt,body)=>({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" rx="12" fill="'+paper+'"/>'+body+'</svg>'),alt,width:w,height:h});
const speed=svg(360,124,'За одну секунду Миша проходит 4 метра, а Игорь 3 метра. Один цветной отрезок равен одному метру; 4 больше 3.',
 txt(180,20,'Путь за одну секунду',16)+
 ['Миша','Игорь'].map((name,row)=>txt(11,51+37*row,name,14,'start')+
 Array.from({length:row===0?4:3},(_,i)=>rect(78+i*46,30+37*row,44,28,row===0?green:amber)+txt(100+i*46,49+37*row,'1 м',12)).join('')+
 txt(310,50+37*row,row===0?'4 м':'3 м',15)).join('')+txt(180,116,'4 м/с > 3 м/с',14));
const time=svg(370,132,'Пять часов с 10:00 до 15:00, пять равных участков по 50 километров; всего 250 километров.',
 txt(185,19,'250 км за 5 часов',16)+
 Array.from({length:5},(_,i)=>rect(24+i*64,41,62,29,i%2?green:amber)+txt(55+i*64,60,'50 км',13)).join('')+
 Array.from({length:6},(_,i)=>line(24+i*64,71,24+i*64,78)+txt(24+i*64,96,(10+i)+':00',12)).join('')+
 txt(185,119,'250 : 5 = 50 км/ч',17));
const aquarium=svg(390,234,'Развёртка четырёх боковых стенок: две 50 на 40 см и две 35 на 40 см. Основание 50 на 35 см показано отдельно. Боковая площадь 6800 см², объём 70000 см³.',
 txt(195,21,'Только четыре боковые стенки',15)+
 [50,35,50,35].map((n,i)=>{let x=18+[0,100,170,270][i],w=n*2;return rect(x,44,w,80,i%2?amber:green)+txt(x+w/2,36,n+' см',12)+txt(x+w/2,78,(n*40).toLocaleString('ru-RU')+' см²',12)+txt(x+w/2,100,n+' × 40',12);}).join('')+
 txt(8,85,'40',10,'middle')+txt(195,143,'2 · (2 000 + 1 400) = 6 800 см²',14)+
 rect(25,160,100,70,green)+txt(75,190,'Основание',12)+txt(75,208,'50 × 35',12)+
 txt(143,178,'1 750 см²',15,'start')+txt(143,199,'Высота 40 см',13,'start')+txt(143,222,'1 750 · 40 = 70 000 см³',14,'start'));
const week=svg(360,136,'52 полные недели это 364 дня. В обычном году один дополнительный день, в високосном два. Если обычный год содержит 53 вторника, то его первый день — вторник.',
 txt(180,19,'52 недели = 364 дня',16)+
 ['Обычный','Високосный'].map((name,i)=>txt(8,50+35*i,name,12,'start')+rect(105,34+35*i,152,25,green)+txt(181,51+35*i,'364 дня',13)+rect(270,34+35*i,26,25,amber)+txt(283,51+35*i,'1',12)+(i?rect(298,34+35*i,26,25,amber)+txt(311,51+35*i,'1',12):'')).join('')+
 txt(180,115,'365 = 364 + 1; 366 = 364 + 2',14)+txt(180,130,'53-й вторник — день сверх полных недель',11));
const reach=svg(370,121,'За три часа можно проехать 42 км. Пункт назначения на отметке 40 км, за два километра до конца расчётного пути.',
 txt(185,21,'14 км за каждый час',15)+
 Array.from({length:3},(_,i)=>rect(30+i*100,41,99,26,i%2?amber:green)+txt(80+i*100,58,'14 км',13)).join('')+
 [0,14,28,42].map((n,i)=>line(30+i*100,67,30+i*100,77)+txt(30+i*100,94,n+' км',12)).join('')+
 line(30+40*100/14,32,30+40*100/14,76,'#a34538','3 2')+txt(30+40*100/14,29,'40 км',11,'middle','#a34538')+
 txt(185,115,'42 км > 40 км — времени хватит',14));
const route=svg(370,123,'Пять равных участков по шесть километров. Первые три участка уже пройдены, это 18 км; последние два, 12 км, займут два часа.',
 txt(185,19,'Весь путь — 30 км',16)+
 Array.from({length:5},(_,i)=>rect(27+i*63,43,61,29,i<3?green:amber)+txt(57+i*63,61,'6 км',12)).join('')+
 txt(121,36,'Пройдено: 18 км',13)+txt(280,36,'Осталось: 12 км',13)+
 txt(121,91,'3 часа',14)+txt(280,91,'2 часа',14)+txt(185,115,'12 : 6 = 2 часа',15));
export const part3WorkedArt=Object.freeze({
 3:Object.freeze({1:speed}),
 6:Object.freeze({6:time,7:aquarium,11:week}),
 12:Object.freeze({3:reach,4:route})
});
