import { test } from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import fs from 'node:fs';
import vm from 'node:vm';
function harness({ reduced = false, width = 1200, count = 6 } = {}) {
  let cursor = 0, now = 0, tree, observe;
  const hooks = [], effects = [], intervals = new Set(), timeouts = [], events = {};
  const root = { contains: () => false, querySelector: selector => selector === ".machine-detail[open]" ? null : ({ getBoundingClientRect: () => ({ width: width - 100 }) }) };
  const react = {
    useRef(value) { const i = cursor++; return hooks[i] ??= { current: value }; },
    useState(value) { const i = cursor++; if (!(i in hooks)) hooks[i] = value; return [hooks[i], next => { hooks[i] = typeof next === 'function' ? next(hooks[i]) : next; }]; },
    useCallback(fn) { cursor++; return fn; },
    useEffect(fn, deps) { const i = cursor++; const prior = hooks[i]; if (!prior || deps.some((d, j) => d !== prior.deps[j])) { effects.push(() => { prior?.cleanup?.(); hooks[i] = { deps, cleanup: fn() }; }); } },
  };
  const jsx = (type, props, key) => ({ type, props, key });
  const document = { querySelector: () => null, hidden: false, addEventListener: (n, fn) => { events[n] = fn; }, removeEventListener() {} };
  const exports = {};
  const source = ts.transpileModule(fs.readFileSync('src/components/Range.tsx','utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 } }).outputText;
  const deps = { react, 'react/jsx-runtime': { jsx, jsxs: jsx }, '@/lib/products': { PRODUCTS: [] }, './quote-store': {}, 'next/image': {}, './MachineViewer': {}, './QuoteItems': {}, './showcase.css': {}, './product-range.css': {} };
  vm.runInNewContext(source, { exports, require: key => deps[key], Date: { now: () => now }, innerWidth: width, matchMedia: () => ({ matches: reduced, addEventListener() {}, removeEventListener() {} }),
    window: { addEventListener: (n, fn) => { events[n] = fn; }, removeEventListener() {} }, document,
    ResizeObserver: class { observe() {} disconnect() {} },
    IntersectionObserver: class { constructor(fn) { this.fn = fn; observe = fn; } observe() { this.fn([{ isIntersecting: true }]); } disconnect() {} },
    setInterval(fn) { intervals.add(fn); return fn; }, clearInterval(fn) { intervals.delete(fn); }, setTimeout(fn, delay) { timeouts.push({ fn, due: now + delay }); return fn; }, clearTimeout() {},
  });
  const products = Array.from({ length: count }, (_, i) => ({ id: String(i), name: String(i) }));
  function render() { cursor = 0; tree = exports.ProductRow({ title: 'Machines', products }); tree.props.ref.current = root; effects.splice(0).forEach(fn => fn()); }
  render(); render();
  return {
    document, events, render,
    offscreen() { observe([{ isIntersecting: false }]); },
    get tree() { return tree; },
    cards() { return tree.props.children[1].props.children.props.children; },
    visible() { return this.cards().filter(c => !c.props['aria-hidden']).sort((a,b) => a.props.style.order - b.props.style.order).map(c => c.key); },
    advance(ms) { now += ms; for (let i = timeouts.length - 1; i >= 0; i--) if (timeouts[i].due <= now) timeouts.splice(i, 1)[0].fn(); [...intervals].forEach(fn => fn()); render(); },
    button(index) { return tree.props.children[0].props.children[1].props.children[index].props; },
  };
}
test('responsive counts, seamless wrap, stable card identities and 1400ms movement', () => {
  for (const [width, columns] of [[1200,4],[800,2],[390,1]]) {
    const h = harness({width}); assert.equal(h.visible().length,columns);
    h.advance(6100); h.advance(40);
    assert.equal(h.tree.props.children[1].props.children.props['data-moving'], true);
    assert.match(h.tree.props.children[1].props.children.props.style.transform, /translate3d\(-/);
    h.advance(1600); assert.equal(h.visible()[0],'1');
    for(let i=0;i<5;i++) { h.button(2).onClick(); h.render(); h.advance(40); h.advance(1600); }
    assert.equal(h.visible()[0],'0'); assert.equal(new Set(h.cards().map(c=>c.key)).size,6);
    h.button(0).onClick(); h.render(); h.advance(40); h.advance(1600);
    assert.ok(h.visible().includes('5'));
  }
});
test('keyboard focus, pointer interaction, hidden tab and explicit pause stop autoplay', () => {
  for (const mode of ['focus','pointer','hidden','pause','offscreen']) {
    const h=harness();
    if(mode==='focus') h.tree.props.onKeyDownCapture();
    if(mode==='pointer') h.tree.props.onPointerDownCapture({pointerId:1});
    if(mode==='hidden') h.document.hidden=true;
    if(mode==='offscreen') h.offscreen();
    if(mode==='pause') { h.button(1).onClick(); h.render(); }
    h.advance(10000); h.advance(900); assert.equal(h.visible()[0],'0',mode);
  }
});
test('release observes idle delay; short inventories stay static', () => {
  const h=harness(); h.tree.props.onPointerDownCapture({pointerId:1}); h.advance(10000);
  h.events.pointerup({pointerId:1}); h.advance(5900); assert.equal(h.visible()[0],'0');
  h.advance(200); h.advance(40); h.advance(1600); assert.equal(h.visible()[0],'1');
  for (const settings of [{count:2},{count:4}]) { const row=harness(settings); row.advance(20000); row.advance(1000); assert.equal(row.visible()[0],'0'); }
});

test('motion preference matches hero autoplay and transition lock ignores rapid clicks', () => {
  const h=harness({reduced:true});
  h.advance(6100); h.advance(40);
  assert.equal(h.tree.props.children[1].props.children.props['data-moving'], true);
  h.button(2).onClick(); h.button(0).onClick(); h.render();
  h.advance(1600); assert.equal(h.visible()[0], '1');
  h.advance(5900); assert.equal(h.visible()[0], '1');
  h.advance(200); h.advance(40); h.advance(1600); assert.equal(h.visible()[0], '2');
});

test('incoming card is laid out next to the visible cards and unrelated pointer releases do not delay autoplay', () => {
  const h=harness();
  h.events.pointerup({pointerId:99}); h.advance(6100); h.advance(40);
  assert.equal(h.cards()[5].props['aria-hidden'], true);
  assert.equal(h.cards()[4].props['aria-hidden'], false);
  assert.deepEqual(h.cards().map(c => c.props.style.order), [0,1,2,3,4,5]);
  assert.ok(h.cards().every(c => !('transform' in c.props.style))); 
});

test('track normalization preserves every remaining card position, including minimum inventory', () => {
  for (const count of [5, 6]) {
    const h = harness({count});
    const track = () => h.tree.props.children[1].props.children.props;
    const positions = () => {
      const offset = Number(track().style.transform.match(/translate3d\((-?[\d.]+)px/)[1]);
      return new Map(h.cards().map(c => [c.key, c.props.style.order * 275 + offset]));
    };
    h.button(2).onClick(); h.render(); h.advance(40);
    const beforeReset = positions();
    const target = {};
    track().onTransitionEnd({target: {}, currentTarget: target, propertyName: 'transform'});
    h.render(); assert.equal(track()['data-moving'], true, 'child transitions cannot finish the slide');
    track().onTransitionEnd({target, currentTarget: target, propertyName: 'transform'});
    h.render();
    assert.equal(track()['data-moving'], false);
    for (const key of ['1','2','3','4']) assert.equal(positions().get(key), beforeReset.get(key));
    const beforePrevious = positions();
    h.button(0).onClick(); h.render();
    for (const key of ['1','2','3','4']) assert.equal(positions().get(key), beforePrevious.get(key), 'reverse preparation must be invisible');
    h.advance(40);
    assert.equal(track().style.transform, 'translate3d(0px, 0, 0)');
  }
});
