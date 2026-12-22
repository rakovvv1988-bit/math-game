// Плешаков · Окружающий мир, учебник, ч. 1 · с. 25. Современная пагинация, не сверка печатного экземпляра 2025.
function islandEnd(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="510" height="174" viewBox="0 0 510 174"><rect width="510" height="174" rx="18" fill="#dbeef1"/><path d="M0 124q46-55 102-30t120-3q72-30 129 1t159-7v56H0z" fill="#a5be9a"/><path d="M0 140q78 12 156 0t165 0 189 0v34H0z" fill="#8fbbd1"/><g fill="#fdf9ea" stroke="#71928b" stroke-width="2"><circle cx="158" cy="84" r="60"/><circle cx="362" cy="84" r="52"/></g><path d="M20 92h60m-9-6 10 6-10 6" fill="none" stroke="#bc7f4e" stroke-width="3"/><g fill="#c9956f" stroke="#735d51" stroke-width="2.5" stroke-linecap="round"><path d="M135 111q-7-19-3-39 3-13 9-17l2-14 11 11 15-9 4 16q17 7 15 21-1 9-16 11 10 9 10 21z"/><path d="M181 112q25 12 31-4" fill="none"/><circle cx="151" cy="65" r="2" fill="#614b47"/><circle cx="168" cy="68" r="2" fill="#614b47"/><path d="M155 77q3 4 8 0" fill="none"/></g><g stroke="#776157" stroke-width="2" fill="#b9a497"><g transform="translate(341 62)"><ellipse rx="13" ry="9"/><circle cx="13" cy="-2" r="6"/><path d="M-12 2q-10 12-17 1" fill="none"/></g><g transform="translate(375 82)"><ellipse rx="13" ry="9"/><circle cx="13" cy="-2" r="6"/><path d="M-12 2q-10 12-17 1" fill="none"/></g><g transform="translate(352 106)"><ellipse rx="13" ry="9"/><circle cx="13" cy="-2" r="6"/><path d="M-12 2q-10 12-17 1" fill="none"/></g></g></svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Продолжение схемы: слева в круге кошка, справа в отдельном круге крысы. Стрелка к кошке приходит со страницы 24.',width:510,height:174,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
}
export const worldTextbook2025Part1Page25={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:25,volume:'world-textbook-1',
 title:'Что такое экология',section:'Как устроен мир',lesson:null,partial:true,first:1,
 introParagraphs:['Продолжение истории с острова. В учебном рассказе вредные вещества попали с растений в насекомых, затем в ящериц и кошек. Когда кошек стало меньше, крысы расплодились. В рассказе людям пришлось привезти кошек обратно. Этот пример помогает понять, зачем заранее думать о последствиях вмешательства в природу.'],
 sections:[{id:'discussion',title:'Расскажи по схеме',technicalNumbers:[1],unnumbered:true}],
 tasks:[{number:1,displayNumber:'',unnumbered:true,section:'Расскажи по схеме',sectionId:'discussion',
  prompt:'Проследи по рисунку на развороте, в каком порядке произошли события. Перескажи их.',
  work:['Вещества попали на растения. Тараканы ели эти растения, ящерицы ловили тараканов, а кошки — ящериц. Так воздействие передалось дальше по пищевой цепочке.','Кошек стало меньше, и крысы начали быстрее размножаться. Когда кошек привезли снова, с крысами удалось справиться.'],
  steps:['Начни с действия людей, затем перечисли звенья цепочки: растение, таракан, ящерица, кошка. В конце объясни, почему стало больше крыс.']}
 ],
 afterTasks:[{after:1,kind:'reading',text:'Правая часть схемы к рассказу.',illustration:islandEnd}]
};
