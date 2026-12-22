// Плешаков · Окружающий мир, учебник, ч. 2 · с. 16. Современная пагинация, не сверка печатного экземпляра 2025.
function hazards(e){
 const art=[
  ['Балкон и перила','<rect x="17" y="13" width="54" height="42" rx="3" fill="#c6dce2" stroke="#79949e" stroke-width="2"/><path d="M12 52h64m-59 0v16m13-16v16m14-16v16m14-16v16m13-16v16M10 69h68" fill="none" stroke="#607d88" stroke-width="3"/><path d="M30 14v35m28-35v36" stroke="#94adb4" stroke-width="2"/>'],
  ['Открытое окно','<rect x="23" y="13" width="47" height="46" rx="3" fill="#e1ebe9" stroke="#79949e" stroke-width="3"/><path d="M23 13l-12 9v35l12 2m25-45v44M13 63h64" fill="none" stroke="#6b8a97" stroke-width="3"/><path d="M28 34h17m6 0h15" stroke="#a9c5cc" stroke-width="2"/>'],
  ['Лифт — не место для игр','<rect x="23" y="10" width="47" height="58" rx="4" fill="#d1dfdf" stroke="#7896a0" stroke-width="2.5"/><path d="M45 10v58m29-38h5m-5 9h5" stroke="#68828f" stroke-width="2.7"/><path d="M36 24h18l-9-9zm0 28h18l-9 9z" fill="#7896a0"/>']
 ];
 return e('div',{'aria-label':'Три места дома, где необходима осторожность',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:.5rem;margin:.75rem 0'},
   ...art.map(([title,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="86" height="80" viewBox="0 0 86 80"><rect width="86" height="80" rx="12" fill="#eff3eb"/>'+shape+'</svg>'),alt:'',width:86,height:80}),e('figcaption',{},title))));
}
const discussion='Вспомни и обсуди';
export const worldTextbook2025Part2Page16={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:16,volume:'world-textbook-2',
 title:'Опасные места',section:'Наша безопасность',lesson:null,partial:true,first:1,
 introParagraphs:['Тема урока — как замечать опасные места в квартире, доме, дворе и вокруг них и выбирать безопасное поведение.'],
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1,2],unnumbered:true}],
 tasks:[
  {number:1,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Вспомни правила безопасности дома. Как действовать при неожиданной встрече с незнакомым человеком?',
   work:['Не открывай дверь неизвестному человеку и не уходи с ним. Если кто-то настаивает, отойди в безопасное место и сообщи взрослому, которому доверяешь.'],
   steps:['Если тебе угрожают, зови на помощь. В опасной ситуации можно звонить 112. Дома заранее узнай, к кому из взрослых обратиться.']},
  {number:2,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Обсудите, чем опасны балкон, подоконник, лифт, стройплощадка, подстанция, пустырь, парк и лес. Сравните выводы с учебником.',
   work:['У окна и на балконе можно упасть. В лифте опасно играть или самостоятельно открывать двери. На стройке и у подстанции есть риск травмы или удара током. В безлюдном месте, большом парке или лесу можно потеряться или остаться без помощи.'],
   steps:['Предложи безопасную замену: для игры выбери площадку, не заходи за ограждения, гуляй по знакомому маршруту и согласуй его со взрослыми.']}
 ],
 afterTasks:[{after:2,kind:'rule',title:'В квартире и в доме',
  text:'Не садись на перила и не наклоняйся через них; не играй на балконе в подвижные игры. Не залезай на подоконник и не высовывайся из открытого окна. Москитная сетка не защищает от падения.',
  illustration:hazards}]
};
