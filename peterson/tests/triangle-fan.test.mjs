
import test from 'node:test';
import assert from 'node:assert/strict';
import {answerShape,gradeFields,lessonDiagram,triangleFanData} from '../components/archetypes.mjs';
import {readFile} from 'node:fs/promises';

const pure={kind:'triangle_fan',rays:4,bases:2};
const node=(tag,attrs={},...children)=>({tag,attrs,children:children.flat(Infinity).filter(x=>x!=null),
 setAttribute(k,v){this.attrs[k]=v},append(...c){this.children.push(...c)},replaceChildren(...c){this.children=c},
 set textContent(x){this.children=[x]},
 get textContent(){return this.children.map(c=>typeof c==='object'?c.textContent:String(c)).join(' ')}
});
const doc={createElementNS(ns,tag){assert.equal(ns,'http://www.w3.org/2000/svg');return node(tag)}};
const all=(n,match)=>typeof n!=='object'?[]:(match(n)?[n]:[]).concat(n.children.flatMap(x=>all(x,match)));
const tags=(n,tag)=>all(n,x=>x.tag===tag), byClass=(n,cls)=>all(n,x=>x.attrs.class===cls);
const press=(n,label)=>all(n,x=>x.tag==='button'&&(x.attrs['aria-label']===label||x.textContent===label))[0];
test('enumerates distinct pairs once for each base with no fake geometry from invalid dimensions',()=>{
 assert.deepEqual(triangleFanData(pure).pairs,[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]);
 for(let r=2;r<=6;r++)for(let b=1;b<=3;b++){
  const d=triangleFanData({...pure,rays:r,bases:b});
  assert.equal(d.perBase,r*(r-1)/2);assert.equal(d.total,d.perBase*b);
  assert.equal(new Set(d.pairs.map(x=>x.join(','))).size,d.perBase);
  assert.ok(d.pairs.every(([x,y])=>1<=x&&x<y&&y<=r));
 }
 for(const v of [{rays:1},{rays:7},{bases:0},{bases:4},{rays:4.5},{rays:'4'},{bases:null}]){
  assert.equal(lessonDiagram({...pure,...v},1,node,doc),null);
 }
});
test('Solve shows original abstract topology only: four rays, two crossbars, no count or overlay',()=>{
 const n=lessonDiagram(pure,0,node,doc);
 assert.equal(byClass(n,'fan-ray').length,4);assert.equal(byClass(n,'fan-base').length,2);
 assert.equal(tags(n,'button').length,0);assert.equal(tags(n,'polygon').length,0);
 assert.doesNotMatch(n.textContent,/Всего|из 6|12/);
 const rays=byClass(n,'fan-ray'),bars=byClass(n,'fan-base');
 assert.ok(rays.every(r=>r.attrs.x1===rays[0].attrs.x1&&r.attrs.y1===rays[0].attrs.y1));
 for(const b of bars){
  assert.equal(b.attrs.y1,b.attrs.y2);
  assert.ok(rays.every(r=>{
   const t=(Number(b.attrs.y1)-Number(r.attrs.y1))/(Number(r.attrs.y2)-Number(r.attrs.y1));
   const x=Number(r.attrs.x1)+(Number(r.attrs.x2)-Number(r.attrs.x1))*t;
   return x>=Number(b.attrs.x1)-1e-8&&x<=Number(b.attrs.x2)+1e-8;
  }));
 }
 assert.match(n.textContent,/Каждая перекладина пересекает все лучи/);
 assert.equal(tags(n,'svg')[0].attrs['aria-hidden'],'true');
 assert.match(tags(n,'svg')[0].attrs.viewBox,/^0 0 [0-9]+ [0-9]+$/);
 assert.equal(tags(n,'svg')[0].attrs.width,undefined);
});
test('steps reveal one base, two bases and then totals; native controls update highlighted triangle and the accessible explanation',()=>{
 const a=lessonDiagram(pure,1,node,doc);
 assert.equal(tags(a,'button').length,7);assert.equal(press(a,'Нижняя перекладина'),undefined);
 assert.ok(press(a,'Лучи 1 и 2'));assert.match(a.textContent,/Вариант 1 из 6/);assert.doesNotMatch(a.textContent,/Всего/);
 const b=lessonDiagram(pure,2,node,doc),button=press(b,'Лучи 3 и 4');
 assert.equal(press(b,'Нижняя перекладина').attrs['aria-pressed'],'true');
 const before=byClass(b,'fan-triangle')[0].attrs.points;
 button.attrs.onclick();
 assert.equal(button.attrs['aria-pressed'],'true');assert.equal(press(b,'Лучи 1 и 2').attrs['aria-pressed'],'false');
 assert.match(b.textContent,/Нижняя перекладина: лучи 3 и 4/);
 const lower=byClass(b,'fan-triangle')[0].attrs.points;
 assert.notEqual(lower,before);press(b,'Верхняя перекладина').attrs.onclick();
 assert.equal(press(b,'Лучи 3 и 4'),button);assert.notEqual(byClass(b,'fan-triangle')[0].attrs.points,lower);
 assert.match(b.textContent,/Верхняя перекладина: лучи 3 и 4.*Вариант 6 из 6/);assert.doesNotMatch(b.textContent,/Всего/);
 assert.match(lessonDiagram(pure,3,node,doc).textContent,/6 \+ 6 = 12/);
 assert.match(lessonDiagram(pure,Number.MAX_SAFE_INTEGER,node,{}).textContent,/6 \+ 6 = 12/);
});
test('exact card and three author practice tasks preserve correct answer and route guards',async()=>{
 const raw=await readFile(new URL('../data/workbook/part-2/peterson-workbook-2-025-2-4-star.json',import.meta.url),'utf8');
 const c=JSON.parse(raw);
 assert.deepEqual(c.visualization,pure);assert.equal(c.answer,12);
 assert.match(c.prompt_summary,/Введи общее количество/);assert.doesNotMatch(c.prompt_summary,/12|6 \+/);
 assert.equal(gradeFields(answerShape(c.answer),['12']),true);assert.equal(gradeFields(answerShape(c.answer),['6']),false);
 const a=[{rays:3,bases:2},{rays:4,bases:3},{rays:5,bases:1}];
 assert.deepEqual(c.practice.map(p=>p.answer),a.map(x=>triangleFanData(x).total));
});
