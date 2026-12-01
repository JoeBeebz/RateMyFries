const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../static/restaurant-map.js'), 'utf8');
const restaurants = [
  {id: 1, name: 'First diner', address: '1 Main', latitude: 42, longitude: -87, average: null, count: 0, url: '/restaurants/1', fries: []},
  {id: 2, name: 'Second diner', address: '2 Main', latitude: 43, longitude: -88, average: 4, count: 1, url: '/restaurants/2', fries: []},
  {id: 3, name: 'Unknown location', address: '', latitude: null, longitude: null, average: null, count: 0, url: '/restaurants/3', fries: []},
];
function setup({items = restaurants, key = 'test-browser-key', ready = true} = {}) {
  class Element {
    constructor() { this.children = []; this.listeners = {}; this.value = ''; this.hidden = true; this.textContent = ''; }
    append(child) { child.parent = this; this.children.push(child); }
    replaceChildren() { this.children = []; }
    addEventListener(name, fn) { this.listeners[name] = fn; }
    remove() { if (this.parent) this.parent.children = this.parent.children.filter(c => c !== this); }
    fire(name, event) { this.listeners[name]?.(event); }
  }
  const nodes = Object.fromEntries(['restaurant-explorer','restaurant-map-data','map-status','map-selection','map-details','load-restaurant-map','restaurant-map'].map(id => [id, new Element()]));
  nodes['restaurant-explorer'].dataset = {mapKey: key};
  nodes['restaurant-map-data'].textContent = JSON.stringify(items);
  const maps = [], markers = [], infos = [], timers = new Map();
  class FakeMap {
    constructor() { this.listeners = {}; this.zoom = 12; maps.push(this); }
    addListener(name, fn) { this.listeners[name] = fn; }
    fire(name) { this.listeners[name]?.(); }
    panTo(position) { this.position = position; }
    getZoom() { return this.zoom; }
    setZoom(value) { this.zoom = value; }
    fitBounds(bounds) { this.bounds = bounds; this.fitCount = (this.fitCount || 0) + 1; }
  }
  class InfoWindow {
    constructor() { this.listeners = {}; infos.push(this); }
    addListener(name, fn) { this.listeners[name] = fn; }
    setContent(content) { this.content = content; }
    open(options) { this.opened = true; this.anchor = options.anchor; }
    close() { this.opened = false; }
    fire(name) { this.listeners[name]?.(); }
  }
  class Marker extends Element {
    constructor(options) { super(); Object.assign(this, options); markers.push(this); }
  }
  const google = {maps: {Map: FakeMap, InfoWindow, LatLngBounds: class { extend() {} }, marker: {AdvancedMarkerElement: Marker}, event: {addListenerOnce() {}}}};
  const head = new Element();
  const context = vm.createContext({
    window: {google: ready ? google : undefined}, google, URLSearchParams,
    document: {head, getElementById(id) { return nodes[id] || head.children.find(c => c.id === id); }, createElement() { return new Element(); }, querySelector() { return {nonce: 'response-nonce'}; }},
    setTimeout(fn) { const id = timers.size + 1; timers.set(id, fn); return id; }, clearTimeout(id) { timers.delete(id); },
  });
  vm.runInContext(source, context);
  return {nodes, maps, markers, infos, head, context, timers,
    choose(id) { nodes['map-selection'].value = String(id); nodes['map-selection'].fire('change'); },
    clickMarker(index) { let stopped = false; markers[index].fire('gmp-click', {stopPropagation() { stopped = true; }}); assert.ok(stopped); },
    visible() { return markers.filter(m => m.map != null).map(m => m.title); },
  };
}

test('map loads immediately without requiring a load-button click', () => {
  const h = setup();
  assert.equal(h.maps.length, 1);
  assert.deepEqual(h.visible(), ['First diner', 'Second diner']);
  assert.equal(h.nodes['load-restaurant-map'].hidden, true);
});

test('automatic script load preserves nonce and offers retry after failure', () => {
  const h = setup({ready: false});
  assert.equal(h.head.children.length, 1);
  const script = h.head.children[0];
  assert.match(script.src, /^https:\/\/maps.googleapis.com\/maps\/api\/js\?/);
  assert.equal(script.nonce, 'response-nonce');
  script.onerror();
  assert.equal(h.nodes['load-restaurant-map'].hidden, false);
  assert.equal(h.nodes['load-restaurant-map'].disabled, false);
  h.nodes['load-restaurant-map'].fire('click');
  assert.equal(h.head.children.length, 1);
});

test('marker click isolates one marker; map background restores all and clears selection', () => {
  const h = setup();
  h.clickMarker(0);
  assert.deepEqual(h.visible(), ['First diner']);
  assert.equal(h.nodes['map-selection'].value, '1');
  h.maps[0].fire('click');
  assert.deepEqual(h.visible(), ['First diner', 'Second diner']);
  assert.equal(h.nodes['map-selection'].value, '');
  assert.equal(h.infos[0].opened, false);
  assert.equal(h.maps[0].fitCount, 2);
});

test('selector switches focused marker; popup close restores every result marker', () => {
  const h = setup();
  h.choose(1); h.choose(2);
  assert.deepEqual(h.visible(), ['Second diner']);
  assert.equal(h.infos[0].anchor.title, 'Second diner');
  h.infos[0].fire('closeclick');
  assert.deepEqual(h.visible(), ['First diner', 'Second diner']);
  assert.equal(h.nodes['map-selection'].value, '');
});

test('clearing selection restores markers, including after choosing a coordinate-free listing', () => {
  const h = setup();
  h.choose(1); h.choose(3);
  assert.deepEqual(h.visible(), []);
  assert.equal(h.infos[0].opened, false);
  assert.ok(h.nodes['map-details'].children.some(n => /Location unavailable/.test(n.textContent)));
  h.choose('');
  assert.deepEqual(h.visible(), ['First diner', 'Second diner']);
});

test('a choice made while the Google script loads is focused on initialization', () => {
  const h = setup({ready: false});
  h.choose(2); h.context.window.initRestaurantMap();
  assert.deepEqual(h.visible(), ['Second diner']);
});

test('missing key and empty coordinates do not request Google or break selection', () => {
  for (const options of [{key: ''}, {items: [restaurants[2]]}]) {
    const h = setup({...options, ready: false});
    assert.equal(h.head.children.length, 0);
    assert.equal(h.maps.length, 0);
    h.choose(3);
    assert.ok(h.nodes['map-details'].children.some(n => /Location unavailable/.test(n.textContent)));
  }
});
