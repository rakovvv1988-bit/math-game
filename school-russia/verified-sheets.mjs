import {worldWorkbook2025Part1Page05,worldWorkbook2025Part1Page06,worldWorkbook2025Part1Page07,worldWorkbook2025Part1Page08} from './verified/school-world-workbook-2025-part1-05-08.mjs';
import {worldWorkbook2025Part1Page03} from './verified/school-world-workbook-2025-part1-03.mjs';
import {worldWorkbook2025Part1Page04} from './verified/school-world-workbook-2025-part1-04.mjs';
import {pageRuWorkbookPart1_2025_03} from './verified/school-russia-ru-workbook-part1-2025-p03.mjs';
import {russianWorkbook2026Part2Page05} from './verified/school-russian-workbook-2026-part2-05.mjs';

// Attestations are based on complete page audits. No third-party scans are loaded by the UI.
export const VERIFIED_SHEETS=[
 {page:worldWorkbook2025Part1Page03,verification:{locatorYear:2025,tasksOnPage:[1,2,3]}},
 {page:worldWorkbook2025Part1Page04,verification:{locatorYear:2025,tasksOnPage:[4,5,6]}},
 {page:worldWorkbook2025Part1Page05,verification:{locatorYear:2025,tasksOnPage:[1,2,3]}},
 {page:worldWorkbook2025Part1Page06,verification:{locatorYear:2025,tasksOnPage:[1,2]}},
 {page:worldWorkbook2025Part1Page07,verification:{locatorYear:2025,tasksOnPage:[3,4,5,6]}},
 {page:worldWorkbook2025Part1Page08,verification:{locatorYear:2025,tasksOnPage:[1,2]}},
 {page:pageRuWorkbookPart1_2025_03,verification:{locatorYear:2025,tasksOnPage:[1,2,3]},replaceLegacyUnnumbered:true},
 {page:russianWorkbook2026Part2Page05,verification:{locatorYear:2026,isbn:'978-5-09-128313-6',tasksOnPage:[4,5]},isbnMatchedPage:true}
];
