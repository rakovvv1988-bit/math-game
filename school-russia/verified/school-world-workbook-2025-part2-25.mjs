function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
const shape={
 sew:'<path d="M22 66h61v7H22zm9-4V29h12v17h14l6-15h14v31H31z" fill="#a27c91"/><path d="M41 53h18v6H41z" fill="#f3c878"/><path d="M16 74v7m68-7v7" stroke="#826c65" stroke-width="4"/>',
 tap:'<path d="M34 66h38v5H34zm14-1V30q1-16 17-17 16 0 16 16v9h-8v-9q0-9-8-9-9 0-9 11v34z" fill="#8aafbf" stroke="#5b7e91" stroke-width="2"/><path d="M33 53h17m13-3h14" stroke="#5d7e91" stroke-width="7"/>',
 install:'<path d="M63 16v12l-23 27h47L63 28" fill="#d5aa62" stroke="#935e4b" stroke-width="3"/><path d="M17 76 35 38m-3 38 14-30M23 63h15m-12-7h14m-11-8h14" stroke="#667b8a" stroke-width="3"/><path d="m62 60 3 8m7-8 7 6" stroke="#edc16e" stroke-width="3"/>',
 plumb:'<path d="M23 59h54l-6 15H29z" fill="#78a8a2"/><path d="M42 57V38q0-7 10-7h7v8" fill="none" stroke="#598699" stroke-width="5"/><path d="m73 23-17 18c-5 8 1 11 7 6l13-14q5 0 8-7l-6 2-4-4 2-6z" fill="#9d8178"/>',
 lamp:'<path d="M52 12v15" stroke="#79525d" stroke-width="5"/><path d="M52 26C32 31 26 51 17 58h70c-10-7-15-26-35-32z" fill="#dcb477" stroke="#b17455" stroke-width="2"/><path d="M45 59q4 13 14 0" fill="#eac475"/>',
 dress:'<path d="m35 18 5 5h20l5-5 10 11-9 11-5-6-3 12 20 25q-23 15-55 0l17-25-3-12-5 6-9-11z" fill="#b96e95"/><path d="M41 45h17" stroke="#eac272" stroke-width="6"/>',
 repair:'<path d="M23 45h21v17l24 7q9 3 9 9H23z" fill="#aa805e"/><path d="m58 42 13-18m-6-5 16 11" stroke="#576b74" stroke-width="6" stroke-linecap="round"/>',
 boot:'<path d="M29 22h23l-2 28 8 11 22 5v13H26V61z" fill="#a57f64" stroke="#745c53" stroke-width="2"/><path d="M27 72h53" stroke="#6b5b54" stroke-width="4"/>'
};
const cards=[['sew','Пошив одежды','услуга'],['tap','Кран','товар'],['install','Установка светильника','услуга'],['lamp','Светильник','товар'],['plumb','Установка крана','услуга'],['dress','Платье','товар'],['repair','Ремонт обуви','услуга'],['boot','Сапоги','товар']];
function matching(e,done){
 return e('div',{},e('div',{style:figureGrid},...cards.map(([key,name,type],i)=>e('figure',{style:'margin:0;text-align:center'},
 img(e,shape[key],name),e('figcaption',{},e('span',{style:'display:inline-block;width:.8em;height:.8em;border:1px solid currentColor;border-radius:50%;margin-right:.25rem;background:'+(done?(type==='товар'?'#d3545e':'#478d62'):'transparent'),'aria-hidden':'true'}),' '+(i+1)+'. '+name+(done?' · '+type:''))))),
 ...(done?[e('p',{},'Пары: 1–6, 2–5, 3–4, 7–8.')]:[]));
}
export const worldWorkbook2025Part2Page25={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:25,title:'Для чего нужна экономика',lesson:7,lessonLabel:'§ 7. Для чего нужна экономика',section:'Чему учит экономика',first:6,tasks:[
 {number:6,prompt:'Закрась кружки у товаров красным, а у услуг зелёным. Соедини каждую вещь с услугой и попроси соседа по парте проверить пары.',items:[],illustration:e=>matching(e,false),workedIllustration:e=>matching(e,true),
 work:['Красный: кран, светильник, платье, сапоги. Зелёный: установка крана, монтаж светильника, пошив одежды, ремонт обуви.','Пары: платье — пошив; кран — установка; светильник — монтаж; сапоги — ремонт.'],
 steps:['Сначала отличи вещь от работы, потом подбери к каждой вещи подходящую работу.']},
 {number:7,prompt:'Запиши товары, которые вы купили за день, и услуги, которыми вы воспользовались за день или неделю.',items:['Товары: ______','Услуги: ______'],
 work:['Пример: за день купили булочку и карандаш. За неделю воспользовались автобусом и посетили занятие в кружке.'],steps:['Запиши то, что произошло на самом деле, а не обязательно то, что в примере.']}
 ]};
