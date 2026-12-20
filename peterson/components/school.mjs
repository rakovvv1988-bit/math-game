import {readPortalSession,savePortalDemo,clearPortalDemo,normalizePortalDemoName} from './portal-session.mjs?v=20261221-p1';
// Static school demo. This is not authentication: the public code just opens a sample.
const DEMO_PASSWORD = '12345';
export const SCHOOL_QUESTIONS = Object.freeze([
  Object.freeze({ prompt:'Выбери букву, чтобы получилось слово «лыж_».', options:Object.freeze(['ы','и']), correct:1, word:'лыжи', rule:'В сочетаниях ЖИ и ШИ пишем И.' }),
  Object.freeze({ prompt:'Выбери букву, чтобы получилось слово «ч_шка».', options:Object.freeze(['а','я']), correct:0, word:'чашка', rule:'В сочетаниях ЧА и ЩА пишем А.' }),
  Object.freeze({ prompt:'Выбери букву, чтобы получилось слово «щ_ка».', options:Object.freeze(['ю','у']), correct:1, word:'щука', rule:'В сочетаниях ЧУ и ЩУ пишем У.' }),
]);

export const validSchoolName=value=>typeof value==='string'&&normalizePortalDemoName(value)===value;
export function mountSchoolDemo(doc,storage) {
  const id = name => doc.getElementById(name);
  const login = id('school-login'), form = id('school-login-form'), name = id('school-name'),
    password = id('school-password'), status = id('school-login-status'),
    dashboard = id('school-dashboard'), person = id('school-person'),
    student = id('school-student'), parent = id('school-parent'), logout = id('school-logout'),
    practice = id('school-ru'), attempts = id('school-parent-attempts'),
    correct = id('school-parent-correct'), last = id('school-parent-last');
  const roleButtons = Array.from(doc.querySelectorAll('button[data-school-role]'));
  if (![login,form,name,password,status,dashboard,person,student,parent,logout,
      practice,attempts,correct,last].every(Boolean) ||
      !['student','parent'].every(role => roleButtons.some(button => button.dataset.schoolRole === role))) return;

  // Everything here lives only in this page instance, including nickname and results.
  let entered = false, position = 0, results = [], renderToken = 0;
  const node = (tag, text = '') => {
    const out = doc.createElement(tag);
    if (text) out.textContent = text;
    return out;
  };
  const button = (text, className = '') => {
    const out = node('button', text);
    out.type = 'button';
    if (className) out.className = className;
    return out;
  };
  function focus(target) {
    if (!target.matches('input,button,[tabindex]')) target.tabIndex = -1;
    target.focus();
  }
  function updateStats() {
    attempts.textContent = String(results.length);
    correct.textContent = String(results.filter(result => result.correct).length);
    last.textContent = results.length ? (results.at(-1).correct ? 'Верно' : 'Ошибка, показано правило') : '—';
  }
  function setRole(role, moveFocus = false) {
    if (!entered || !['student','parent'].includes(role)) return;
    student.hidden = role !== 'student';
    parent.hidden = role !== 'parent';
    roleButtons.forEach(control => control.setAttribute('aria-pressed',String(control.dataset.schoolRole === role)));
    if (moveFocus) {
      const current = role === 'student' ? student : parent;
      focus(current.querySelector('h2') || current);
    }
  }
  function drawPractice(moveFocus = false) {
    const token = ++renderToken;
    const question = SCHOOL_QUESTIONS[position];
    practice.replaceChildren();
    if (!question) {
      const finish = node('h3','Мини-тренировка пройдена');
      const score = node('p','Верно с первого ответа: ' + results.filter(item => item.correct).length + ' из ' + SCHOOL_QUESTIONS.length + '.');
      const replay = button('Пройти заново','school-ru-check');
      replay.addEventListener('click', () => {
        if (!entered || token !== renderToken) return;
        position = 0;
        results = [];
        updateStats();
        drawPractice(true);
      });
      practice.append(finish,score,replay);
      if (moveFocus) focus(finish);
      return;
    }

    const number = node('p','Задание ' + (position + 1) + ' из ' + SCHOOL_QUESTIONS.length);
    const group = node('fieldset');
    const prompt = node('legend',question.prompt);
    const recap = node('p');
    recap.className = 'school-ru-feedback';
    recap.setAttribute('role','status');
    recap.setAttribute('aria-live','polite');
    group.append(prompt);
    let picked = -1;
    const inputs = question.options.map((option,i) => {
      const label = node('label');
      label.className = 'school-ru-choice';
      const input = node('input');
      input.type = 'radio';
      input.name = 'school-demo-answer';
      input.value = String(i);
      input.addEventListener('change',() => {
        if (input.checked) { picked = i; recap.textContent = ''; }
      });
      label.append(input,node('span',option));
      group.append(label);
      return input;
    });
    const check = button('Проверить','school-ru-check');
    const next = button(position + 1 === SCHOOL_QUESTIONS.length ? 'Показать итог' : 'Следующее задание','school-ru-next');
    next.hidden = true;
    check.addEventListener('click', () => {
      if (!entered || token !== renderToken || check.hidden) return;
      if (picked < 0) {
        recap.textContent = 'Сначала выбери букву.';
        focus(inputs[0]);
        return;
      }
      const isCorrect = picked === question.correct;
      results.push({ correct:isCorrect });
      updateStats();
      const lead = isCorrect ? 'Верно: ' : 'Правильный вариант: ';
      recap.textContent = lead + question.word + '. ' + question.rule;
      group.disabled = true;
      check.hidden = true;
      next.hidden = false;
      focus(recap);
    });
    next.addEventListener('click',() => {
      if (!entered || token !== renderToken || next.hidden) return;
      // Guard against queued extra clicks on the previous question.
      next.hidden = true;
      position++;
      drawPractice(true);
    });
    practice.append(number,group,check,recap,next);
    if (moveFocus) focus(prompt);
  }
  function clearLoginError() {
    status.textContent = '';
    name.removeAttribute('aria-invalid');
    password.removeAttribute('aria-invalid');
  }
  name.addEventListener('input',clearLoginError);
  password.addEventListener('input',clearLoginError);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (entered) return;
    clearLoginError();
    const nickname = name.value.trim();
    const demoPassword = password.value;
    password.value = '';
    if (!validSchoolName(nickname)) {
      status.textContent = 'Введите имя или псевдоним от 1 до 40 знаков: буквы, цифры и обычные разделители. Можно написать «Ученик».';
      name.setAttribute('aria-invalid','true');
      focus(name);
      return;
    }
    if (demoPassword !== DEMO_PASSWORD) {
      status.textContent = 'Пароль не подошёл. Это демо: введите 12345, не ваш личный пароль.';
      password.setAttribute('aria-invalid','true');
      focus(password);
      return;
    }
    savePortalDemo(storage,nickname);
    enterDemo(nickname,true);
  });
  function enterDemo(nickname,moveFocus=false) {
    entered = true;
    name.value = '';
    person.textContent = 'Демо: ' + nickname;
    login.hidden = true;
    dashboard.hidden = false;
    updateStats();
    drawPractice();
    setRole('student');
    if(moveFocus)focus(person);
  }
  roleButtons.forEach(control => control.addEventListener('click',() => setRole(control.dataset.schoolRole,true)));
  logout.addEventListener('click', () => {
    if (!entered) return;
    if(readPortalSession(storage)&&!clearPortalDemo(storage))return;
    entered = false;
    renderToken++;
    position = 0;
    results = [];
    practice.replaceChildren();
    person.textContent = 'Демо';
    name.value = '';
    password.value = '';
    clearLoginError();
    updateStats();
    student.hidden = true;
    parent.hidden = true;
    roleButtons.forEach(control => control.setAttribute('aria-pressed','false'));
    dashboard.hidden = true;
    login.hidden = false;
    status.textContent = 'Вы вышли из демо. Результаты этой тренировки очищены.';
    focus(name);
  });
  updateStats();
  const previous=readPortalSession(storage);
  if(previous)enterDemo(previous.name);
  doc.defaultView?.addEventListener('pageshow',()=>{
    const active=readPortalSession(storage);
    if(active&&!entered)enterDemo(active.name);
    else if(!active&&entered&&previous)logout.click();
  });
}

if (typeof document !== 'undefined') {
 let storage;try{storage=globalThis.localStorage}catch{}
 mountSchoolDemo(document,storage);
}
