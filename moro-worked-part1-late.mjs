// Original worked diagrams; independent of the clean task sheet. Unknown or changed data fail closed.
const models={
 "moro-p1-p56-g01-i01": [
  "64a7f041",
  "area",
  [
   [
    3,
    2
   ],
   [
    4,
    3
   ]
  ],
  "см",
  "Сравни площади: 6 и 12 см². Разница 6 см²."
 ],
 "moro-p1-p63-g01-i01": [
  "a9c325b3",
  "area",
  [
   [
    10,
    5
   ]
  ],
  "дм",
  "В пяти рядах по десять квадратов: 50 дм²."
 ],
 "moro-p1-p64-g01-i01": [
  "e986d6b5",
  "area",
  [
   [
    7,
    7
   ]
  ],
  "дм",
  "Семь рядов по семь квадратов: 49 дм²."
 ],
 "moro-p1-p86-g01-i01": [
  "a87019a8",
  "area",
  [
   [
    6,
    4
   ]
  ],
  "м",
  "Одна клетка соответствует 1 м². Всего 24 м²."
 ],
 "moro-p1-p68-g01-i01": [
  "4caf94f9",
  "bar",
  [
   [
    "Меньше",
    [
     4
    ]
   ],
   [
    "Больше",
    [
     4,
     4
    ]
   ]
  ],
  "рыбок",
  "Три равные части по четыре рыбки: 4 + 8 = 12."
 ],
 "moro-p1-p82-g01-i01": [
  "8d39f3e9",
  "bar",
  [
   [
    "Взрослые",
    [
     9
    ]
   ],
   [
    "Детские",
    [
     9,
     9,
     9,
     9
    ]
   ]
  ],
  "велосипедов",
  "36 детских велосипедов: четыре группы по 9."
 ],
 "moro-p1-p102-g01-i01": [
  "58a058b4",
  "bar",
  [
   [
    "Петух",
    [
     2
    ]
   ],
   [
    "Кошка",
    [
     2,
     1
    ]
   ]
  ],
  "кг",
  "Одинаковая часть весит 2 кг. У кошки ещё 1 кг."
 ],
 "moro-p1-p104-g01-i01": [
  "31a454af",
  "bar",
  [
   [
    "Первая улица",
    [
     9,
     9
    ]
   ],
   [
    "Вторая улица",
    [
     9
    ]
   ]
  ],
  "машин",
  "Две части по 9 и ещё одна часть: всего 27 машин."
 ],
 "moro-p1-p57-g01-i01": [
  "94ea8f5",
  "strip",
  [
   [
    "24 м",
    8,
    3
   ],
   [
    "15 м",
    5,
    3
   ]
  ],
  "м",
  "Каждый отрезок по 3 м идёт на один халат."
 ],
 "moro-p1-p71-g01-i01": [
  "ff7112b1",
  "path",
  [
   "Лиса",
   "Заяц",
   "Волк",
   4,
   7
  ],
  "м",
  "От лисы до волка: 4 + 7 = 11 м."
 ],
 "moro-p1-p71-g01-i02": [
  "cb43737a",
  "path",
  [
   "Заяц",
   "Лиса",
   "Волк",
   4,
   3
  ],
  "м",
  "От лисы до волка: 7 − 4 = 3 м."
 ]
};
function fingerprint(i){let s=JSON.stringify([i.kind,i.prompt,i.solutionHtml]),h=2166136261;for(let n=0;n<s.length;n++) h=Math.imul(h^s.charCodeAt(n),16777619);return (h>>>0).toString(16)}
export function moroWorkedPart1Late(i){
 const d=i&&Object.hasOwn(models,i.id)&&models[i.id];if(!d||fingerprint(i)!==d[0])return null;
 const [,type,v,u,tip]=d;let g='',alt=tip;
 const col=['#c9e6d9','#f9d49a','#c7daf1','#e6ceeb'];
 function label(x,y,s,p='middle'){g+='<text x="'+x+'" y="'+y+'" text-anchor="'+p+'" font-size="15" font-weight="570" fill="#192d3b">'+s+'</text>'}
 function rect(x,y,w,h,fill){g+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="#385868" stroke-width="1"/>'}
 function line(x,y,x2,y2){g+='<path d="M'+x+' '+y+' L'+x2+' '+y2+'" stroke="#385868" stroke-width="2"/>'}
 let height=138;
 if(type==='area'){const k=18; height=Math.max(...v.map(q=>q[1]))*k+58;
  v.forEach(([w,h],n)=>{const cx=(n+.5)*360/v.length,x=cx-w*k/2,y=30;label(cx,20,w+' '+u);label(x-6,y+h*k/2+5,h+' '+u,'end');for(let r=0;r<h;r++)for(let c=0;c<w;c++)rect(x+c*k,y+r*k,k,k,col[n]);label(cx,y+h*k+21,w*h+' '+u+'²')});
 }else if(type==='path'){height=118;let [a,b,c,one,two]=v;let x=35,y=65,end=325,m=x+(end-x)*one/(one+two);line(x,y,end,y);[[x,a],[m,b],[end,c]].forEach(([p,name])=>{line(p,y-7,p,y+7);label(p,y-16,name)});label((x+m)/2,y+26,one+' м');label((end+m)/2,y+26,two+' м');alt+=' Порядок: '+a+', '+b+', '+c+'.';
 }else{height=126;const rows=type==='strip'?v.map(([name,count,size])=>[name,Array(count).fill(size)]):v;const max=Math.max(...rows.map(r=>r[1].reduce((a,b)=>a+b,0)));rows.forEach(([name,vals],n)=>{const y=9+57*n;label(10,y+13,name,'start');let x=10;vals.forEach((value,k)=>{let w=338*value/max;rect(x,y+21,w,25,col[k%col.length]);label(x+w/2,y+39,value);x+=w});alt+=' '+name+': '+vals.join(' + ')+' '+u+'.'})}
 const img=document.createElement('img');img.className='moro-worked-original';img.alt=alt;img.style.cssText='display:block;width:100%;max-width:440px;height:auto;margin:0.65rem auto;background:#fff;border-radius:8px';img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="360" height="'+height+'" viewBox="0 0 360 '+height+'" font-family="system-ui,sans-serif"><rect width="100%" height="100%" fill="#fff"/>'+g+'</svg>');return img;
}
