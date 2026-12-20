import { validateColumnOperands } from '../column-engine.mjs?v=20261220-r41';
import { mountColumnPractice } from './column-practice-widget.mjs?v=20261220-r41';

const OPERATIONS = Object.freeze({
  '+': {
    symbol: '+', limits: [8, 8], format: 'Целые числа от 0, до восьми цифр каждое.',
    presets: [[356, 310], [478, 256], [607, 189], [809, 77]],
  },
  '-': {
    symbol: '−', limits: [8, 8], format: 'До восьми цифр. Первое число не меньше второго.',
    presets: [[741, 286], [602, 178], [900, 465], [503, 81]],
  },
  '*': {
    symbol: '×', limits: [5, 5], format: 'Целые числа от 0, до пяти цифр каждое.',
    presets: [[324, 6], [207, 8], [42, 23], [305, 16]],
  },
  '/': {
    symbol: '÷', limits: [8, 5], format: 'Делимое до восьми цифр. Делитель от 1 до 99 999.',
    presets: [[314, 5], [560, 8], [725, 6], [408, 4]],
  },
});

export function mountColumnTrainer(root, { mountWidget = mountColumnPractice, validate = validateColumnOperands } = {}) {
  const buttonSet = [...root.querySelectorAll('button[data-op]')];
  const next = root.querySelector('[data-column-next]');
  const form = root.querySelector('[data-column-custom]');
  const inputs = [form.elements.namedItem('a'), form.elements.namedItem('b')];
  const detail = form.closest('details');
  const widgetHost = root.querySelector('[data-column-widget]');
  const headline = root.querySelector('#column-current');
  const format = root.querySelector('#column-format');
  const symbol = root.querySelector('[data-column-symbol]');
  const error = root.querySelector('[data-column-error]');
  const status = root.querySelector('[data-column-status]');
  const unlisten = [];
  let op = '+', operands = [], position = 0, widget, active = true;
  let generation = 0;

  const listen = (element, event, fn) => {
    element.addEventListener(event, fn);
    unlisten.push(() => element.removeEventListener(event, fn));
  };
  function clearError() {
    error.hidden = true;
    error.textContent = '';
    for (const input of inputs) input.removeAttribute('aria-invalid');
  }
  function showError(reason) {
    for (const input of inputs) input.setAttribute('aria-invalid', 'true');
    error.hidden = false;
    error.textContent = reason;
  }
  function showExample(result, custom = false) {
    if (!active) return;
    generation++;
    const token = generation;
    widget?.destroy();
    widget = undefined;
    widgetHost.replaceChildren();
    op = result.operator;
    operands = [...result.operands];
    const spec = OPERATIONS[op];
    clearError();
    headline.textContent = operands[0] + ' ' + spec.symbol + ' ' + operands[1];
    symbol.textContent = spec.symbol;
    format.textContent = spec.format;
    status.textContent = '';
    buttonSet.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.op === op)));
    inputs.forEach((input, i) => {
      input.maxLength = spec.limits[i];
      input.value = String(operands[i]);
    });
    try {
      widget = mountWidget(widgetHost, {
        a: operands[0], b: operands[1], op,
        onComplete() {
          if (active && generation === token) status.textContent = 'Пример решён. Можно выбрать новый.';
        },
      });
    } catch {
      widgetHost.replaceChildren();
      status.textContent = 'Не удалось открыть поле решения. Нажми «Новый пример» или обнови страницу.';
    }
    if (custom && detail.open) {
      detail.open = false;
      next.focus({ preventScroll: true });
    }
  }
  function presetFor(operation, index) {
    const [a, b] = OPERATIONS[operation].presets[index];
    showExample(validate(operation, a, b));
  }

  for (const button of buttonSet) {
    listen(button, 'click', () => {
      const choice = button.dataset.op;
      if (!Object.hasOwn(OPERATIONS, choice) || choice === op) return;
      position = 0;
      presetFor(choice, position);
    });
  }
  listen(next, 'click', () => {
    const presets = OPERATIONS[op].presets;
    do { position = (position + 1) % presets.length; }
    while (presets[position][0] === operands[0] && presets[position][1] === operands[1]);
    presetFor(op, position);
  });
  listen(form, 'submit', event => {
    event.preventDefault();
    const result = validate(op, inputs[0].value.trim(), inputs[1].value.trim());
    if (!result.ok) {
      showError(result.message || 'Проверь, что оба числа подходят для этого действия.');
      return;
    }
    showExample(result, true);
  });
  for (const input of inputs) listen(input, 'input', clearError);
  presetFor('+', 0);
  return {
    destroy() {
      if (!active) return;
      active = false;
      generation++;
      for (const stop of unlisten) stop();
      widget?.destroy();
      widget = undefined;
    },
  };
}

const launcher = globalThis.document?.querySelector('[data-column-trainer]');
if (launcher) {
  mountColumnTrainer(launcher);
  if (globalThis.navigator?.serviceWorker && globalThis.location?.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js?v=20261220-r41', { scope: './', updateViaCache: 'none' }).catch(() => {});
  }
}
