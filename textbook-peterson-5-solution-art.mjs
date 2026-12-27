// Original solution-only diagrams for the two existing tasks. Not illustrations from the book.
const ink='#253c4a',teal='#b4ddd7',warm='#f7d39a',gold='#eabc66';
const label=(x,y,t,size=17,align='start')=>`<text x="${x}" y="${y}" text-anchor="${align}" fill="${ink}" font-family="system-ui,sans-serif" font-weight="600" font-size="${size}">${t}</text>`;
const bar=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${ink}" stroke-width="1.5"/>`;
function picture(alt,inside){const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="424" height="186" viewBox="0 0 424 186"><rect width="424" height="186" rx="14" fill="#fffcf4"/>${inside}</svg>`;return Object.freeze({src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt,width:'424',height:'186'});}
const weight=picture('№ 10г. Папа: 42 кг. Мама и птенец: 32 + 8 = 40 кг. Разность 2 кг, вместе 82 кг.',
 label(16,25,'№ 10г · Сравниваем массу')+
 label(16,51,'Папа · 42 кг',15)+bar(16,59,378,20,teal)+
 label(16,103,'Мама · 32 кг',15)+label(337,103,'Птенец · 8 кг',12,'middle')+
 bar(16,112,288,20,teal)+bar(304,112,72,20,warm)+
 '<path d="M376 139v7h18v-7" fill="none" stroke="#985a06" stroke-width="2"/>'+
 label(398,164,'2 кг',14,'end')+label(16,166,'Вместе: 42 + 40 = 82 кг',16));
const coins=picture('№ 12. Целое: 900 монет. Взято 668, осталось 232. Проверка: 668 + 232 = 900.',
 label(16,25,'№ 12 · Делим клад на две части')+
 '<path d="M18 65v-8h388v8" fill="none" stroke="#445a64" stroke-width="2"/>'+
 label(212,51,'900 монет',16,'middle')+
 bar(18,73,288,35,gold)+bar(306,73,100,35,teal)+
 label(162,96,'668 взято',16,'middle')+label(356,96,'232',16,'middle')+
 label(355,133,'осталось',15,'middle')+label(16,166,'Проверка: 668 + 232 = 900',16));
export const page5SolutionArtwork=Object.freeze({10:weight,12:coins});
