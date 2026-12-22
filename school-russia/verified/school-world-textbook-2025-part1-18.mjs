// Плешаков · Окружающий мир, учебник, ч. 1 · с. 18. Левая половина разворота; не сверка печатного экземпляра 2025.
function westKey(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="510" height="156" viewBox="0 0 510 156"><rect width="510" height="156" rx="18" fill="#ecf2e8"/><path d="M37 106h432" stroke="#799db6" stroke-width="2" stroke-dasharray="4 7"/><path d="M457 99l13 7-13 7" fill="none" stroke="#315979" stroke-width="3"/><g fill="#315979" font-family="system-ui,sans-serif"><text x="42" y="38" font-size="16">Запад</text><text x="397" y="38" font-size="16">Восток</text><circle cx="78" cy="106" r="5"/><text x="46" y="89" font-size="14">Москва</text><circle cx="201" cy="106" r="5"/><text x="174" y="129" font-size="14">Казань</text><circle cx="317" cy="106" r="5"/><text x="264" y="89" font-size="14">Екатеринбург</text><circle cx="398" cy="106" r="5"/><text x="357" y="129" font-size="14">Новосибирск</text></g></svg>';
 return e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:.75rem 0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Слева направо: Москва, Казань, Екатеринбург и Новосибирск. Показано только направление запад — восток.',width:510,height:156,style:'width:min(100%,36rem);height:auto;display:block'}),
   e('figcaption',{},'Условная подсказка к карте. Показан порядок городов с запада на восток, а не расстояния или границы.'));
}
export const worldTextbook2025Part1Page18={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:18,volume:'world-textbook-1',
 title:'Российская Федерация',section:'Как устроен мир',lesson:null,partial:true,readingOnly:true,tasks:[],
 introIllustration:westKey,introIllustrationBeforeText:true,
 reading:[
  {title:'Левая половина карты',paragraphs:['На страницах 18–19 один общий разворот. На левой половине помещены запад страны, Урал и западная часть Сибири. В печатном учебнике цветные поля различают регионы, а точки обозначают города.']},
  {title:'Сокращения и номера',paragraphs:['Для коротких подписей вверху дан ключ. Например, «Р.» обозначает Рязань, «У.» — Ульяновск, «Ч.» — Чебоксары. Список под картой расшифровывает цифры, которыми отмечены некоторые регионы: например, 14 — Татарстан, 19 — Краснодарский край. Полный указатель и контуры смотри в учебнике.']}
 ]
};
