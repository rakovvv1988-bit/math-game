// Петерсон · учебник 3 класс · часть 3 · с. 58: краткий самостоятельный обзор.
const draw=(e,scene,alt)=>e('img',{
 src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="211" height="128" viewBox="0 0 211 128">'+scene+'</svg>'),
 alt,width:'211',height:'128',style:'display:block;max-width:100%;height:auto;margin:.5rem 0'
});
const book=
 '<rect width="211" height="128" rx="18" fill="#eaf4fb"/><ellipse cx="104" cy="111" rx="75" ry="7" fill="#c6d9e3"/>'+
 '<g transform="translate(45 12) rotate(-5 60 51)"><path d="M4 13Q4 6 13 6H114v91H14q-10 0-10-9Z" fill="#366987"/><path d="M14 9H117v82H14q-4 0-4 4h107v5H14q-9-1-9-9V21q0-12 9-12Z" fill="#477ea0"/><path d="M17 7h94v82H17Z" fill="#efd5a2" stroke="#ad8050" stroke-width="1.5"/><path d="M22 12h84v72H22Z" fill="none" stroke="#b48556" stroke-width="1"/>'+
 '<path d="M41 47h46V35L64 24 41 35Z" fill="none" stroke="#8f714c" stroke-width="2"/><path d="M47 36v11m11-11v11m12-11v11m11-11v11" stroke="#8f714c" stroke-width="2"/>'+
 '<text x="64" y="61" fill="#9a4140" font-family="serif" text-anchor="middle" font-weight="700" font-size="12">Арифметика</text><text x="64" y="75" fill="#655441" font-family="serif" text-anchor="middle" font-size="10">1703</text></g>';
const boat=
 '<rect width="211" height="128" rx="18" fill="#e1f3fc"/>'+
 '<path d="M0 94q33-27 69-2 39 15 68-7 32-22 74 7v36H0Z" fill="#67afc4"/><path d="M1 106q34-17 63-2 37 17 74-8 29-20 72 7" fill="none" stroke="#c6edf3" stroke-width="4"/>'+
 '<path d="M39 82q40 5 88-5l-11 20H60Z" fill="#ad6745" stroke="#664b42" stroke-width="2"/><path d="M81 43v40" stroke="#655344" stroke-width="4"/><path d="M77 46Q54 51 46 72q17 4 31 0Z" fill="#fcf2da"/><path d="M83 47q17 6 25 24-14 3-25 0Z" fill="#e7986c"/><path d="M83 39h18l-7 6H83Z" fill="#bc5660"/>'+
 '<g transform="translate(156 42)"><circle r="24" fill="#f3d87c" stroke="#bd953e" stroke-width="2"/><circle r="17" fill="#fbf8dc" stroke="#c69e48" stroke-width="1"/><path d="M8-12-2-2-8 12 3 2Z" fill="#3195a0"/><path d="M8-12-2-2 3 2Z" fill="#ce5a4b"/></g>';
const equations=
 '<rect width="211" height="128" rx="18" fill="#fff4e8"/><rect x="22" y="19" width="152" height="81" rx="9" fill="#f0d7a4" stroke="#b77750" stroke-width="5"/><rect x="31" y="27" width="134" height="64" rx="4" fill="#ffffec"/>'+
 '<g font-family="monospace" font-size="16" text-anchor="middle" fill="#824452" font-weight="700"><text x="98" y="54">a = b + c</text><text x="98" y="77">a = b × c</text></g>'+
 '<g transform="translate(174 80)"><path d="M-21 45q1-19 20-20 18 2 20 20" fill="#deb558"/><circle cx="-1" cy="18" r="15" fill="#f4bd97"/><path d="M-17 18q-5-14 10-18 17-5 25 12l-8 7-5-5-8 6-7-3z" fill="#ab5238"/><circle cx="-3" cy="21" r="1.5" fill="#503b35"/><circle cx="7" cy="20" r="1.5" fill="#503b35"/></g>';
export const part3Page58Artwork={};
export const part3Page58={
 title:'Способы решения составных задач',lesson:26,readingOnly:true,tasks:[],
 variantNote:'Краткий пересказ учебного материала.',
 reading:[
  {title:'Арифметика помогает в жизни',
   paragraphs:['Умение считать и решать задачи издавна было нужно в повседневных делах. В 1703 году напечатали «Арифметику» Леонтия Магницкого, первый русский печатный учебник по математике. Магницкий считал арифметику полезной и доступной наукой.'],
   illustration:e=>draw(e,book,'Стилизованная книга «Арифметика», 1703 год.')},
  {title:'Как выбрать порядок действий',
   paragraphs:['Чтобы решать составные задачи, мало уметь складывать, вычитать, умножать и делить. Нужно определить, какое действие приблизит к ответу и что считать дальше. Схемы и таблицы помогают не потеряться в условии, как компас помогает держать курс.'],
   illustration:e=>draw(e,boat,'Парусная лодка на волнах и компас.')},
  {title:'Две связи и три шага',
   paragraphs:['Для двух типов простых задач подходят общие записи a = b + c и a = b × c. При сложении целое состоит из двух частей. При умножении целое складывается из равных групп.',
    '1. Определи, какая из двух связей есть в условии. 2. Найди, что неизвестно: сумма, слагаемое, произведение или множитель. 3. Выбери действие. Для a = b + c удобно начертить схему, для a = b × c — заполнить таблицу.'],
   illustration:e=>draw(e,equations,'У доски записаны две формулы: a = b + c и a = b × c.')}
 ]};
export const pagePart3_58=part3Page58;
