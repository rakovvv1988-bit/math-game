function img(e,shape,alt,w=100,h=85){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="12" fill="#eef2de"/>'+shape+'</svg>';return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt,width:w,height:h,style:'display:block;max-width:100%;height:auto;margin:auto'});}
const figureGrid='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5rem';
const cards=[
 ['Выбери дорожку вдали от оживлённой улицы','<path d="M6 66h88v19H6z" fill="#9bbd83"/><path d="M51 83q-2-22 25-42" fill="none" stroke="#eeeecc" stroke-width="11"/><path d="M24 64V32" stroke="#8b6749" stroke-width="5"/><circle cx="24" cy="31" r="15" fill="#5b905d"/><circle cx="65" cy="36" r="6" fill="#efb551"/>'],
 ['Пользуйся фильтром по назначению вместе со взрослым','<path d="M24 25h45v12l-5 33H32l-7-33z" fill="#a9d8e6" stroke="#568aac" stroke-width="3"/><path d="M69 34h6q14 0 8 15l-16 13M23 25h46" fill="none" stroke="#568aac" stroke-width="5"/><path d="M36 28h23l-5 16H42z" fill="#81b3d3"/><path d="M44 56q8-11 0-12-7 8 0 12z" fill="#3576b0"/>'],
 ['Вымой фрукты и овощи','<path d="M16 21h29v11h15v9H39V28H16z" fill="#6d8492"/><path d="m49 45-3 8m9-7 1 7m7-8 3 6" stroke="#529cca" stroke-width="2.5"/><path d="M45 75q-19-2-14-15 4-10 14-3 13-7 16 4 3 13-16 14z" fill="#db7254"/><path d="M47 58q0-9 10-10" stroke="#679059" fill="none" stroke-width="3"/>'],
 ['Не собирай грибы и ягоды рядом с дорогой','<path d="M61 18 97 70H58L44 25z" fill="#78838b"/><path d="m62 25 20 39" stroke="#fff4c9" stroke-width="2" stroke-dasharray="6 4"/><path d="M22 49h7v19h-7z" fill="#e1c49b"/><path d="M11 49q3-15 14-15 10 0 17 15z" fill="#c38561"/><circle cx="28" cy="49" r="22" fill="none" stroke="#b94d51" stroke-width="3"/><path d="m12 33 32 32" stroke="#b94d51" stroke-width="3"/>']
];
function art(e,done){return e('div',{style:figureGrid},...cards.map(([caption,shape],i)=>e('figure',{style:'margin:0;text-align:center'},
 done?img(e,shape,caption):e('div',{style:'min-height:77px;border:1px dashed currentColor;border-radius:.5rem','aria-label':'Поле для знака '+(i+1)}),e('figcaption',{},done?caption:'Эскиз '+(i+1)))));}
export const worldWorkbook2025Part2Page19={subject:'world',kind:'workbook',year:2025,editionYear:2025,part:2,page:19,title:'Экологическая безопасность',lesson:6,lessonLabel:'§ 6. Экологическая безопасность',section:'Наша безопасность',first:4,tasks:[
 {number:4,prompt:'Придумай и нарисуй условные знаки к правилам экологической безопасности из урока.',items:[],illustration:e=>art(e,false),workedIllustration:e=>art(e,true),
 work:['Четыре примера: тропинка вдали от дороги, кувшин-фильтр, фрукт под струёй воды и перечёркнутый гриб у дороги.'],
 steps:['Один знак — один совет. Под знаком кратко объясни его смысл. Фильтр не заменяет проверку безопасности воды.']}
 ]};
