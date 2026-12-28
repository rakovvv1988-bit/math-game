import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const atlas=readFileSync(new URL('../school-russia/atlas.mjs',import.meta.url),'utf8');
const env=()=>{const doc={createElement(){return {attrs:{},style:{},setAttribute(k,v){this.attrs[k]=v},hasAttribute(k){return k in this.attrs},remove(){this.field.nextElementSibling=null}}}};
return Function('document',atlas.slice(atlas.indexOf('function srwBindPaperAnswers('),atlas.indexOf('function srwTools('))+';return [srwBindPaperAnswers,srwShowPaperAnswers]')(doc)};
for(const [page,num,answers] of [[3,2,['Растения','Грибы','Животные','Бактерии']],[4,4,['2','3','1','5','6','4']]]){
 test('sheet '+page+': solution reveal preserves typed draft and never credits it',()=>{
 const [bind,show]=env(),lbl=page===3?'Место для ответа':'Место для номера';
 const fields=answers.map((_,j)=>({label:lbl,value:'мой '+j,dataset:{},style:{display:'block'},getAttribute(){return this.label},setAttribute(k,v){this.label=v},after(n){n.field=this;this.nextElementSibling=n}}));
 const task={querySelectorAll:s=>s==='input'?fields:fields.filter(f=>'srwPaperAnswer' in f.dataset)};
 const d={closest:()=>({parentElement:task})},solution={querySelectorAll:()=>answers.map(a=>({textContent:a,getAttribute:()=>page===3?a:'Номер '+a}))};
 const sheet={subject:'world',kind:'workbook',year:2025,part:1,page};bind(task,{...sheet,year:2026},num,solution);assert.equal(fields[0].dataset.srwPaperAnswer,undefined);
 bind(task,sheet,num,solution);assert.deepEqual(fields.map(f=>f.dataset.srwPaperAnswer),answers);
 for(const state of [true,true,false,true,false]){show(d,state);for(const [j,f] of fields.entries()){assert.equal(f.value,'мой '+j);assert.equal(f.style.display,state?'none':'block');assert.equal(f.nextElementSibling?.textContent,state?answers[j]:undefined)}}
 });
}

test('workbook detail action uses agreed wording',()=>{
 const action=atlas.slice(atlas.indexOf('function srwTools('));
 assert.ok(action.includes('<details data-srw-solution><summary>Подробнее разобрать решение</summary></details>'));
 assert.ok(!action.includes('<details data-srw-solution><summary>Подробный разбор</summary></details>'));
});
