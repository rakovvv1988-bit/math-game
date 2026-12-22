const base={subject:'ru',kind:'workbook',year:2025,editionYear:2025,part:2,lesson:null};
const lineCss='display:block;min-height:1.55rem;border-bottom:1px solid var(--sheet-line,currentColor);';
const lines=(e,n)=>e('div',{style:'max-width:34rem;margin:.5rem 0;',role:'img','aria-label':n===1?'Пустая строка':'Две пустые строки'},...Array.from({length:n},()=>e('span',{style:lineCss,'aria-hidden':'true'},' ')));
const ruled=(e,text)=>e('p',{style:'color:var(--notebook-ink,currentColor);'+lineCss},text);
const circles=(e,labels,values=[])=>e('ol',{style:'list-style:none;padding-inline-start:0;'},...labels.map((text,i)=>e('li',{style:'display:flex;align-items:baseline;gap:.55rem;margin:.2rem 0;'},e('span',{style:'display:inline-grid;flex:none;place-items:center;width:1.4rem;height:1.4rem;border:1px solid var(--sheet-line,currentColor);border-radius:50%;color:var(--notebook-ink,currentColor);','aria-label':values[i]?'Номер '+values[i]:'Пустой кружок'},String(values[i]??'')),text)));
const checks=(e,labels,value)=>e('ul',{style:'list-style:none;display:flex;flex-wrap:wrap;gap:.4rem 1rem;padding-inline-start:0;'},...labels.map(text=>e('li',{},e('span',{'aria-label':value===text?'Отмечено':'Не отмечено'},value===text?'☑ ':'☐ '),text)));
const glyph=(e,label,draw)=>e('figure',{style:'margin:.25rem 0;'},e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 80">'+draw+'</svg>'),alt:label,width:'135',height:'80',style:'display:block;max-width:100%;height:auto;'}));
const mark=(e,t,kind)=>e('span',{style:'text-decoration:underline '+(kind===2?'double':'solid')+';','aria-label':t+(kind===2?', сказуемое':', подлежащее')},t);
const caps=(e,s)=>s.split(/(?=[А-ЯЁ])/u).flatMap(w=>w?[e('u',{},w[0]),w.slice(1)]:[]);
const proper=['Иван Данилович Калита','Александр Невский','Москва','Московское княжество','Русь'];
const roots=['город — городок (город-)','князь — княжество (княз-/княж-)','большой — небольшой (больш-)','Москва — Московское (Москв-/Москов-)'];
export const pageRuWorkbookPart2_2025_11={...base,page:11,title:'Собственные и нарицательные имена существительные',section:'Имя существительное',first:18,
 tasks:[{number:18,title:'Иван Калита и история Москвы',prompt:'По отрывку Д. Тихомирова определи тему. Найди значение слова «вотчина» в толковом словаре. Подчеркни заглавные буквы собственных имён и выдели корни однокоренных слов.',
 items:['Краткий ориентир: князь Иван Данилович Калита, внук Александра Невского, унаследовал Москву и ещё семь городов. При нём Московское княжество укрепилось, а Москва стала главным городом на Руси.'],
 work:['Тема — как при Иване Калите укрепилось Московское княжество и возвысилась Москва. Вотчина — земельное владение, которое передавали по наследству.',proper.join('; ')+'.',...roots],
 steps:['В тексте собственные имена могут менять форму: «Александра Невского», «Москву», «на Руси». «Москва» и «Москву» — формы одного слова; для пары однокоренных к нему добавляем «Московское». В «князь — княжество» чередуются з и ж.'],
 workedIllustration:e=>e('div',{},e('p',{},...proper.flatMap((w,i)=>[...caps(e,w),i===proper.length-1?'.':'; '])),...roots.map(t=>ruled(e,t)))}],
 afterTasks:[{after:18,kind:'rule',title:'Обратите внимание',text:'Собственное имя бывает из одного слова (Москва) или из нескольких (Иван Данилович Калита). Многословное собственное наименование в предложении действует как одно целое: это один член предложения.'}]
};
