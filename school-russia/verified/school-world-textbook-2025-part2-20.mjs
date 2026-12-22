// Плешаков · Окружающий мир, учебник, ч. 2 · с. 20. Современная пагинация, не сверка печатного экземпляра 2025.
function storm(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="510" height="164" viewBox="0 0 510 164"><rect width="510" height="164" rx="18" fill="#435b7a"/><path d="M22 35q35-25 64-12 38-23 89 6 35 0 58 22H22zM306 35q33-25 66-13 48-21 98 18 15 1 32 14H300z" fill="#546b8a"/><path d="M0 130q62-22 111-11 38-29 85-6 68-26 144 7 30-29 82-8 43-11 88 12v40H0z" fill="#263e56"/><path d="M293 23l-39 49 24 1-41 64 64-77-27-1z" fill="#f3ddb0"/><path d="M251 77l-35 16-13 30m78-61 32 12 16 24" fill="none" stroke="#f3ddb0" stroke-width="2.7" stroke-linecap="round"/><path d="M0 141q81-20 174-3t181-2 155 2v26H0z" fill="#2d4d62"/></svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Молния из грозовых облаков над тёмным горизонтом',width:510,height:164,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
}
const discussion='Вспомни и подумай';
const points=[
 'Не прячься под высоким деревом, особенно если оно стоит отдельно.',
 'Не купайся и отойди от берега и воды.',
 'Держись в стороне от металлических ограждений и решёток. Не используй металлические предметы как укрытие.'
];
export const worldTextbook2025Part2Page20={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:2,page:20,volume:'world-textbook-2',
 title:'Природа и наша безопасность',section:'Наша безопасность',lesson:null,partial:true,first:1,
 introParagraphs:['Тема урока — как действовать при грозе, узнавать опасные растения и грибы и безопасно вести себя рядом с животными.'],
 sections:[{id:'discussion',title:discussion,technicalNumbers:[1,2],unnumbered:true}],
 tasks:[
  {number:1,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Вспомни, как вести себя на воде и в лесу. Какие ядовитые грибы и ягоды ты можешь назвать?',
   work:['Купайся только в разрешённом месте под присмотром взрослого. В лесу не уходи от сопровождающих и не пробуй незнакомые ягоды или грибы. Примеры опасных: мухомор, бледная поганка, вороний глаз и волчье лыко.'],
   steps:['Даже если гриб или ягода похожи на рисунок, этого недостаточно, чтобы определить, можно ли их есть.']},
  {number:2,displayNumber:'',unnumbered:true,section:discussion,sectionId:'discussion',
   prompt:'Какие опасности могут быть связаны с живой природой, а какие — с неживой?',
   work:['Из неживой природы опасны, например, молния, течение и тонкий лёд. Из живой — ядовитые растения и грибы, укусы или нападение животных.'],
   steps:['Для каждого примера назови одно безопасное действие: уйти с открытого места при грозе, не выходить на лёд, не трогать незнакомые грибы.']}
 ],
 afterTasks:[{after:2,kind:'rule',title:'Как вести себя во время грозы',text:points.join(' '),paragraphs:points,illustration:storm},{after:2,kind:'reading',text:'Важно: если слышен гром, ищи со взрослым надёжное укрытие — закрытое здание или автомобиль с жёсткой крышей, а не навес.'}]
};
