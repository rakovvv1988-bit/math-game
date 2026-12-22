// Плешаков · Окружающий мир, учебник, ч. 1 · с. 19. Правая половина разворота; не сверка печатного экземпляра 2025.
function eastKey(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="510" height="156" viewBox="0 0 510 156"><rect width="510" height="156" rx="18" fill="#ecf2e8"/><path d="M37 106h432" stroke="#799db6" stroke-width="2" stroke-dasharray="4 7"/><path d="M457 99l13 7-13 7" fill="none" stroke="#315979" stroke-width="3"/><g fill="#315979" font-family="system-ui,sans-serif"><text x="42" y="38" font-size="16">Запад</text><text x="397" y="38" font-size="16">Восток</text><circle cx="68" cy="106" r="5"/><text x="38" y="89" font-size="14">Иркутск</text><circle cx="176" cy="106" r="5"/><text x="149" y="129" font-size="14">Якутск</text><circle cx="308" cy="106" r="5"/><text x="265" y="89" font-size="14">Хабаровск</text><circle cx="405" cy="106" r="5"/><text x="378" y="129" font-size="14">Магадан</text></g></svg>';
 return e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:.75rem 0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Слева направо: Иркутск, Якутск, Хабаровск и Магадан. Показано только направление запад — восток.',width:510,height:156,style:'width:min(100%,36rem);height:auto;display:block'}),
   e('figcaption',{},'Условная подсказка к карте. Показан порядок городов с запада на восток, а не расстояния или границы.'));
}
export const worldTextbook2025Part1Page19={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:19,volume:'world-textbook-1',
 title:'Российская Федерация',section:'Как устроен мир',lesson:null,partial:true,readingOnly:true,tasks:[],
 introIllustration:eastKey,introIllustrationBeforeText:true,
 reading:[
  {title:'Правая половина карты',paragraphs:['Здесь продолжается карта со страницы 18. На этой половине в учебнике показаны восточная часть Сибири и Дальний Восток, в том числе Якутия, Камчатка, Сахалин и Чукотка.']},
  {title:'Условные обозначения',paragraphs:['Под картой объяснены разные линии: государственная граница, границы регионов и граница полярных владений. Отдельные символы показывают столицу страны и административные центры регионов. Примечания помогают читать подписи: например, город федерального значения может сам быть регионом.']}
 ]
};
