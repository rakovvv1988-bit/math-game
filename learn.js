let mode=0,helped=false,began=0,review=[],records={}
const levels=['Изучение','Закрепление','Проверка']
function greeting(){
 const last=log.filter(l=>l.answers.length).sort((a,b)=>b.t-a.t)[0]
 if(!last)return 0
 let a=last.answers,n=right(a)
 return n===a.length?38:n/a.length>=.8?39:40
}
function collect(){
 records={}
 for(let l of [...log].sort((a,b)=>a.t-b.t))for(let row of l.answers)remember(row)
}
function remember(row){let rows=records[row[0]]??=[];rows.push(row);if(rows.length>8)rows.shift()}
function info(key){
 let rows=records[key]||[],n=rows.length,last=rows.slice(-3),times=rows.filter(r=>r[3]>0&&!r[4]&&r[1]===r[2]).map(r=>r[3])
 let ms=times.length?times.reduce((x,y)=>x+y)/times.length:null
 let mastered=last.length===3&&last.every(r=>r[1]===r[2]&&!r[4]&&r[3]>0&&r[3]<=5000)
 let state=!n?0:mastered?3:rows[n-1][1]!==rows[n-1][2]?1:2
 return {state,rows,ms}
}
function modePicker(){return sec('Как тренируемся?',grid(levels.map((l,i)=>btn(l,'mode='+i+';home()',i===mode)),3,'modes')+'<p class=tip>'+['Выбери один из четырёх ответов. Разберём ошибку сразу и повторим пример.','Введи ответ сам. Если трудно, нажми «Подсказка».','Вводи ответы без подсказок. Разбор будет в конце.'][mode]+'</p>')}
function adaptive(){
 const groups=[[],[],[]],recent=run.answers.slice(-5).map(r=>r[0])
 for(let x=1;x<=10;x++)for(let y=1;y<=maxFactor;y++){
  let key=x+' × '+y;if(recent.includes(key))continue
  let {state,ms,rows}=info(key)
  let k=state===1?0:state===3?2:state===2&&(ms>5000||rows.at(-1)[4])?1:-1
  if(k===-1)(groups[3]??=[]).push([key,x*y]);else groups[k].push([key,x*y])
 }
 let roll=Math.random(),order=roll<.6?[0,3,1,2]:roll<.85?[1,3,0,2]:[2,3,1,0]
 let pool=order.map(i=>groups[i]).find(g=>g?.length)
 return pool[rand(0,pool.length-1)]
}
function newTask(){
 if(repeat.length)return repeat.shift()
 const idx=review.findIndex(item=>run.answers.length>=item.due)
 if(idx>=0)return review.splice(idx,1)[0].task
 let result=generate()
 if(result[0].includes(' × ')&&run.mode!==2)return adaptive()
 for(let n=0;n<10&&run.answers.slice(-5).some(r=>r[0]===result[0]);n++)result=generate()
 return result
}
function options(){
 let a=q[1],step=Number(q[0].split(' ')[2]),values=new Set([a])
 let options=[a+1,a-1,a+step,a-step,a+2,a-2,a+10,a-10].filter(x=>x>=0)
 while(values.size<4)values.add(options.splice(rand(0,options.length-1),1)[0])
 let result=[...values]
 for(let i=3;i>0;i--){let j=rand(0,i);[result[i],result[j]]=[result[j],result[i]]}
 return result
}
function showInput(hint=false){
 helped=run.mode===0||hint
 $('entry').hidden=helped
 $('answers').innerHTML=helped?grid(options().map((n,i)=>btn(n,'choose('+n+')',false,'option')),2):run.mode===1?btn('Подсказка','showInput(true)',false,'hint'):''
 if(helped){val='';$('out').textContent='?';$('msg').textContent='Выбери ответ'}
}
function choose(n){if(!run||locked)return;val=String(n);$('out').textContent=val;key(11,true)}
function saveTry(n){
 let r=[...q,n,Math.max(1,Date.now()-began),helped]
 run.answers.push(r);remember(r)
 if(n!==q[1]&&run.mode!==2&&!run.retry&&(!run.goal||run.answers.length<run.goal)){
  review.push({task:q,due:Math.min(run.answers.length+3,run.goal?run.goal-1:Infinity)})
 }
}
function explain(){
 $('msg').textContent=q[0]+' = '+q[1]+' · Запомни!'
 if(!priority&&window.mathVoice){
  mathVoice.eq=['равно',clips[45],[[12,0],[32,4]]]
  speakMath([...spoken(q[0]),'eq',...numberParts(q[1])],q[0]+' = '+q[1])
 }
 $('answers').innerHTML=btn('Дальше →','continueStudy()',false,'start')
}
function continueStudy(){if(run&&locked&&run.mode===0)next()}
function cellDetails(a,b){
 let key=a+' × '+b,{rows,ms,state}=info(key)
 $('cellDetails').innerHTML='<b>'+key+' = '+a*b+'</b> · '+['Ещё не решал','Изучаем','Закрепляем','Выучил'][state]+(rows.length?'<p>'+right(rows)+' из '+rows.length+' верно · '+pct(rows)+' · самостоятельно верно '+rows.filter(r=>r[2]===r[1]&&!r[4]).length+' · среднее время '+(ms?(ms/1000).toFixed(1)+' с':'—')+'</p>':'')
}
function progressMap(){
 if(!leave())return
 silence();collect();nav(true)
 let cells='<b>×</b>',total=0
 for(let b=1;b<=10;b++)cells+='<b>'+b+'</b>'
 for(let a=1;a<=10;a++){
 cells+='<b>'+a+'</b>'
 for(let b=1;b<=10;b++){let state=info(a+' × '+b).state;total+=state===3?1:0;cells+='<button aria-label="'+a+' на '+b+'" class="s'+state+'" onclick="cellDetails('+a+','+b+')">'+a*b+'</button>'}}
 $('app').innerHTML=box('<h1>Карта умножения</h1><h3>Освоено '+total+' из 100</h3><div class=matrix>'+cells+'</div><p class=legend>⬜ Нет попыток　🟥 Изучаем　🟨 Закрепляем　🟩 Выучил</p><div id=cellDetails class=stat>Нажми на ячейку, чтобы посмотреть результат.</div><p>Зелёный цвет дают три верных ответа подряд без вариантов и подсказок, каждый за 5 секунд или быстрее. Статистика учитывает последние 8 попыток. Время — среднее по верным самостоятельным ответам с замером.</p>'+btn('Журнал уроков','historyView()',false,'link')+btn('К тренировке','home()',false,'start'))
 scrollTo(0,0)
}
function breakdown(l){
 return '<details><summary>Точность и скорость по примерам</summary>'+[...new Set(l.answers.map(r=>r[0]))].map(k=>{
 let rows=l.answers.filter(r=>r[0]===k),times=rows.filter(r=>r[3]&&r[2]!=null)
 return '<p>'+k+' · '+pct(rows)+' · '+(times.length?(times.reduce((s,r)=>s+r[3],0)/times.length/1000).toFixed(1)+' с':'—')+' · с вариантами '+rows.filter(r=>r[4]).length+'</p>'
 }).join('')+'</details>'
}
