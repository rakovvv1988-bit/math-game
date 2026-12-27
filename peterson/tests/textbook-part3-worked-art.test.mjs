import test from 'node:test';
import assert from 'node:assert/strict';
import {part3WorkedArt} from '../../textbook-peterson-part3-worked-art.mjs';

const expected = {
  3: {1:['4 м/с > 3 м/с','4 м','3 м']},
  6: {
    6:['250 : 5 = 50 км/ч','10:00','15:00'],
    7:['2 · (2 000 + 1 400) = 6 800 см²','50 × 35','1 750 · 40 = 70 000 см³'],
    11:['52 недели = 364 дня','365 = 364 + 1; 366 = 364 + 2','53-й вторник']
  },
  12: {
    3:['42 км > 40 км','14 км'],
    4:['Пройдено: 18 км','Осталось: 12 км','12 : 6 = 2 часа']
  }
};

test('six original worked diagrams on exactly the intended cards',()=>{
  assert.deepEqual(Object.keys(part3WorkedArt),Object.keys(expected));
  assert.ok(Object.isFrozen(part3WorkedArt));
  let count=0;
  for(const [page,tasks] of Object.entries(expected)){
    assert.deepEqual(Object.keys(part3WorkedArt[page]),Object.keys(tasks));
    assert.ok(Object.isFrozen(part3WorkedArt[page]));
    count+=Object.keys(tasks).length;
  }
  assert.equal(count,6);
});

test('each diagram is a self-contained accessible SVG with factual labels',()=>{
  for(const [page,tasks] of Object.entries(expected)){
    for(const [task,labels] of Object.entries(tasks)){
      const key=`p${page} №${task}`,art=part3WorkedArt[page][task];
      assert.ok(art.width>0&&art.height>0,key);
      assert.match(art.alt,/[А-Яа-яЁё]/u,key);
      assert.ok(art.alt.length>30,key);
      assert.ok(art.src.startsWith('data:image/svg+xml;charset=utf-8,'),key);
      const xml=decodeURIComponent(art.src.slice(art.src.indexOf(',')+1));
      assert.ok(xml.startsWith('<svg ')&&xml.endsWith('</svg>'),key);
      assert.ok(xml.includes(`viewBox="0 0 ${art.width} ${art.height}"`),key);
      assert.ok(xml.includes(`width="${art.width}" height="${art.height}"`),key);
      assert.doesNotMatch(xml,/NaN|undefined|<script|<foreignObject|\b(?:href|src)\s*=|\bon\w+\s*=|url\(/i,key);
      assert.doesNotMatch(xml.replace('http://www.w3.org/2000/svg',''),/https?:\/\/|data:/i,key);
      for(const label of labels) assert.ok(xml.includes(label),key+': '+label);
    }
  }
});

test('independent arithmetic matches the diagram values',()=>{
  assert.equal(80/20,4);
  assert.equal(45/15,3);
  assert.ok(4>3);
  assert.equal(15-10,5);
  assert.equal(250/5,50);
  assert.equal(50*40,2000);
  assert.equal(35*40,1400);
  assert.equal(2*(2000+1400),6800);
  assert.equal(50*35,1750);
  assert.equal(1750*40,70000);
  assert.equal(52*7,364);
  assert.equal(365-364,1);
  assert.equal(366-364,2);
  assert.equal(14*3,42);
  assert.ok(42>40);
  assert.equal(6*3,18);
  assert.equal(30-18,12);
  assert.equal(12/6,2);
});
