import {isApproved} from './core.mjs?v=20261220-r40';
import {divisionArchetype,lessonDiagram} from './archetypes.mjs?v=20261220-r40';

const MAX_LINES=18, MAX_LINE=320, MAX_EXAMPLES=12;
const DIVISION_KINDS=new Set(['division','division_column','long_division','division_sequence']);

// This renderer accepts only upstream-verified, numbered workbook cards. The route
// and reference manifests still decide what a page can publish; this adds no routes.
function cardScope(c){
 if(c?.book!=='workbook'||![1,2,3].includes(c.part)||!Number.isInteger(c.page)||c.page<1||c.page>64||typeof c.id!=='string')return false;
 const ref=c.mode==='reference-2025';
 const prefix=(ref?'peterson-ref2025':'peterson')+'-workbook-'+c.part+'-'+String(c.page).padStart(3,'0')+'-';
 if(!c.id.startsWith(prefix)||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(c.id.slice(prefix.length)))return false;
 return ref?c.reference_year===2025&&c.edition_verified===false&&c.source_verified===true&&
  c.reference_status==='independently_verified'&&c.locator_mode!=='lesson-only':
  c.mode==null&&c.edition?.year===2026&&!!isApproved(c);
}
const unsafe=/(?:<\/?[a-z][a-z0-9:-]*(?:\s[^>\n]*|\s*\/)?>|<\s*[!?]|(?:https?|javascript|data|mailto|ftp):|www\.|[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF])/iu;
function textLines(raw){
 if(typeof raw!=='string'||raw.length>MAX_LINE*MAX_LINES||unsafe.test(raw))return [];
 const lines=raw.split(/\r\n?|\n/u).map(s=>s.trim()).filter(Boolean);
 return lines.length<=MAX_LINES&&lines.every(s=>s.length<=MAX_LINE)?lines:[];
}
function writingLines(card){
 const nb=card.notebook;
 const sources=typeof nb==='string'?[nb]:
  nb&&typeof nb==='object'?[nb.summary,...(Array.isArray(nb.lines)?nb.lines.slice(0,MAX_LINES).map(x=>typeof x==='string'?x:x?.text):[]),nb.answer]:[];
 const lines=[...new Set(sources.flatMap(textLines))].slice(0,MAX_LINES);
 if(lines.length)return lines;
 // Missing notebook prose: only short mathematical actions already recorded on
 // the card. Do not copy prompts, source text, hints, explanations or raw answer.
 return [...new Set((Array.isArray(card.steps)?card.steps:[]).slice(0,MAX_LINES)
  .flatMap(step=>textLines(typeof step==='string'?step:step?.operation??step?.math))
  .map(line=>line.replace(/^(?:→\s*)/u,''))
  .filter(line=>/^[xXхХ\d.,:;=≈≠<>≤≥+\-−×·÷/() \u00a0\u202f]+$/u.test(line)&&/\d/.test(line)&&/[=≈≠<>≤≥]/u.test(line)))];
}
function operands(raw){
 const a=Array.isArray(raw)&&raw.length===2?raw[0]:raw?.dividend??raw?.numerator??raw?.a;
 const b=Array.isArray(raw)&&raw.length===2?raw[1]:raw?.divisor??raw?.denominator??raw?.b;
 try{divisionArchetype(a,b);return {a,b};}catch{return null;}
}
function writingAngles(card){
 const v=card.visualization,nb=card.notebook;
 for(const raw of [v,nb]){
  const kind=raw?.kind??raw?.layout;
  if(!DIVISION_KINDS.has(kind))continue;
  const one=operands(raw);
  if(one){
   const scale=raw.scale;
   if(Number.isSafeInteger(scale)&&scale>1){
    const originalA=one.a*scale,originalB=one.b*scale;
    const consistent=(raw.originalDividend==null||raw.originalDividend===originalA)&&
     (raw.originalDivisor==null||raw.originalDivisor===originalB);
    if(!consistent)continue;
    const restored=operands([originalA,originalB]);
    if(restored)return {kind:'division',...restored};
    return {kind:'division',...one,scale};
   }
   return {kind:'division',...one};
  }
  const supplied=raw.problems??raw.examples;
  if(!Array.isArray(supplied)||supplied.length<1||supplied.length>MAX_EXAMPLES)continue;
  const examples=supplied.map(operands);
  if(examples.every(Boolean))return {kind:'division_sequence',examples};
 }
 return null;
}

export function virtualWritingModel(card){
 if(!cardScope(card))return null;
 const lines=writingLines(card), angle=writingAngles(card);
 return lines.length||angle?{lines,angle}:null;
}

export function renderVirtualWriting(card,{revealed=false,E}={}){
 if(typeof E!=='function')return null;
 const model=virtualWritingModel(card);
 if(!model)return null;
 const wrapper={'data-revealed':revealed===true?'true':'false',class:'vw-writing','aria-label':'Запись в тетради'};
 if(revealed!==true){
  return E('div',wrapper,E('div',{class:'vw-writing-empty','aria-hidden':'true'},
   E('span',{},''),E('span',{},''),E('span',{},'')));
 }
 const angle=model.angle?lessonDiagram(model.angle,Number.MAX_SAFE_INTEGER,E):null;
 if(!angle&&!model.lines.length)return null;
 return E('div',wrapper,
  angle?E('div',{class:'vw-writing-angles'},angle):null,
  model.lines.length?E('ol',{class:'vw-writing-lines'},model.lines.map(line=>E('li',{class:'vw-writing-line'},line))):null);
}
