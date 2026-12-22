function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
function coinArt(e,val,color,mark,alt){
 const text=val?'<text x="50" y="46" font-size="21" font-family="system-ui,sans-serif" text-anchor="middle" fill="#534d42">'+val+'</text>':'';
 return img(e,'<circle cx="50" cy="40" r="31" fill="'+color+'" stroke="#8c7b65" stroke-width="2"/><circle cx="50" cy="40" r="26" fill="none" stroke="#a79574" stroke-width="1"/>'+text+mark,alt);
}
const money=[
 ['100 руб.','b','100','#bd958e',true],['Медная монета с годом','c','','#b68164',false],['200 руб.','b','200','#b0c789',true],
 ['5 коп. с датой','c','5','#b89559',false],['Купюра 1 руб. с гербом СССР','b','1','#d2b88a',false],['Монета 2 руб.','c','2','#c5c6bf',true],
 ['5000 руб.','b','5000','#d3a185',true],['Историческая золотистая монета','c','','#c69c61',false],['Купюра с портретом и старым оформлением','b','','#cab88e',false],
 ['Историческая купюра 5 руб.','b','5','#c1a8a2',false],['2000 руб.','b','2000','#88bbd1',true],['Монета 10 руб.','c','10','#d0b570',true],
 ['500 руб.','b','500','#bb9db5',true],['Монета 1 руб.','c','1','#c4c6bf',true],['Монета 3 коп. с датой','c','3','#b09064',false],
 ['Тёмная медная монета','c','','#a17a65',false],['Купюра 3 руб. старого образца','b','3','#b5bb87',false]
];
function card(e,name,kind,val,color,modern){
 const generic='<path d="M37 53h26m-19 6h12" stroke="#837255" stroke-width="2"/>';
 if(kind==='c')return coinArt(e,val,color,modern?generic:'<path d="M36 58q14 6 28 0M35 25q15-7 30 0" fill="none" stroke="#755e4c" stroke-width="2"/>',name+'; условный рисунок');
 const shape=modern?'<path d="M14 56h54l-14-18H32zM26 52h31" stroke="#6b7066" fill="none" stroke-width="1.5"/>':'<ellipse cx="70" cy="44" rx="14" ry="17" stroke="#806e61" fill="none" stroke-width="2"/><path d="M14 24 30 52 47 24m9 0 16 28 16-28" stroke="#8a7b67" fill="none"/>';
 return img(e,'<rect x="7" y="17" width="103" height="48" rx="4" fill="'+color+'" stroke="#776e60" stroke-width="1.5"/>'+shape+'<text x="100" y="35" text-anchor="end" fill="#51483f" font-family="system-ui,sans-serif" font-weight="700" font-size="15">'+val+'</text><text x="58" y="60" text-anchor="middle" fill="#443f36" font-family="system-ui,sans-serif" font-size="7">УЧЕБНЫЙ РИСУНОК</text>',name+'; условный рисунок',117,84);
}
function palette(e,done){return e('div',{},
 e('div',{style:figureGrid},...money.map(([name,kind,val,color,modern],i)=>e('figure',{style:'margin:0;text-align:center'},
 card(e,name,kind,val,color,modern),e('figcaption',{},e('span',{style:'display:inline-block;width:.8em;height:.8em;border:1px solid currentColor;border-radius:50%;background:'+(done?(modern?'#426fbe':'#528a55'):'transparent'),'aria-hidden':'true'}),' '+(i+1)+(done?' · '+(modern?'современные':'прошлых лет'):''))))),
 e('p',{},'Синий — деньги, которые сейчас в обращении. Зелёный — деньги прошлых лет на этом рисунке.'));}
export const worldWorkbook2025Part2Page40={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:40,title:'Что такое деньги',lesson:13,lessonLabel:'§ 13. Что такое деньги',section:'Чему учит экономика',first:1,tasks:[
 {number:1,prompt:'Сравни иллюстрации российских монет и купюр разных времён. Отметь синим деньги, которыми пользуются сейчас, а зелёным — деньги прошлых лет.',items:[],illustration:e=>palette(e,false),workedIllustration:e=>palette(e,true),
 work:['Синим: картинки 1, 3, 6, 7, 11, 12, 13 и 14. Это купюры 100, 200, 500, 2000, 5000 рублей и монеты 1, 2, 10 рублей.','Зелёным: картинки 2, 4, 5, 8, 9, 10, 15, 16 и 17. Это исторические образцы из задания.'],
 steps:['Смотри на оформление и подписи, а не только на номинал. Некоторые купюры старого дизайна, например серии 1997 года, Банк России по-прежнему относит к действующим. Нарисованные карточки учебные, это не копии денег.']}
 ]};
