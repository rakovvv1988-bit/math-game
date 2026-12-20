import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { mountColumnTrainer } from '../components/column-trainer.mjs';

class Element {
  constructor() {
    this.listeners = new Map(); this.attrs = new Map(); this.dataset = {};
    this.value = ''; this.textContent = ''; this.hidden = false; this.open = false;
  }
  addEventListener(type, fn) { this.listeners.set(type, fn); }
  removeEventListener(type, fn) { if (this.listeners.get(type) === fn) this.listeners.delete(type); }
  setAttribute(name, val) { this.attrs.set(name, val); }
  removeAttribute(name) { this.attrs.delete(name); }
  replaceChildren() { this.cleared = true; }
  focus() { this.focused = true; }
  dispatch(type) {
    let prevented = false;
    this.listeners.get(type)?.({ preventDefault() { prevented = true; } });
    return prevented;
  }
}
function setup() {
  const panel = new Element(), ops = new Map();
  for (const op of ['+', '-', '*', '/']) { const e = new Element(); e.dataset.op = op; ops.set(op, e); }
  const next = new Element(), form = new Element(), details = new Element();
  const a = new Element(), b = new Element(), host = new Element(), title = new Element();
  const format = new Element(), symbol = new Element(), error = new Element(), status = new Element();
  form.elements = { namedItem: k => ({a, b})[k] };
  form.closest = () => details;
  const selectors = {
    '[data-column-next]': next, '[data-column-custom]': form, '[data-column-widget]': host,
    '#column-current': title, '#column-format': format, '[data-column-symbol]': symbol,
    '[data-column-error]': error, '[data-column-status]': status,
  };
  panel.querySelector = k => selectors[k];
  panel.querySelectorAll = () => [...ops.values()];
  const calls = [];
  const trainer = mountColumnTrainer(panel, { mountWidget(container, cfg) {
    const row = { ...cfg, container, destroyed: false };
    calls.push(row);
    return { destroy() { row.destroyed = true; } };
  } });
  return { trainer, ops, next, form, details, a, b, host, title, symbol, format, error, status, calls };
}
const entry = ctx => ctx.calls.at(-1);
const inputs = ctx => { const { op, a, b } = entry(ctx); return [op, a, b]; };

test('standalone opens 356 + 310 and the four action buttons and next mount new presets', () => {
  const c = setup();
  assert.deepEqual(inputs(c), ['+',356,310]);
  assert.equal(c.title.textContent, '356 + 310');
  c.next.dispatch('click');
  assert.deepEqual(inputs(c), ['+',478,256]);
  assert.equal(c.calls[0].destroyed, true);
  c.calls[0].onComplete();
  assert.equal(c.status.textContent, '');
  for (const [op, a, b, symbol] of [['-',741,286,'−'],['*',324,6,'×'],['/',314,5,'÷']]) {
    c.ops.get(op).dispatch('click');
    assert.deepEqual(inputs(c), [op,a,b]);
    assert.equal(c.symbol.textContent, symbol);
    assert.deepEqual([...c.ops.values()].filter(e=>e.attrs.get('aria-pressed')==='true').map(e=>e.dataset.op),[op]);
  }
  c.ops.get('/').dispatch('click');
  assert.equal(c.calls.length, 5);
  entry(c).onComplete();
  assert.match(c.status.textContent,/Пример решён/);
  c.trainer.destroy();
  assert.equal(entry(c).destroyed,true);
  c.next.dispatch('click');
  assert.equal(c.calls.length, 5);
});

test('custom input validates safely, leaves the current example on error, and accepts a small valid division', () => {
  const c = setup();
  c.ops.get('/').dispatch('click');
  c.details.open = true;
  c.a.value = '314';
  c.b.value = '0';
  assert.equal(c.form.dispatch('submit'),true);
  assert.deepEqual(inputs(c), ['/',314,5]);
  assert.equal(c.error.hidden,false);
  assert.ok(c.error.textContent);
  assert.equal(c.a.attrs.get('aria-invalid'),'true');
  c.b.value='5.5';
  c.form.dispatch('submit');
  assert.equal(c.calls.length,2);
  c.b.dispatch('input');
  assert.equal(c.error.hidden,true);
  c.a.value=' 407 ';
  c.b.value='4';
  c.form.dispatch('submit');
  assert.deepEqual(inputs(c),['/',407,4]);
  assert.equal(c.details.open,false);
  assert.equal(c.next.focused,true);
  assert.equal(c.a.attrs.has('aria-invalid'),false);
  c.next.dispatch('click');
  assert.deepEqual(inputs(c),['/',560,8]);
});

test('visible trainer shortcut and standalone retain five shared primary sections', async () => {
  const home = await readFile(new URL('../../trainer.html',import.meta.url),'utf8');
  const page = await readFile(new URL('../columns.html',import.meta.url),'utf8');
  assert.match(home,/class="column-entry" href="peterson\/columns\.html" onclick="return followStudy\(event,this\)"/);
  assert.ok(home.indexOf('class="column-entry"') < home.indexOf('modePicker()+sec'));
  assert.equal([...home.matchAll(/data-portal-section="/g)].length,5);
  assert.equal([...page.matchAll(/data-portal-section="/g)].length,5);
  assert.match(page, /data-portal-section="trainer" href="\.\.\/trainer\.html" aria-current="location"/);
  assert.match(page, /components\/column-practice-widget\.css\?v=/);
  assert.match(page, /type="module" src="components\/column-trainer\.mjs\?v=/);
});
