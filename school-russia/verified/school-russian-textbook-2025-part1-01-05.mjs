const isbn='978-5-09-119939-0', setIsbn='978-5-09-119938-3';
const make=(page,title,section,introParagraphs,extras={})=>({subject:'ru',kind:'textbook',year:2025,editionYear:2025,part:1,page,isbn,title,section,first:null,tasks:[],readingOnly:true,introParagraphs,...extras});
const symbols=(e)=>e('ul',{class:'school-russia-inline-art','aria-label':'Как читать значки учебника'},...[
 ['Сова','новое о языке'],['Вопросительный знак','твоё мнение'],['Перо','развитие речи'],['Восклицательный знак','повышенная сложность'],['Буква А','обратись к словарю'],['Две звезды','выполни в паре'],['Книга','обратись к дополнительным сведениям']
].map(([a,b])=>e('li',{},e('strong',{},a),': '+b+'.')));
const scene=e=>e('img',{src:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 175"><rect width="360" height="175" rx="14" fill="#ecf1f8"/><circle cx="105" cy="107" r="52" fill="#cfe1ef"/><circle cx="244" cy="103" r="52" fill="#e1ead4"/><path d="M37 70q40-57 105 0-22-9-51 5-28-14-54-5zm155 8q39-65 101 0-24-9-48 5-28-13-53-5z" fill="#d5aa7d" stroke="#8e7c8e" stroke-width="2"/><path d="M91 68v72q-1 10-12 9m166-73v67q0 11 12 10" fill="none" stroke="#8e7780" stroke-width="3"/><path d="M116 88q-21-19-24 13l6 19 13-5 5 38h52l-5-31q12-23-8-35l-7-10-10 11z" fill="#9ca9b9"/><path d="M219 110l-6-20 18 12 16-11 6 22q18 16 15 38h-61q-11-25 12-41z" fill="#d49b6f"/><path d="M258 139q36-44 42-19-2 17-28 25" stroke="#cc966c" stroke-width="8" fill="none"/><g fill="#4a5967"><circle cx="128" cy="105" r="2"/><circle cx="151" cy="104" r="2"/><circle cx="225" cy="116" r="2"/><circle cx="246" cy="116" r="2"/></g><text x="140" y="146" font-size="13" text-anchor="middle" fill="#344763">字</text><text x="239" y="146" font-size="14" text-anchor="middle" fill="#344763">А Б В</text></svg>'),alt:'Собака и кот под зонтиками; на одежде видны знаки разных письменностей.',width:360,height:175,style:'width:min(100%,360px);height:auto;'});
export const russianTextbook2025Part1Page01=make(1,'Русский язык. 3 класс. Часть 1','Сведения об издании',[
 'Учебник В. П. Канакиной и В. Г. Горецкого. Серия «Школа России». Москва, «Просвещение», 2025.',
 'Библиографическая карточка вместо изображения внутреннего титула: точный лист бумажного экземпляра 2025 года не подтверждён.'
],{servicePage:true,servicePageType:'bibliographic-card'});
export const russianTextbook2025Part1Page02=make(2,'Выходные сведения','Сведения об издании',[
 '16-е стереотипное издание. Часть 1 — 160 страниц. ISBN части 1: '+isbn+'. ISBN комплекта: '+setIsbn+'.',
 'Данные библиотечных каталогов. Точная вёрстка оборота титула тиража 2025 года не подтверждена.'
],{servicePage:true,servicePageType:'bibliographic-card'});
export const russianTextbook2025Part1Page03=make(3,'Вступление','Как читать учебник',[
 'Авторы обращаются к третьеклассникам: учебник поможет замечать, как устроен русский язык, точнее выбирать слова и развивать устную и письменную речь.',
 'Это обзор вступления, известного по сравнительному выпуску. Отдельный снимок стр. 3 бумажного издания 2025 года не найден.'
],{comparisonEditionYear:2013,servicePage:true,servicePageType:'comparison-preface'});
export const russianTextbook2025Part1Page04=make(4,'Условные обозначения','Как читать учебник',[
 'Разные значки подсказывают, что делать: прочитать пояснение, высказать мнение, потренировать речь, обратиться к словарю, поработать в паре или выполнить дополнительное действие.',
 'Цифровые пометы к словам: ¹ — звуко-буквенный разбор, ² — разбор слова по составу, ³ — разбор слова как части речи, ⁴ — разбор предложения. Легенда сверена как справка к серии, не как точная копия стр. 4 части 1 издания 2025 года.'
],{comparisonEditionYear:2024,servicePage:true,servicePageType:'comparison-legend',introIllustration:symbols});
export const russianTextbook2025Part1Page05=make(5,'Язык и речь','Наша речь и наш язык',[
 'Вспомним: какой язык имеет статус государственного в России; чем отличаются устная, письменная и внутренняя речь; для чего язык и речь нужны людям.',
 'Обсудим: что делает речь хорошей; зачем изучать русский язык; как на нём общаются люди разных национальностей; что А. И. Куприн имел в виду, говоря о богатстве и выразительности русского языка.'
],{introIllustration:scene});
