import {notebook,makeNotebook} from './textbook-peterson-82.mjs?v=20261222-p82a';
import {lessonNumbers} from './textbook-peterson-lessons.mjs?v=20261221-lesson1';
import {pageIsReady} from './textbook-peterson-readiness.mjs?v=20261221-ready1';
import {page6,artwork as page6Artwork} from './textbook-peterson-6.mjs?v=20261222-p6';

// Bibliographic page bounds, not a claim that the corresponding content is available.
export const editions = Object.freeze({2022:Object.freeze([112,96,80]),2024:Object.freeze([112,96,80])});
const pick=(p,key,re,fallback)=>{const a=p.getAll(key);return a.length===1&&re.test(a[0])?Number(a[0]):fallback;};
export function editionSelection(search){
 const p=new URLSearchParams(search),year=pick(p,'year',/^202[24]$/,2022),part=pick(p,'part',/^[123]$/,1);
 const max=editions[year][part-1],wanted=pick(p,'page',/^[1-9][0-9]{0,2}$/,0);
 return {year,part,max,page:wanted<=max?wanted:0};
}
const page4Artwork={"leaves":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22100%22%20viewBox%3D%220%200%20300%20100%22%3E%3Cg%20fill%3D%22%234a8f4c%22%20stroke%3D%22%2328603f%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M56%2077L23%2067l7-9-15-17%2022%202%205-18%2010%2010%207-24%209%2023%2010-10%204%2019%2024-4-16%2020%207%2010-33%209z%22%2F%3E%3Cpath%20d%3D%22M154%2080c-12-5-7-11-4-15-16%201-13-10-6-13-11-7-9-14-2-15-7-12%200-22%208-11-1-12%209-17%2013-5%207-10%2014-1%208%2010%209%200%209%208-3%2015%2013-1%2014%208%200%2013%207%205%205%2014-9%2013z%22%2F%3E%3Cpath%20d%3D%22M252%2070q-29-5-31-42l12%201%204-5%205%205%206-4%204%206%207-2%202%207%206%201-1%207%206%204q-1%2016-20%2022z%22%2F%3E%3C%2Fg%3E%3Cg%20stroke%3D%22%23d4e5ac%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M60%2088V29m0%2035L33%2047m27%2017%2026-18m66%2039%205-55m102%2046-29-43%22%2F%3E%3C%2Fg%3E%3Cpath%20fill%3D%22%238a592c%22%20d%3D%22M119%2056q25%204%209%2024-16%208-17-10z%22%2F%3E%3Cpath%20fill%3D%22%236d512e%22%20d%3D%22M112%2058q16-10%2024%206l-24%204z%22%2F%3E%3C%2Fsvg%3E","fruits":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22100%22%20viewBox%3D%220%200%20300%20100%22%3E%3Cg%20font-size%3D%2240%22%20font-family%3D%22sans-serif%22%3E%3Ctext%20x%3D%2210%22%20y%3D%2265%22%3E%F0%9F%8D%8E%3C%2Ftext%3E%3Ctext%20x%3D%2264%22%20y%3D%2265%22%3E%F0%9F%8D%90%3C%2Ftext%3E%3Ctext%20x%3D%22118%22%20y%3D%2265%22%3E%F0%9F%8D%87%3C%2Ftext%3E%3Ctext%20x%3D%22175%22%20y%3D%2265%22%3E%F0%9F%8D%92%3C%2Ftext%3E%3C%2Fg%3E%3Cellipse%20cx%3D%22261%22%20cy%3D%2251%22%20rx%3D%2219%22%20ry%3D%2225%22%20transform%3D%22rotate(32%20261%2051)%22%20fill%3D%22%2364396f%22%2F%3E%3Cpath%20d%3D%22M267%2028q2-9%208-11%22%20stroke%3D%22%234d6637%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%3C%2Fsvg%3E"};
import {page8,artwork as page8Artwork} from './textbook-peterson-8.mjs?v=20261222-p8a';
import {page7} from './textbook-peterson-7.mjs?v=20261222-p7';
import {page9,comparisons} from './textbook-peterson-9.mjs?v=20261222-p9a';
import {page10,page10Artwork} from './textbook-peterson-10.mjs?v=20261222-p10';
import {page11,artwork as page11Artwork} from './textbook-peterson-11.mjs?v=20261222-p11';
import {page12,artwork as page12Artwork} from './textbook-peterson-12.mjs?v=20261222-p12';
import {page13,page13Artwork} from './textbook-peterson-13.mjs?v=20261222-p13';
import {page14,diagram14} from './textbook-peterson-14.mjs?v=20261222-p14';
import {page15,page15Artwork} from './textbook-peterson-15.mjs?v=20261222-p15';
import {page16,artwork as page16Artwork} from './textbook-peterson-16.mjs?v=20261222-p16';
import {page17,page17Artwork} from './textbook-peterson-17.mjs?v=20261222-p17';
import {page18,page18Artwork} from './textbook-peterson-18.mjs?v=20261222-p18';
import {page19} from './textbook-peterson-19.mjs?v=20261222-p19';
import {page20,artwork as page20Artwork} from './textbook-peterson-20.mjs?v=20261222-p20';
import {page21,page21Artwork} from './textbook-peterson-21.mjs?v=20261222-p21b';
import {page22,page22Artwork} from './textbook-peterson-22-page.mjs?v=20261222-p22';
import {page23,page23Artwork} from './textbook-peterson-23.mjs?v=20261222-p23';
import {page24,page24Artwork} from './textbook-peterson-24.mjs?v=20261222-p24';
import {page25} from './textbook-peterson-25.mjs?v=20261222-p25';
import {page26,page26Artwork} from './textbook-peterson-26.mjs?v=20261222-p26';
import {page27,page27Artwork} from './textbook-peterson-27.mjs?v=20261222-p27';
import {page28,page28Artwork} from './textbook-peterson-28.mjs?v=20261222-p28';
import {page29,page29Artwork} from './textbook-peterson-29.mjs?v=20261222-p29';
import {page30,page30Artwork} from './textbook-peterson-30.mjs?v=20261222-p30';
import {page31,page31Artwork,page31SolutionArtwork} from './textbook-peterson-31.mjs?v=20261222-p31';
import {page32} from './textbook-peterson-32.mjs?v=20261222-p32';
import {page33,page33Artwork,page33SolutionArtwork} from './textbook-peterson-33.mjs?v=20261222-p33';
import {page34,page34Artwork} from './textbook-peterson-34.mjs?v=20261222-p34';
import {page35,page35Artwork} from './textbook-peterson-35.mjs?v=20261222-p35';
import {page36} from './textbook-peterson-36.mjs?v=20261222-p36';
import {page37,page37Artwork} from './textbook-peterson-37.mjs?v=20261222-p37';
import {page38,page38Artwork,page38SolutionArtwork} from './textbook-peterson-38.mjs?v=20261222-p38';
import {page39,page39Artwork} from './textbook-peterson-39.mjs?v=20261222-p39';
import {page40,page40Artwork,page40SolutionArtwork} from './textbook-peterson-40.mjs?v=20261222-p40';
import {page41,page41Artwork} from './textbook-peterson-41.mjs?v=20261222-p41';
import {page42} from './textbook-peterson-42.mjs?v=20261222-p42';
import {page43,page43Artwork} from './textbook-peterson-43.mjs?v=20261222-p43';
import {page44,page44Artwork,page44SolutionArtwork} from './textbook-peterson-44.mjs?v=20261222-p44';
import {page45,page45Artwork} from './textbook-peterson-45.mjs?v=20261222-p45';
import {page46,page46Artwork,page46SolutionArtwork} from './textbook-peterson-46.mjs?v=20261222-p46';
import {page47} from './textbook-peterson-47.mjs?v=20261222-p47';
import {page48,page48Artwork} from './textbook-peterson-48.mjs?v=20261222-p48';
import {page49,page49SolutionArtwork} from './textbook-peterson-49.mjs?v=20261222-p49';
import {page50,page50Artwork,page50SolutionArtwork} from './textbook-peterson-50.mjs?v=20261222-p50';
import {page51,page51Artwork,page51SolutionArtwork} from './textbook-peterson-51.mjs?v=20261222-p51';
import {page52} from './textbook-peterson-52.mjs?v=20261222-p52';
import {page53} from './textbook-peterson-53.mjs?v=20261222-p53';
import {page54} from './textbook-peterson-54.mjs?v=20261222-p54';
import {page55} from './textbook-peterson-55.mjs?v=20261222-p55';
import {page56} from './textbook-peterson-56.mjs?v=20261222-p56';
import {page57} from './textbook-peterson-57.mjs?v=20261222-p57';
import {page58} from './textbook-peterson-58.mjs?v=20261222-p58';
import {page59} from './textbook-peterson-59.mjs?v=20261222-p59';
import {page60} from './textbook-peterson-60.mjs?v=20261222-p60';
import {page61} from './textbook-peterson-61.mjs?v=20261222-p61';
import {page62} from './textbook-peterson-62.mjs?v=20261222-p62';
import {page63} from './textbook-peterson-63.mjs?v=20261222-p63';
import {page64} from './textbook-peterson-64.mjs?v=20261222-p64';
import {page65,page65Artwork} from './textbook-peterson-65.mjs?v=20261222-p65';
import {page66,page66Artwork} from './textbook-peterson-66.mjs?v=20261222-p66';
import {page67} from './textbook-peterson-67.mjs?v=20261222-p67';
import {page68,page68Artwork} from './textbook-peterson-68.mjs?v=20261222-p68';
import {page69,page69Artwork} from './textbook-peterson-69.mjs?v=20261222-p69';
import {page70,page70Artwork} from './textbook-peterson-70.mjs?v=20261222-p70';
import {page71} from './textbook-peterson-71.mjs?v=20261222-p71';
import {page72,page72Artwork} from './textbook-peterson-72.mjs?v=20261222-p72';
import {page73} from './textbook-peterson-73.mjs?v=20261222-p73';
import {page74,page74Artwork} from './textbook-peterson-74.mjs?v=20261222-p74';
import {page75} from './textbook-peterson-75.mjs?v=20261222-p75';
import {page76,page76Artwork} from './textbook-peterson-76.mjs?v=20261222-p76';
import {page77,page77Artwork} from './textbook-peterson-77.mjs?v=20261222-p77';
import {page78} from './textbook-peterson-78.mjs?v=20261222-p78';
import {page79,page79Artwork} from './textbook-peterson-79.mjs?v=20261222-p79';
import {page80,page80Artwork} from './textbook-peterson-80.mjs?v=20261222-p80';
import {page81,page81Artwork} from './textbook-peterson-81.mjs?v=20261222-p81';
import {page83,page83Artwork} from './textbook-peterson-83.mjs?v=20261222-p83';
import {page84,page84Artwork} from './textbook-peterson-84.mjs?v=20261222-p84';
import {page85} from './textbook-peterson-85.mjs?v=20261222-p85';
import {page86,page86Artwork,page86SolutionArtwork} from './textbook-peterson-86.mjs?v=20261222-p86';
import {page87,page87Artwork} from './textbook-peterson-87.mjs?v=20261222-p87';
import {page88,page88Artwork} from './textbook-peterson-88.mjs?v=20261222-p88';
import {page89,page89Artwork} from './textbook-peterson-89.mjs?v=20261222-p89';
import {page90,page90Artwork,page90SolutionArtwork} from './textbook-peterson-90.mjs?v=20261222-p90';
import {page91,page91Artwork} from './textbook-peterson-91.mjs?v=20261222-p91';
import {page92} from './textbook-peterson-92.mjs?v=20261222-p92';
import {page93,page93Artwork} from './textbook-peterson-93.mjs?v=20261222-p93';
import {page94,page94Artwork,page94SolutionArtwork} from './textbook-peterson-94.mjs?v=20261222-p94';
import {page95,page95Artwork} from './textbook-peterson-95.mjs?v=20261222-p95';
import {page96,page96Artwork,page96SolutionArtwork} from './textbook-peterson-96.mjs?v=20261222-p96';
import {page97,page97Artwork} from './textbook-peterson-97.mjs?v=20261222-p97';
import {page98,page98Artwork,page98SolutionArtwork} from './textbook-peterson-98.mjs?v=20261222-p98';
import {page99} from './textbook-peterson-99.mjs?v=20261222-p99';
import {page100,page100Artwork} from './textbook-peterson-100.mjs?v=20261222-p100';
import {page101,page101Artwork} from './textbook-peterson-101.mjs?v=20261222-p101';
import {page102,page102Artwork} from './textbook-peterson-102.mjs?v=20261222-p102';
import {page103} from './textbook-peterson-103.mjs?v=20261222-p103';
import {page104,page104Artwork} from './textbook-peterson-104.mjs?v=20261222-p104';
import {page105,page105Artwork,page105SolutionArtwork} from './textbook-peterson-105.mjs?v=20261222-p105';
import {page106,page106Artwork} from './textbook-peterson-106.mjs?v=20261222-p106';
import {page107} from './textbook-peterson-107.mjs?v=20261222-p107';
import {page108,page108Artwork,page108SolutionArtwork} from './textbook-peterson-108.mjs?v=20261222-p108';
import {page109} from './textbook-peterson-109.mjs?v=20261222-p109';
import {page110,page110Artwork,page110SolutionArtwork} from './textbook-peterson-110.mjs?v=20261222-p110';
import {page111,page111Artwork} from './textbook-peterson-111.mjs?v=20261222-p111';
import {part2Page03,part2Page03Artwork} from './textbook-peterson-part2-03.mjs?v=20261222-part2-p03a';
import {pagePart2_04} from './textbook-peterson-part2-04.mjs?v=20261222-part2-p04';
import {part2Page05,part2Page05Artwork} from './textbook-peterson-part2-05.mjs?v=20261222-part2-p05';
import {pagePart2_06} from './textbook-peterson-part2-06.mjs?v=20261222-part2-p06';
import {part2Page07,part2Page07Artwork} from './textbook-peterson-part2-07.mjs?v=20261222-part2-p07';
import {part2Page08,part2Page08Artwork,part2Page08SolutionArtwork} from './textbook-peterson-part2-08.mjs?v=20261222-part2-p08';
import {part2Page09} from './textbook-peterson-part2-09.mjs?v=20261222-part2-p09';
import {part2Page10,part2Page10Artwork} from './textbook-peterson-part2-10.mjs?v=20261222-part2-p10';
import {part2Page11,part2Page11Artwork,part2Page11SolutionArtwork} from './textbook-peterson-part2-11.mjs?v=20261222-part2-p11';
import {pagePart2_12} from './textbook-peterson-part2-12.mjs?v=20261222-part2-p12';
import {pagePart2_13} from './textbook-peterson-part2-13.mjs?v=20261222-part2-p13';
import {part2Page14} from './textbook-peterson-part2-14.mjs?v=20261222-part2-p14';
import {part2Page15,part2Page15Artwork} from './textbook-peterson-part2-15.mjs?v=20261222-part2-p15';
import {pagePart2_16} from './textbook-peterson-part2-16.mjs?v=20261222-part2-p16';
import {pagePart2_17} from './textbook-peterson-part2-17.mjs?v=20261222-part2-p17';
import {part2Page18,part2Page18Artwork,part2Page18SolutionArtwork} from './textbook-peterson-part2-18.mjs?v=20261222-part2-p18';
import {part2Page19,part2Page19Artwork} from './textbook-peterson-part2-19.mjs?v=20261222-part2-p19';
import {pagePart2_20} from './textbook-peterson-part2-20.mjs?v=20261222-part2-p20';
import {part2Page21,part2Page21Artwork} from './textbook-peterson-part2-21.mjs?v=20261222-part2-p21';
import {pagePart2_22} from './textbook-peterson-part2-22.mjs?v=20261222-part2-p22';
import {part2Page23,part2Page23Artwork} from './textbook-peterson-part2-23.mjs?v=20261222-part2-p23';
import {part2Page24,part2Page24Artwork,part2Page24SolutionArtwork} from './textbook-peterson-part2-24.mjs?v=20261222-part2-p24';
import {part2Page25,part2Page25Artwork} from './textbook-peterson-part2-25.mjs?v=20261222-part2-p25';
import {pagePart2_26} from './textbook-peterson-part2-26.mjs?v=20261222-part2-p26';
import {part2Page27,part2Page27Artwork} from './textbook-peterson-part2-27.mjs?v=20261222-part2-p27';
import {pagePart2_28} from './textbook-peterson-part2-28.mjs?v=20261222-part2-p28';
import {part2Page29,part2Page29Artwork} from './textbook-peterson-part2-29.mjs?v=20261222-part2-p29';
import {part2Page30} from './textbook-peterson-part2-30.mjs?v=20261222-part2-p30';
import {pagePart2_31} from './textbook-peterson-part2-31.mjs?v=20261222-part2-p31';
import {part2Page32,part2Page32Artwork,part2Page32SolutionArtwork} from './textbook-peterson-part2-32.mjs?v=20261222-part2-p32';
import {part2Page33,part2Page33Artwork} from './textbook-peterson-part2-33.mjs?v=20261222-part2-p33';
import {part2Page34,part2Page34Artwork,part2Page34SolutionArtwork} from './textbook-peterson-part2-34.mjs?v=20261222-part2-p34';
import {pagePart2_35} from './textbook-peterson-part2-35.mjs?v=20261222-part2-p35';
import {part2Page36,part2Page36Artwork,part2Page36SolutionArtwork} from './textbook-peterson-part2-36.mjs?v=20261222-part2-p36';
import {part2Page37} from './textbook-peterson-part2-37.mjs?v=20261222-part2-p37';
import {part2Page38,part2Page38Artwork} from './textbook-peterson-part2-38.mjs?v=20261222-part2-p38';
import {pagePart2_39} from './textbook-peterson-part2-39.mjs?v=20261222-part2-p39';
import {part2Page40,part2Page40Artwork} from './textbook-peterson-part2-40.mjs?v=20261222-part2-p40';
import {pagePart2_41} from './textbook-peterson-part2-41.mjs?v=20261222-part2-p41';
import {part2Page42,part2Page42Artwork,part2Page42SolutionArtwork} from './textbook-peterson-part2-42.mjs?v=20261222-part2-p42';
import {pagePart2_43} from './textbook-peterson-part2-43.mjs?v=20261222-part2-p43';
import {part2Page44,part2Page44Artwork} from './textbook-peterson-part2-44.mjs?v=20261222-part2-p44';
import {pagePart2_45} from './textbook-peterson-part2-45.mjs?v=20261222-part2-p45';
import {part2Page46,part2Page46Artwork,part2Page46SolutionArtwork} from './textbook-peterson-part2-46.mjs?v=20261222-part2-p46';
import {part2Page47,part2Page47Artwork} from './textbook-peterson-part2-47.mjs?v=20261222-part2-p47';
import {pagePart2_48} from './textbook-peterson-part2-48.mjs?v=20261222-part2-p48';
import {part2Page49,part2Page49Artwork,part2Page49SolutionArtwork} from './textbook-peterson-part2-49.mjs?v=20261222-part2-p49';
import {part2Page50,part2Page50Artwork,part2Page50SolutionArtwork} from './textbook-peterson-part2-50.mjs?v=20261222-part2-p50';
import {part2Page51,part2Page51Artwork} from './textbook-peterson-part2-51.mjs?v=20261222-part2-p51';
import {pagePart2_52} from './textbook-peterson-part2-52.mjs?v=20261222-part2-p52';
import {part2Page53,part2Page53Artwork,part2Page53SolutionArtwork} from './textbook-peterson-part2-53.mjs?v=20261222-part2-p53';
import {part2Page54,part2Page54Artwork} from './textbook-peterson-part2-54.mjs?v=20261222-part2-p54';
import {part2Page55} from './textbook-peterson-part2-55.mjs?v=20261222-part2-p55';
import {pagePart2_56} from './textbook-peterson-part2-56.mjs?v=20261222-part2-p56';
import {pagePart2_57} from './textbook-peterson-part2-57.mjs?v=20261222-part2-p57';
import {part2Page58,part2Page58Artwork} from './textbook-peterson-part2-58.mjs?v=20261222-part2-p58';
import {part2Page59,part2Page59Artwork,part2Page59SolutionArtwork} from './textbook-peterson-part2-59.mjs?v=20261222-part2-p59';
import {part2Page60,part2Page60Artwork} from './textbook-peterson-part2-60.mjs?v=20261222-part2-p60';
import {part2Page61,part2Page61Artwork,part2Page61SolutionArtwork} from './textbook-peterson-part2-61.mjs?v=20261222-part2-p61';
import {pagePart2_62} from './textbook-peterson-part2-62.mjs?v=20261222-part2-p62';
import {pagePart2_63} from './textbook-peterson-part2-63.mjs?v=20261222-part2-p63';
import {part2Page64,part2Page64Artwork} from './textbook-peterson-part2-64.mjs?v=20261222-part2-p64';
import {part2Page65,part2Page65Artwork} from './textbook-peterson-part2-65.mjs?v=20261222-part2-p65';
import {part2Page66,part2Page66Artwork,part2Page66SolutionArtwork} from './textbook-peterson-part2-66.mjs?v=20261222-part2-p66';
import {part2Page67,part2Page67Artwork} from './textbook-peterson-part2-67.mjs?v=20261222-part2-p67';
import {pagePart2_68} from './textbook-peterson-part2-68.mjs?v=20261222-part2-p68';
import {part2Page69,part2Page69Artwork} from './textbook-peterson-part2-69.mjs?v=20261222-part2-p69';
import {part2Page70,part2Page70Artwork} from './textbook-peterson-part2-70.mjs?v=20261222-part2-p70';
import {part2Page71,part2Page71Artwork} from './textbook-peterson-part2-71.mjs?v=20261222-part2-p71';
import {part2Page72} from './textbook-peterson-part2-72.mjs?v=20261222-part2-p72';
import {part2Page73,part2Page73Artwork} from './textbook-peterson-part2-73.mjs?v=20261222-part2-p73';
import {pagePart2_74} from './textbook-peterson-part2-74.mjs?v=20261222-part2-p74';
import {part2Page75,part2Page75Artwork} from './textbook-peterson-part2-75.mjs?v=20261222-part2-p75';
import {part2Page76,part2Page76Artwork} from './textbook-peterson-part2-76.mjs?v=20261222-part2-p76';
import {part2Page77,part2Page77Artwork} from './textbook-peterson-part2-77.mjs?v=20261222-part2-p77';
import {pagePart2_78} from './textbook-peterson-part2-78.mjs?v=20261222-part2-p78';
import {part2Page79} from './textbook-peterson-part2-79.mjs?v=20261222-part2-p79';
import {part2Page80,part2Page80SolutionArtwork} from './textbook-peterson-part2-80.mjs?v=20261222-part2-p80';
import {part2Page81,part2Page81Artwork} from './textbook-peterson-part2-81.mjs?v=20261222-part2-p81';
import {pagePart2_82} from './textbook-peterson-part2-82.mjs?v=20261222-part2-p82';
import {part2Page83} from './textbook-peterson-part2-83.mjs?v=20261222-part2-p83';
import {part2Page84,part2Page84Artwork} from './textbook-peterson-part2-84.mjs?v=20261222-part2-p84';
import {part2Page85,part2Page85Artwork,part2Page85SolutionArtwork} from './textbook-peterson-part2-85.mjs?v=20261222-part2-p85';
import {part2Page86,part2Page86Artwork,part2Page86SolutionArtwork} from './textbook-peterson-part2-86.mjs?v=20261222-part2-p86';
import {part2Page87} from './textbook-peterson-part2-87.mjs?v=20261222-part2-p87';
import {pagePart2_88} from './textbook-peterson-part2-88.mjs?v=20261222-part2-p88';
import {part2Page89,part2Page89Artwork,part2Page89SolutionArtwork} from './textbook-peterson-part2-89.mjs?v=20261222-part2-p89';
import {part2Page90} from './textbook-peterson-part2-90.mjs?v=20261222-part2-p90';
import {part2Page91} from './textbook-peterson-part2-91.mjs?v=20261222-part2-p91';
import {pagePart2_92} from './textbook-peterson-part2-92.mjs?v=20261222-part2-p92';
import {part2Page93,part2Page93Artwork,part2Page93SolutionArtwork} from './textbook-peterson-part2-93.mjs?v=20261222-part2-p93';
import {part2Page94} from './textbook-peterson-part2-94.mjs?v=20261222-part2-p94';
import {part2Page95,part2Page95Artwork} from './textbook-peterson-part2-95.mjs?v=20261222-part2-p95';
import {part3Page03,part3Page03Artwork} from './textbook-peterson-part3-03.mjs?v=20261222-part3-p03';
import {pagePart3_04} from './textbook-peterson-part3-04.mjs?v=20261222-part3-p04';
import {part3Page05,part3Page05Artwork} from './textbook-peterson-part3-05.mjs?v=20261222-part3-p05';
import {part3Page06,part3Page06Artwork} from './textbook-peterson-part3-06.mjs?v=20261222-part3-p06';
import {part3Page07,part3Page07Artwork} from './textbook-peterson-part3-07.mjs?v=20261222-part3-p07';
import {pagePart3_08} from './textbook-peterson-part3-08.mjs?v=20261222-part3-p08';
import {part3Page09,part3Page09Artwork} from './textbook-peterson-part3-09.mjs?v=20261222-part3-p09';
import {pagePart3_10} from './textbook-peterson-part3-10.mjs?v=20261222-part3-p10';
import {part3Page11} from './textbook-peterson-part3-11.mjs?v=20261222-part3-p11';
import {part3Page12,part3Page12Artwork} from './textbook-peterson-part3-12.mjs?v=20261222-part3-p12';
import {part3Page13,part3Page13Artwork,part3Page13SolutionArtwork} from './textbook-peterson-part3-13.mjs?v=20261222-part3-p13';
import {pagePart3_14} from './textbook-peterson-part3-14.mjs?v=20261222-part3-p14';
import {part3Page15,part3Page15Artwork} from './textbook-peterson-part3-15.mjs?v=20261222-part3-p15';
import {pagePart3_16} from './textbook-peterson-part3-16.mjs?v=20261222-part3-p16';
import {part3Page17,part3Page17Artwork} from './textbook-peterson-part3-17.mjs?v=20261222-part3-p17';
import {part3Page18,part3Page18Artwork} from './textbook-peterson-part3-18.mjs?v=20261222-part3-p18';
import {pagePart3_19} from './textbook-peterson-part3-19.mjs?v=20261222-part3-p19';
import {part3Page20,part3Page20Artwork,part3Page20SolutionArtwork} from './textbook-peterson-part3-20.mjs?v=20261222-part3-p20';
import {part3Page21,part3Page21Artwork} from './textbook-peterson-part3-21.mjs?v=20261222-part3-p21';
import {part3Page22,part3Page22Artwork} from './textbook-peterson-part3-22.mjs?v=20261222-part3-p22';
import {pagePart3_23} from './textbook-peterson-part3-23.mjs?v=20261222-part3-p23';
import {part3Page24,part3Page24Artwork} from './textbook-peterson-part3-24.mjs?v=20261222-part3-p24';
import {part3Page25,part3Page25Artwork,part3Page25SolutionArtwork} from './textbook-peterson-part3-25.mjs?v=20261222-part3-p25';
import {pagePart3_26} from './textbook-peterson-part3-26.mjs?v=20261222-part3-p26';
import {part3Page27,part3Page27Artwork} from './textbook-peterson-part3-27.mjs?v=20261222-part3-p27';
import {part3Page28,part3Page28Artwork} from './textbook-peterson-part3-28.mjs?v=20261222-part3-p28';
import {pagePart3_29} from './textbook-peterson-part3-29.mjs?v=20261222-part3-p29';
import {part3Page30,part3Page30Artwork} from './textbook-peterson-part3-30.mjs?v=20261222-part3-p30';
import {part3Page31} from './textbook-peterson-part3-31.mjs?v=20261222-part3-p31';
import {part3Page32,part3Page32Artwork} from './textbook-peterson-part3-32.mjs?v=20261222-part3-p32';
import {part3Page33,part3Page33Artwork,part3Page33SolutionArtwork} from './textbook-peterson-part3-33.mjs?v=20261222-part3-p33';
import {part3Page34,part3Page34Artwork} from './textbook-peterson-part3-34.mjs?v=20261222-part3-p34';
import {pagePart3_35} from './textbook-peterson-part3-35.mjs?v=20261222-part3-p35';
import {part3Page36,part3Page36Artwork,part3Page36SolutionArtwork} from './textbook-peterson-part3-36.mjs?v=20261222-part3-p36';
import {part3Page37,part3Page37Artwork} from './textbook-peterson-part3-37.mjs?v=20261222-part3-p37';
import {pagePart3_38} from './textbook-peterson-part3-38.mjs?v=20261222-part3-p38';
import {pagePart3_39} from './textbook-peterson-part3-39.mjs?v=20261222-part3-p39';
import {part3Page40,part3Page40Artwork} from './textbook-peterson-part3-40.mjs?v=20261222-part3-p40';
import {part3Page41,part3Page41Artwork} from './textbook-peterson-part3-41.mjs?v=20261222-part3-p41';
import {part3Page42,part3Page42Artwork,part3Page42SolutionArtwork} from './textbook-peterson-part3-42.mjs?v=20261222-part3-p42';
import {pagePart3_43} from './textbook-peterson-part3-43.mjs?v=20261222-part3-p43';
import {part3Page44,part3Page44Artwork} from './textbook-peterson-part3-44.mjs?v=20261222-part3-p44';
import {part3Page45,part3Page45Artwork} from './textbook-peterson-part3-45.mjs?v=20261222-part3-p45';
import {part3Page46} from './textbook-peterson-part3-46.mjs?v=20261222-part3-p46';
import {pagePart3_47} from './textbook-peterson-part3-47.mjs?v=20261222-part3-p47';
import {part3Page48,part3Page48Artwork} from './textbook-peterson-part3-48.mjs?v=20261222-part3-p48';
import {part3Page49,part3Page49Artwork} from './textbook-peterson-part3-49.mjs?v=20261222-part3-p49';
import {pagePart3_50} from './textbook-peterson-part3-50.mjs?v=20261222-part3-p50';
import {pagePart3_51} from './textbook-peterson-part3-51.mjs?v=20261222-part3-p51';
import {part3Page52,part3Page52Artwork} from './textbook-peterson-part3-52.mjs?v=20261222-part3-p52';
import {part3Page53,part3Page53Artwork} from './textbook-peterson-part3-53.mjs?v=20261222-part3-p53';
import {part3Page54,part3Page54Artwork} from './textbook-peterson-part3-54.mjs?v=20261222-part3-p54';
import {part3Page55,part3Page55Artwork} from './textbook-peterson-part3-55.mjs?v=20261222-part3-p55';
import {pagePart3_56} from './textbook-peterson-part3-56.mjs?v=20261222-part3-p56';
import {part3Page57,part3Page57Artwork} from './textbook-peterson-part3-57.mjs?v=20261222-part3-p57';
import {part3Page58,part3Page58Artwork} from './textbook-peterson-part3-58.mjs?v=20261222-part3-p58';
import {pagePart3_59} from './textbook-peterson-part3-59.mjs?v=20261222-part3-p59';
import {part3Page60,part3Page60Artwork} from './textbook-peterson-part3-60.mjs?v=20261222-part3-p60';
import {pagePart3_61} from './textbook-peterson-part3-61.mjs?v=20261222-part3-p61';
import {part3Page62} from './textbook-peterson-part3-62.mjs?v=20261222-part3-p62';
import {part3Page63,part3Page63Artwork} from './textbook-peterson-part3-63.mjs?v=20261222-part3-p63';
import {part3Page64,part3Page64Artwork} from './textbook-peterson-part3-64.mjs?v=20261222-part3-p64';
import {pagePart3_65} from './textbook-peterson-part3-65.mjs?v=20261222-part3-p65';
import {part3Page66,part3Page66Artwork} from './textbook-peterson-part3-66.mjs?v=20261222-part3-p66';
import {part3Page67,part3Page67Artwork} from './textbook-peterson-part3-67.mjs?v=20261222-part3-p67';
import {part3Page68,part3Page68Artwork} from './textbook-peterson-part3-68.mjs?v=20261222-part3-p68';
import {part3Page69,part3Page69Artwork,part3Page69SolutionArtwork} from './textbook-peterson-part3-69.mjs?v=20261222-part3-p69';
import {part3Page70,part3Page70Artwork} from './textbook-peterson-part3-70.mjs?v=20261222-part3-p70';
import {pagePart3_71} from './textbook-peterson-part3-71.mjs?v=20261222-part3-p71';
import {part3Page72,part3Page72Artwork} from './textbook-peterson-part3-72.mjs?v=20261222-part3-p72';
import {pagePart3_73} from './textbook-peterson-part3-73.mjs?v=20261222-part3-p73';
import {part3Page74,part3Page74Artwork} from './textbook-peterson-part3-74.mjs?v=20261222-part3-p74';
import {part3Page75,part3Page75Artwork,part3Page75SolutionArtwork} from './textbook-peterson-part3-75.mjs?v=20261222-part3-p75';
import {part3Page76,part3Page76Artwork} from './textbook-peterson-part3-76.mjs?v=20261222-part3-p76';
import {pagePart3_77} from './textbook-peterson-part3-77.mjs?v=20261222-part3-p77';
import {pagePart3_78} from './textbook-peterson-part3-78.mjs?v=20261222-part3-p78';
import {part3Page79,part3Page79Artwork} from './textbook-peterson-part3-79.mjs?v=20261222-part3-p79';
const part3SolutionArtwork={'13':part3Page13SolutionArtwork,'20':part3Page20SolutionArtwork,'25':part3Page25SolutionArtwork,'33':part3Page33SolutionArtwork,'36':part3Page36SolutionArtwork,'42':part3Page42SolutionArtwork,'69':part3Page69SolutionArtwork,'75':part3Page75SolutionArtwork};
const part2SolutionArtwork={'8':part2Page08SolutionArtwork,'11':part2Page11SolutionArtwork,'18':part2Page18SolutionArtwork,'24':part2Page24SolutionArtwork,'32':part2Page32SolutionArtwork,'34':part2Page34SolutionArtwork,'36':part2Page36SolutionArtwork,'42':part2Page42SolutionArtwork,'46':part2Page46SolutionArtwork,'49':part2Page49SolutionArtwork,'50':part2Page50SolutionArtwork,'53':part2Page53SolutionArtwork,'59':part2Page59SolutionArtwork,'61':part2Page61SolutionArtwork,'66':part2Page66SolutionArtwork,'80':part2Page80SolutionArtwork,'85':part2Page85SolutionArtwork,'86':part2Page86SolutionArtwork,'89':part2Page89SolutionArtwork,'93':part2Page93SolutionArtwork};
const releaseSolutionArtwork={'108':page108SolutionArtwork,'110':page110SolutionArtwork,'105':page105SolutionArtwork,'96':page96SolutionArtwork,'98':page98SolutionArtwork,'90':page90SolutionArtwork,'94':page94SolutionArtwork,'86':page86SolutionArtwork,'46':page46SolutionArtwork,'49':page49SolutionArtwork,'50':page50SolutionArtwork,'51':page51SolutionArtwork,'40':page40SolutionArtwork,'44':page44SolutionArtwork,'38':page38SolutionArtwork,'31':page31SolutionArtwork,'33':page33SolutionArtwork};
const releaseArtwork={...part3Page75Artwork,...part3Page76Artwork,...part3Page79Artwork,...part3Page69Artwork,...part3Page70Artwork,...part3Page72Artwork,...part3Page74Artwork,...part3Page63Artwork,...part3Page64Artwork,...part3Page66Artwork,...part3Page67Artwork,...part3Page68Artwork,...part3Page57Artwork,...part3Page58Artwork,...part3Page60Artwork,...part3Page52Artwork,...part3Page53Artwork,...part3Page54Artwork,...part3Page55Artwork,...part3Page45Artwork,...part3Page48Artwork,...part3Page49Artwork,...part3Page40Artwork,...part3Page41Artwork,...part3Page42Artwork,...part3Page44Artwork,...part3Page33Artwork,...part3Page34Artwork,...part3Page36Artwork,...part3Page37Artwork,...part3Page27Artwork,...part3Page28Artwork,...part3Page30Artwork,...part3Page32Artwork,...part3Page21Artwork,...part3Page22Artwork,...part3Page24Artwork,...part3Page25Artwork,...part3Page15Artwork,...part3Page17Artwork,...part3Page18Artwork,...part3Page20Artwork,...part3Page09Artwork,...part3Page12Artwork,...part3Page13Artwork,...part3Page03Artwork,...part3Page05Artwork,...part3Page06Artwork,...part3Page07Artwork,...part2Page93Artwork,...part2Page95Artwork,...part2Page89Artwork,...part2Page81Artwork,...part2Page84Artwork,...part2Page85Artwork,...part2Page86Artwork,...part2Page75Artwork,...part2Page76Artwork,...part2Page77Artwork,...part2Page69Artwork,...part2Page70Artwork,...part2Page71Artwork,...part2Page73Artwork,...part2Page64Artwork,...part2Page65Artwork,...part2Page66Artwork,...part2Page67Artwork,...part2Page58Artwork,...part2Page59Artwork,...part2Page60Artwork,...part2Page61Artwork,...part2Page51Artwork,...part2Page53Artwork,...part2Page54Artwork,...part2Page46Artwork,...part2Page47Artwork,...part2Page49Artwork,...part2Page50Artwork,...part2Page40Artwork,...part2Page42Artwork,...part2Page44Artwork,...part2Page33Artwork,...part2Page34Artwork,...part2Page36Artwork,...part2Page38Artwork,...part2Page27Artwork,...part2Page29Artwork,...part2Page32Artwork,...part2Page21Artwork,...part2Page23Artwork,...part2Page24Artwork,...part2Page25Artwork,...part2Page15Artwork,...part2Page18Artwork,...part2Page19Artwork,...part2Page10Artwork,...part2Page11Artwork,...part2Page03Artwork,...part2Page05Artwork,...part2Page07Artwork,...part2Page08Artwork,...page108Artwork,...page110Artwork,...page111Artwork,...page102Artwork,...page104Artwork,...page105Artwork,...page106Artwork,...page96Artwork,...page97Artwork,...page98Artwork,...page100Artwork,...page101Artwork,...page90Artwork,...page91Artwork,...page93Artwork,...page94Artwork,...page95Artwork,...page84Artwork,...page86Artwork,...page87Artwork,...page88Artwork,...page89Artwork,...page77Artwork,...page79Artwork,...page80Artwork,...page81Artwork,...page83Artwork,...page72Artwork,...page74Artwork,...page76Artwork,...page65Artwork,...page66Artwork,...page68Artwork,...page69Artwork,...page70Artwork,...page46Artwork,...page48Artwork,...page50Artwork,...page51Artwork,...page40Artwork,...page41Artwork,...page43Artwork,...page44Artwork,...page45Artwork,...page34Artwork,...page35Artwork,...page37Artwork,...page38Artwork,...page39Artwork,...page28Artwork,...page29Artwork,...page30Artwork,...page31Artwork,...page33Artwork,...page27Artwork,...page22Artwork,...page23Artwork,...page24Artwork,...page26Artwork,...page11Artwork,...page12Artwork,...page13Artwork,...page15Artwork,...page16Artwork,...page17Artwork,...page18Artwork,...page20Artwork,...page21Artwork};
const leafData=Object.freeze({
 '2022/1/65':page65,
 '2022/1/66':page66,
 '2022/1/67':page67,
 '2022/1/68':page68,
 '2022/1/69':page69,
 '2022/1/70':page70,
 '2022/1/71':page71,
 '2022/1/72':page72,
 '2022/1/73':page73,
 '2022/1/74':page74,
 '2022/1/75':page75,
 '2022/1/76':page76,
 '2022/1/77':page77,
 '2022/1/78':page78,
 '2022/1/79':page79,
 '2022/1/80':page80,
 '2022/1/81':page81,
 '2022/1/52':page52,
 '2022/1/53':page53,
 '2022/1/54':page54,
 '2022/1/55':page55,
 '2022/1/56':page56,
 '2022/1/57':page57,
 '2022/1/58':page58,
 '2022/1/59':page59,
 '2022/1/60':page60,
 '2022/1/61':page61,
 '2022/1/62':page62,
 '2022/1/63':page63,
 '2022/1/64':page64,
 '2022/1/11':page11,
 '2022/1/12':page12,
 '2022/1/13':page13,
 '2022/1/14':page14,
 '2022/1/15':page15,
 '2022/1/16':page16,
 '2022/1/17':page17,
 '2022/1/18':page18,
 '2022/1/19':page19,
 '2022/1/20':page20,
 '2022/1/21':page21,
 '2022/1/22':page22,
 '2022/1/23':page23,
 '2022/1/24':page24,
 '2022/1/25':page25,
 '2022/1/26':page26,
 '2022/1/27':page27,
 '2022/1/28':page28,
 '2022/1/29':page29,
 '2022/1/30':page30,
 '2022/1/31':page31,
 '2022/1/32':page32,
 '2022/1/33':page33,
 '2022/1/34':page34,
 '2022/1/35':page35,
 '2022/1/36':page36,
 '2022/1/37':page37,
 '2022/1/38':page38,
 '2022/1/39':page39,
 '2022/1/40':page40,
 '2022/1/41':page41,
 '2022/1/42':page42,
 '2022/1/43':page43,
 '2022/1/44':page44,
 '2022/1/45':page45,
 '2022/1/46':page46,
 '2022/1/47':page47,
 '2022/1/48':page48,
 '2022/1/49':page49,
 '2022/1/50':page50,
 '2022/1/51':page51,
 '2022/1/10':page10,
 '2022/1/9':page9,
 '2022/1/7':page7,
 '2022/1/8':page8,
 '2022/1/6':page6,
 '2022/1/5':{"title":"Множество и его элементы","lesson":1,"first":10,"tasks":[{"prompt":"Реши четыре задачи о животных и растениях. Затем придумай и реши свою задачу на эту тему.","items":["а) Ласточка за час преодолевает 70 км; стриж — вдвое больше. Какова скорость стрижа?","б) Сосна живёт около 600 лет, на 250 лет дольше ели. Сколько лет живёт ель?","в) Одной скалярии нужно 3 л воды. Сколько рыбок можно поселить в 24-литровом аквариуме?","г) Пингвины весят 42 кг (папа), 32 кг (мама) и 8 кг (птенец). Найди общий вес и узнай, на сколько папа тяжелее мамы с птенцом вместе."],"work":["а) 70 · 2 = 140 (км/ч)","б) 600 − 250 = 350 (лет)","в) 24 : 3 = 8 (рыбок)","г) 42 + 32 + 8 = 82 (кг); 42 − (32 + 8) = 2 (кг)","Своя задача: 4 грядки по 6 кустов. Сколько кустов всего? 4 · 6 = 24."],"steps":["В первой задаче скорость увеличивается в два раза.","В четвёртой сначала найди общий вес мамы и птенца: 40 кг."]},{"prompt":"Сравни суммы, вычисли их в уме и продолжи ряд. Что меняется от одной суммы к другой?","items":["32 + 8","32 + 18","32 + 28","32 + 38","32 + 48"],"work":["40; 50; 60; 70; 80. Далее: 32 + 58 = 90."],"steps":["Первое слагаемое не меняется. Второе, а значит и сумма, растёт на 10."]},{"prompt":"В пиратском кладе 900 монет. Пират положил 186 монет в шапку, 215 в правый карман и 74 в левый, взял 125 в правую ладонь и 68 в левую. Сколько монет осталось?","items":[],"work":["186 + 215 + 74 + 125 + 68 = 668 (монет)","900 − 668 = 232 (монеты)"],"steps":["Сложи всё, что пират взял, затем вычти результат из размера клада."]},{"prompt":"Найди неизвестное число в каждом уравнении.","items":["x + 215 = 612","500 − x = 346","x − 485 = 197"],"work":["x = 612 − 215 = 397","x = 500 − 346 = 154","x = 197 + 485 = 682"],"steps":["Проверка: 397 + 215 = 612; 500 − 154 = 346; 682 − 485 = 197."]},{"prompt":"Наметь порядок действий, затем вычисли.","items":["а) 21 : 3 · 6 − (18 + 14) : 8","б) 63 : (3 · 3) + (8 · 7 − 2) : 6"],"work":["а) 18 + 14 = 32; 32 : 8 = 4; 21 : 3 = 7; 7 · 6 = 42; 42 − 4 = 38.","б) 3 · 3 = 9; 8 · 7 = 56; 56 − 2 = 54; 63 : 9 = 7; 54 : 6 = 9; 7 + 9 = 16."],"steps":["Сначала действия внутри скобок. В частях выражения, не зависящих друг от друга, шаги можно выполнить и в другом порядке."]},{"prompt":"Дима и Миша по пути в булочную нашли 20 рублей. Сколько нашёл бы Дима, если бы пошёл один? Это задача-шутка.","items":[],"work":["20 рублей, если бы он нашёл те же деньги."],"steps":["В задаче спрашивают не о том, как разделили находку, поэтому делить на двоих не надо. В жизни нельзя знать наверняка, заметил бы он деньги в одиночку."]},{"prompt":"Подсчитай все двузначные числа, в записи которых есть хотя бы одна семёрка.","items":[],"work":["70–79: 10 чисел.","17, 27, 37, 47, 57, 67, 87, 97: ещё 8.","Всего 10 + 8 = 18 чисел."],"steps":["Число 77 уже попало в первый список, второй раз его не считаем."]}]},
 '2022/1/4':{"title":"Множество и его элементы","lesson":1,"first":3,"tasks":[{"prompt":"Для каждого названия скажи, из кого или из чего состоит такая группа.","items":["Хор, оркестр, бригада, класс, коллекция, библиотека."],"work":["Хор — певцы. Оркестр — музыканты. Бригада — работники. Класс — ученики. Коллекция — собранные по общему признаку предметы. Библиотека — книги."],"steps":["Уточняй не название всей группы, а то, что считается её отдельным элементом."]},{"prompt":"Приведи в пример двух одноклассников. В какую общую группу они входят? Будут ли её элементами их портфели?","items":[],"work":["Например: Маша и Коля входят во множество учеников моего класса. Их портфели в него не входят."],"steps":["Элементами выбраны люди: вещь, принадлежащая ученику, сама учеником не становится."]},{"prompt":"Назови членов своей семьи. Входишь ли ты сам в эту группу? А твой друг?","items":[],"work":["Пример: мама, папа, сестра и я. Я вхожу во множество членов своей семьи; друг не входит, если он не член семьи."],"steps":["Состав семьи у каждого свой. Здесь нужно назвать свою семью, а не переписать пример."]},{"prompt":"Назови всех Ивановых по портретам и раздели их на детей и взрослых. Как будут обращаться к Пете и Ане по имени и отчеству, когда они вырастут? Кто сын Сергея Васильевича? Для кого Ирина Семёновна — бабушка?","items":["👦 Петя","👵 Ирина Семёновна","👴 Сергей Васильевич","👨 Иван Сергеевич","👩 Елена Александровна","👧 Анна"],"work":["Дети: Петя и Аня. Взрослые: Иван Сергеевич, Елена Александровна, Сергей Васильевич, Ирина Семёновна. Петя — Пётр Иванович, Аня — Анна Ивановна. Сергей Васильевич — отец Ивана Сергеевича. Ирина Семёновна — бабушка Пети и Ани."],"steps":["Отчества детей образуются от имени их отца Ивана. Отчество Ивана, Сергеевич, указывает на имя его отца."]},{"prompt":"Определи, к каким деревьям относятся листья на рисунке. Назови ещё три вида деревьев. Бывают ли деревья без листьев и у всех ли деревьев они есть?","items":[],"work":["Слева лист клёна, в центре дубовый лист с желудем, справа небольшой лист, похожий на берёзовый. Другие примеры: ель, сосна, рябина."],"steps":["У лиственных деревьев зимой могут опасть листья. У хвойных иголки тоже листья; например, у сосны они держатся круглый год."]},{"prompt":"Найди общий признак у названных растений и добавь ещё два примера. Реши, входят ли в это множество сосна, баран, ромашка и шипы розы. Приведи примеры цветов на клумбе, в поле и на лугу.","items":["Роза, фиалка, гвоздика, василёк, тюльпан."],"work":["Это цветы. Например, можно добавить пион и астру. Из проверяемых примеров подходит ромашка. На клумбе бывают розы и тюльпаны, в поле — васильки, на лугу — ромашки и колокольчики."],"steps":["Часть растения (шип) — не отдельный цветок. Один вид может встречаться в разных местах."]},{"prompt":"Назови плоды на рисунке. Раздели их на две группы: с одним семенем или косточкой и с несколькими. Все ли плоды растут на деревьях? Назови ещё несколько плодов.","items":[],"work":["На рисунке яблоко, груша, виноград, вишни и слива. В каждой вишне и сливе по одной косточке; в яблоке, груше и обычном винограде с косточками — несколько семян."],"steps":["Не все плоды растут на деревьях: виноград растёт на лозе. Другие примеры плодов: абрикос, персик, арбуз."]}],"art":{"7":"leaves","9":"fruits"}},
 '2022/1/3':{title:'Множество и его элементы',lesson:1,first:1,ruleAfter:1,rule:'Множество — это группа объектов, которую мы рассматриваем как одно целое. Так можно назвать и группу птиц, и набор чашек.',tailRule:'Каждый отдельный объект из такой группы называется элементом множества. Например, берёза входит во множество деревьев, но её лист сам по себе деревом не является. Ласточка входит во множество птиц, а её хвост — нет.',tasks:[
 {prompt:'Посмотри на шесть групп и придумай название для каждой. Для первой группы название уже дано.',items:['📮 Коллекция марок','✏️ ✏️ ✏️','🐦 🐦 🐦','☕ ☕ ☕','🌷 🌷 🌷','🐄 🐄 🐄'],freeOnly:true,free:'Подпиши пять групп после коллекции марок.',hint:'В каждой группе сначала назови отдельный предмет или животное, а потом подумай, как они называются вместе.',steps:['Марки, собранные вместе, образуют коллекцию.','Для предметов подойдут слова «набор» и «сервиз».','Для птиц, цветов и коров есть привычные слова: стая, букет и стадо.'],work:['Марки — коллекция','Карандаши — набор','Птицы — стая','Чашки — сервиз','Цветы — букет','Коровы — стадо']},
 {prompt:'Назови каждую группу. Для футболистов назови также другие игры, в которых играют командами.',items:['а) Овцы','б) Лошади','в) Пчёлы в полёте','г) Футболисты, собравшиеся играть','д) Корабли, идущие вместе'],freeOnly:true,free:'Запиши пять названий и примеры командных игр.',hint:'Для животных вспомни, как называют группу одного вида. Для людей вспомни, как называется сторона в спортивной игре.',steps:['Назови группы животных: овцы образуют отару, лошади — табун, пчёлы — рой.','Футболисты играют командой; так же играют, например, в волейбол и баскетбол.','Группу кораблей можно назвать флотом или флотилией.'],work:['а) Отара','б) Табун','в) Рой','г) Команда; волейбол, баскетбол','д) Флот или флотилия']}
 ]},
 '2022/1/82':{title:'Свойства действий с многозначными числами',lesson:30,tasks:notebook,first:1,ruleAfter:1,rule:'Для многозначных чисел действуют все уже изученные свойства арифметических действий и правила, в том числе порядок вычислений.',labels:[null,['а','б','в','г'],['а','б'],null,['а','б'],['1','2','3','4'],['а','б']],art:{8:'schools'}},
 '2022/1/83':page83,
 '2022/1/84':page84,
 '2022/1/85':page85,
 '2022/1/86':page86,
 '2022/1/87':page87,
 '2022/1/88':page88,
 '2022/1/89':page89,
 '2022/1/90':page90,
 '2022/1/91':page91,
 '2022/1/92':page92,
 '2022/1/93':page93,
 '2022/1/94':page94,
 '2022/1/95':page95,
 '2022/1/96':page96,
 '2022/1/97':page97,
 '2022/1/98':page98,
 '2022/1/99':page99,
 '2022/1/100':page100,
 '2022/1/101':page101,
 '2022/1/102':page102,
 '2022/1/103':page103,
 '2022/1/104':page104,
 '2022/1/105':page105,
 '2022/1/106':page106,
 '2022/1/107':page107,
 '2022/1/108':page108,
 '2022/1/109':page109,
 '2022/1/110':page110,
 '2022/1/111':page111,
 '2022/2/3':part2Page03,
 '2022/2/4':pagePart2_04,
 '2022/2/5':part2Page05,
 '2022/2/6':pagePart2_06,
 '2022/2/7':part2Page07,
 '2022/2/8':part2Page08,
 '2022/2/9':part2Page09,
 '2022/2/10':part2Page10,
 '2022/2/11':part2Page11,
 '2022/2/12':pagePart2_12,
 '2022/2/13':pagePart2_13,
 '2022/2/14':part2Page14,
 '2022/2/15':part2Page15,
 '2022/2/16':pagePart2_16,
 '2022/2/17':pagePart2_17,
 '2022/2/18':part2Page18,
 '2022/2/19':part2Page19,
 '2022/2/20':pagePart2_20,
 '2022/2/21':part2Page21,
 '2022/2/22':pagePart2_22,
 '2022/2/23':part2Page23,
 '2022/2/24':part2Page24,
 '2022/2/25':part2Page25,
 '2022/2/26':pagePart2_26,
 '2022/2/27':part2Page27,
 '2022/2/28':pagePart2_28,
 '2022/2/29':part2Page29,
 '2022/2/30':part2Page30,
 '2022/2/31':pagePart2_31,
 '2022/2/32':part2Page32,
 '2022/2/33':part2Page33,
 '2022/2/34':part2Page34,
 '2022/2/35':pagePart2_35,
 '2022/2/36':part2Page36,
 '2022/2/37':part2Page37,
 '2022/2/38':part2Page38,
 '2022/2/39':pagePart2_39,
 '2022/2/40':part2Page40,
 '2022/2/41':pagePart2_41,
 '2022/2/42':part2Page42,
 '2022/2/43':pagePart2_43,
 '2022/2/44':part2Page44,
 '2022/2/45':pagePart2_45,
 '2022/2/46':part2Page46,
 '2022/2/47':part2Page47,
 '2022/2/48':pagePart2_48,
 '2022/2/49':part2Page49,
 '2022/2/50':part2Page50,
 '2022/2/51':part2Page51,
 '2022/2/52':pagePart2_52,
 '2022/2/53':part2Page53,
 '2022/2/54':part2Page54,
 '2022/2/55':part2Page55,
 '2022/2/56':pagePart2_56,
 '2022/2/57':pagePart2_57,
 '2022/2/58':part2Page58,
 '2022/2/59':part2Page59,
 '2022/2/60':part2Page60,
 '2022/2/61':part2Page61,
 '2022/2/62':pagePart2_62,
 '2022/2/63':pagePart2_63,
 '2022/2/64':part2Page64,
 '2022/2/65':part2Page65,
 '2022/2/66':part2Page66,
 '2022/2/67':part2Page67,
 '2022/2/68':pagePart2_68,
 '2022/2/69':part2Page69,
 '2022/2/70':part2Page70,
 '2022/2/71':part2Page71,
 '2022/2/72':part2Page72,
 '2022/2/73':part2Page73,
 '2022/2/74':pagePart2_74,
 '2022/2/75':part2Page75,
 '2022/2/76':part2Page76,
 '2022/2/77':part2Page77,
 '2022/2/78':pagePart2_78,
 '2022/2/79':part2Page79,
 '2022/2/80':part2Page80,
 '2022/2/81':part2Page81,
 '2022/2/82':pagePart2_82,
 '2022/2/83':part2Page83,
 '2022/2/84':part2Page84,
 '2022/2/85':part2Page85,
 '2022/2/86':part2Page86,
 '2022/2/87':part2Page87,
 '2022/2/88':pagePart2_88,
 '2022/2/89':part2Page89,
 '2022/2/90':part2Page90,
 '2022/2/91':part2Page91,
 '2022/2/92':pagePart2_92,
 '2022/2/93':part2Page93,
 '2022/2/94':part2Page94,
 '2022/2/95':part2Page95,
 '2022/3/3':part3Page03,
 '2022/3/4':pagePart3_04,
 '2022/3/5':part3Page05,
 '2022/3/6':part3Page06,
 '2022/3/7':part3Page07,
 '2022/3/8':pagePart3_08,
 '2022/3/9':part3Page09,
 '2022/3/10':pagePart3_10,
 '2022/3/11':part3Page11,
 '2022/3/12':part3Page12,
 '2022/3/13':part3Page13,
 '2022/3/14':pagePart3_14,
 '2022/3/15':part3Page15,
 '2022/3/16':pagePart3_16,
 '2022/3/17':part3Page17,
 '2022/3/18':part3Page18,
 '2022/3/19':pagePart3_19,
 '2022/3/20':part3Page20,
 '2022/3/21':part3Page21,
 '2022/3/22':part3Page22,
 '2022/3/23':pagePart3_23,
 '2022/3/24':part3Page24,
 '2022/3/25':part3Page25,
 '2022/3/26':pagePart3_26,
 '2022/3/27':part3Page27,
 '2022/3/28':part3Page28,
 '2022/3/29':pagePart3_29,
 '2022/3/30':part3Page30,
 '2022/3/31':part3Page31,
 '2022/3/32':part3Page32,
 '2022/3/33':part3Page33,
 '2022/3/34':part3Page34,
 '2022/3/35':pagePart3_35,
 '2022/3/36':part3Page36,
 '2022/3/37':part3Page37,
 '2022/3/38':pagePart3_38,
 '2022/3/39':pagePart3_39,
 '2022/3/40':part3Page40,
 '2022/3/41':part3Page41,
 '2022/3/42':part3Page42,
 '2022/3/43':pagePart3_43,
 '2022/3/44':part3Page44,
 '2022/3/45':part3Page45,
 '2022/3/46':part3Page46,
 '2022/3/47':pagePart3_47,
 '2022/3/48':part3Page48,
 '2022/3/49':part3Page49,
 '2022/3/50':pagePart3_50,
 '2022/3/51':pagePart3_51,
 '2022/3/52':part3Page52,
 '2022/3/53':part3Page53,
 '2022/3/54':part3Page54,
 '2022/3/55':part3Page55,
 '2022/3/56':pagePart3_56,
 '2022/3/57':part3Page57,
 '2022/3/58':part3Page58,
 '2022/3/59':pagePart3_59,
 '2022/3/60':part3Page60,
 '2022/3/61':pagePart3_61,
 '2022/3/62':part3Page62,
 '2022/3/63':part3Page63,
 '2022/3/64':part3Page64,
 '2022/3/65':pagePart3_65,
 '2022/3/66':part3Page66,
 '2022/3/67':part3Page67,
 '2022/3/68':part3Page68,
 '2022/3/69':part3Page69,
 '2022/3/70':part3Page70,
 '2022/3/71':pagePart3_71,
 '2022/3/72':part3Page72,
 '2022/3/73':pagePart3_73,
 '2022/3/74':part3Page74,
 '2022/3/75':part3Page75,
 '2022/3/76':part3Page76,
 '2022/3/77':pagePart3_77,
 '2022/3/78':pagePart3_78,
 '2022/3/79':part3Page79,
});
const doc=globalThis.document,host=doc?.getElementById('edition-root');
if(host){
 const {year,part,page,max}=editionSelection(globalThis.location.search);
 const release=new URL(import.meta.url).searchParams.get('v');
 const href=(y,p,n=0)=>'?'+new URLSearchParams({year:y,part:p,...(n?{page:n}:{}),...(release?{v:release}:{})});
 const e=(name,attrs={},...children)=>{const x=doc.createElement(name);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);x.append(...children);return x;};
 const link=(text,url,active=false)=>e('a',{href:url,class:'portal-button '+(active?'portal-button-primary':'portal-button-secondary'),...(active?{'aria-current':'page'}:{})},text);
 const years=e('nav',{class:'portal-actions','aria-label':'Год издания'},...([2022,2024].map(y=>link(String(y),href(y,part),y===year))));
 const parts=e('nav',{class:'portal-actions','aria-label':'Часть учебника'},...([1,2,3].map(p=>link('Часть '+p,href(year,p),p===part))));
 const form=e('form',{method:'get',class:'portal-actions'},e('input',{type:'hidden',name:'year',value:year}),e('input',{type:'hidden',name:'part',value:part}),...(release?[e('input',{type:'hidden',name:'v',value:release})]:[]),e('label',{},'Страница ',e('input',{type:'number',name:'page',inputmode:'numeric',min:1,max,required:'',value:page||''})),e('button',{class:'portal-button portal-button-primary',type:'submit'},'Открыть'));
 const available=Object.keys(leafData).map(x=>x.split('/').map(Number)).filter(([y,p])=>y===year&&p===part).sort((a,b)=>a[2]-b[2]);
 const isReading=leaf=>leaf?.readingOnly===true&&leaf.tasks.length===0&&Array.isArray(leaf.reading)&&leaf.reading.length>0;
 const leafAt=(y,p,n)=>leafData[[y,p,n].join('/')];
 const readingPages=available.filter(k=>isReading(leafAt(...k)));
 const exercisePages=available.filter(k=>!isReading(leafAt(...k)));
 const ready=(y,p,n)=>{const key=[y,p,n].join('/');const leaf=leafData[key];return !!leaf&&!isReading(leaf)&&!leaf.partial&&pageIsReady(key,leaf.lesson,{groups:leaf.tasks.map(t=>[t.prompt,t.items])});};
 const pageLink=(label,y,p,n,compact=false)=>{
  const a=link(label,href(y,p,n),page===n);
  const leaf=leafAt(y,p,n),reading=isReading(leaf),hasRule=!!leaf?.rule;
  if(hasRule&&!compact)a.append(e('span',{class:'p82-rule-tag'},'Есть правило'));
  if(reading&&!compact)a.append(e('span',{class:'p82-rule-tag'},'Материал для чтения'));
  if(compact){
   if(reading){a.setAttribute('title','Материал для чтения');a.append(e('span',{class:'page-picker-mark reading-mark','aria-hidden':'true'},'Ч'));}
   a.dataset.state=reading?'reading':leaf?(leaf.partial?'partial':'available'):'unavailable';
   a.setAttribute('aria-label','Страница '+n+(reading?', материал для чтения':leaf?(leaf.partial?', часть заданий добавлена':', есть задания'):', задания пока не добавлены')+(hasRule?', есть правило':''));
   if(hasRule)a.append(e('span',{class:'page-picker-mark','aria-hidden':'true'},'·'));
  }
  if(ready(y,p,n)){
   a.setAttribute('aria-label','Страница '+n+', сверена полностью'+(hasRule?', есть правило':''));
   a.append(e('span',{class:'study-ready-badge','aria-hidden':'true'},'✓'));
  }
  return a;
 };
 const fullyChecked=available.filter(k=>ready(...k)).length;
 const readiness=e('p',{class:'portal-meta study-readiness-guide'},'✓ — номер урока и все задания сверены: совпадают смысл, примеры и задачи.'+
   (fullyChecked?' Полностью сверено: '+fullyChecked+'.':' В этой части пока нет полностью сверенных страниц.'));
 const list=e('section',{class:'portal-section','aria-label':'Все номера страниц'},e('h3',{},'Все страницы'),e('p',{class:'portal-meta'},'Светлым контуром отмечены страницы, которые ещё не подготовлены. Точка — есть правило. «Ч» — материал для чтения.'),e('nav',{class:'peterson-page-picker','aria-label':'Номера страниц'},...Array.from({length:max},(_,i)=>pageLink(String(i+1),year,part,i+1,true))));
 host.replaceChildren(years,parts,e('h2',{},year+' · Часть '+part),form);
 // Use the ordinary printed textbook ISBN, not the advanced edition or workbook.
 if(year===2024){
  const isbn=/*printedPeterson2024*/['978-5-09-116257-8','978-5-09-116258-5','978-5-09-116259-2'][part-1];
  host.append(e('p',{class:'portal-meta','data-edition-note':'2024'},'Учебник, 6-е стереотипное издание. ISBN части: '+isbn+'.'+(available.length?'':' Материалы этой части за 2024 год пока не добавлены.')));
 }
 if(page){
  const leaf=leafData[[year,part,page].join('/')],ctx={year,part,page,lesson:leaf?.lesson};
  const within=e('nav',{class:'portal-actions','aria-label':'Соседние страницы'});
  if(page>1)within.append(link('← Предыдущая',href(year,part,page-1)));
  if(page<max)within.append(link('Следующая →',href(year,part,page+1)));
  const numbers=(start,...items)=>e('ol',{class:'study-worklist',start},...items);
  const marker=(t,ix)=>{
    const sourceNo=ix+leaf.first,kind=leaf.art?.[sourceNo],labels=leaf.labels?.[ix];
    const art=typeof t.illustration==='function'?t.illustration(e):kind==='schools'?e('div',{class:'p82-schools','aria-hidden':'true'},...['a','b','c'].map(k=>e('span',{class:'p82-school p82-school-'+k}))):
      leaf===page14&&sourceNo===2?diagram14(e,'task'):
      releaseArtwork[kind]?e('img',{...releaseArtwork[kind],style:'display:block;max-width:100%;height:auto'}):
      page10Artwork[kind]?e('img',{...page10Artwork[kind],style:'max-width:100%;height:auto'}):
      page8Artwork[kind]?e('img',{...page8Artwork[kind],style:'max-width:100%;height:auto'}):
      page6Artwork[kind]?e('img',{...page6Artwork[kind],width:590,height:170,style:'width:min(100%,590px);height:auto'}):
      page4Artwork[kind]?e('img',{src:page4Artwork[kind],alt:kind==='leaves'?'Три листа разных деревьев; рядом с одним из них желудь.':'Пять видов плодов в исходном порядке.',width:300,height:100,style:'width:min(100%,300px);height:auto'}):kind==='ray'?e('figure',{class:'textbook-ray','aria-label':'Числовой луч от нуля вправо'},e('div',{class:'textbook-ray-line','aria-hidden':'true'},...Array.from({length:11},()=>e('span'))),e('figcaption',{},'0')):null;
    const items=Array.isArray(t.items)&&t.items.length?e('ul',{class:'study-diagram'},...t.items.map((x,k)=>e('li',{class:'study-diagram-cell'},...(labels?[e('span',{class:'p82-item-letter'},labels[k]+') ')]:[]),x))):null;
    return e('li',{class:'study-sheet-exercise',...(t.displayNumber?{style:'list-style-type:none;'}:{})},...(t.displayNumber?[e('strong',{class:'study-task-display-number'},'№'+t.displayNumber)]:[]),...(t.segments?[e('p',{},t.segments[0]),...(art?[art]:[]),e('p',{},t.segments[1]),...(items?[items]:[]),e('p',{},t.segments[2])]:[e('p',{},t.prompt),...(t.groups?[comparisons(e,t.groups)]:[]),...(items?[items]:[]),...(art?[art]:[])]));
  };
  if(leaf){
   const reading=isReading(leaf);
   const readingBlocks=reading?[e('section',{class:'textbook-reading','aria-label':'Материал для чтения'},
    e('p',{class:'portal-eyebrow'},'Материал для чтения'),
    ...leaf.reading.map(block=>e('section',{class:'textbook-reading-block'},e('h4',{},block.title),...block.paragraphs.map(p=>e('p',{},p)),...(typeof block.illustration==='function'?[block.illustration(e)]:block.illustration?.src?[e('img',{...block.illustration,style:'display:block;max-width:100%;height:auto'})]:[]))),
    e('p',{class:'portal-meta'},leaf.variantNote||'Краткий пересказ по более раннему изданию. С оригиналом тиража 2022 этот лист не сверён.'))
   ]:[];
   const preludeReading=!reading&&leaf.tasks.length&&Array.isArray(leaf.preludeReading)&&leaf.preludeReading.length
    ?[e('section',{class:'textbook-reading textbook-prelude-reading','aria-label':'Текст перед заданиями'},
      ...leaf.preludeReading.map(block=>e('section',{class:'textbook-reading-block'},e('h4',{},block.title),...block.paragraphs.map(p=>e('p',{},p)),...(typeof block.illustration==='function'?[block.illustration(e)]:block.illustration?.src?[e('img',{...block.illustration,style:'display:block;max-width:100%;height:auto'})]:[])))
      )]:[];
   const items=leaf.tasks.map(marker),split=Number(leaf.ruleAfter);
   const blocks=reading?readingBlocks:leaf.rule&&Number.isInteger(split)&&split>=0&&split<=items.length?[
    ...(split?[numbers(leaf.first,...items.slice(0,split))]:[]),
    e('section',{class:'p82-rule'},e('h4',{},'Правило'),e('p',{},leaf.rule),...(typeof leaf.ruleIllustration==='function'?[leaf.ruleIllustration(e)]:leaf.ruleArt&&releaseArtwork[leaf.ruleArt]?[e('img',{...releaseArtwork[leaf.ruleArt],style:'display:block;max-width:100%;height:auto'})]:leaf===page14?[diagram14(e,'rule')]:[])),
    ...(split<items.length?[numbers(leaf.first+split,...items.slice(split))]:[])
   ]:[numbers(leaf.first,...items)];
   if(leaf.variantNote&&!reading)host.append(e('p',{class:'portal-meta textbook-coverage'},leaf.variantNote));
   if(leaf.partial)host.append(e('p',{class:'portal-meta textbook-coverage'},leaf.partial));
   host.append(e('article',{class:'portal-section study-sheet p82-reader', 'aria-label':'Виртуальная страница '+page},
    e('header',{class:'study-sheet-heading'},e('p',{class:'portal-eyebrow'},'Страница '+page),e('h3',{},leaf.title)),
    ...((leaf.lessonLabel||leaf.lesson)?[e('h4',{class:'portal-eyebrow study-lesson-number'},leaf.lessonLabel||'Урок '+leaf.lesson)]:[]),...(leaf.preludeArt&&releaseArtwork[leaf.preludeArt]?[e('img',{...releaseArtwork[leaf.preludeArt],class:'textbook-sheet-prelude',style:'display:block;max-width:100%;height:auto'})]:[]),...preludeReading,...blocks,...(leaf.footnote?[e('p',{class:'portal-meta'},leaf.footnote)]:[]),...(leaf.tailRule?[e('section',{class:'p82-rule'},e('h4',{},'Элементы множества'),e('p',{},leaf.tailRule))]:[])));
   if(leaf.tasks.length){
    const target=e('section',{id:'solutions',class:'textbook-solutions',hidden:'','aria-labelledby':'solutions-title'});
    const result=e('div',{class:'textbook-solution-result','aria-live':'polite'});
    const choices=e('div',{class:'textbook-solution-choices',role:'group','aria-label':'Номер задания'});
    const choose=i=>{
     choices.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
     const t=leaf.tasks[i],number=leaf.first+i;
     const notebook=makeNotebook(e,t,{...ctx,number});
     if(t.displayNumber)notebook.querySelector('h4')?.replaceChildren('Задание №'+t.displayNumber);
     const solutionPic=t.solutionArt||(year===2022?(part===1?releaseSolutionArtwork:part===2?part2SolutionArtwork:part===3?part3SolutionArtwork:{})[page]?.[number]:undefined);
     const art=typeof t.workedIllustration==='function'?t.workedIllustration(e):solutionPic?e('img',{...solutionPic,style:'display:block;max-width:100%;height:auto;margin:0.65em auto;'}):
       leaf===page14&&number===3?diagram14(e,'worked'):null;
     if(art)notebook.querySelector('.textbook-note').append(art);
     result.replaceChildren(notebook);
    };
    leaf.tasks.forEach((task,i)=>{
     const n=leaf.first+i,label=task.displayNumber??n,b=e('button',{type:'button','aria-label':'Задание '+label,'aria-pressed':'false'},'№'+label);
     b.addEventListener('click',()=>choose(i));choices.append(b);
    });
    target.append(e('h3',{id:'solutions-title',tabindex:'-1'},'Решения заданий'),choices,result);
    const jump=e('a',{href:'#solutions',class:'portal-button portal-button-primary','aria-controls':'solutions','aria-expanded':'false'},'К решениям заданий');
    const reveal=(focus=false)=>{
     if(target.hidden){target.hidden=false;jump.setAttribute('aria-expanded','true');choose(0);}
     if(focus)target.querySelector('h3').focus({preventScroll:true});
    };
    jump.addEventListener('click',()=>reveal(true));
    host.append(e('div',{class:'p82-after-sheet'},jump),target);
    if(new URLSearchParams(location.search).get('view')==='solutions'||location.hash==='#solutions'){
     reveal();
     requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
    }
   }
   host.append(within);
  } else {
   host.append(e('section',{class:'portal-section textbook-coverage','aria-label':'Статус страницы'},
    e('h3',{},'Страница '+page),...(lessonNumbers[[year,part,page].join('/')]?[e('p',{class:'portal-meta'},'Подтверждён номер: урок '+lessonNumbers[[year,part,page].join('/')])]:[]),e('p',{},'Оригинал этой страницы ещё не сверён. Страница другого издания или похожие задания здесь не подставляются.'),within));
  }
 }
 if(exercisePages.length)host.append(e('section',{class:'portal-section','aria-label':'Страницы с заданиями из учебника'},e('h3',{},'Есть сверенные задания'),e('div',{class:'portal-actions'},...exercisePages.map(k=>pageLink('Стр. '+k[2],...k)))));
 if(readingPages.length)host.append(e('section',{class:'portal-section','aria-label':'Страницы с материалом для чтения'},e('h3',{},'Материалы для чтения'),e('div',{class:'portal-actions'},...readingPages.map(k=>pageLink('Стр. '+k[2],...k)))));
 host.append(readiness,list);
}
