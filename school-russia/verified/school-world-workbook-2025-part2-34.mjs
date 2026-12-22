function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
function table(e,heads,rows,caption){const cell='padding:.35rem .45rem;border:1px solid currentColor;text-align:left';return e('div',{style:'overflow-x:auto'},e('table',{style:'width:100%;border-collapse:collapse'},e('caption',{},caption),e('thead',{},e('tr',{},...heads.map(h=>e('th',{scope:'col',style:cell},h)))),e('tbody',{},...rows.map(row=>e('tr',{},...row.map(x=>e('td',{style:cell},x)))))));}
function drawings(e,list,done,label){return e('div',{style:figureGrid,'aria-label':label},...list.map(([name,shape,alt],i)=>e('figure',{style:'margin:0;text-align:center'},img(e,shape,alt),e('figcaption',{},(i+1)+'. '+(done?name:'__________')))));}
const fourLegs='<path d="M24 49v20m15-18-2 18m23-18v18m13-24 4 24" fill="none" stroke="#755e4c" stroke-width="4"/>';
const bird=(c,b,extra)=>'<ellipse cx="46" cy="50" rx="26" ry="15" fill="'+c+'"/><path d="M63 51q-2-12 2-23 3-10 14-6 7 3 2 11l-8 22" fill="'+c+'"/><path d="m81 27 12 4-12 4z" fill="'+b+'"/><circle cx="77" cy="25" r="1.5" fill="#343a3d"/><path d="M42 63v9m12-9v9" stroke="'+b+'" stroke-width="3"/>'+extra;
const cards=[
 ['Млекопитающие',fourLegs+'<path d="M18 45q8-11 38-9l13-16 9 2 8 13-7 6-10-4-8 16H27z" fill="#a16b57"/><path d="M21 43Q7 49 14 67M65 34l9-13" stroke="#665049" fill="none" stroke-width="4"/>','лошадь'],
 ['Млекопитающие',fourLegs+'<path d="M17 37h45l13 7 2 11-16 1-7-8H17z" fill="#ece2cf"/><path d="M28 37q12 20 24 6l-4-6z" fill="#8d6859"/><path d="M68 43q-8-13-12-9m18 9q10-12 14-8" stroke="#a1825c" fill="none" stroke-width="3"/>','корова'],
 ['Птицы',bird('#fff9ec','#cf9a50','<path d="M22 51 9 43l9 15h13" fill="#fff9ec"/><ellipse cx="45" cy="51" rx="13" ry="6" fill="#e1dccd"/>'),'гусь'],
 ['Млекопитающие',fourLegs+'<ellipse cx="47" cy="43" rx="29" ry="16" fill="#e4a69e"/><circle cx="73" cy="46" r="11" fill="#daa29d"/><ellipse cx="85" cy="49" rx="8" ry="5" fill="#c58687"/><path d="m68 40-3-15 12 12M18 42q-10 0-5-7 6 0 2 4" stroke="#bc8084" fill="none" stroke-width="3"/>','свинья'],
 ['Птицы',bird('#67584f','#ca7859','<path d="M18 56q-20-26 5-33 22-4 30 29z" fill="#96908b" stroke="#544b4a" stroke-width="3"/><path d="m22 27 9 24m1-24 7 22m-21-9 10 14" stroke="#6b5d5b" stroke-width="2"/>'),'индюк'],
 ['Птицы',bird('#ad7454','#d29c50','<path d="M18 51Q2 33 15 28q12 2 22 17" fill="#3f6970"/><path d="M67 24q0-12 5-10l4 4 5-4 1 11" fill="#bf5254"/>'),'курица и петух'],
 ['Рыбы','<path d="M18 42q27-30 55-2l14-10v28l-15-9q-28 25-54-7z" fill="#77a6a4" stroke="#527b80" stroke-width="2"/><circle cx="32" cy="38" r="3" fill="#414f59"/><path d="M49 32 59 20l5 14m-13 12 13 9" stroke="#4d7e83" fill="none" stroke-width="3"/>','рыбы с хвостами и плавниками'],
 ['Насекомые','<g transform="translate(49 43)"><ellipse cx="-5" cy="-13" rx="14" ry="8" fill="#cadfe2"/><ellipse cx="8" cy="-13" rx="13" ry="8" fill="#cadfe2"/><ellipse rx="23" ry="13" fill="#e1ae55"/><path d="M-13-9v18m10-21V12M7-11v22m-20-7-7 11m14-5-2 11m9-10 4 10" stroke="#634c45" stroke-width="4"/><circle cx="21" cy="-1" r="8" fill="#634c45"/></g>','пчела']
];
export const worldWorkbook2025Part2Page34={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:34,title:'Животноводство',lesson:11,lessonLabel:'§ 11. Животноводство',section:'Чему учит экономика',first:3,tasks:[
 {number:3,prompt:'Соотнеси каждое изображение домашнего животного с группой. После этого проверьте ответы друг друга с соседом по парте.',items:['Млекопитающие','Птицы','Рыбы','Насекомые'],
 illustration:e=>drawings(e,cards,false,'Изображения для сопоставления'),workedIllustration:e=>drawings(e,cards,true,'Изображения и группы'),
 work:['Млекопитающие: 1 — лошади, 2 — коровы, 4 — свинья.','Птицы: 3 — гуси, 5 — индюки, 6 — курица и петух.','Рыбы: 7. Насекомые: 8 (пчёлы).'],
 steps:['Сопоставь животных с четырьмя названиями. Сравнить картинки помогают перья, плавники и другие характерные признаки.']}
 ]};
