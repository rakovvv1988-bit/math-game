import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mountSchoolDemo, validSchoolName, SCHOOL_QUESTIONS } from '../components/school.mjs';

function makePage() {
  const elements = new Map(), active = { current:null };
  class Element {
    constructor(tag) {
      this.tag=tag; this.hidden=false; this.children=[]; this.attrs=new Map(); this.events=new Map();
      this.dataset={}; this.checked=false; this.value=''; this.textContent=''; this.title='';
    }
    append(...elements) { this.children.push(...elements); }
    replaceChildren(...elements) { this.children=[...elements]; }
    addEventListener(type, callback) {
      const current=this.events.get(type) || [];
      current.push(callback);
      this.events.set(type,current);
    }
    setAttribute(name,value) { this.attrs.set(name,value); }
    removeAttribute(name) { this.attrs.delete(name); }
    getAttribute(name) { return this.attrs.get(name) || null; }
    matches(selector) { return selector.split(',').some(item=>item===this.tag || item==='[tabindex]' && this.tabIndex!==undefined); }
    querySelector(tag) { return this.children.find(item=>item.tag===tag) || null; }
    focus() { active.current=this; }
    dispatch(type) {
      const event={defaultPrevented:false, preventDefault(){this.defaultPrevented=true;}};
      for(const listener of this.events.get(type)||[]) listener(event);
      return event;
    }
  }
  const specs={
    login:'section','login-form':'form',name:'input',password:'input','login-status':'p',
    dashboard:'section', person:'h1', student:'section',parent:'section',logout:'button',
    ru:'div','parent-attempts':'dd','parent-correct':'dd','parent-last':'dd'
  };
  Object.entries(specs).forEach(([key,tag])=>elements.set('school-'+key,new Element(tag)));
  const get=key=>elements.get('school-'+key);
  get('dashboard').hidden=true; get('student').hidden=true; get('parent').hidden=true;
  get('student').append(new Element('h2')); get('parent').append(new Element('h2'));
  const roles=['student','parent'].map(role=>Object.assign(new Element('button'),{dataset:{schoolRole:role}}));
  const document={
    getElementById:value=>elements.get(value) || null,
    querySelectorAll:selector=>{ assert.equal(selector,'button[data-school-role]'); return roles; },
    createElement:tag=>new Element(tag)
  };
  const submit=(nickname,pwd)=>{
    get('name').value=nickname; get('password').value=pwd;
    return get('login-form').dispatch('submit');
  };
  const currentQuestion=()=>{
    const [page, group, check, status, next]=get('ru').children;
    const input=i=>group.children[i+1].children[0];
    const choose=i=>{ input(i).checked=true; input(i).dispatch('change'); };
    return { page,group,check,status,next,input,choose };
  };
  return { document,get,roles,submit,active,currentQuestion };
}

test('demo nickname admits safe Unicode characters and rejects markup and out-of-range strings', () => {
  for (const example of ['Саша','Артём-9','Иса О’Нил','Zoë_7','9','A'.repeat(40)]) assert.equal(validSchoolName(example),true,example);
  for (const example of ['',null,'<svg onload=alert(1)>','Ник / Адрес','И\nмя','\u202Eобман','A'.repeat(41)]) {
    assert.equal(validSchoolName(example),false,String(example));
  }
});

test('every winning choice completes the correctly spelled original word', () => {
  for (const q of SCHOOL_QUESTIONS) {
    const template=q.prompt.match(/«([^»]+)»/u)?.[1];
    assert.equal(template?.replace('_',q.options[q.correct]),q.word);
    assert.notEqual(template?.replace('_',q.options[1-q.correct]),q.word);
  }
});

test('wrong password never signs in, renders guidance and clears input; valid demo opens student', () => {
  const page=makePage();
  const { get,active,submit,roles }=page;
  mountSchoolDemo(page.document);
  assert.equal(submit('<img src=x onerror=alert(1)>','12345').defaultPrevented,true);
  assert.equal(active.current,get('name'));
  assert.equal(get('name').getAttribute('aria-invalid'),'true');
  assert.equal(get('password').value,'');
  assert.equal(get('dashboard').hidden,true);
  assert.equal(submit('Ученик','личный пароль').defaultPrevented,true);
  assert.match(get('login-status').textContent,/12345/);
  assert.equal(get('password').getAttribute('aria-invalid'),'true');
  assert.equal(get('password').value,'');
  assert.equal(active.current,get('password'));
  assert.equal(get('dashboard').hidden,true);
  get('password').dispatch('input');
  assert.equal(get('login-status').textContent,'');
  assert.equal(get('password').getAttribute('aria-invalid'),null);
  assert.equal(submit('  Саша_9  ','12345').defaultPrevented,true);
  assert.equal(get('login').hidden,true);
  assert.equal(get('dashboard').hidden,false);
  assert.equal(get('student').hidden,false);
  assert.equal(get('parent').hidden,true);
  assert.equal(get('name').value,'');
  assert.equal(get('password').value,'');
  assert.equal(get('person').textContent,'Демо: Саша_9');
  assert.equal(active.current,get('person'));
  assert.equal(roles[0].getAttribute('aria-pressed'),'true');
});

test('actual three-question spelling run, one grade per card, real locally scoped parent counters and clear sign-out', () => {
  const page=makePage();
  const { get,active,submit,roles,currentQuestion }=page;
  mountSchoolDemo(page.document);
  submit('Лисёнок','12345');
  const first=currentQuestion();
  assert.match(first.page.textContent,/1 из 3/);
  assert.equal(first.next.hidden,true);
  first.check.dispatch('click');
  assert.equal(active.current,first.input(0));
  assert.equal(get('parent-attempts').textContent,'0');
  first.choose(0); first.check.dispatch('click'); first.check.dispatch('click');
  assert.equal(first.group.disabled,true);
  assert.match(first.status.textContent,/лыжи.*пишем И/);
  assert.equal(active.current,first.status);
  assert.equal(get('parent-attempts').textContent,'1');
  assert.equal(get('parent-correct').textContent,'0');
  assert.match(get('parent-last').textContent,/Ошибка/);
  roles[1].dispatch('click');
  assert.equal(get('student').hidden,true);
  assert.equal(get('parent').hidden,false);
  assert.equal(active.current,get('parent').querySelector('h2'));
  roles[0].dispatch('click');
  assert.equal(currentQuestion().status,first.status);
  first.next.dispatch('click'); first.next.dispatch('click');
  assert.match(currentQuestion().page.textContent,/2 из 3/);
  for (const i of [1,2]) {
    const current=currentQuestion();
    assert.equal(active.current,current.group.querySelector('legend'));
    current.choose(SCHOOL_QUESTIONS[i].correct); current.check.dispatch('click');
    assert.match(current.status.textContent,/Верно/);
    current.next.dispatch('click');
  }
  assert.match(get('ru').children[0].textContent,/пройдена/);
  assert.match(get('ru').children[1].textContent,/2 из 3/);
  assert.equal(get('parent-attempts').textContent,'3');
  assert.equal(get('parent-correct').textContent,'2');
  assert.equal(get('parent-last').textContent,'Верно');
  get('ru').children[2].dispatch('click');
  assert.equal(get('parent-attempts').textContent,'0');
  assert.match(currentQuestion().page.textContent,/1 из 3/);
  const stale=currentQuestion();
  get('logout').dispatch('click');
  stale.choose(1); stale.check.dispatch('click');
  assert.equal(get('dashboard').hidden,true);
  assert.equal(get('login').hidden,false);
  assert.equal(get('person').textContent,'Демо');
  assert.equal(get('parent-attempts').textContent,'0');
  assert.equal(get('parent-correct').textContent,'0');
  assert.equal(get('parent-last').textContent,'—');
  assert.equal(get('ru').children.length,0);
  assert.equal(active.current,get('name'));
  submit('Кот','12345');
  stale.choose(1); stale.check.dispatch('click');
  assert.equal(get('parent-attempts').textContent,'0');
  assert.match(currentQuestion().page.textContent,/1 из 3/);
});

test('new page is empty and no attempted use of storage, cookies, fetch or navigation', () => {
  const traps = ['localStorage','sessionStorage','location','fetch'];
  const saved = new Map();
  try {
    for (const key of traps) {
      saved.set(key,Object.getOwnPropertyDescriptor(globalThis,key));
      Object.defineProperty(globalThis,key,{configurable:true,get(){throw new Error(key+' unexpectedly accessed');}});
    }
    const a=makePage(); const b=makePage();
    for(const page of [a,b]) {
      Object.defineProperty(page.document,'cookie',{get(){throw new Error('cookie was read');},set(){throw new Error('cookie was written');}});
      mountSchoolDemo(page.document);
    }
    a.submit('Кот','12345');
    a.currentQuestion().choose(1);
    a.currentQuestion().check.dispatch('click');
    assert.equal(a.get('parent-attempts').textContent,'1');
    assert.equal(b.get('parent-attempts').textContent,'0');
    assert.equal(b.get('dashboard').hidden,true);
    assert.doesNotMatch(b.get('person').textContent,/Кот/);
    a.get('logout').dispatch('click');
  } finally {
    for (const [key,descriptor] of saved) {
      if (descriptor) Object.defineProperty(globalThis,key,descriptor); else delete globalThis[key];
    }
  }
});
