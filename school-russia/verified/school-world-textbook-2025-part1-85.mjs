function meadowGuide(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const names=['Колокольчик','Пижма','Птичья гречишка','Ландыш','Тысячелистник','Подорожник','Пастушья сумка','Валериана'];
 const art=[
 '<path d="M56 34q-20-19-33 0l-7 12q27 10 40-12m0 14q20-18 28-2l10 12q-23 10-38-10" fill="#9b93c4"/>',
 '<g fill="#c6a960"><circle cx="43" cy="24" r="9"/><circle cx="61" cy="21" r="9"/><circle cx="78" cy="24" r="9"/><circle cx="58" cy="39" r="8"/></g>',
 '<path d="M38 52q-24-14-25 1 11 8 25-1m17 6q28-16 29-1-12 9-29 1m7-16q21-13 25-1-13 10-25 1" fill="#7d9d70"/><g fill="#e2bbbe"><circle cx="39" cy="49" r="4"/><circle cx="65" cy="43" r="4"/><circle cx="57" cy="59" r="4"/></g>',
 '<path d="M54 84Q14 39 29 21 55 27 54 84m1 1q8-56 34-65 5 38-34 65" fill="#86a777"/><path d="M56 74q8-39 24-37" fill="none" stroke="#607e5b" stroke-width="4"/><g fill="#f3eddb"><circle cx="65" cy="56" r="5"/><circle cx="73" cy="48" r="5"/><circle cx="79" cy="39" r="5"/></g>',
 '<path d="M55 42 38 26m17 16 15-18m-15 17 2-17" stroke="#718f68" stroke-width="3"/><g fill="#f2eddb"><circle cx="35" cy="24" r="9"/><circle cx="55" cy="20" r="10"/><circle cx="72" cy="22" r="8"/></g>',
 '<path d="M54 82Q20 46 20 64t34 18m0 1q36-44 37-21-9 19-37 21" fill="#7c9a70"/><path d="M54 54V24m14 39-2-26" stroke="#9a8363" stroke-width="7" stroke-linecap="round"/>',
 '<path d="M58 67l-23-18m23 10 18-13m-18 2-17-12m17 4 15-11" stroke="#6b8f67" stroke-width="3"/><path d="M31 43l9-4v12zm41 0 9-4v12zM38 34l9-3v11zm32-8 9-3v11z" fill="#86a473"/>',
 '<g fill="#d8a4b1"><circle cx="32" cy="39" r="9"/><circle cx="42" cy="26" r="9"/><circle cx="60" cy="21" r="11"/><circle cx="77" cy="27" r="9"/><circle cx="86" cy="39" r="8"/></g>'
 ];
 return e('div',{'aria-label':'Образцы 8–15',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},...names.map((name,i)=>e('figure',{style:'margin:0;text-align:center'},
 picture(name,112,96,'<rect width="112" height="96" rx="13" fill="#e8ecdc"/><path d="M56 87q-3-31 2-60" stroke="#699069" stroke-width="4" fill="none"/>'+art[i]),e('figcaption',{},(i+8)+'. '+name))));
}
export const worldTextbook2025Part1Page85={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:85,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Почему растения становятся редкими',readingOnly:true,tasks:[],companionPage:84,
reading:[{title:'Что вредит растениям',paragraphs:['Когда дикорастущие цветы рвут для букетов, часть растений не успевает дать плоды и семена. Охранный статус проверяют по точному виду и региону: общий список рисунков не равен федеральному перечню.','Почва уплотняется при вытаптывании, хуже пропускает воду и воздух. Даже если не срывать цветы, можно повредить их, сходя с тропинки. Дикорастущие лекарственные растения — часть экосистемы: детям не следует самостоятельно собирать и пробовать такие растения.'],illustration:meadowGuide}]
};
