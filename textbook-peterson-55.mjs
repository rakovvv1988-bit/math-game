// Reading page: old print p55 documents the subject; the 2022 page index lists no assignments.
// Historical anecdote independently corroborated by Miklouho-Maclay's diary. No long quotations.
const frame=(x,i)=>'<g transform="translate('+x+' 0)"><rect x="4" y="12" width="118" height="72" rx="8" fill="#efe9d7" stroke="#718b83"/>'+Array.from({length:10},(_,k)=>'<circle cx="'+(23+20*(k%5))+'" cy="'+(34+24*Math.floor(k/5))+'" r="7" fill="#7cac9c" stroke="#547b73"/>').join('')+'<text x="63" y="108" text-anchor="middle" fill="#294a53" font-size="15" font-family="system-ui,sans-serif">'+i+'-й десяток</text></g>';
const countArt=e=>{
 const drawing='<svg xmlns="http://www.w3.org/2000/svg" width="424" height="150" viewBox="0 0 424 150"><rect width="424" height="150" rx="14" fill="#faf6eb"/>'+[8,146,284].map((x,i)=>frame(x,i+1)).join('')+'<text x="212" y="137" text-anchor="middle" fill="#294a53" font-size="15" font-family="system-ui,sans-serif">Три полных десятка — 30 меток</text></svg>';
 return e('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(drawing),alt:'Три группы по десять счётных меток: каждая показана как два ряда по пять.',width:'424',height:'150',style:'display:block;max-width:100%;height:auto;margin:.65rem auto;'});
};
export const page55={title:'Как люди научились считать',lesson:20,readingOnly:true,tasks:[],
 reading:[{title:'Живая счётная машина',paragraphs:[
 'Одна рука помогает отсчитать пять предметов, а две — десять. Когда предметов больше, удобно собирать их в десятки и считать полные группы отдельно.',
 'Во время путешествия по Новой Гвинее Николай Миклухо-Маклай записал, как трое жителей считали кусочки бумаги. Один раскладывал их по одному, второй считал на пальцах, а третий отмечал каждый законченный десяток. Когда набралось три десятка, счётчики уже знали, что в полных группах тридцать бумажек. Оставшиеся бумажки не составляли ещё одного десятка.',
 'Счёт на пальцах оставил след и в словах. Например, английское digit может означать и цифру, и палец.'],illustration:countArt}]};
