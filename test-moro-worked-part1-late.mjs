import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {moroWorkedPart1Late as render} from './moro-worked-part1-late.mjs';
globalThis.document={createElement(){return {style:{}}}};
const data=JSON.parse(readFileSync(new URL('./moro-reference-data.json',import.meta.url)));let found=new Set();function visit(x){if(!x||typeof x!=='object')return;if(x.id&&x.solutionHtml){const im=render(x);if(im){assert(im.alt&&decodeURIComponent(im.src).includes('<svg'));assert.equal(render({...x,solutionHtml:x.solutionHtml+'!'}),null);found.add(x.id)}}Object.values(x).forEach(visit)}visit(data);assert.deepEqual([...found].sort(),["moro-p1-p102-g01-i01","moro-p1-p104-g01-i01","moro-p1-p56-g01-i01","moro-p1-p57-g01-i01","moro-p1-p63-g01-i01","moro-p1-p64-g01-i01","moro-p1-p68-g01-i01","moro-p1-p71-g01-i01","moro-p1-p71-g01-i02","moro-p1-p82-g01-i01","moro-p1-p86-g01-i01"]);console.log('11 fingerprint-guarded diagrams passed');
