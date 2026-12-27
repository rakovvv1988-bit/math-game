// Run from the repository root: node tests/moro-navigation.test.mjs
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
const path = ['moro-reference.mjs', 'materials/moro-reference.mjs'].find(existsSync);
assert.ok(path, 'Moro reader not found');
const source = readFileSync(path, 'utf8');
const slice = (name) => {
  const match = source.match(new RegExp('^function '+name+'\\(.*$', 'm'));
  assert.ok(match, 'Missing '+name+' in actual reader');
  return match[0];
};
const restore = source.match(/const restore=.*?;window\.addEventListener\('popstate'/)?.[0].split(';window.addEventListener')[0];
assert.ok(restore, 'Reader must restore route on popstate');
assert.match(source, /window\.addEventListener\('hashchange',restore\)/);
assert.match(source, /if\(wanted!==requested\)setURL\(requested,true\)/);
assert.match(source, /if\(year!=='reference'\)\{[\s\S]*?notifyLoaded\('ok'\);return;\}catalog\.hidden=true/);
const run = Function('assert', 'URL', [
  "const location={href:'https://demo/materials/moro-catalog.html?embed=1&part=2#reference-15',get hash(){return new URL(this.href).hash}};",
  "let historyList=[location.href],at=0;",
  "const history={state:{},pushState(st,unused,u){historyList=historyList.slice(0,at+1);historyList.push(u.href);at++;location.href=u.href},replaceState(st,unused,u){historyList[at]=location.href=u.href}};",
  slice('readRoute'),
  "let {type,year,part,requested,mode}=readRoute(new URL(location.href)),routeHref=location.href,dataset=true,renders=0,panels=0;function render(){renders++}function panel(){panels++};",
  slice('setURL'),
  restore,
  "function go(delta){location.href=historyList[at+=delta];restore();restore();}",
  "assert.equal(requested,15);assert.equal(part,2);assert.equal(year,'reference');",
  "requested=16;setURL(16);setURL(16);assert.equal(historyList.length,2);",
  "go(-1);assert.equal(requested,15);assert.equal(renders,1);go(1);assert.equal(requested,16);assert.equal(renders,2);",
  "part=1;setURL(0);year='2025';type='work';setURL(0);",
  "go(-1);assert.equal(year,'reference');assert.equal(type,'text');assert.equal(part,1);assert.equal(panels,1);",
  "go(-1);assert.equal(part,2);assert.equal(requested,16);go(1);go(1);",
  "assert.equal(part,1);assert.equal(year,'2025');assert.equal(type,'work');assert.equal(panels,4);",
  "assert.equal(new URL(location.href).searchParams.get('embed'),'1');",
  "year='2026';setURL(0);assert.equal(new URL(location.href).searchParams.get('year'),'2026');",
  "const n=historyList.length;setURL(0,true);assert.equal(historyList.length,n);",
  "const exact=readRoute(new URL('https://demo/moro-catalog.html?year=2026&type=work&part=2&page=4'));assert.equal(exact.type,'work');assert.equal(exact.year,'2026');assert.equal(exact.part,2);assert.equal(exact.requested,4);",
  "const legacy=readRoute(new URL('https://demo/moro-catalog.html?type=work&part=2'));assert.equal(legacy.year,'2026');",
  "const solution=readRoute(new URL('https://demo/moro-catalog.html?part=2&mode=solutions&page=15'));assert.equal(solution.mode,true);assert.equal(solution.requested,15);",
].join('\n'));
run(assert, URL);
const gridTest = Function('assert', [
  "const el=(tag,cls,txt)=>({tag,cls,textContent:txt,children:[],attrs:{},append(...nodes){this.children.push(...nodes)},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},addEventListener(k,f){this[k]=f}});",
  "const catalog=el('div');",
  slice('catalogPageGrid'),
  "catalogPageGrid(3,5);const [grid,info]=catalog.children[0].children.slice(1);assert.equal(grid.children.length,3);let prevented=false;grid.children[1].click({preventDefault(){prevented=true}});assert.equal(prevented,true);assert.equal(grid.children[1].attrs['aria-current'],'page');assert.match(info.textContent,/материалы пока не опубликованы/);grid.children[2].click({preventDefault(){}});assert.equal(grid.children[1].attrs['aria-current'],undefined);",
].join('\n'));
gridTest(assert);
console.log('PASS: Moro navigation history, deep links, exact-edition unavailable guard');
