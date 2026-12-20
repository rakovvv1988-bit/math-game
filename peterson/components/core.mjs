export const BOOKS={textbook:'Учебник-тетрадь',workbook:'Рабочая тетрадь'};
export const DEMO={id:'demo-pencils',topic:'Задача в два действия',type:'number',prompt_summary:'В четырёх коробках по восемь карандашей. Двенадцать раздали. Сколько осталось?',answer:{type:'number',value:20,unit:'карандаш',units:['карандаша','карандашей','к.']},hints:['Сначала узнай, сколько карандашей было во всех коробках.','В каждой коробке по восемь. Таких коробок четыре.','Из общего количества вычти те, которые раздали.'],steps:[{operation:'8 × 4 = 32 (к.)',explanation:'В каждой коробке по восемь карандашей. Коробок четыре. Умножаем восемь на четыре.',state:'groups'},{operation:'32 − 12 = 20 (к.)',explanation:'Раздали двенадцать карандашей. Вычитаем их из общего количества.',state:'remainder'}],notebook:{summary:'Было — 4 коробки по 8 к.\nРаздали — 12 к.\nОсталось — ? к.',answer:'Осталось 20 карандашей.'},practice:[{prompt_summary:'В трёх пачках по шесть карточек. Семь раздали. Сколько осталось?',answer:11},{prompt_summary:'В пяти пакетах по четыре яблока. Восемь съели. Сколько осталось?',answer:12},{prompt_summary:'На шести полках по девять книг. Двадцать книг забрали. Сколько осталось?',answer:34}],audio:{max:[],alisa:[]}};
export function arithmetic(text){
 let s=String(text).trim().replace(/,(\d)/g,'.$1').replace(/[×·]/g,'*').replace(/[÷:]/g,'/').replace(/−/g,'-').replace(/\s/g,'');
 if(!s||s.length>100||!/^[\d.+*\/()-]+$/.test(s))return NaN;
 let a=s.match(/\d+(?:\.\d+)?|[()+*/-]/g),i=0;
 if(!a||a.join('')!==s)return NaN;
 function primary(){let x=a[i++];if(x==='('){let n=expr();return a[i++]==')'?n:NaN}if(x==='-'||x==='+')return (x==='-'?-1:1)*primary();return x==null||!/^\d/.test(x)?NaN:+x}
 function term(){let n=primary();while(a[i]==='*'||a[i]==='/'){let op=a[i++],r=primary();n=op==='*'?n*r:n/r}return n}
 function expr(){let n=term();while(a[i]==='+'||a[i]==='-'){let op=a[i++],r=term();n=op==='+'?n+r:n-r}return n}
 let n=expr();return i===a.length&&Number.isFinite(n)?n:NaN;
}
const tidy=v=>String(v??'').trim().toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ');
export function evaluateReply(input,answer){
 if(Array.isArray(answer))return evaluateReply(input,{type:'table',values:answer});
 if(answer&&typeof answer==='object'&&Object.hasOwn(answer,'quotient')&&Object.hasOwn(answer,'remainder')){
 const vals=String(input).trim().split(/\s*(?:;|ост(?:аток)?\.?)\s*/iu);
 return vals.length===2&&evaluateReply(vals[0],answer.quotient)===true&&evaluateReply(vals[1],answer.remainder)===true;
 }
 const A=answer&&typeof answer==='object'?answer:{type:typeof answer==='number'?'number':'text',value:answer};
 if(!A||A.type==='open'||A.value==null&&!Array.isArray(A.values))return null;
 if(A.type==='number'||A.type==='expression'){
 const m=String(input).trim().match(/^([0-9\s,.()+*×·÷\/:−-]+)(.*)$/);
 if(!m)return false;
 const unit=tidy(m[2]),accepted=[A.unit,...(A.units??[])].filter(Boolean).map(tidy);
 if((A.requireUnit&&!unit)||(unit&&!accepted.includes(unit)))return false;
 const n=arithmetic(m[1]), target=arithmetic(A.value);
 return Number.isFinite(n)&&Number.isFinite(target)&&Math.abs(n-target)<=1e-9*Math.max(1,Math.abs(target));
 }
 if(A.type==='table'||A.type==='steps'){
 const xs=String(input).split(/[;\n]+/).map(x=>x.trim()).filter(Boolean);
 return xs.length===A.values?.length&&xs.every((v,i)=>evaluateReply(v,A.values[i])===true);
 }
 return [A.value,...(A.values??[])].some(v=>tidy(v)===tidy(input));
}
export function normalizeSelection(s){
 let book=Object.hasOwn(BOOKS,s.book)?s.book:'workbook',part=/^[123]$/.test(s.part)?+s.part:2;
 return {book,part,page:/^[1-9]\d{0,2}$/.test(s.page)?+s.page:24};
}
export function isApproved(c){return c&&c.edition_target===2026&&c.edition_verified===true&&c.source_verified===true&&['verified','independently_verified','accepted','published'].includes(c.verification_status)&&Object.hasOwn(BOOKS,c.book)&&[1,2,3].includes(c.part)&&Number.isInteger(c.page)&&typeof c.id==='string'&&c.id.startsWith('peterson-')&&Array.isArray(c.steps)&&c.steps.length&&Array.isArray(c.hints)&&c.hints.length>=3&&c.answer!=null}
export function startAttempt(c,now=Date.now(),id=globalThis.crypto?.randomUUID?.()??'attempt-'+Math.random().toString(36).slice(2)){
 return {id,cardId:c.id,book:c.book,part:c.part,page:c.page,exercise:c.exercise,topic:c.topic,t:now,activeMs:0,answers:[],hints:0,viewed:false,practiceCorrect:[],status:'В процессе'};
}
export function updateAttempt(a,event){
 const b={...a,answers:[...a.answers],practiceCorrect:[...a.practiceCorrect]};
 if(event.type==='hint')b.hints=Math.min(3,b.hints+1);
 if(event.type==='view')b.viewed=true;
 if(event.type==='answer'){b.answers.push({result:event.correct,reply:String(event.reply??'').slice(0,200),time:event.t??Date.now()});b.status=event.correct?(b.viewed||b.hints?'Решил с подсказкой':'Решил самостоятельно'):event.correct===null?'В процессе':'Не справился'}
 if(event.type==='practice'&&event.correct===true&&!b.practiceCorrect.includes(event.index))b.practiceCorrect.push(event.index);
 if(b.practiceCorrect.length>=3)b.status='Закрепил';
 if(event.type==='time')b.activeMs+=Math.max(0,+event.ms||0);
 return b;
}
export function familyKey(storage,cardId){
 if(cardId===DEMO.id)return 'kuboschet-peterson-v1:demo';
 // Read the public family identifier only. Never copy the secret or sync details into the new journal.
 try{const id=(storage.getItem('cubeFamily')??'').split('.')[0];return 'kuboschet-peterson-v1:'+(/^[a-f0-9-]{36}$/.test(id)?id:'standalone')}catch{return 'kuboschet-peterson-v1:standalone'}
}
export function readAttempts(storage,key){
 try{const a=JSON.parse(storage.getItem(key)??'[]');return Array.isArray(a)?a.filter(x=>x&&typeof x.id==='string'&&Number.isFinite(x.t)):[]}catch{return []}
}
export function saveAttempt(storage,key,a){
 const prior=readAttempts(storage,key);const data=[a,...prior.filter(x=>x.id!==a.id)].sort((x,y)=>y.t-x.t);
 try{storage.setItem(key,JSON.stringify(data));return true}catch{return false}
}
export const novDate=t=>new Intl.DateTimeFormat('ru-RU',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Novosibirsk'}).format(t);
