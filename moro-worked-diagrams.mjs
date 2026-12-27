// Original conceptual models for existing calculations, not a reconstruction of a book page.
const stamps={"moro-p2-p21-g01-i01":1233146428,"moro-p2-p24-g01-i01":2023249540,"moro-p2-p28-g01-i01":2246647747,"moro-p2-p28-g01-i02":2793585737};
const txt=(x,y,t,size=14)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="#243d50" text-anchor="middle" font-family="system-ui,sans-serif">'+t+'</text>';
const box=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="#54718a"/>';
export function moroWorkedDiagram(i){
 if(!i||!Object.hasOwn(stamps,i.id))return null;
 let h=2166136261;for(const c of JSON.stringify([i.kind,i.prompt,i.solutionHtml]))h=Math.imul(h^c.charCodeAt(0),16777619);
 if((h>>>0)!==stamps[i.id])return null;
 let body='',alt='';
 if(i.id.includes('-p21-')){body+=txt(180,23,'Девять отрезков по 9 м');for(let j=0;j<9;j++){body+=box(18+j*36,44,36,32,j===8?'#fbd08c':'#bde3ce')+txt(36+j*36,65,'9')}body+=txt(160,105,'Есть 72 м: хватает на 8 отрезков')+txt(180,132,'Для девятого не хватает 9 м.');alt='Восемь зелёных отрезков по 9 м составляют 72 м; девятый отрезок показывает недостачу.'}
 else if(i.id.includes('-p24-')){body+=txt(180,22,'Модель восьми равных частей');for(let j=0;j<8;j++){let x=34+(j%4)*73,y=36+Math.floor(j/4)*34;body+=box(x,y,73,34,j%2?'#c8dff0':'#bde3ce')+txt(x+36,y+22,'5 см²')}body+=txt(180,134,'8 × 5 см² = 40 см²');alt='Условная модель площади: восемь равных частей по пять квадратных сантиметров.'}
 else{const nine=i.id.endsWith('i01'),a=nine?45:48,b=nine?54:56;let x=n=>24+(n-44)*25;body+=txt(180,22,'Ищем ближайшее кратное слева от 53')+'<path d="M24 77H329" fill="none" stroke="#54718a" stroke-width="2"/>';for(let k=44;k<=56;k++)body+='<path d="M'+x(k)+' 73v9" stroke="#54718a"/>';for(let [n,color,y] of [[a,'#337e64',107],[53,'#344861',57],[b,'#bf6728',107]])body+='<circle cx="'+x(n)+'" cy="77" r="5" fill="'+color+'"/>'+txt(x(n),y,n);body+=txt(180,138,a+' &lt; 53 &lt; '+b);alt='Числовая прямая: '+a+' левее 53, а следующее кратное '+b+' уже правее.'}
 const img=document.createElement('img');img.alt=alt;img.width=360;img.height=150;img.style.cssText='display:block;width:100%;max-width:360px;height:auto;margin:.65em auto';img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="360" height="150" viewBox="0 0 360 150"><rect width="360" height="150" rx="12" fill="#fffcf2"/>'+body+'</svg>');return img;
}
