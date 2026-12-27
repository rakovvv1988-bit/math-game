// Original explanatory models: equal-area factor rectangles and two travel timelines.
const guard={19:[9,3674387958,16],21:[10,2812250529,17],22:[4,1478170292,0],23:[10,3356962531,18]};
const stamp=t=>{let h=2166136261;for(const c of JSON.stringify([t.prompt,t.items,t.work,t.steps]))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const text=(x,y,v,size=14)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="#24424c" font-family="system-ui,sans-serif">'+v+'</text>';
const rect=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" stroke="#385967" stroke-width=".8" fill="'+fill+'"/>';
export function workedFactorsMotion(t,{year,part,page,number,e}){
 const g=guard[page];if(year!==2022||part!==3||!g||!t||number!==g[0]||t.workedIllustration||stamp(t)!==g[1])return null;
 const n=g[2];let body='',alt='',height=0;
 if(n){let y=49, pairs=[];body=text(12,21,'Разложи '+n+' клеток прямоугольником',15);
 for(let a=1;a*a<=n;a++){if(n%a)continue;const b=n/a;pairs.push(a+' × '+b);let size=Math.min(13,Math.floor(230/b));
 body+=text(12,y+size,a+' × '+b);for(let r=0;r<a;r++)for(let c=0;c<b;c++)body+=rect(79+c*size,y+r*size,size,size,r%2?'#f7d8ac':'#c6e2d9');y+=a*size+20}
 body+=text(12,y+8,'Длины сторон дают все делители.',13);height=y+24;alt='Прямоугольники из '+n+' клеток: '+pairs.join('; ')+'. Длины их сторон дают все положительные делители.';
 }else{body=text(12,23,'Одинаковый путь: по 240 км',15);
 for(let i=0;i<2;i++){let count=i?6:8,y=50+i*65;body+=text(12,y,(i?'Обратно: 40':'Туда: 30')+' км за каждый час');for(let j=0;j<count;j++)body+=rect(14+j*280/count,y+7,280/count,22,i?'#f7d8ac':'#c6e2d9');body+=text(14,y+46,count+' часовых отрезков',12)}
 body+=text(12,183,'Всего: 8 + 6 = 14 ч');height=199;alt='Оба пути по 240 км. Туда восемь часовых отрезков по 30 км, обратно шесть по 40 км. Всего 14 часов.'}
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="'+height+'" viewBox="0 0 320 '+height+'"><rect width="100%" height="100%" rx="12" fill="#fcf8ef"/>'+body+'</svg>'),alt,width:'320',height:String(height),style:'display:block;max-width:100%;height:auto;margin:.65rem auto'});
}