// Плешаков · Окружающий мир, учебник, ч. 1 · с. 10. Модель современного указателя, не сверка печатного экземпляра 2025.
function scene(e){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="650" height="180" viewBox="0 0 650 180"><rect width="650" height="180" rx="22" fill="#f3f5e8"/><circle cx="542" cy="48" r="20" fill="#ffce72"/><path d="M0 148Q140 98 273 151T650 127V180H0" fill="#cbdbbd"/><rect x="391" y="88" width="127" height="61" rx="3" fill="#d18455"/><path d="M381 88l75-36 72 36" fill="#365d69"/><path d="M415 106v24m31-24v24m35-24v24" stroke="#fff1d2" stroke-width="10"/><path d="M523 64l43-8 12-19 9 2-6 15 28-4 9 4-2 4-30 6-16 17-8 1 4-15-30 3z" fill="#355979"/><path d="M267 94h43l-5 12q-8 14 14 30l-7 13h-48l-8-13q20-18 17-29z" fill="#e1ae6e" stroke="#906b46" stroke-width="3"/><path d="M264 126q24 12 50 0m-53 9q28 12 55 0" fill="none" stroke="#686399" stroke-width="4"/><circle cx="108" cy="83" r="31" fill="#e6a970"/><path d="M79 83q-5-42 32-38 28 3 28 36-9-3-18-15-15 17-42 17" fill="#43435c"/><path d="M49 151q10-47 60-47t65 47" fill="#6294ac"/><path d="M104 116l55 5 35 33-60 3z" fill="#fffbeb" stroke="#a89475" stroke-width="2"/><path d="M194 106l-34 40" stroke="#d46a58" stroke-width="8" stroke-linecap="round"/></svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:'Мальчик с тетрадью на фоне здания, кувшина и самолёта',style:'display:block;width:100%;height:auto;border-radius:1rem',width:650,height:180});
}
export const worldTextbook2025Part1Page10={
 subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:10,volume:'world-textbook-1',
 title:'Человек',section:'Как устроен мир',lesson:null,partial:true,first:1,
 introParagraphs:['В этом разделе сравним человека с другими живыми существами. Разберёмся, чем строение тела отличается от внутреннего мира и какие качества делают его богатым.'],
 sections:[{id:'discussion',title:'Вспомни и подумай',technicalNumbers:[1,2],unnumbered:true}],
 tasks:[
  {number:1,displayNumber:'',unnumbered:true,section:'Вспомни и подумай',sectionId:'discussion',
   prompt:'Вспомни внешнее и внутреннее строение тела. Объясни, чем внутренние органы отличаются от внутреннего мира человека.',
   work:['Голова, туловище, руки и ноги — части тела, видимые снаружи. Сердце, лёгкие и головной мозг расположены внутри тела.','Внутренний мир — это не органы, а наши мысли, чувства, переживания и желания.'],
   steps:['Сердце качает кровь. Радость от встречи с другом — это чувство. Так можно отличить часть тела от того, что человек переживает.']},
  {number:2,displayNumber:'',unnumbered:true,section:'Вспомни и подумай',sectionId:'discussion',
   prompt:'Подумай, чем человек отличается от других живых существ.',
   work:['Человек умеет рассуждать, строить сложные планы, передавать знания с помощью речи и вместе с другими людьми создавать культуру.'],
   steps:['Некоторые животные тоже учатся, запоминают и решают задачи. Особенность людей в том, как сложно они умеют рассуждать, договариваться и передавать знания следующим поколениям.']}
 ],
 afterTasks:[{after:2,kind:'reading',text:'Человек принадлежит к живой природе. Он дышит, питается, растёт и развивается. Как и другим живым существам, людям нужны подходящие условия для жизни.',illustration:scene}]
};
