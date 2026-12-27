import {page5SolutionArtwork} from './textbook-peterson-5-solution-art.mjs?v=20261228-p5';
import {part3WorkedArt} from './textbook-peterson-part3-worked-art.mjs?v=20261227-worked-art';
import {workedFactorsMotion} from './textbook-peterson-part3-factor-motion.mjs?v=20261228-factors1';
import {workedPart1Diagram} from './textbook-peterson-part1-worked-diagrams.mjs?v=20261228-worked1';
import {workedPart2Diagram} from './textbook-peterson-part2-worked-diagrams.mjs?v=20261228-worked2';
import {notebook,makeNotebook} from './textbook-peterson-82.mjs?v=20261222-p82a';
import {lessonNumbers} from './textbook-peterson-lessons.mjs?v=20261221-lesson1';
import {page6,artwork as page6Artwork} from './textbook-peterson-6.mjs?v=20261222-p6';

// Bibliographic page bounds, not a claim that the corresponding content is available.
export const editions = Object.freeze({2022:Object.freeze([112,96,80]),2024:Object.freeze([112,96,80])});
const pick=(p,key,re,fallback)=>{const a=p.getAll(key);return a.length===1&&re.test(a[0])?Number(a[0]):fallback;};
export function editionSelection(search){
 const p=new URLSearchParams(search),year=pick(p,'year',/^202[24]$/,2022),part=pick(p,'part',/^[123]$/,1);
 const max=editions[year][part-1],wanted=pick(p,'page',/^[1-9][0-9]{0,2}$/,0);
 return {year,part,max,page:wanted<=max?wanted:0};
}
// In a browser the neutral page grid is independent from lesson data; hydrate only the requested leaf.
// A non-browser import keeps the complete module graph for offline checks.
const selected609=editionSelection(globalThis.location?.search||'');
const embeddedPart609=globalThis.document?(selected609.year===2022?selected609.part:4):0,embeddedPage609=selected609.page;
const page4Artwork={"leaves":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22100%22%20viewBox%3D%220%200%20300%20100%22%3E%3Cg%20fill%3D%22%234a8f4c%22%20stroke%3D%22%2328603f%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M56%2077L23%2067l7-9-15-17%2022%202%205-18%2010%2010%207-24%209%2023%2010-10%204%2019%2024-4-16%2020%207%2010-33%209z%22%2F%3E%3Cpath%20d%3D%22M154%2080c-12-5-7-11-4-15-16%201-13-10-6-13-11-7-9-14-2-15-7-12%200-22%208-11-1-12%209-17%2013-5%207-10%2014-1%208%2010%209%200%209%208-3%2015%2013-1%2014%208%200%2013%207%205%205%2014-9%2013z%22%2F%3E%3Cpath%20d%3D%22M252%2070q-29-5-31-42l12%201%204-5%205%205%206-4%204%206%207-2%202%207%206%201-1%207%206%204q-1%2016-20%2022z%22%2F%3E%3C%2Fg%3E%3Cg%20stroke%3D%22%23d4e5ac%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M60%2088V29m0%2035L33%2047m27%2017%2026-18m66%2039%205-55m102%2046-29-43%22%2F%3E%3C%2Fg%3E%3Cpath%20fill%3D%22%238a592c%22%20d%3D%22M119%2056q25%204%209%2024-16%208-17-10z%22%2F%3E%3Cpath%20fill%3D%22%236d512e%22%20d%3D%22M112%2058q16-10%2024%206l-24%204z%22%2F%3E%3C%2Fsvg%3E","fruits":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22100%22%20viewBox%3D%220%200%20300%20100%22%3E%3Cg%20font-size%3D%2240%22%20font-family%3D%22sans-serif%22%3E%3Ctext%20x%3D%2210%22%20y%3D%2265%22%3E%F0%9F%8D%8E%3C%2Ftext%3E%3Ctext%20x%3D%2264%22%20y%3D%2265%22%3E%F0%9F%8D%90%3C%2Ftext%3E%3Ctext%20x%3D%22118%22%20y%3D%2265%22%3E%F0%9F%8D%87%3C%2Ftext%3E%3Ctext%20x%3D%22175%22%20y%3D%2265%22%3E%F0%9F%8D%92%3C%2Ftext%3E%3C%2Fg%3E%3Cellipse%20cx%3D%22261%22%20cy%3D%2251%22%20rx%3D%2219%22%20ry%3D%2225%22%20transform%3D%22rotate(32%20261%2051)%22%20fill%3D%22%2364396f%22%2F%3E%3Cpath%20d%3D%22M267%2028q2-9%208-11%22%20stroke%3D%22%234d6637%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%3C%2Fsvg%3E"};
import {page8,artwork as page8Artwork} from './textbook-peterson-8.mjs?v=20261222-p8a';
const {page7}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===7)?await import('./textbook-peterson-7.mjs?v=20261222-p7'):{};
import {page9,comparisons} from './textbook-peterson-9.mjs?v=20261222-p9a';
import {page10,page10Artwork} from './textbook-peterson-10.mjs?v=20261222-p10';
const {page11,artwork:page11Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===11)?await import('./textbook-peterson-11.mjs?v=20261222-p11'):{};
const {page12,artwork:page12Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===12)?await import('./textbook-peterson-12.mjs?v=20261222-p12'):{};
const {page13,page13Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===13)?await import('./textbook-peterson-13.mjs?v=20261222-p13'):{};
import {page14,diagram14} from './textbook-peterson-14.mjs?v=20261222-p14';
const {page15,page15Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===15)?await import('./textbook-peterson-15.mjs?v=20261222-p15'):{};
const {page16,artwork:page16Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===16)?await import('./textbook-peterson-16.mjs?v=20261222-p16'):{};
const {page17,page17Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===17)?await import('./textbook-peterson-17.mjs?v=20261222-p17'):{};
const {page18,page18Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===18)?await import('./textbook-peterson-18.mjs?v=20261222-p18'):{};
const {page19}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===19)?await import('./textbook-peterson-19.mjs?v=20261222-p19'):{};
const {page20,artwork:page20Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===20)?await import('./textbook-peterson-20.mjs?v=20261222-p20'):{};
const {page21,page21Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===21)?await import('./textbook-peterson-21.mjs?v=20261222-p21b'):{};
const {page22,page22Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===22)?await import('./textbook-peterson-22-page.mjs?v=20261222-p22'):{};
const {page23,page23Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===23)?await import('./textbook-peterson-23.mjs?v=20261222-p23'):{};
const {page24,page24Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===24)?await import('./textbook-peterson-24.mjs?v=20261222-p24'):{};
const {page25}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===25)?await import('./textbook-peterson-25.mjs?v=20261222-p25'):{};
const {page26,page26Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===26)?await import('./textbook-peterson-26.mjs?v=20261222-p26'):{};
const {page27,page27Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===27)?await import('./textbook-peterson-27.mjs?v=20261222-p27'):{};
const {page28,page28Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===28)?await import('./textbook-peterson-28.mjs?v=20261222-p28'):{};
const {page29,page29Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===29)?await import('./textbook-peterson-29.mjs?v=20261222-p29'):{};
const {page30,page30Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===30)?await import('./textbook-peterson-30.mjs?v=20261222-p30'):{};
const {page31,page31Artwork,page31SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===31)?await import('./textbook-peterson-31.mjs?v=20261222-p31'):{};
const {page32}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===32)?await import('./textbook-peterson-32.mjs?v=20261222-p32'):{};
const {page33,page33Artwork,page33SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===33)?await import('./textbook-peterson-33.mjs?v=20261222-p33'):{};
const {page34,page34Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===34)?await import('./textbook-peterson-34.mjs?v=20261222-p34'):{};
const {page35,page35Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===35)?await import('./textbook-peterson-35.mjs?v=20261222-p35'):{};
const {page36}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===36)?await import('./textbook-peterson-36.mjs?v=20261222-p36'):{};
const {page37,page37Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===37)?await import('./textbook-peterson-37.mjs?v=20261222-p37'):{};
const {page38,page38Artwork,page38SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===38)?await import('./textbook-peterson-38.mjs?v=20261222-p38'):{};
const {page39,page39Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===39)?await import('./textbook-peterson-39.mjs?v=20261222-p39'):{};
const {page40,page40Artwork,page40SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===40)?await import('./textbook-peterson-40.mjs?v=20261222-p40'):{};
const {page41,page41Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===41)?await import('./textbook-peterson-41.mjs?v=20261222-p41'):{};
const {page42}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===42)?await import('./textbook-peterson-42.mjs?v=20261222-p42'):{};
const {page43,page43Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===43)?await import('./textbook-peterson-43.mjs?v=20261222-p43'):{};
const {page44,page44Artwork,page44SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===44)?await import('./textbook-peterson-44.mjs?v=20261222-p44'):{};
const {page45,page45Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===45)?await import('./textbook-peterson-45.mjs?v=20261222-p45'):{};
const {page46,page46Artwork,page46SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===46)?await import('./textbook-peterson-46.mjs?v=20261222-p46'):{};
const {page47}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===47)?await import('./textbook-peterson-47.mjs?v=20261222-p47'):{};
const {page48,page48Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===48)?await import('./textbook-peterson-48.mjs?v=20261222-p48'):{};
const {page49,page49SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===49)?await import('./textbook-peterson-49.mjs?v=20261222-p49'):{};
const {page50,page50Artwork,page50SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===50)?await import('./textbook-peterson-50.mjs?v=20261222-p50'):{};
const {page51,page51Artwork,page51SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===51)?await import('./textbook-peterson-51.mjs?v=20261222-p51'):{};
const {page52}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===52)?await import('./textbook-peterson-52.mjs?v=20261222-p52'):{};
const {page53}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===53)?await import('./textbook-peterson-53.mjs?v=20261222-p53'):{};
const {page54}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===54)?await import('./textbook-peterson-54.mjs?v=20261222-p54'):{};
const {page55}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===55)?await import('./textbook-peterson-55.mjs?v=20261222-p55'):{};
const {page56}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===56)?await import('./textbook-peterson-56.mjs?v=20261222-p56'):{};
const {page57}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===57)?await import('./textbook-peterson-57.mjs?v=20261222-p57'):{};
const {page58}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===58)?await import('./textbook-peterson-58.mjs?v=20261222-p58'):{};
const {page59}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===59)?await import('./textbook-peterson-59.mjs?v=20261222-p59'):{};
const {page60}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===60)?await import('./textbook-peterson-60.mjs?v=20261222-p60'):{};
const {page61}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===61)?await import('./textbook-peterson-61.mjs?v=20261222-p61'):{};
const {page62}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===62)?await import('./textbook-peterson-62.mjs?v=20261222-p62'):{};
const {page63}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===63)?await import('./textbook-peterson-63.mjs?v=20261222-p63'):{};
const {page64}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===64)?await import('./textbook-peterson-64.mjs?v=20261222-p64'):{};
const {page65,page65Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===65)?await import('./textbook-peterson-65.mjs?v=20261222-p65'):{};
const {page66,page66Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===66)?await import('./textbook-peterson-66.mjs?v=20261222-p66'):{};
const {page67}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===67)?await import('./textbook-peterson-67.mjs?v=20261222-p67'):{};
const {page68,page68Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===68)?await import('./textbook-peterson-68.mjs?v=20261222-p68'):{};
const {page69,page69Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===69)?await import('./textbook-peterson-69.mjs?v=20261222-p69'):{};
const {page70,page70Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===70)?await import('./textbook-peterson-70.mjs?v=20261222-p70'):{};
const {page71}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===71)?await import('./textbook-peterson-71.mjs?v=20261222-p71'):{};
const {page72,page72Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===72)?await import('./textbook-peterson-72.mjs?v=20261222-p72'):{};
const {page73}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===73)?await import('./textbook-peterson-73.mjs?v=20261222-p73'):{};
const {page74,page74Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===74)?await import('./textbook-peterson-74.mjs?v=20261222-p74'):{};
const {page75}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===75)?await import('./textbook-peterson-75.mjs?v=20261222-p75'):{};
const {page76,page76Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===76)?await import('./textbook-peterson-76.mjs?v=20261222-p76'):{};
const {page77,page77Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===77)?await import('./textbook-peterson-77.mjs?v=20261222-p77'):{};
const {page78}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===78)?await import('./textbook-peterson-78.mjs?v=20261222-p78'):{};
const {page79,page79Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===79)?await import('./textbook-peterson-79.mjs?v=20261222-p79'):{};
const {page80,page80Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===80)?await import('./textbook-peterson-80.mjs?v=20261222-p80'):{};
const {page81,page81Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===81)?await import('./textbook-peterson-81.mjs?v=20261222-p81'):{};
const {page83,page83Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===83)?await import('./textbook-peterson-83.mjs?v=20261222-p83'):{};
const {page84,page84Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===84)?await import('./textbook-peterson-84.mjs?v=20261222-p84'):{};
const {page85}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===85)?await import('./textbook-peterson-85.mjs?v=20261222-p85'):{};
const {page86,page86Artwork,page86SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===86)?await import('./textbook-peterson-86.mjs?v=20261222-p86'):{};
const {page87,page87Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===87)?await import('./textbook-peterson-87.mjs?v=20261222-p87'):{};
const {page88,page88Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===88)?await import('./textbook-peterson-88.mjs?v=20261222-p88'):{};
const {page89,page89Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===89)?await import('./textbook-peterson-89.mjs?v=20261222-p89'):{};
const {page90,page90Artwork,page90SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===90)?await import('./textbook-peterson-90.mjs?v=20261222-p90'):{};
const {page91,page91Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===91)?await import('./textbook-peterson-91.mjs?v=20261222-p91'):{};
const {page92}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===92)?await import('./textbook-peterson-92.mjs?v=20261222-p92'):{};
const {page93,page93Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===93)?await import('./textbook-peterson-93.mjs?v=20261222-p93'):{};
const {page94,page94Artwork,page94SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===94)?await import('./textbook-peterson-94.mjs?v=20261222-p94'):{};
const {page95,page95Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===95)?await import('./textbook-peterson-95.mjs?v=20261222-p95'):{};
const {page96,page96Artwork,page96SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===96)?await import('./textbook-peterson-96.mjs?v=20261222-p96'):{};
const {page97,page97Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===97)?await import('./textbook-peterson-97.mjs?v=20261222-p97'):{};
const {page98,page98Artwork,page98SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===98)?await import('./textbook-peterson-98.mjs?v=20261222-p98'):{};
const {page99}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===99)?await import('./textbook-peterson-99.mjs?v=20261222-p99'):{};
const {page100,page100Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===100)?await import('./textbook-peterson-100.mjs?v=20261222-p100'):{};
const {page101,page101Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===101)?await import('./textbook-peterson-101.mjs?v=20261222-p101'):{};
const {page102,page102Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===102)?await import('./textbook-peterson-102.mjs?v=20261222-p102'):{};
const {page103}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===103)?await import('./textbook-peterson-103.mjs?v=20261222-p103'):{};
const {page104,page104Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===104)?await import('./textbook-peterson-104.mjs?v=20261222-p104'):{};
const {page105,page105Artwork,page105SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===105)?await import('./textbook-peterson-105.mjs?v=20261222-p105'):{};
const {page106,page106Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===106)?await import('./textbook-peterson-106.mjs?v=20261222-p106'):{};
const {page107}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===107)?await import('./textbook-peterson-107.mjs?v=20261222-p107'):{};
const {page108,page108Artwork,page108SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===108)?await import('./textbook-peterson-108.mjs?v=20261222-p108'):{};
const {page109}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===109)?await import('./textbook-peterson-109.mjs?v=20261222-p109'):{};
const {page110,page110Artwork,page110SolutionArtwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===110)?await import('./textbook-peterson-110.mjs?v=20261222-p110'):{};
const {page111,page111Artwork}=embeddedPart609===0||(embeddedPart609===1&&embeddedPage609===111)?await import('./textbook-peterson-111.mjs?v=20261222-p111'):{};
const {part2Page03,part2Page03Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===3)?await import('./textbook-peterson-part2-03.mjs?v=20261222-part2-p03a'):{};
const {pagePart2_04}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===4)?await import('./textbook-peterson-part2-04.mjs?v=20261222-part2-p04'):{};
const {part2Page05,part2Page05Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===5)?await import('./textbook-peterson-part2-05.mjs?v=20261222-part2-p05'):{};
const {pagePart2_06}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===6)?await import('./textbook-peterson-part2-06.mjs?v=20261222-part2-p06'):{};
const {part2Page07,part2Page07Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===7)?await import('./textbook-peterson-part2-07.mjs?v=20261222-part2-p07'):{};
const {part2Page08,part2Page08Artwork,part2Page08SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===8)?await import('./textbook-peterson-part2-08.mjs?v=20261222-part2-p08'):{};
const {part2Page09}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===9)?await import('./textbook-peterson-part2-09.mjs?v=20261222-part2-p09'):{};
const {part2Page10,part2Page10Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===10)?await import('./textbook-peterson-part2-10.mjs?v=20261222-part2-p10'):{};
const {part2Page11,part2Page11Artwork,part2Page11SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===11)?await import('./textbook-peterson-part2-11.mjs?v=20261222-part2-p11'):{};
const {pagePart2_12}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===12)?await import('./textbook-peterson-part2-12.mjs?v=20261222-part2-p12'):{};
const {pagePart2_13}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===13)?await import('./textbook-peterson-part2-13.mjs?v=20261222-part2-p13'):{};
const {part2Page14}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===14)?await import('./textbook-peterson-part2-14.mjs?v=20261222-part2-p14'):{};
const {part2Page15,part2Page15Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===15)?await import('./textbook-peterson-part2-15.mjs?v=20261222-part2-p15'):{};
const {pagePart2_16}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===16)?await import('./textbook-peterson-part2-16.mjs?v=20261222-part2-p16'):{};
const {pagePart2_17}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===17)?await import('./textbook-peterson-part2-17.mjs?v=20261222-part2-p17'):{};
const {part2Page18,part2Page18Artwork,part2Page18SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===18)?await import('./textbook-peterson-part2-18.mjs?v=20261222-part2-p18'):{};
const {part2Page19,part2Page19Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===19)?await import('./textbook-peterson-part2-19.mjs?v=20261222-part2-p19'):{};
const {pagePart2_20}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===20)?await import('./textbook-peterson-part2-20.mjs?v=20261222-part2-p20'):{};
const {part2Page21,part2Page21Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===21)?await import('./textbook-peterson-part2-21.mjs?v=20261222-part2-p21'):{};
const {pagePart2_22}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===22)?await import('./textbook-peterson-part2-22.mjs?v=20261222-part2-p22'):{};
const {part2Page23,part2Page23Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===23)?await import('./textbook-peterson-part2-23.mjs?v=20261222-part2-p23'):{};
const {part2Page24,part2Page24Artwork,part2Page24SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===24)?await import('./textbook-peterson-part2-24.mjs?v=20261222-part2-p24'):{};
const {part2Page25,part2Page25Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===25)?await import('./textbook-peterson-part2-25.mjs?v=20261222-part2-p25'):{};
const {pagePart2_26}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===26)?await import('./textbook-peterson-part2-26.mjs?v=20261222-part2-p26'):{};
const {part2Page27,part2Page27Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===27)?await import('./textbook-peterson-part2-27.mjs?v=20261222-part2-p27'):{};
const {pagePart2_28}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===28)?await import('./textbook-peterson-part2-28.mjs?v=20261222-part2-p28'):{};
const {part2Page29,part2Page29Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===29)?await import('./textbook-peterson-part2-29.mjs?v=20261222-part2-p29'):{};
const {part2Page30}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===30)?await import('./textbook-peterson-part2-30.mjs?v=20261222-part2-p30'):{};
const {pagePart2_31}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===31)?await import('./textbook-peterson-part2-31.mjs?v=20261222-part2-p31'):{};
const {part2Page32,part2Page32Artwork,part2Page32SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===32)?await import('./textbook-peterson-part2-32.mjs?v=20261222-part2-p32'):{};
const {part2Page33,part2Page33Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===33)?await import('./textbook-peterson-part2-33.mjs?v=20261222-part2-p33'):{};
const {part2Page34,part2Page34Artwork,part2Page34SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===34)?await import('./textbook-peterson-part2-34.mjs?v=20261222-part2-p34'):{};
const {pagePart2_35}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===35)?await import('./textbook-peterson-part2-35.mjs?v=20261222-part2-p35'):{};
const {part2Page36,part2Page36Artwork,part2Page36SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===36)?await import('./textbook-peterson-part2-36.mjs?v=20261222-part2-p36'):{};
const {part2Page37}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===37)?await import('./textbook-peterson-part2-37.mjs?v=20261222-part2-p37'):{};
const {part2Page38,part2Page38Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===38)?await import('./textbook-peterson-part2-38.mjs?v=20261222-part2-p38'):{};
const {pagePart2_39}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===39)?await import('./textbook-peterson-part2-39.mjs?v=20261222-part2-p39'):{};
const {part2Page40,part2Page40Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===40)?await import('./textbook-peterson-part2-40.mjs?v=20261222-part2-p40'):{};
const {pagePart2_41}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===41)?await import('./textbook-peterson-part2-41.mjs?v=20261222-part2-p41'):{};
const {part2Page42,part2Page42Artwork,part2Page42SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===42)?await import('./textbook-peterson-part2-42.mjs?v=20261222-part2-p42'):{};
const {pagePart2_43}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===43)?await import('./textbook-peterson-part2-43.mjs?v=20261222-part2-p43'):{};
const {part2Page44,part2Page44Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===44)?await import('./textbook-peterson-part2-44.mjs?v=20261222-part2-p44'):{};
const {pagePart2_45}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===45)?await import('./textbook-peterson-part2-45.mjs?v=20261222-part2-p45'):{};
const {part2Page46,part2Page46Artwork,part2Page46SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===46)?await import('./textbook-peterson-part2-46.mjs?v=20261222-part2-p46'):{};
const {part2Page47,part2Page47Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===47)?await import('./textbook-peterson-part2-47.mjs?v=20261222-part2-p47'):{};
const {pagePart2_48}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===48)?await import('./textbook-peterson-part2-48.mjs?v=20261222-part2-p48'):{};
const {part2Page49,part2Page49Artwork,part2Page49SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===49)?await import('./textbook-peterson-part2-49.mjs?v=20261222-part2-p49'):{};
const {part2Page50,part2Page50Artwork,part2Page50SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===50)?await import('./textbook-peterson-part2-50.mjs?v=20261222-part2-p50'):{};
const {part2Page51,part2Page51Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===51)?await import('./textbook-peterson-part2-51.mjs?v=20261222-part2-p51'):{};
const {pagePart2_52}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===52)?await import('./textbook-peterson-part2-52.mjs?v=20261222-part2-p52'):{};
const {part2Page53,part2Page53Artwork,part2Page53SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===53)?await import('./textbook-peterson-part2-53.mjs?v=20261222-part2-p53'):{};
const {part2Page54,part2Page54Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===54)?await import('./textbook-peterson-part2-54.mjs?v=20261222-part2-p54'):{};
const {part2Page55}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===55)?await import('./textbook-peterson-part2-55.mjs?v=20261222-part2-p55'):{};
const {pagePart2_56}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===56)?await import('./textbook-peterson-part2-56.mjs?v=20261222-part2-p56'):{};
const {pagePart2_57}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===57)?await import('./textbook-peterson-part2-57.mjs?v=20261222-part2-p57'):{};
const {part2Page58,part2Page58Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===58)?await import('./textbook-peterson-part2-58.mjs?v=20261222-part2-p58'):{};
const {part2Page59,part2Page59Artwork,part2Page59SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===59)?await import('./textbook-peterson-part2-59.mjs?v=20261222-part2-p59'):{};
const {part2Page60,part2Page60Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===60)?await import('./textbook-peterson-part2-60.mjs?v=20261222-part2-p60'):{};
const {part2Page61,part2Page61Artwork,part2Page61SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===61)?await import('./textbook-peterson-part2-61.mjs?v=20261222-part2-p61'):{};
const {pagePart2_62}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===62)?await import('./textbook-peterson-part2-62.mjs?v=20261222-part2-p62'):{};
const {pagePart2_63}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===63)?await import('./textbook-peterson-part2-63.mjs?v=20261222-part2-p63'):{};
const {part2Page64,part2Page64Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===64)?await import('./textbook-peterson-part2-64.mjs?v=20261222-part2-p64'):{};
const {part2Page65,part2Page65Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===65)?await import('./textbook-peterson-part2-65.mjs?v=20261222-part2-p65'):{};
const {part2Page66,part2Page66Artwork,part2Page66SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===66)?await import('./textbook-peterson-part2-66.mjs?v=20261222-part2-p66'):{};
const {part2Page67,part2Page67Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===67)?await import('./textbook-peterson-part2-67.mjs?v=20261222-part2-p67'):{};
const {pagePart2_68}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===68)?await import('./textbook-peterson-part2-68.mjs?v=20261222-part2-p68'):{};
const {part2Page69,part2Page69Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===69)?await import('./textbook-peterson-part2-69.mjs?v=20261222-part2-p69'):{};
const {part2Page70,part2Page70Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===70)?await import('./textbook-peterson-part2-70.mjs?v=20261222-part2-p70'):{};
const {part2Page71,part2Page71Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===71)?await import('./textbook-peterson-part2-71.mjs?v=20261222-part2-p71'):{};
const {part2Page72}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===72)?await import('./textbook-peterson-part2-72.mjs?v=20261222-part2-p72'):{};
const {part2Page73,part2Page73Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===73)?await import('./textbook-peterson-part2-73.mjs?v=20261222-part2-p73'):{};
const {pagePart2_74}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===74)?await import('./textbook-peterson-part2-74.mjs?v=20261222-part2-p74'):{};
const {part2Page75,part2Page75Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===75)?await import('./textbook-peterson-part2-75.mjs?v=20261222-part2-p75'):{};
const {part2Page76,part2Page76Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===76)?await import('./textbook-peterson-part2-76.mjs?v=20261222-part2-p76'):{};
const {part2Page77,part2Page77Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===77)?await import('./textbook-peterson-part2-77.mjs?v=20261222-part2-p77'):{};
const {pagePart2_78}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===78)?await import('./textbook-peterson-part2-78.mjs?v=20261222-part2-p78'):{};
const {part2Page79}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===79)?await import('./textbook-peterson-part2-79.mjs?v=20261222-part2-p79'):{};
const {part2Page80,part2Page80SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===80)?await import('./textbook-peterson-part2-80.mjs?v=20261222-part2-p80'):{};
const {part2Page81,part2Page81Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===81)?await import('./textbook-peterson-part2-81.mjs?v=20261222-part2-p81'):{};
const {pagePart2_82}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===82)?await import('./textbook-peterson-part2-82.mjs?v=20261222-part2-p82'):{};
const {part2Page83}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===83)?await import('./textbook-peterson-part2-83.mjs?v=20261222-part2-p83'):{};
const {part2Page84,part2Page84Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===84)?await import('./textbook-peterson-part2-84.mjs?v=20261222-part2-p84'):{};
const {part2Page85,part2Page85Artwork,part2Page85SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===85)?await import('./textbook-peterson-part2-85.mjs?v=20261222-part2-p85'):{};
const {part2Page86,part2Page86Artwork,part2Page86SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===86)?await import('./textbook-peterson-part2-86.mjs?v=20261222-part2-p86'):{};
const {part2Page87}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===87)?await import('./textbook-peterson-part2-87.mjs?v=20261222-part2-p87'):{};
const {pagePart2_88}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===88)?await import('./textbook-peterson-part2-88.mjs?v=20261222-part2-p88'):{};
const {part2Page89,part2Page89Artwork,part2Page89SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===89)?await import('./textbook-peterson-part2-89.mjs?v=20261222-part2-p89'):{};
const {part2Page90}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===90)?await import('./textbook-peterson-part2-90.mjs?v=20261222-part2-p90'):{};
const {part2Page91}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===91)?await import('./textbook-peterson-part2-91.mjs?v=20261222-part2-p91'):{};
const {pagePart2_92}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===92)?await import('./textbook-peterson-part2-92.mjs?v=20261222-part2-p92'):{};
const {part2Page93,part2Page93Artwork,part2Page93SolutionArtwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===93)?await import('./textbook-peterson-part2-93.mjs?v=20261222-part2-p93'):{};
const {part2Page94}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===94)?await import('./textbook-peterson-part2-94.mjs?v=20261222-part2-p94'):{};
const {part2Page95,part2Page95Artwork}=embeddedPart609===0||(embeddedPart609===2&&embeddedPage609===95)?await import('./textbook-peterson-part2-95.mjs?v=20261222-part2-p95'):{};
const {part3Page03,part3Page03Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===3)?await import('./textbook-peterson-part3-03.mjs?v=20261222-part3-p03'):{};
const {pagePart3_04}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===4)?await import('./textbook-peterson-part3-04.mjs?v=20261222-part3-p04'):{};
const {part3Page05,part3Page05Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===5)?await import('./textbook-peterson-part3-05.mjs?v=20261222-part3-p05'):{};
const {part3Page06,part3Page06Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===6)?await import('./textbook-peterson-part3-06.mjs?v=20261222-part3-p06'):{};
const {part3Page07,part3Page07Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===7)?await import('./textbook-peterson-part3-07.mjs?v=20261222-part3-p07'):{};
const {pagePart3_08}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===8)?await import('./textbook-peterson-part3-08.mjs?v=20261222-part3-p08'):{};
const {part3Page09,part3Page09Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===9)?await import('./textbook-peterson-part3-09.mjs?v=20261222-part3-p09'):{};
const {pagePart3_10}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===10)?await import('./textbook-peterson-part3-10.mjs?v=20261222-part3-p10'):{};
const {part3Page11}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===11)?await import('./textbook-peterson-part3-11.mjs?v=20261222-part3-p11'):{};
const {part3Page12,part3Page12Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===12)?await import('./textbook-peterson-part3-12.mjs?v=20261222-part3-p12'):{};
const {part3Page13,part3Page13Artwork,part3Page13SolutionArtwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===13)?await import('./textbook-peterson-part3-13.mjs?v=20261222-part3-p13'):{};
const {pagePart3_14}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===14)?await import('./textbook-peterson-part3-14.mjs?v=20261222-part3-p14'):{};
const {part3Page15,part3Page15Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===15)?await import('./textbook-peterson-part3-15.mjs?v=20261222-part3-p15'):{};
const {pagePart3_16}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===16)?await import('./textbook-peterson-part3-16.mjs?v=20261222-part3-p16'):{};
const {part3Page17,part3Page17Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===17)?await import('./textbook-peterson-part3-17.mjs?v=20261222-part3-p17'):{};
const {part3Page18,part3Page18Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===18)?await import('./textbook-peterson-part3-18.mjs?v=20261222-part3-p18'):{};
const {pagePart3_19}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===19)?await import('./textbook-peterson-part3-19.mjs?v=20261222-part3-p19'):{};
const {part3Page20,part3Page20Artwork,part3Page20SolutionArtwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===20)?await import('./textbook-peterson-part3-20.mjs?v=20261222-part3-p20'):{};
const {part3Page21,part3Page21Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===21)?await import('./textbook-peterson-part3-21.mjs?v=20261222-part3-p21'):{};
const {part3Page22,part3Page22Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===22)?await import('./textbook-peterson-part3-22.mjs?v=20261222-part3-p22'):{};
const {pagePart3_23}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===23)?await import('./textbook-peterson-part3-23.mjs?v=20261222-part3-p23'):{};
const {part3Page24,part3Page24Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===24)?await import('./textbook-peterson-part3-24.mjs?v=20261222-part3-p24'):{};
const {part3Page25,part3Page25Artwork,part3Page25SolutionArtwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===25)?await import('./textbook-peterson-part3-25.mjs?v=20261222-part3-p25'):{};
const {pagePart3_26}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===26)?await import('./textbook-peterson-part3-26.mjs?v=20261222-part3-p26'):{};
const {part3Page27,part3Page27Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===27)?await import('./textbook-peterson-part3-27.mjs?v=20261222-part3-p27'):{};
const {part3Page28,part3Page28Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===28)?await import('./textbook-peterson-part3-28.mjs?v=20261222-part3-p28'):{};
const {pagePart3_29}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===29)?await import('./textbook-peterson-part3-29.mjs?v=20261222-part3-p29'):{};
const {part3Page30,part3Page30Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===30)?await import('./textbook-peterson-part3-30.mjs?v=20261222-part3-p30'):{};
const {part3Page31}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===31)?await import('./textbook-peterson-part3-31.mjs?v=20261222-part3-p31'):{};
const {part3Page32,part3Page32Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===32)?await import('./textbook-peterson-part3-32.mjs?v=20261222-part3-p32'):{};
const {part3Page33,part3Page33Artwork,part3Page33SolutionArtwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===33)?await import('./textbook-peterson-part3-33.mjs?v=20261222-part3-p33'):{};
const {part3Page34,part3Page34Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===34)?await import('./textbook-peterson-part3-34.mjs?v=20261222-part3-p34'):{};
const {pagePart3_35}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===35)?await import('./textbook-peterson-part3-35.mjs?v=20261222-part3-p35'):{};
const {part3Page36,part3Page36Artwork,part3Page36SolutionArtwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===36)?await import('./textbook-peterson-part3-36.mjs?v=20261222-part3-p36'):{};
const {part3Page37,part3Page37Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===37)?await import('./textbook-peterson-part3-37.mjs?v=20261222-part3-p37'):{};
const {pagePart3_38}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===38)?await import('./textbook-peterson-part3-38.mjs?v=20261222-part3-p38'):{};
const {pagePart3_39}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===39)?await import('./textbook-peterson-part3-39.mjs?v=20261222-part3-p39'):{};
const {part3Page40,part3Page40Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===40)?await import('./textbook-peterson-part3-40.mjs?v=20261222-part3-p40'):{};
const {part3Page41,part3Page41Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===41)?await import('./textbook-peterson-part3-41.mjs?v=20261222-part3-p41'):{};
const {part3Page42,part3Page42Artwork,part3Page42SolutionArtwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===42)?await import('./textbook-peterson-part3-42.mjs?v=20261222-part3-p42'):{};
const {pagePart3_43}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===43)?await import('./textbook-peterson-part3-43.mjs?v=20261222-part3-p43'):{};
const {part3Page44,part3Page44Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===44)?await import('./textbook-peterson-part3-44.mjs?v=20261222-part3-p44'):{};
const {part3Page45,part3Page45Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===45)?await import('./textbook-peterson-part3-45.mjs?v=20261222-part3-p45'):{};
const {part3Page46}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===46)?await import('./textbook-peterson-part3-46.mjs?v=20261222-part3-p46'):{};
const {pagePart3_47}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===47)?await import('./textbook-peterson-part3-47.mjs?v=20261222-part3-p47'):{};
const {part3Page48,part3Page48Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===48)?await import('./textbook-peterson-part3-48.mjs?v=20261222-part3-p48'):{};
const {part3Page49,part3Page49Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===49)?await import('./textbook-peterson-part3-49.mjs?v=20261222-part3-p49'):{};
const {pagePart3_50}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===50)?await import('./textbook-peterson-part3-50.mjs?v=20261222-part3-p50'):{};
const {pagePart3_51}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===51)?await import('./textbook-peterson-part3-51.mjs?v=20261222-part3-p51'):{};
const {part3Page52,part3Page52Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===52)?await import('./textbook-peterson-part3-52.mjs?v=20261222-part3-p52'):{};
const {part3Page53,part3Page53Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===53)?await import('./textbook-peterson-part3-53.mjs?v=20261222-part3-p53'):{};
const {part3Page54,part3Page54Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===54)?await import('./textbook-peterson-part3-54.mjs?v=20261222-part3-p54'):{};
const {part3Page55,part3Page55Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===55)?await import('./textbook-peterson-part3-55.mjs?v=20261222-part3-p55'):{};
const {pagePart3_56}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===56)?await import('./textbook-peterson-part3-56.mjs?v=20261222-part3-p56'):{};
const {part3Page57,part3Page57Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===57)?await import('./textbook-peterson-part3-57.mjs?v=20261222-part3-p57'):{};
const {part3Page58,part3Page58Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===58)?await import('./textbook-peterson-part3-58.mjs?v=20261222-part3-p58'):{};
const {pagePart3_59}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===59)?await import('./textbook-peterson-part3-59.mjs?v=20261222-part3-p59'):{};
const {part3Page60,part3Page60Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===60)?await import('./textbook-peterson-part3-60.mjs?v=20261222-part3-p60'):{};
const {pagePart3_61}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===61)?await import('./textbook-peterson-part3-61.mjs?v=20261222-part3-p61'):{};
const {part3Page62}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===62)?await import('./textbook-peterson-part3-62.mjs?v=20261222-part3-p62'):{};
const {part3Page63,part3Page63Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===63)?await import('./textbook-peterson-part3-63.mjs?v=20261222-part3-p63'):{};
const {part3Page64,part3Page64Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===64)?await import('./textbook-peterson-part3-64.mjs?v=20261222-part3-p64'):{};
const {pagePart3_65}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===65)?await import('./textbook-peterson-part3-65.mjs?v=20261222-part3-p65'):{};
const {part3Page66,part3Page66Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===66)?await import('./textbook-peterson-part3-66.mjs?v=20261222-part3-p66'):{};
const {part3Page67,part3Page67Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===67)?await import('./textbook-peterson-part3-67.mjs?v=20261222-part3-p67'):{};
const {part3Page68,part3Page68Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===68)?await import('./textbook-peterson-part3-68.mjs?v=20261222-part3-p68'):{};
const {part3Page69,part3Page69Artwork,part3Page69SolutionArtwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===69)?await import('./textbook-peterson-part3-69.mjs?v=20261222-part3-p69'):{};
const {part3Page70,part3Page70Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===70)?await import('./textbook-peterson-part3-70.mjs?v=20261222-part3-p70'):{};
const {pagePart3_71}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===71)?await import('./textbook-peterson-part3-71.mjs?v=20261222-part3-p71'):{};
const {part3Page72,part3Page72Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===72)?await import('./textbook-peterson-part3-72.mjs?v=20261222-part3-p72'):{};
const {pagePart3_73}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===73)?await import('./textbook-peterson-part3-73.mjs?v=20261222-part3-p73'):{};
const {part3Page74,part3Page74Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===74)?await import('./textbook-peterson-part3-74.mjs?v=20261222-part3-p74'):{};
const {part3Page75,part3Page75Artwork,part3Page75SolutionArtwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===75)?await import('./textbook-peterson-part3-75.mjs?v=20261222-part3-p75'):{};
const {part3Page76,part3Page76Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===76)?await import('./textbook-peterson-part3-76.mjs?v=20261222-part3-p76'):{};
const {pagePart3_77}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===77)?await import('./textbook-peterson-part3-77.mjs?v=20261222-part3-p77'):{};
const {pagePart3_78}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===78)?await import('./textbook-peterson-part3-78.mjs?v=20261222-part3-p78'):{};
const {part3Page79,part3Page79Artwork}=embeddedPart609===0||(embeddedPart609===3&&embeddedPage609===79)?await import('./textbook-peterson-part3-79.mjs?v=20261222-part3-p79'):{};
const part3SolutionArtwork={...part3WorkedArt,'13':part3Page13SolutionArtwork,'20':part3Page20SolutionArtwork,'25':part3Page25SolutionArtwork,'33':part3Page33SolutionArtwork,'36':part3Page36SolutionArtwork,'42':part3Page42SolutionArtwork,'69':part3Page69SolutionArtwork,'75':part3Page75SolutionArtwork};
const part2SolutionArtwork={'8':part2Page08SolutionArtwork,'11':part2Page11SolutionArtwork,'18':part2Page18SolutionArtwork,'24':part2Page24SolutionArtwork,'32':part2Page32SolutionArtwork,'34':part2Page34SolutionArtwork,'36':part2Page36SolutionArtwork,'42':part2Page42SolutionArtwork,'46':part2Page46SolutionArtwork,'49':part2Page49SolutionArtwork,'50':part2Page50SolutionArtwork,'53':part2Page53SolutionArtwork,'59':part2Page59SolutionArtwork,'61':part2Page61SolutionArtwork,'66':part2Page66SolutionArtwork,'80':part2Page80SolutionArtwork,'85':part2Page85SolutionArtwork,'86':part2Page86SolutionArtwork,'89':part2Page89SolutionArtwork,'93':part2Page93SolutionArtwork};
const releaseSolutionArtwork={'5':page5SolutionArtwork,'108':page108SolutionArtwork,'110':page110SolutionArtwork,'105':page105SolutionArtwork,'96':page96SolutionArtwork,'98':page98SolutionArtwork,'90':page90SolutionArtwork,'94':page94SolutionArtwork,'86':page86SolutionArtwork,'46':page46SolutionArtwork,'49':page49SolutionArtwork,'50':page50SolutionArtwork,'51':page51SolutionArtwork,'40':page40SolutionArtwork,'44':page44SolutionArtwork,'38':page38SolutionArtwork,'31':page31SolutionArtwork,'33':page33SolutionArtwork};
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
 const isReading=leaf=>leaf?.readingOnly===true&&leaf.tasks.length===0&&Array.isArray(leaf.reading)&&leaf.reading.length>0;
 // The page picker is navigation, not a publication or readiness report.
 const pageLink=n=>{
  const a=link(String(n),href(year,part,n),page===n);
  a.setAttribute('aria-label','Страница '+n);
  return a;
 };
 const list=e('section',{class:'portal-section','aria-label':'Все номера страниц'},e('h3',{},'Все страницы'),e('nav',{class:'peterson-page-picker','aria-label':'Номера страниц'},...Array.from({length:max},(_,i)=>pageLink(i+1))));
 host.replaceChildren(years,parts,e('h2',{},year+' · Часть '+part),form);
 // Use the ordinary printed textbook ISBN, not the advanced edition or workbook.
 if(year===2024){
  const isbn=/*printedPeterson2024*/['978-5-09-116257-8','978-5-09-116258-5','978-5-09-116259-2'][part-1];
  host.append(e('p',{class:'portal-meta','data-edition-note':'2024'},'Учебник, 6-е стереотипное издание. ISBN части: '+isbn+'.'));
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
       leaf===page14&&number===3?diagram14(e,'worked'):(workedPart2Diagram(t,{year,part,page,number,e})||workedPart1Diagram(t,{year,part,page,number,e})||workedFactorsMotion(t,{year,part,page,number,e}));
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
   host.append(e('section',{class:'portal-section textbook-coverage','aria-label':'Страница '+page},
    e('h3',{},'Страница '+page),...(lessonNumbers[[year,part,page].join('/')]?[e('p',{class:'portal-meta'},'Урок '+lessonNumbers[[year,part,page].join('/')])]:[]),e('p',{},'Материалы этой страницы пока не опубликованы.'),within));
  }
 }
 host.append(list);
}
