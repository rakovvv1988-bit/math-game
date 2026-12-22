// Historical reading, not a worksheet or rule. The 2022 page index has no exercise numbers.
const art56=e=>{
 const lines=Array.from({length:60},(_,i)=>'<path d="M253 24v'+(i%5===0?7:3)+'" transform="rotate('+(i*6)+' 253 62)"/>').join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="342" height="141" viewBox="0 0 342 141"><rect width="342" height="141" rx="14" fill="#fcf5e8"/>'+
 '<g stroke="#784f3b" stroke-width="2" fill="#ce9a67"><path d="M47 29h76c14 17 14 46 0 63H47c-14-17-14-46 0-63Z"/><ellipse cx="85" cy="29" rx="38" ry="7" fill="#e1be92"/><path d="M43 40q42 11 84 0m-85 39q43 11 86 0M72 36q-5 24 0 53m26-53q6 24 0 53" fill="none"/></g>'+
 '<circle cx="253" cy="62" r="44" fill="#d9e8e9" stroke="#334d58" stroke-width="2"/><g stroke="#334d58" stroke-width="1">'+lines+'</g><path d="M253 63V42m0 21 18 10" stroke="#334d58" stroke-width="3" stroke-linecap="round"/><circle cx="253" cy="63" r="3" fill="#b44e4a"/>'+
 '<g fill="#283f54" font-family="system-ui,sans-serif" text-anchor="middle" font-size="15" font-weight="650"><text x="85" y="120">40 вёдер</text><text x="253" y="120">60 минут</text></g></svg>';
 return e('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg),alt:'Бочка с подписью «40 вёдер» и часы с подписью «60 минут».',width:'342',height:'141',style:'display:block;max-width:100%;height:auto;margin:.65rem auto;'});
};
export const page56={title:'Как люди научились считать',lesson:20,readingOnly:true,tasks:[],
 reading:[{title:'Сорок и шестьдесят',illustration:art56,paragraphs:[
  'Группы из нескольких десятков пригодились в счёте и измерениях. В старой русской системе мер один пуд составлял 40 фунтов. Бочкой называли и меру объёма: 40 вёдер.',
  'В Древнем Вавилоне для записи чисел использовали систему с основанием 60. Число 60 встречается и в современных мерах времени: один час — это 60 минут, одна минута — 60 секунд.',
  'Когда требовалось назвать ещё большее количество, в ход шли группы из сотен и тысяч. В старинных русских текстах «тьма» могла означать ровно 10 000. Сегодня в выражении «тьма народу» точного числа уже нет.'
 ]}]};
