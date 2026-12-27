const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

class Element {
  constructor(id = '') {
    this.id = id;
    this.textContent = '';
    this.innerHTML = '';
    this.style = {};
    this.children = [];
    this.clientWidth = 800;
    this.clientHeight = 560;
    this.width = 800;
    this.height = 560;
    this.handlers = {};
  }
  addEventListener(name, fn) { this.handlers[name] = fn; }
  appendChild(child) { this.children.push(child); }
  getBoundingClientRect() { return { left: 0, top: 0, width: this.clientWidth, height: this.clientHeight }; }
  getContext() { return context; }
}

const context = {
  setTransform() {}, clearRect() {}, fillRect() {}, beginPath() {}, arc() {},
  ellipse() {}, fill() {}, stroke() {}, moveTo() {}, lineTo() {}, fillText() {}
};

function bootGame() {
  const elements = new Map();
  const document = {
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, new Element(id));
      return elements.get(id);
    },
    createElement() { return new Element(); }
  };
  const storage = new Map();
  const localStorage = {
    setItem(k, v) { storage.set(k, String(v)); },
    getItem(k) { return storage.has(k) ? storage.get(k) : null; }
  };
  const window = {
    __LIVING_WORLD_TEST_MODE__: true,
    addEventListener() {}
  };
  const source = fs.readFileSync('index.html', 'utf8');
  const scripts = [...source.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1, 'expected one inline game script');
  const sandbox = {
    document, window, localStorage, console, Math, JSON, Date,
    devicePixelRatio: 1,
    requestAnimationFrame() {},
    setTimeout, clearTimeout
  };
  vm.runInNewContext(scripts[0][1], sandbox, { timeout: 5000 });
  assert.ok(window.__LIVING_WORLD_TEST__, 'test hooks should be exposed only in test mode');
  return window.__LIVING_WORLD_TEST__;
}

test('new world starts with no magically generated communal food', () => {
  const game = bootGame();
  assert.equal(game.state.people.length, 4);
  assert.equal(game.state.food, 0);
});

test('same seed reproduces terrain and resource placement', () => {
  const game = bootGame();
  game.makeWorld(81273);
  const first = JSON.stringify({
    terrain: game.state.terrain,
    resources: game.state.resources.map(r => [r.id, r.amount])
  });
  game.makeWorld(81273);
  const second = JSON.stringify({
    terrain: game.state.terrain,
    resources: game.state.resources.map(r => [r.id, r.amount])
  });
  assert.equal(second, first);
});

test('changing the seed changes actual terrain', () => {
  const game = bootGame();
  game.makeWorld(1001);
  const first = JSON.stringify(game.state.terrain);
  game.makeWorld(1002);
  assert.notEqual(JSON.stringify(game.state.terrain), first);
});

test('food stores do not increase without production or gathering', () => {
  const game = bootGame();
  game.advanceMinutes(30 * 1440);
  assert.equal(game.state.food, 0);
});

test('time skip advances age by elapsed days and does not invent births', () => {
  const game = bootGame();
  const before = game.state.people.map(p => p.age);
  for (const p of game.state.people) {
    p.hunger = 100;
    p.warmth = 100;
    p.energy = 100;
    p.health = 100;
    p.inventory.berries = 1000;
  }
  game.advanceMinutes(10 * 1440);
  assert.equal(game.state.day, 11);
  assert.equal(game.state.people.length, 4);
  game.state.people.forEach((p, i) => assert.ok(p.age >= before[i] + (10 / 360) - 0.000001));
});

test('save and load preserve gathered resources and inventories', () => {
  const game = bootGame();
  const p = game.state.people[0];
  p.inventory.berries = 7;
  const resourceAmount = game.state.resources[0].amount;
  game.saveGame(false);
  p.inventory.berries = 0;
  game.state.resources[0].amount = 0;
  game.loadGame();
  assert.equal(game.state.people[0].inventory.berries, 7);
  assert.equal(game.state.resources[0].amount, resourceAmount);
  assert.equal(game.state.paused, true);
});


test('calendar uses a consistent 360-day year with four 90-day seasons', () => {
  const game = bootGame();
  const startingAges = game.state.people.map(p => p.age);
  game.advanceMinutes(360 * 1440);
  assert.equal(game.state.day, 361);
  assert.equal(game.state.people.length, 4);
  game.state.people.forEach((p, i) => assert.ok(Math.abs(p.age - startingAges[i] - 1) < 0.000001));
});

test('live health diagnostics detect valid world invariants', () => {
  const game = bootGame();
  const checks = game.runDiagnostics();
  assert.equal(checks.length, 5);
  assert.ok(checks.every(check => check[1]), checks.filter(check => !check[1]).map(check => check[0]).join(', '));
});

test('health diagnostics detect invalid NPC need values', () => {
  const game = bootGame();
  game.state.people[0].hunger = 140;
  const checks = game.runDiagnostics();
  assert.equal(checks.find(check => check[0] === 'NPC needs')[1], false);
});
