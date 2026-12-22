import {pageRuWorkbookPart1_2025_07} from './verified/school-russia-ru-workbook-part1-2025-p07.mjs';
import {pageRuWorkbookPart1_2025_08} from './verified/school-russia-ru-workbook-part1-2025-p08.mjs';
import {pageRuWorkbookPart1_2025_09} from './verified/school-russia-ru-workbook-part1-2025-p09.mjs';
import {pageRuWorkbookPart1_2025_10} from './verified/school-russia-ru-workbook-part1-2025-p10.mjs';
import {pageRuWorkbookPart1_2025_11} from './verified/school-russia-ru-workbook-part1-2025-p11.mjs';
import {pageRuWorkbookPart1_2025_12} from './verified/school-russia-ru-workbook-part1-2025-p12.mjs';
import {pageRuWorkbookPart1_2025_13} from './verified/school-russia-ru-workbook-part1-2025-p13.mjs';
import {pageRuWorkbookPart1_2025_14} from './verified/school-russia-ru-workbook-part1-2025-p14.mjs';
import {russianTextbook2025Part1Page10,russianTextbook2025Part1Page11,russianTextbook2025Part1Page12,russianTextbook2025Part1Page13} from './verified/school-russian-textbook-2025-part1-10-13.mjs';
import {russianTextbook2025Part1Page14,russianTextbook2025Part1Page15,russianTextbook2025Part1Page16,russianTextbook2025Part1Page17} from './verified/school-russian-textbook-2025-part1-14-17.mjs';
import {worldTextbook2025Part1Page13} from './verified/school-world-textbook-2025-part1-13.mjs';
import {worldTextbook2025Part1Page14} from './verified/school-world-textbook-2025-part1-14.mjs';
import {worldTextbook2025Part1Page15} from './verified/school-world-textbook-2025-part1-15.mjs';
import {worldTextbook2025Part1Page16} from './verified/school-world-textbook-2025-part1-16.mjs';
import {worldWorkbook2025Part1Page09,worldWorkbook2025Part1Page10,worldWorkbook2025Part1Page11,worldWorkbook2025Part1Page12} from './verified/school-world-workbook-2025-part1-09-12.mjs';
import {pageRuWorkbookPart1_2025_04} from './verified/school-russia-ru-workbook-part1-2025-p04.mjs';
import {pageRuWorkbookPart1_2025_05} from './verified/school-russia-ru-workbook-part1-2025-p05.mjs';
import {pageRuWorkbookPart1_2025_06} from './verified/school-russia-ru-workbook-part1-2025-p06.mjs';
import {russianTextbook2025Part1Page06} from './verified/school-russian-textbook-2025-part1-06.mjs';
import {russianTextbook2025Part1Page07,russianTextbook2025Part1Page08,russianTextbook2025Part1Page09} from './verified/school-russian-textbook-2025-part1-07-09.mjs';
import {worldTextbook2025Part1Page09} from './verified/school-world-textbook-2025-part1-09.mjs';
import {worldTextbook2025Part1Page10} from './verified/school-world-textbook-2025-part1-10.mjs';
import {worldTextbook2025Part1Page11} from './verified/school-world-textbook-2025-part1-11.mjs';
import {worldTextbook2025Part1Page12} from './verified/school-world-textbook-2025-part1-12.mjs';
import {worldWorkbook2025Part2Page03} from './verified/school-world-workbook-2025-part2-03.mjs';
import {worldWorkbook2025Part2Page04} from './verified/school-world-workbook-2025-part2-04.mjs';
import {worldWorkbook2025Part2Page05} from './verified/school-world-workbook-2025-part2-05.mjs';
import {worldWorkbook2025Part2Page06} from './verified/school-world-workbook-2025-part2-06.mjs';
import {worldWorkbook2025Part2Page07} from './verified/school-world-workbook-2025-part2-07.mjs';
import {worldWorkbook2025Part2Page08} from './verified/school-world-workbook-2025-part2-08.mjs';
import {worldWorkbook2025Part2Page09} from './verified/school-world-workbook-2025-part2-09.mjs';
import {worldWorkbook2025Part1Page05,worldWorkbook2025Part1Page06,worldWorkbook2025Part1Page07,worldWorkbook2025Part1Page08} from './verified/school-world-workbook-2025-part1-05-08.mjs';
import {worldWorkbook2025Part1Page03} from './verified/school-world-workbook-2025-part1-03.mjs';
import {worldWorkbook2025Part1Page04} from './verified/school-world-workbook-2025-part1-04.mjs';
import {pageRuWorkbookPart1_2025_03} from './verified/school-russia-ru-workbook-part1-2025-p03.mjs';
import {russianWorkbook2026Part2Page05} from './verified/school-russian-workbook-2026-part2-05.mjs';

// Attestations are based on complete page audits. No third-party scans are loaded by the UI.
const sectionRule=(p,title,drop=false)=>({...p,introParagraphs:[],ruleIntro:{title,paragraphs:drop?p.introParagraphs.map(t=>t.replace(/^Вспомните: /u,'')):p.introParagraphs}});
const inlineRule=(p,n)=>({...p,afterTasks:p.afterTasks.map(x=>x.after===n?{...x,kind:'rule'}:x)});
export const VERIFIED_SHEETS=[
 {page:worldWorkbook2025Part1Page03,verification:{locatorYear:2025,tasksOnPage:[1,2,3]}},
 {page:worldWorkbook2025Part1Page04,verification:{locatorYear:2025,tasksOnPage:[4,5,6]}},
 {page:worldWorkbook2025Part1Page05,verification:{locatorYear:2025,tasksOnPage:[1,2,3]}},
 {page:worldWorkbook2025Part1Page06,verification:{locatorYear:2025,tasksOnPage:[1,2]}},
 {page:worldWorkbook2025Part1Page07,verification:{locatorYear:2025,tasksOnPage:[3,4,5,6]}},
 {page:worldWorkbook2025Part1Page08,verification:{locatorYear:2025,tasksOnPage:[1,2]}},
 {page:pageRuWorkbookPart1_2025_03,verification:{locatorYear:2025,tasksOnPage:[1,2,3]},replaceLegacyUnnumbered:true},
 {page:russianWorkbook2026Part2Page05,verification:{locatorYear:2026,isbn:'978-5-09-128313-6',tasksOnPage:[4,5]},isbnMatchedPage:true},
 {page:pageRuWorkbookPart1_2025_04,verification:{locatorYear:2025,tasksOnPage:[4,5,6]}},
 {page:pageRuWorkbookPart1_2025_05,verification:{locatorYear:2025,tasksOnPage:[7,8]}},
 {page:pageRuWorkbookPart1_2025_06,verification:{locatorYear:2025,tasksOnPage:[9]}},
 {page:russianTextbook2025Part1Page06,verification:{locatorYear:2025,tasksOnPage:[1,2]}},
 {page:russianTextbook2025Part1Page07,verification:{locatorYear:2025,tasksOnPage:[3,4,5]}},
 {page:russianTextbook2025Part1Page08,verification:{locatorYear:2025,tasksOnPage:[6,7,8]}},
 {page:russianTextbook2025Part1Page09,verification:{locatorYear:2025,tasksOnPage:[9,10,11]}},
 {page:worldTextbook2025Part1Page09,verification:{locatorYear:2025,tasksOnPage:[1,2,3,4,5,6,7]}},
 {page:worldTextbook2025Part1Page10,verification:{locatorYear:2025,tasksOnPage:[1,2]}},
 {page:worldTextbook2025Part1Page11,verification:{locatorYear:2025,tasksOnPage:[]}},
 {page:worldTextbook2025Part1Page12,verification:{locatorYear:2025,tasksOnPage:[1,2,3,4,5,6,7]}},
 {page:worldWorkbook2025Part2Page03,verification:{locatorYear:2025,tasksOnPage:[1,2]}},
 {page:worldWorkbook2025Part2Page04,verification:{locatorYear:2025,tasksOnPage:[3,4]}},
 {page:worldWorkbook2025Part2Page05,verification:{locatorYear:2025,tasksOnPage:[1,2]}},
 {page:worldWorkbook2025Part2Page06,verification:{locatorYear:2025,tasksOnPage:[3]}},
 {page:worldWorkbook2025Part2Page07,verification:{locatorYear:2025,tasksOnPage:[4,5]}},
 {page:worldWorkbook2025Part2Page08,verification:{locatorYear:2025,tasksOnPage:[6,1]}},
 {page:worldWorkbook2025Part2Page09,verification:{locatorYear:2025,tasksOnPage:[1]}},
 {page:pageRuWorkbookPart1_2025_07,verification:{locatorYear:2025,tasksOnPage:[10,11]}},
 {page:pageRuWorkbookPart1_2025_08,verification:{locatorYear:2025,tasksOnPage:[12,13,14]}},
 {page:pageRuWorkbookPart1_2025_09,verification:{locatorYear:2025,tasksOnPage:[15,16,17]}},
 {page:pageRuWorkbookPart1_2025_10,verification:{locatorYear:2025,tasksOnPage:[18,19,20]}},
 {page:pageRuWorkbookPart1_2025_11,verification:{locatorYear:2025,tasksOnPage:[21,22,23]}},
 {page:pageRuWorkbookPart1_2025_12,verification:{locatorYear:2025,tasksOnPage:[24,25]}},
 {page:pageRuWorkbookPart1_2025_13,verification:{locatorYear:2025,tasksOnPage:[26,27]}},
 {page:pageRuWorkbookPart1_2025_14,verification:{locatorYear:2025,tasksOnPage:[28,29]}},
 {page:russianTextbook2025Part1Page10,verification:{locatorYear:2025,tasksOnPage:[1,2,3,4]}},
 {page:russianTextbook2025Part1Page11,verification:{locatorYear:2025,tasksOnPage:[]}},
 {page:sectionRule(russianTextbook2025Part1Page12,'Вспомните',true),verification:{locatorYear:2025,tasksOnPage:[12,13]}},
 {page:russianTextbook2025Part1Page13,verification:{locatorYear:2025,tasksOnPage:[14]}},
 {page:russianTextbook2025Part1Page14,verification:{locatorYear:2025,tasksOnPage:[15,16,17]}},
 {page:russianTextbook2025Part1Page15,verification:{locatorYear:2025,tasksOnPage:[18,19]}},
 {page:sectionRule(russianTextbook2025Part1Page16,'Правило'),verification:{locatorYear:2025,tasksOnPage:[20]}},
 {page:inlineRule(russianTextbook2025Part1Page17,21),verification:{locatorYear:2025,tasksOnPage:[21,22]}},
 {page:worldTextbook2025Part1Page13,verification:{locatorYear:2025,tasksOnPage:[1,2]}},
 {page:worldTextbook2025Part1Page14,verification:{locatorYear:2025,tasksOnPage:[]}},
 {page:worldTextbook2025Part1Page15,verification:{locatorYear:2025,tasksOnPage:[]}},
 {page:worldTextbook2025Part1Page16,verification:{locatorYear:2025,tasksOnPage:[1,2,3,4,5,6,7,8]}},
 {page:worldWorkbook2025Part1Page09,verification:{locatorYear:2025,tasksOnPage:[3,4]}},
 {page:worldWorkbook2025Part1Page10,verification:{locatorYear:2025,tasksOnPage:[1,2,3]}},
 {page:worldWorkbook2025Part1Page11,verification:{locatorYear:2025,tasksOnPage:[4,5]}},
 {page:worldWorkbook2025Part1Page12,verification:{locatorYear:2025,tasksOnPage:[1]}}
];
