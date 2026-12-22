function rareFungi(e){
 const picture=(alt,w,h,body)=>e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'),alt,width:w,height:h,style:'width:min(100%,36rem);height:auto;display:block;margin:auto;border-radius:1rem'});
 const names=['Грифола курчавая','Решёточник красный','Шишкогриб хлопьеножковый'];
 const art=[
 '<path d="M49 103 58 47m-14 49 2-29-24-13m30 30 25-27m-26 40 37-19" fill="none" stroke="#b09b7d" stroke-width="8"/><g fill="#b28c65"><ellipse cx="60" cy="36" rx="19" ry="11"/><ellipse cx="29" cy="53" rx="20" ry="11"/><ellipse cx="42" cy="72" rx="17" ry="10"/><ellipse cx="80" cy="55" rx="20" ry="12"/><ellipse cx="86" cy="75" rx="17" ry="10"/></g>',
 '<path d="M44 97q-24-11-23-44 1-28 33-38 28-2 44 24 12 33-13 53l-18 19z" fill="none" stroke="#bd756a" stroke-width="12"/><path d="M33 53q31-31 60 1m-56 17q24-17 49 9M48 28q-8 39 5 64m23-66q13 28-7 72" fill="none" stroke="#bd756a" stroke-width="7"/>',
 '<path d="M56 108q9-36 3-65h24q-6 37 1 64z" fill="#a6a296"/><path d="M26 50q11-34 47-37 34 8 37 35-36 23-84 2z" fill="#7b8176"/><path d="M38 40l8 5m5-18 7 7m12-11 6 8m13 1 8 9m-45 8 8 9m20-11 9 8" stroke="#c6bdb0" stroke-width="4" stroke-linecap="round"/>'];
 return e('div',{'aria-label':'Три охраняемых гриба',style:'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.4rem;margin:.75rem 0'},...names.map((n,i)=>e('figure',{style:'margin:0;text-align:center;min-width:0'},picture(n,130,116,'<rect width="130" height="116" rx="13" fill="#e9ead8"/>'+art[i]),e('figcaption',{},n))));
}
const compare='Сравнение рисунков';
export const worldTextbook2025Part1Page108={
subject:'world',kind:'textbook',year:2025,editionYear:2025,part:1,page:108,volume:'world-textbook-1',section:'Эта удивительная природа',lesson:null,partial:true,first:1,title:'Грибы и деревья. Грибы-двойники',companionPage:107,
introParagraphs:['Грибница некоторых грибов образует связь с корнями. Гриб помогает дереву получать воду и минеральные вещества, а от растения получает органические вещества. Грибы также служат пищей некоторым лесным животным. Некоторые виды грибов охраняются.'],
introIllustration:rareFungi,
reading:[{kind:'reading',title:'Грибы съедобные и несъедобные',paragraphs:['Похожие грибы могут сильно различаться по безопасности. Следующее задание только для сравнения картинок в учебнике: изображения и краткие описания не помогают надёжно определить, что можно есть. Дикие грибы не пробуй и не собирай самостоятельно.']}],
sections:[{id:'study',title:compare,technicalNumbers:[1]}],
tasks:[{number:1,section:compare,sectionId:'study',prompt:'Прочитай о грибах-двойниках на с. 109–110. Найди пары на схеме и назови показанные отличия.',work:['В учебнике три пары: белый и желчный грибы; осенний опёнок и кирпично-красный ложноопёнок; шампиньон и бледная поганка. На рисунке сравнивают вид нижней стороны шляпки и строение ножки. Это не способ проверки съедобности реального гриба.'],steps:['Сравни две картинки каждой пары и укажи, какая видимая деталь у них различается.','У незнакомых настоящих грибов ничего не пробуй, не нюхай вблизи и не используй рисунок для решения, можно ли их есть.']}]
};
