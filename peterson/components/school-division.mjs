// Primary-school long division: remove the same terminal zeros from both
// operands, but restore the scale of a nonzero remainder before reporting it.
const whole=n=>Number.isSafeInteger(n)&&n>=0;
const positive=n=>whole(n)&&n>0;
const has=(x,key)=>Object.hasOwn(x,key);
const diagramKinds=new Set(['division','division_column','long_division']);
const divisionSign=new Set([':', '÷', '/', 'division']);

function powerOfTenCount(n){
 if(!positive(n))return null;
 let count=0;
 while(n>1&&n%10===0){n/=10;count++;}
 return n===1?count:null;
}

export function schoolDivision(a,b){
 // 0 itself has no expendable written digit. Its ordinary corner still works.
 if(!positive(a)||!positive(b))return null;
 let reducedDividend=a,reducedDivisor=b,scale=1,count=0;
 while(reducedDividend%10===0&&reducedDivisor%10===0){
  reducedDividend/=10;reducedDivisor/=10;scale*=10;count++;
 }
 if(!count)return null;
 const quotient=Math.floor(reducedDividend/reducedDivisor);
 const reducedRemainder=reducedDividend%reducedDivisor;
 return {a,b,dividend:a,divisor:b,reducedDividend,reducedDivisor,scale,count,quotient,
  reducedRemainder,remainder:reducedRemainder*scale};
}

function operand(d,aliases){
 const present=aliases.filter(k=>has(d,k));
 if(!present.length)return null;
 const value=d[present[0]];
 return whole(value)&&present.every(k=>d[k]===value)?value:null;
}

export function schoolDivisionFromDiagram(d){
 if(!d||typeof d!=='object'||Array.isArray(d)||
    (has(d,'kind')&&!diagramKinds.has(d.kind))||
    (has(d,'layout')&&!diagramKinds.has(d.layout))||
    ['operator','op'].some(k=>has(d,k)&&!divisionSign.has(d[k])))return null;
 const dividend=operand(d,['dividend','numerator','a']),divisor=operand(d,['divisor','denominator','b']);
 if(!positive(dividend)||!positive(divisor))return null;
 const explicitA=has(d,'originalDividend'),explicitB=has(d,'originalDivisor');
 if(explicitA!==explicitB)return null;
 let divisorScale=1,scaleKnown=false;
 if(has(d,'scale')){
  if(powerOfTenCount(d.scale)===null)return null;
  divisorScale=d.scale;scaleKnown=true;
 }
 if(has(d,'canceledZeros')){
  const count=d.canceledZeros;
  if(!whole(count)||count>15||(scaleKnown&&powerOfTenCount(divisorScale)!==count))return null;
  divisorScale=10**count;scaleKnown=true;
 }
 if(explicitA){
  const a=d.originalDividend,b=d.originalDivisor;
  if(!positive(a)||!positive(b))return null;
  const inferred=b/divisor;
  if(powerOfTenCount(inferred)===null||a!==dividend*inferred||b!==divisor*inferred||
     (scaleKnown&&inferred!==divisorScale))return null;
  divisorScale=inferred;
 }
 const a=dividend*divisorScale,b=divisor*divisorScale;
 if(!positive(a)||!positive(b))return null;
 // Legacy quotient and remainder fields, when present, are claims to check,
 // not data from which to infer a removed decimal place.
 const quotient=Math.floor(dividend/divisor),storedRemainder=dividend%divisor;
 if((has(d,'quotient')&&d.quotient!==quotient)||
    (has(d,'finalRemainder')&&d.finalRemainder!==storedRemainder*divisorScale)||
    (has(d,'reducedRemainder')&&d.reducedRemainder!==storedRemainder))return null;
 return schoolDivision(a,b);
}
