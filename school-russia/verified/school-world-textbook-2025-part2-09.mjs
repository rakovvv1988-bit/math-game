// Плешаков · Окружающий мир, учебник, ч. 2 · с. 9. Современная пагинация, не сверка печатного экземпляра 2025.
function rail(e){
 const art=[
  ['Вокзал и пути','<path d="M12 47l63-24 64 24v24H12z" fill="#b9c9c5" stroke="#799097" stroke-width="2"/><path d="M47 47v18m18-18v18m19-18v18m18-18v18" stroke="#849ba3" stroke-width="3"/><path d="M57 72l-28 47m49-47-10 47m25-47 10 47m4-47 30 47" stroke="#6b747c" stroke-width="3"/><path d="M45 77q13-15 32-2l1 29H37z" fill="#b46658"/><rect x="44" y="81" width="26" height="12" rx="3" fill="#d2e7e6"/>'],
  ['Электричка у платформы','<path d="M0 85h155v37H0z" fill="#cad2c9"/><rect x="13" y="38" width="129" height="45" rx="7" fill="#b56a5a"/><path d="M22 44h30v15H22zm38 0h24v15H60zm32 0h19v31H92zm26 0h17v15h-17z" fill="#d5e8e9"/><path d="M0 99h155" stroke="#cdad62" stroke-width="4" stroke-dasharray="8 5"/>']
 ];
 return e('div',{'aria-label':'Две сцены с железнодорожным транспортом',style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.6rem;margin:.75rem 0'},
   ...art.map(([title,shape])=>e('figure',{style:'display:grid;justify-items:center;gap:.45rem;margin:0;text-align:center'},
   e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="155" height="122" viewBox="0 0 155 122"><rect width="155" height="122" rx="13" fill="#eaf1ee"/>'+shape+'</svg>'),alt:'',width:155,height:122}),e('figcaption',{},title))));
}
export const worldTextbook2025Part2Page09={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:9,volume:'world-textbook-2',
 title:'Чтобы путь был счастливым',section:'Наша безопасность',lesson:null,partial:true,readingOnly:true,tasks:[],
 reading:[{kind:'rule',title:'Правила пассажира: поезд и вокзал',paragraphs:[
  'На вокзале держись рядом со взрослыми, с которыми приехал, и не оставляй вещи без присмотра. Не уходи с незнакомыми людьми. Чужой оставленный предмет не трогай: сообщи о нём сотруднику вокзала.',
  'Если потерялся, позвони своим взрослым или обратись к сотруднику вокзала. Не уходи с вокзала, чтобы искать их самостоятельно.',
  'На платформе не бегай, не катайся и не играй. Стой за линией безопасности. К движущемуся поезду не приближайся: в учебнике указан ориентир — держаться не ближе двух метров.',
  'В вагоне следи за вещами, не высовывайся из окна и без взрослого не переходи в другой вагон. В электричке не прислоняйся к дверям. Продолжение правил для поезда дальнего следования — на с. 10.'
 ],illustration:rail}]
};
