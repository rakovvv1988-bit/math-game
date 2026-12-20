import {lessonReferenceCards,lessonReferenceCardUrl,validLessonReferenceCard} from './reference-mode.mjs?v=20261221-p1';

const partThree=3;
const overviewUrl='virtual-workbook.html?shelf=3&lesson=all';
const pageShelf='virtual-workbook.html?shelf=3';
const byLesson=lesson=>'virtual-workbook.html?shelf=3&lesson='+lesson;
const course='Петерсон · 3 класс · Рабочая тетрадь, часть 3';
const notice='Печатная страница не подтверждена. Сверь номер урока, задания и условие со своей тетрадью. Это материал для сверки, не отметка о полноте печатного издания.';
const normalizeLesson=value=>{
 if(value===undefined||value===null||value==='all')return null;
 const n=typeof value==='number'?value:typeof value==='string'&&/^[1-9]\d?$/u.test(value)?Number(value):0;
 return Number.isInteger(n)&&n>=1&&n<=64?n:false;
};
const string=(raw,fallback='')=>typeof raw==='string'&&raw.trim()?raw.trim():fallback;

export async function renderLessonSheets({E,manifest,part,lesson,load,renderWriting}={}){
 if(typeof E!=='function')return [];
 const link=(href,text,cls)=>E('a',{href,class:cls},text);
 const p=(text,cls)=>E('p',{class:cls},text);
 const badge=()=>E('span',{class:'vp-stamp vw-status','data-state':'reference'},'Подборка 2025/26');
 const title=(text,sub)=>E('header',{class:'vp-sheet-head'},
  E('div',{},p(course,'vp-kicker'),E('h1',{id:'vp-title'},text),p(sub,'vp-subtitle')),badge());
 const sheet=(head,...children)=>E('article',{class:'vp-sheet','aria-labelledby':'vp-title'},head,...children);
 const nav=(label,...links)=>E('nav',{class:'vw-navigation','aria-label':label},...links);
 const intro=(...extra)=>E('div',{class:'vp-intro'},p(notice,'vp-disclosure'),...extra);
 const returnPages=()=>link(pageShelf,'← К страницам части 3');
 const returnLessons=()=>link(overviewUrl,'← Ко всем урокам без номера страницы');
 const noSheet=(text,chosen)=>[nav('Выбор виртуальной тетради',returnPages(),returnLessons()),
  sheet(title(chosen?'Урок '+chosen+' · Подборка 2025/26':'Уроки · 2025/26','Печатная страница не подтверждена'),
   intro(),p(text,'vw-unavailable'))];

 const requested=normalizeLesson(lesson);
 if(part!==partThree||requested===false)return noSheet('Справочная полка открывается по номеру урока части 3.',null);
 const rows=lessonReferenceCards(manifest,{part:partThree,...(requested===null?{}:{lesson:requested})});
 if(!rows.length)return noSheet('Для этого выбора пока нет сверенных справочных заданий по урокам.',requested);

 if(requested===null){
  const lessons=[...new Set(rows.map(entry=>entry.lesson))];
  return [nav('Выбор виртуальной тетради',returnPages()),
   sheet(title('Уроки · 2025/26','Без подтверждённой привязки к печатным страницам'),intro(p('Выбери урок, чтобы открыть его задания.')),
    E('section',{class:'vp-exercise vw-overview','aria-labelledby':'vw-unpaged-heading'},
     E('h2',{id:'vw-unpaged-heading'},'Уроки части 3'),
     E('ul',{class:'vw-overview-list'},lessons.map(n=>E('li',{class:'vw-overview-entry'},
      link(byLesson(n),[E('strong',{},'Урок '+n),badge()],'vw-overview-link'))))))];
 }
 if(typeof load!=='function')return noSheet('Справочный лист пока недоступен. Попробуй вернуться к списку уроков.',requested);
 const validated=(await Promise.all(rows.map(async entry=>{
  try{
   const card=await load(entry.path);
   return validLessonReferenceCard(card,entry)?{entry,card}:null;
  }catch{return null;}
 }))).filter(Boolean);
 if(!validated.length)return noSheet('Не удалось подтвердить задания этого урока. Смотри список доступных уроков.',requested);

 const writingSlots=[];
 const setWriting=(card,entry,revealed)=>{
  if(typeof renderWriting!=='function')return null;
  try{return renderWriting(card,{E,revealed,lessonOnlyEntry:entry});}catch{return null;}
 };
 const blocks=validated.map(({entry,card})=>{
  const label=String(entry.exercise),topic=string(card.topic,string(entry.topic,'Разбор задания'));
  const detail=string(card.prompt_summary,'Сверь условие в своей тетради.');
  const url=lessonReferenceCardUrl(entry.id)+'&from=virtual-workbook-lesson';
  const empty=setWriting(card,entry,false);
  const position=empty?E('div',{class:'vw-solution'},empty):null;
  if(position)writingSlots.push({card,entry,position});
  return E('section',{class:'vp-exercise'},
   link(url,[E('span',{class:'vp-task-top'},
    E('span',{class:'vw-task-label'},E('span',{class:'vp-letter'},'№ '+label),E('strong',{class:'vw-task-topic'},topic)),
    E('span',{class:'vp-open'},'Решить ',E('span',{'aria-hidden':'true'},'→'))),
    E('span',{class:'vw-task-prompt'},detail)],'vp-task vw-item'),position);
 });
 const contents=E('div',{id:'vw-unpaged-contents'},blocks);
 let reveal=false;
 const toggle=writingSlots.length?E('button',{class:'vw-show-solutions',type:'button','aria-pressed':'false','aria-controls':'vw-unpaged-contents'},'Показать решения'):null;
 if(toggle)toggle.addEventListener('click',()=>{
  reveal=!reveal;
  for(const {card,entry,position} of writingSlots){
   const writing=setWriting(card,entry,reveal);
   if(writing)position.replaceChildren(writing);else position.replaceChildren();
  }
  toggle.setAttribute('aria-pressed',String(reveal));
  toggle.textContent=reveal?'Скрыть решения':'Показать решения';
 });

 return [nav('Выбор виртуальной тетради',returnLessons(),returnPages()),
  sheet(title('Урок '+requested+' · Подборка 2025/26','Печатная страница не подтверждена'),
   intro(p('Нажми на задание, чтобы открыть отдельный разбор.')),toggle,contents,
   validated.length<rows.length?p('Некоторые задания не открылись и не показаны.','vw-mode-note'):null)];
}
