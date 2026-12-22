// Плешаков · Окружающий мир, учебник, ч. 1 · с. 47. Современная пагинация, не сверка печатного экземпляра 2025.
function crops(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="510" height="155" viewBox="0 0 510 155"><rect width="510" height="155" rx="18" fill="#eaf0e2"/><path d="M0 126q80-11 164 0t169-2q83-11 177 1v30H0z" fill="#b9c9a2"/><path d="M112 87q-21-14-35-42 28-4 49 36m-6 7q-20-45 0-67 17 20 11 63m-2 2q24-42 59-42-9 28-50 47" fill="#80a372" stroke="#698a66" stroke-width="1.5"/><path d="M93 100q6-23 32-19 35 1 36 27-1 16-23 24l-12 14-7-17q-28-3-26-29z" fill="#e4d7ba" stroke="#a79572" stroke-width="2.5"/><path d="M336 126l-3-79m24 81 4-94m17 95 8-84m-28 62 18-21m-32 19-17-23" stroke="#92a668" stroke-width="6" stroke-linecap="round"/><path d="M355 78q-17-36-50-41 17 23 50 41m6-10q14-34 51-49-8 22-51 49m16 20q11-26 50-37-15 24-50 37m-41 10q-24-25-47-21 17 20 47 21" fill="#7fa474" stroke="#698a66" stroke-width="1.5"/><path d="M220 89l27-14 28 11v28l-26 15-29-12z" fill="#f3f0e2" stroke="#b3bbac" stroke-width="2"/><path d="M220 89l29 12 26-15m-26 15v28" fill="none" stroke="#b3bbac" stroke-width="2"/></svg>';
 return e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:.75rem 0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Сахарная свёкла слева, кубик сахара посередине, сахарный тростник справа',width:510,height:155,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'}),
   e('figcaption',{},'Сахарная свёкла и сахарный тростник'));
}
export const worldTextbook2025Part1Page47={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:47,volume:'world-textbook-1',
 title:'Разнообразие веществ',section:'Эта удивительная природа',lesson:null,partial:true,readingOnly:true,tasks:[],
 introIllustration:crops,introIllustrationBeforeText:true,
 reading:[
  {title:'Сахар и глюкоза',paragraphs:['Обычный сахар — сладкое вещество. Его получают, в частности, из сахарной свёклы и сахарного тростника. По цвету крупинки сахара и соли похожи, однако это разные вещества. Не определяй неизвестное вещество на вкус.',
   'Глюкоза — один из видов сахаров. Она содержится в растениях, например в винограде, поэтому её называют виноградным сахаром.']},
  {title:'Крахмал',paragraphs:['Крахмал — белый порошок, с которым, например, варят кисель. Он содержится в картофеле, хлебе и рисе.',
   'В школьном опыте крахмал можно распознать по цвету: с раствором йода появляется тёмно-синяя или сине-фиолетовая окраска. Такой опыт проводят с учителем; образцы после проверки не едят.']}
 ]
};
