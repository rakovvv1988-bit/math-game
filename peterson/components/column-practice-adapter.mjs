// Admit only a self-contained written arithmetic exercise with the same original grade.
const digits = '(?:0|[1-9][0-9]{0,2}(?:[ \u00a0\u202f][0-9]{3})+|[1-9][0-9]*)';
const practiceText = new RegExp(
 '^(?:вычисли\\s+)?('+digits+')\\s*([+\\-−×xх*·:÷/])\\s*('+digits+')'
 +'(?:\\s+(в\\s+столбик|столбиком|уголком|углом|с\\s+остатком))?\\s*(?:=\\s*\\??|[.?!])?$','iu'
);
const answerKeysAre = (value,keys) => value && typeof value==='object' && !Array.isArray(value)
 && Object.keys(value).length===keys.length && keys.every(k=>Object.hasOwn(value,k));
const numberAnswer = a => typeof a==='number' ? a : answerKeysAre(a,['type','value'])&&a.type==='number'?a.value:null;
const sameInteger = (a,b) => Number.isSafeInteger(a)&&a===b;
const opMap = {'+':'+','-':'-','−':'-','×':'*','x':'*','х':'*','*':'*','·':'*',':':'/','÷':'/','/':'/'};
const groupedNumber = s => Number(s.replace(/[ \u00a0\u202f]/g,''));

export function columnPracticeFor(q){
 if(!q||typeof q!=='object'||Array.isArray(q)||Object.keys(q).some(k=>!['prompt','prompt_summary','answer','input'].includes(k)))return null;
 const prompt=q.prompt_summary??q.prompt;
 if(typeof prompt!=='string'||prompt.length>100||/[\r\n]/.test(prompt))return null;
 const m=practiceText.exec(prompt.trim());
 if(!m)return null;
 const a=groupedNumber(m[1]), b=groupedNumber(m[3]),op=opMap[m[2].toLowerCase()];
 const suffix=m[4]?.toLowerCase()??'';
 if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a>99999999||b>99999999
  ||(op==='*'&&(a>99999||b>99999))||(op!=='/'&&/остатком|углом|уголком/.test(suffix)))return null;
 const qr=answerKeysAre(q.answer,['quotient','remainder']);
 if(q.input!=null&&(!answerKeysAre(q.input,['kind'])||q.input.kind!==(qr?'remainder':'number')))return null;
 if(op==='/'){
  if(b===0||b>99999)return null;
  const value=Math.floor(a/b), remainder=a%b;
  if(qr?(!sameInteger(q.answer.quotient,value)||!sameInteger(q.answer.remainder,remainder)):
   (remainder!==0||/остатком/.test(suffix)||!sameInteger(numberAnswer(q.answer),value)))return null;
  return {a,b,op,value,remainder};
 }
 const value=op==='+'?a+b:op==='-'?a-b:a*b;
 return value>=0&&sameInteger(numberAnswer(q.answer),value)?{a,b,op,value}:null;
}

export function acceptsColumnCompletion(expected,received){
 return !!expected&&!!received&&['a','b','op','value','remainder'].every(k=>expected[k]===received[k]);
}
