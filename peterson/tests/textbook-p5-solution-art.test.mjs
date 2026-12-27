import test from 'node:test';
import assert from 'node:assert/strict';
import {page5SolutionArtwork as a} from '../../textbook-peterson-5-solution-art.mjs';
test('page 5 sketches explain the existing results and embed no external image',()=>{
 assert.deepEqual(Object.keys(a),['10','12']);
 for(const v of Object.values(a)){assert.match(v.src,/^data:image\/svg\+xml;charset=utf-8,/);const svg=decodeURIComponent(v.src.split(',').slice(1).join(','));assert.match(svg,/viewBox="0 0 424 186"/);assert.doesNotMatch(svg,/<script|<image|<foreignObject|href=/i);}
 assert.equal(42-(32+8),2);assert.equal(42+32+8,82);assert.equal(186+215+74+125+68,668);assert.equal(900-668,232);assert.match(a[10].alt,/2 кг, вместе 82 кг/);assert.match(a[12].alt,/668 \+ 232 = 900/);
});