// Плешаков · Окружающий мир, учебник, ч. 1 · с. 28. Начало проектной темы; не сверка печатного экземпляра 2025.
function people(e){
 const cards=[
  ['Николай Иванович Вавилов','Рисунок семян и ростка как условный знак работы учёного','<path d="M75 82V42m0 22q-5-23-23-23 4 15 23 23m0-7q13-19 27-16-5 16-27 19" fill="#80aa70" stroke="#547958" stroke-width="2"/><ellipse cx="46" cy="85" rx="8" ry="3" fill="#bb8654"/><ellipse cx="105" cy="84" rx="8" ry="3" fill="#c6a066"/>'],
  ['Майя Михайловна Плисецкая','Рисунок балетных пуантов как условный знак профессии балерины','<path d="M52 38q6 17 2 34-3 15 8 19 10 1 11-12 0-13 10-35l-11-6-12 24zm27 11q8 20 8 35 1 9 10 8 12-3 8-18-5-24-9-33l-11 0z" fill="#d99d9a" stroke="#99656d" stroke-width="2"/><path d="M58 34l14 20m2-18-12 19m34-15-13 16m4-19 13 19" stroke="#99656d" stroke-width="2"/>'],
  ['Сергей Владимирович Образцов','Рисунок куклы как условный знак театральной работы','<path d="M49 32h52m-42 2 3 49m25-49-2 49m-11-50v28" stroke="#5b717f" stroke-width="2"/><circle cx="74" cy="52" r="10" fill="#e1a97b"/><path d="M57 80l17-18 17 18-17 10z" fill="#638e97"/><path d="M66 73l-11-6m27 6 11-6m-24 20-9 13m19-13 9 13" stroke="#6b5258" stroke-width="4" stroke-linecap="round"/>']
 ];
 return e('div',{'aria-label':'Три человека проектной темы',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.75rem;margin:.75rem 0'},
   ...cards.map(([name,alt,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
    e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="148" height="116" viewBox="0 0 148 116"><rect width="148" height="116" rx="15" fill="#f3f4e8"/>'+shape+'</svg>'),alt,width:148,height:116}),e('figcaption',{},name))));
}
export const worldTextbook2025Part1Page28={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:28,volume:'world-textbook-1',
 title:'Богатства, отданные людям',section:'Проектные задания',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[{title:'Путешествия Николая Вавилова',paragraphs:[
  'Николай Вавилов (1887–1943) — биолог, который ездил в разные страны собирать и изучать культурные растения. В экспедициях учёные искали места, где у таких растений возникло много разных форм. В учебнике приведены два примера родины растений: Южная Америка для картофеля и Индия для огурца.',
  'Вавилов и его коллеги собрали большую коллекцию образцов. Её сохраняют, чтобы изучать разнообразие растений и выводить новые сорта. Внизу печатной страницы также представлены Майя Плисецкая и Сергей Образцов; проектная тема продолжается на следующих листах.'
 ],illustration:people}]
};
