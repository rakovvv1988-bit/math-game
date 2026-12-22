// Historical reading at the end of Lesson 21. Edition-specific physical printing is not attested.
function numberStrip(e){
 const nums=[998,999,1000,1001];
 const groups=nums.map((n,i)=>{
  const x=38+i*71;
  return '<circle cx="'+x+'" cy="35" r="15" fill="#cfe6ef"/><circle cx="'+x+'" cy="35" r="4" fill="#2f5874"/><text x="'+x+'" y="67" text-anchor="middle" fill="#25394e" font-size="16" font-family="system-ui,sans-serif">'+String(n).replace(/^(1)(\d{3})$/,'$1 $2')+'</text>';
 }).join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="360" height="90" viewBox="0 0 360 90"><rect width="360" height="90" rx="14" fill="#faf2df"/><path d="M16 35h320m-12-8 12 8-12 8" stroke="#547b89" stroke-width="2.6" fill="none" stroke-linecap="round"/>'+groups+'<text x="311" y="58" fill="#284459" text-anchor="middle" font-size="17">…</text></svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:'Лента натуральных чисел: 998, 999, 1 000, 1 001, многоточие. Стрелка показывает, что у ряда есть продолжение.',width:'360',height:'90',style:'display:block;max-width:100%;height:auto;margin:.65rem auto;'});
}
export const page64={title:'Как люди научились считать',lesson:21,readingOnly:true,tasks:[],
 reading:[{title:'О бесконечности натуральных чисел',illustration:numberStrip,paragraphs:[
  'В книге «О счёте песчинок» Архимед описал числа, способные превзойти даже воображаемое количество песка, заполняющего весь мир. Но любое названное число можно превзойти ещё раз: достаточно прибавить единицу.',
  'Представь ленту, на которой подряд записывают числа. Конец бумаги будет означать лишь конец ленты, а не конец счёта. После любого последнего написанного числа можно записать следующее.',
  'В записи «1, 2, 3, …» многоточие напоминает, что правило продолжается без конца. Самого большого натурального числа не существует.'
 ]}]};
