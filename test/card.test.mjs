// Card tests: the card file runs in a VM with minimal DOM stand-ins, then its rendered HTML is checked.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const ROOT = new URL('..', import.meta.url);
const SOURCE = readFileSync(new URL('custom_components/charging_stations_france/frontend/charging-stations-card.js', ROOT), 'utf8');
const MANIFEST = JSON.parse(readFileSync(new URL('custom_components/charging_stations_france/manifest.json', ROOT), 'utf8'));

function load() {
  const registry = new Map();
  class HTMLElement {
    attachShadow() {
      this.shadowRoot = { innerHTML: '', querySelector: () => null, querySelectorAll: () => [] };
      return this.shadowRoot;
    }
    dispatchEvent() {}
  }
  const context = {
    HTMLElement,
    CustomEvent: class {},
    customElements: { define: (name, cls) => registry.set(name, cls), get: (name) => registry.get(name) },
    document: { addEventListener() {}, removeEventListener() {}, createElement: () => ({ addEventListener() {} }) },
    console: { info() {} },
    getComputedStyle: () => ({}),
    Intl,
    Date,
    setInterval: () => 0,
    clearInterval() {},
    CSS: { escape: (s) => s },
  };
  context.window = context;
  vm.createContext(context);
  vm.runInContext(SOURCE, context);
  return { context, registry };
}

const points = (connector, power, ...states) => states.map((status) => ({ connectors: [connector], power, status }));
const HALL = { id: 'A', name: 'Market Hall', operator: 'Voltaic', address: '1 Market Street', latitude: 47.2, longitude: -1.55, distance: 0.85, free: 2, open: true, always_open: true, price: '0.45 €/kWh', card: true, accessible: 1, max_height: 2.1, points: [...points('ccs', 150, 'free', 'busy', 'free'), ...points('type_2', 22, 'busy'), ...points('chademo', 50, 'out')] };
const SOUTH = { id: 'B', name: 'South station', operator: 'County', address: '', latitude: 47.1, longitude: -1.5, distance: 1.9, free: 0, open: true, closes: '21:00', points: points('type_2', 22, 'busy', 'busy') };
const ANNEX = { id: 'C', name: 'Annex', operator: '', address: '', latitude: 47.1, longitude: -1.5, distance: 4.2, free: 0, open: true, closes: '21:00', gratis: true, points: points('type_2', 7, 'unknown') };

function hass(stations = [HALL, SOUTH, ANNEX], { language = 'en', dark = false, ready = true } = {}) {
  if (!Array.isArray(stations)) stations = [HALL, SOUTH, ANNEX];
  const free = stations.reduce((n, s) => n + s.free, 0);
  const states = { 'sensor.free_points': { state: String(free), attributes: { stations, ready, states_read: new Date().toISOString() } }, 'sensor.stations': { state: String(stations.length), attributes: {} } };
  return {
    locale: { language },
    config: { time_zone: 'UTC' },
    themes: { darkMode: dark },
    devices: {},
    entities: Object.fromEntries(Object.keys(states).map((id) => [id, { entity_id: id, platform: 'charging_stations_france', translation_key: id.slice(7), device_id: 'd' }])),
    states,
  };
}

function render(h, { type = 'charging-stations-card', config = {} } = {}) {
  const card = new (load().registry.get(type))();
  card.setConfig(config);
  card.hass = h;
  return card;
}
const html = (card) => card.shadowRoot.innerHTML.replace(/<style>[\s\S]*?<\/style>/, '');

test('version matches the manifest', () => {
  assert.ok(SOURCE.includes(`CARD_VERSION = '${MANIFEST.version}'`));
});

test('every language has every string, with the same placeholders', () => {
  const strings = vm.runInContext('STRINGS', load().context);
  const keys = Object.keys(strings.en).sort();
  for (const lang of ['fr', 'de', 'es', 'it', 'nl', 'pt', 'pt-BR', 'pl', 'sr', 'sr-Latn', 'ro', 'da', 'sv', 'bg', 'ru', 'uk', 'hu', 'sk', 'cs', 'sl', 'lv', 'el']) {
    assert.deepEqual(Object.keys(strings[lang]).sort(), keys, lang);
    for (const key of keys) {
      assert.ok(strings[lang][key].trim(), `${lang}.${key}`);
      assert.deepEqual((strings[lang][key].match(/\{\w+\}/g) || []).sort(), (strings.en[key].match(/\{\w+\}/g) || []).sort(), `${lang}.${key}`);
    }
  }
});

test('both cards are offered in the card picker, with a preview', () => {
  const { context } = load();
  assert.deepEqual(JSON.parse(JSON.stringify(context.customCards.map((card) => [card.type, card.preview]))), [['charging-stations-card', true], ['charging-stations-mini-card', true]]);
});

test('charter: no filled button', () => {
  const styles = vm.runInContext('STYLES', load().context);
  for (const [, selector, body] of styles.matchAll(/([^{}]*\.bt[^{}]*)\{([^}]*)\}/g)) if (!/:hover/.test(selector)) assert.doesNotMatch(body, /background(-color)?:(?!\s*(none|transparent))/, selector);
});

test('no entity yet, a title of your own, night with a dark theme or forced', () => {
  assert.match(html(render({ states: {}, entities: {} })), /class="hint"/);
  assert.match(html(render(hass(), { config: { title: '<b>Mine</b>' } })), /&lt;b&gt;Mine/);
  assert.match(html(render(hass({}, { dark: true }))), /class="banner [^"]*night/);
  assert.doesNotMatch(html(render(hass({}, { dark: true }), { config: { illustration_theme: 'day' } })), /class="banner [^"]*night/);
});

test('mini card: zoomed it is the full card, folded again by a click elsewhere', () => {
  const card = render(hass(), { type: 'charging-stations-mini-card' });
  assert.doesNotMatch(html(card), /class="(?:bod|list)"/);
  card._zoomed = true;
  card._show({});
  assert.match(html(card), /class="(?:bod|list)"/);
  card._onOutside({ composedPath: () => [] });
  assert.doesNotMatch(html(card), /class="(?:bod|list)"/);
});

test('another entity of the home does not redraw the card, one of its own does', () => {
  const first = hass();
  const card = render(first);
  card._sig = 'kept';
  card.hass = { ...first, states: { ...first.states, 'light.kitchen': { state: 'on', attributes: {} } } };
  assert.equal(card._sig, 'kept');
  const id = Object.keys(first.states)[0];
  card.hass = { ...first, states: { ...first.states, [id]: { ...first.states[id] } } };
  assert.notEqual(card._sig, 'kept');
});

test('the editor names every field, and keeps the YAML minimal', () => {
  const { context, registry } = load();
  const strings = vm.runInContext('STRINGS', context);
  const editor = new (registry.get('charging-stations-card-editor'))();
  let form;
  context.document.createElement = () => (form = { listeners: {}, addEventListener(type, handler) { this.listeners[type] = handler; } });
  editor.appendChild = () => {};
  let sent;
  context.CustomEvent = class { constructor(_type, init) { sent = init.detail.config; } };
  editor.setConfig({ type: 'custom:charging-stations-card' });
  editor.hass = hass();
  const names = (schema) => schema.flatMap((field) => (field.schema ? names(field.schema) : [field.name]));
  for (const name of names(form.schema)) assert.ok(strings.en[`ed_${name}`], name);
  form.listeners['value-changed']({ detail: { value: { ...form.data, title: '' } } });
  assert.deepEqual(JSON.parse(JSON.stringify(sent)), { type: 'custom:charging-stations-card' });
});

test('the stations: free points by plug, hours, price, full, unknown', () => {
  const h = html(render(hass()));
  assert.match(h, /banner ok f-free/);
  assert.match(h, /Free at 850 m/);
  assert.match(h, /3 stations · 2 points free/);
  assert.match(h, /Market Hall.*24 h \/ 24.*Voltaic · 850 m.*CCS.*150 kW.*2 \/ 3 free.*CHAdeMO.*50 kW.*Out of order.*Type 2.*0 \/ 1 free.*0\.45 €\/kWh · bank card/s);
  assert.match(h, /South station.*Full.*County · 1\.9 km/s);
  assert.match(h, /Annex.*Open until 21:00.*Unknown state.*free of charge/s);
});

test('a station from above: a bay per point, the facts, the way to it', () => {
  const card = render(hass());
  card._act('open', 'A');
  const h = html(card);
  assert.match(h, /2 free of 5/);
  assert.equal(h.match(/<title>/g).length, 5);
  assert.match(h, /CCS 150 kW · Free.*CCS 150 kW · In use/s);
  assert.match(h, /Connectors.*CCS, CHAdeMO, Type 2.*Spaces: 1.*Max height.*2\.10? m/s);
  assert.match(h, /href="https:\/\/www\.openstreetmap\.org\/directions\?to=47\.2,-1\.55"/);
  card._act('open', 'A');
  assert.doesNotMatch(html(card), /<title>CCS/);
});

test('the status: nothing free, a closed station, nothing known', () => {
  assert.match(html(render(hass([SOUTH]))), /banner wa f-full".*None free/s);
  assert.match(html(render(hass([{ ...HALL, open: false, always_open: false }]))), /banner wa".*Closed/s);
  assert.match(html(render(hass([ANNEX]))), /banner na".*Unknown state/s);
});

test('while the register is read, and with no station', () => {
  assert.match(html(render(hass([], { ready: false }))), /register is being read/);
  assert.match(html(render(hass([]))), /No charging station here/);
});

test('stations and only_free', () => {
  assert.doesNotMatch(html(render(hass(), { config: { stations: 1 } })), /South station/);
  assert.doesNotMatch(html(render(hass(), { config: { only_free: true } })), /South station/);
});

test('texts of the register are not trusted', () => {
  const h = html(render(hass([{ ...HALL, name: '<img src=x>', price: '<script>', latitude: '"><b>' }])));
  assert.doesNotMatch(h, /<img src=x|<script>|"><b>/);
});

test('mini card: the nearest free station, or the nearest one', () => {
  const type = 'charging-stations-mini-card';
  assert.match(html(render(hass([SOUTH, HALL]), { type })), /class="mi".*Market Hall.*CCS 150 kW.*2 \/ 3 free/s);
  assert.match(html(render(hass([SOUTH]), { type })), /class="mi".*South station.*Full/s);
});

test('the header: a free, a full and an unknown station, by day and by night', () => {
  const { context } = load();
  const draw = (night, flags) => vm.runInContext(`sceneSvg(${night}, ${JSON.stringify(flags)})`, context);
  const all = [['free'], ['full'], []].flatMap((flags) => [draw(false, flags), draw(true, flags)]);
  assert.equal(new Set(all).size, 6);
  // No id nor figure in the drawing: several cards share a page, and nothing is made up.
  for (const svg of all) assert.doesNotMatch(svg, / id="|<text|NaN|undefined/);
  assert.match(draw(false, ['free']), /class="glow"/);
  for (const flags of [['full'], []]) assert.doesNotMatch(draw(false, flags), /class="glow"/);
  assert.equal(draw(false, ['free']), all[0]);
});
