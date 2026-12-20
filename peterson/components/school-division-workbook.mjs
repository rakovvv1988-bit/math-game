import {schoolDivision,schoolDivisionFromDiagram} from './school-division.mjs?v=20261220-r45';
import {divisionArchetype,lessonDiagram} from './archetypes.mjs?v=20261220-r45';

const exactOriginal=new Set(['peterson-workbook-2-022-2a','peterson-workbook-2-026-2a']);
const originalsFirst=new Set([...exactOriginal,'peterson-ref2025-workbook-2-063-1-3a','peterson-ref2025-workbook-2-063-2-3a']);
const remainderDrillIds=new Set([
 'peterson-workbook-2-026-3',
 'peterson-ref2025-workbook-2-061-3','peterson-ref2025-workbook-2-063-1-3a','peterson-ref2025-workbook-2-063-1-3b',
 'peterson-ref2025-workbook-2-063-2-3a','peterson-ref2025-workbook-2-063-2-3b',
]);
const divisionKinds=new Set(['division','division_column','long_division']);
const formatted=new Intl.NumberFormat('ru-RU');
const n=x=>formatted.format(x);
const proofShape=(value,q,r)=>typeof value==='number'?value===q&&r===0:
 !!value&&typeof value==='object'&&value.quotient===q&&value.remainder===r;

function writtenPairs(card){
 const v=card.visualization, type=v?.kind, summary=String(card.prompt_summary??'');
 if(/устно|не\s+(?:надо\s+|нужно\s+)?(?:решать\s+)?уголком/iu.test(summary))return null;
 const matchesSpecial=card.id==='peterson-ref2025-workbook-3-059-27'&&
  /204\s*800\s*:\s*500(?!\d)/u.test(summary)&&/49\s*562\s*000\s*:\s*7000(?!\d)/u.test(summary);
 if(matchesSpecial)return {rows:[[204800,500],[49562000,7000]],paired:true};
 // Verify the conversion in the underlying card before offering this diagram in grams.
 if(card.id==='peterson-ref2025-workbook-2-031-3'&&type==='division'&&v.dividend===2430&&v.divisor===7&&
  /243\s*кг/u.test(summary)&&/700\s*г/u.test(summary))
  return {rows:[[243000,700]],paired:true,units:'г'};
 if(type==='division_sequence'||(type==='remainders'&&remainderDrillIds.has(card.id))){
  const p=v.problems??v.examples;
  if(!Array.isArray(p)||p.length<1||p.length>12||!p.every(x=>Array.isArray(x)&&x.length===2))return null;
  return {rows:p};
 }
 if(!divisionKinds.has(type)||!['long_division','division','division_remainder'].includes(card.type))return null;
 const d=schoolDivisionFromDiagram(v);
 return d?{rows:[[d.dividend,d.divisor]]}:null;
}
export function schoolWorkbookModel(card){
 if(!card||card.book!=='workbook'||card.source_verified!==true||typeof card.id!=='string'||
   !((card.mode==='reference-2025'&&card.reference_year===2025&&card.edition_verified===false&&card.reference_status==='independently_verified')||
   (card.mode==null&&card.edition_target===2026&&card.edition_verified===true&&card.verification_status==='independently_verified')))return null;
 const data=writtenPairs(card);
 if(!data)return null;
 const {rows,paired=false,units=null}=data;
 const answers=Array.isArray(card.answer)?card.answer:[card.answer];
 if(answers.length!==rows.length*(paired?2:1))return null;
 const examples=rows.map(([a,b],i)=>{
  let old;try{old=divisionArchetype(a,b)}catch{return null;}
  if(paired?answers[i*2]!==old.quotient||answers[i*2+1]!==old.remainder:!proofShape(answers[i],old.quotient,old.remainder))return null;
  const reduced=schoolDivision(a,b);
  return {a,b,reduced};
 });
 if(examples.some(x=>x==null)||!examples.some(x=>x.reduced))return null;
 return {examples,originalFirst:originalsFirst.has(card.id),explicitOriginal:exactOriginal.has(card.id),units};
}
export function schoolOriginalSetup(model){
 const x=model?.examples?.[0];
 return model?.explicitOriginal&&x?{kind:'division',dividend:x.a,divisor:x.b}:null;
}
export function keepSchoolNotebookLine(card,line){
 return !(card.id==='peterson-workbook-2-026-3'&&typeof line==='string'&&/^В схемах показаны оба деления с исходными числами/u.test(line));
}
const terms={1:'по одному конечному нулю',2:'по два конечных нуля',3:'по три конечных нуля',4:'по четыре конечных нуля'};
export function renderSchoolWorkbook(model,E){
 if(!model||typeof E!=='function')return null;
 const shown=Number.MAX_SAFE_INTEGER;
 const orig=x=>lessonDiagram({kind:'division',dividend:x.a,divisor:x.b},shown,E);
 const mark=(x,k)=>{
  const raw=n(x);return E('span',{class:'school-division-number'},raw.slice(0,-k),E('del',{class:'school-division-zeros'},raw.slice(-k)));
 };
 const rendered=model.examples.map((x,i)=>{
  const d=x.reduced;
  if(!d)return E('section',{class:'school-division-case'},
   E('p',{class:'school-division-rule'},'Пример '+(i+1)+': общих конечных нулей нет.'),
   orig(x));
  const termsText=terms[d.count]??'по '+d.count+' конечных нулей';
  const unit=model.units?' '+model.units:'';
  const verification=n(d.quotient)+' × '+n(d.divisor)+(d.remainder?' + '+n(d.remainder):'')+' = '+n(d.dividend);
  return E('section',{class:'school-division-case','data-school-reduction':d.count},
   model.originalFirst?E('div',{class:'school-division-original'},
    E('strong',{},model.explicitOriginal?'Сначала деление с исходными числами по условию':'Исходное деление для сравнения'),orig(x)):null,
   E('p',{class:'school-division-rule'},(model.originalFirst?'Теперь сравни с короткой записью. ':'')+
    'Зачёркиваем '+termsText+' у делимого и делителя.'+(unit?' Обе величины в граммах.':'')),
   E('p',{class:'school-division-equation'},
    mark(d.dividend,d.count),' : ',mark(d.divisor,d.count),' = ',
    E('span',{class:'school-division-number'},n(d.reducedDividend)),' : ',E('span',{class:'school-division-number'},n(d.reducedDivisor))),
   lessonDiagram({kind:'division',dividend:d.reducedDividend,divisor:d.reducedDivisor,scale:d.scale},shown,E),
   d.remainder?E('p',{class:'school-division-remainder'},
    'Остаток в сокращённой записи: '+n(d.reducedRemainder)+'. Возвращаем его к исходным числам: '+n(d.reducedRemainder)+' × '+n(d.scale)+' = '+n(d.remainder)+unit+'.'):null,
   E('p',{class:'school-division-proof'},E('strong',{},'Проверка с исходными числами: '),verification));
 });
 return E('div',{class:'school-division-worked','aria-label':'Школьная запись деления уголком'},rendered);
}
