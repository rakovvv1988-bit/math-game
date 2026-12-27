// Append only inside the worked solution. No reader, catalogue or exercise mutation.
const rows=[["moro-p2-p31-g01-i01","arithmetic","30 : 8",30,8,3,6],["moro-p2-p31-g01-i02","arithmetic","7 : 8",7,8,0,7],["moro-p2-p32-g01-i01","arithmetic","61 : 7",61,7,8,5],["moro-p2-p32-g01-i02","arithmetic","48 : 20",48,20,2,8],["moro-p2-p36-g01-i01","arithmetic","49 : 6",49,6,8,1],["moro-p2-p43-g03-i01","arithmetic","51 : 7",51,7,7,2],["moro-p2-p43-g03-i02","arithmetic","59 : 9",59,9,6,5],["moro-p2-p43-g03-i03","arithmetic","78 : 11",78,11,7,1]];
export function moroPart2WorkedDiagram(item) {
 const row=rows.find(([id,kind,prompt])=>id===item?.id&&kind===item.kind&&prompt===item.prompt);
 if(!row)return null;
 const [,,,n,d,q,r]=row;
 if(!item.solutionHtml?.includes('<h4>Ответ: '+q+' (ост. '+r+')</h4>')||d*q+r!==n||r>=d)return null;
 const alt='Полных групп по '+d+': '+q+'. В неполной группе '+r+' из '+d+'. Проверка: '+d+' × '+q+' + '+r+' = '+n+'.';
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 142"><title>'+alt+'</title><rect width="340" height="142" rx="12" fill="#faf7ed"/>';
 const cols=Math.min(5,q+1), w=300/cols, lines=Math.ceil((q+1)/cols);
 for(let j=0;j<=q;j++){const v=j<q?d:r,x=16+(j%cols)*w,y=30+Math.floor(j/cols)*39;
 svg+='<rect x="'+x+'" y="'+y+'" width="'+(w-7)+'" height="21" rx="3" fill="#fff" stroke="#667078"/><rect x="'+(x+2)+'" y="'+(y+2)+'" width="'+((w-11)*v/d)+'" height="17" rx="2" fill="'+(j<q?'#28645f':'#9b510d')+'"/><text x="'+(x+w/2-3)+'" y="'+(y+34)+'" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#243333">'+v+'</text>';}
 svg+='<g font-family="sans-serif" fill="#243333"><text x="16" y="19" font-size="14">Одна полная полоска = '+d+'</text><text x="16" y="'+(lines*39+45)+'" font-size="14">'+q+' полн. × '+d+' + '+r+' ост. = '+n+'</text></g></svg>';
 const img=document.createElement('img');img.alt=alt;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);img.style.cssText='display:block;width:100%;max-width:340px;height:auto;margin:8px 0';return img;
}
