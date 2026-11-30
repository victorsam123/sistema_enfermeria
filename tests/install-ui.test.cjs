const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../app/static/js/install.js'), 'utf8');

function setup({standalone = false} = {}) {
  const listeners = {};
  const elements = {
    'install-app-button': {attrs: {}, addEventListener(name, handler) { this[name] = handler; },
      setAttribute(name, value) { this.attrs[name] = value; }},
    'install-instructions': {hidden: true},
    'install-feedback': {textContent: ''},
    'install-area': {hidden: false},
  };
  const win = {navigator: {}, matchMedia: () => ({matches: standalone}),
    addEventListener(name, fn) { listeners[name] = fn; }};
  vm.runInNewContext(source, {window: win, document: {getElementById: id => elements[id]}});
  return {elements, listeners};
}

test('Sin evento nativo muestra instrucciones y no simula instalación', async () => {
  const page = setup();
  await page.elements['install-app-button'].click();
  assert.equal(page.elements['install-instructions'].hidden, false);
  assert.equal(page.elements['install-app-button'].attrs['aria-expanded'], 'true');
  assert.equal(page.elements['install-area'].hidden, false);
});

test('Con aviso nativo lo muestra solo por clic de usuario', async () => {
  const page = setup();
  let prompted = 0;
  const event = {preventDefault() {}, prompt: async () => {prompted++;}, userChoice: Promise.resolve({outcome: 'accepted'})};
  page.listeners.beforeinstallprompt(event);
  assert.equal(prompted, 0);
  await page.elements['install-app-button'].click();
  assert.equal(prompted, 1);
});

test('Una instalación existente oculta el control y no toca el login', async () => {
  const page = setup({standalone: true});
  assert.equal(page.elements['install-area'].hidden, true);
});

test('La confirmación de instalación oculta el control', async () => {
  const page = setup();
  page.listeners.appinstalled();
  assert.equal(page.elements['install-area'].hidden, true);
});
