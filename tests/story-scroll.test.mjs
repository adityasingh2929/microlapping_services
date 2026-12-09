import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const source = ts.transpileModule(fs.readFileSync('src/components/StoryScroll.tsx', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText;

function setup({ width = 1440, height = 900, reduced = false, tall = false } = {}) {
  let cleanup, pending, clock = 1000, scroll = 0, held = false;
  const listeners = new Map();
  const root = { dataset: {} };
  class Element {
    constructor(id, top, size) { this.id = id; this.top = top; this.size = size; this.style = {}; this.interactive = false; }
    getBoundingClientRect() { return { top: this.top - scroll, bottom: this.top + this.size - scroll }; }
    querySelector() { return this; }
    closest() { return this.interactive ? this : null; }
    getAttribute() { return null; }
    removeAttribute() { this.style = {}; }
    setAttribute() {}
  }
  const firstHeight = tall ? height * 2 : height;
  const sections = [new Element('home', 0, firstHeight), new Element('precision', firstHeight, height), new Element('solution', firstHeight + height, height), new Element('resources', firstHeight + height * 2, height * 2)];
  const listen = (name, fn) => listeners.set(name, fn);
  const unlisten = (name) => listeners.delete(name);
  const win = { innerHeight: height, innerWidth: width, get scrollY() { return scroll; }, addEventListener: listen, removeEventListener: unlisten };
  const motion = { matches: reduced, addEventListener() {}, removeEventListener() {} };
  const gsap = {
    set(el, styles) { Object.assign(el.style, styles); },
    timeline(options) {
      const steps = [];
      pending = { options, steps, to(el, styles, at) { steps.push({ el, styles, at }); return this; }, kill() { pending = undefined; } };
      return pending;
    },
  };
  const context = { exports: {}, window: win, document: { documentElement: root, querySelectorAll: () => sections, querySelector: () => null, addEventListener: listen, removeEventListener: unlisten }, Element, matchMedia: () => motion,
    getComputedStyle: () => ({ getPropertyValue: () => '76' }), performance: { now: () => clock }, setTimeout: () => 1, clearTimeout() {},
    require: (id) => id === 'react' ? { useEffect: fn => { cleanup = fn(); } } : id.includes('gsap') ? { gsap } : { holdPresentationScroll: () => { held = true; return () => { held = false; }; }, setPresentationScroll: top => { scroll = top; } },
  };
  vm.runInNewContext(source, context);
  context.exports.default();
  return {
    sections, root, get scroll() { return scroll; }, get held() { return held; }, get timeline() { return pending; },
    position(y) { scroll = y; }, advance(ms) { clock += ms; },
    finish() { const value = pending; pending = undefined; value.options.onComplete(); },
    emit(type, data = {}) { const event = { target: sections[0], deltaX: 0, deltaY: 10, touches: [], preventDefault() { this.defaultPrevented = true; }, ...data }; listeners.get(type)?.(event); return event; },
    cleanup() { cleanup(); assert.equal(listeners.size, 0); assert.equal(held, false); },
  };
}

for (const width of [1440, 1280, 1024, 768, 375]) {
  test(`one transition, simultaneous vertical fade, momentum lock and reverse at ${width}px`, () => {
    const page = setup({ width });
    assert.equal(page.emit('wheel', { deltaY: 1 }).defaultPrevented, true);
    assert.equal(page.scroll, 824);
    assert.equal(page.held, true);
    assert.equal(page.timeline.options.defaults.duration, 1);
    assert.equal(page.timeline.options.defaults.ease, 'power2.inOut');
    assert.deepEqual(page.timeline.steps.map(step => step.at), [0, 0]);
    assert.equal(page.timeline.steps[0].styles.y, -76);
    assert.equal(page.timeline.steps[0].styles.opacity, 0);
    assert.equal(page.sections[1].style.y, 900);
    for (let i = 0; i < 30; i++) { page.advance(30); assert.equal(page.emit('wheel', { deltaY: 2000 }).defaultPrevented, true); }
    page.finish();
    page.advance(30);
    assert.equal(page.emit('wheel', { deltaY: 2 }).defaultPrevented, true);
    assert.equal(page.scroll, 824);
    page.advance(300);
    page.emit('wheel', { deltaY: -20 });
    assert.equal(page.scroll, 0);
    assert.equal(page.sections[0].style.y, -900);
    page.finish();
    page.cleanup();
  });
}

test('overflow remains scrollable; boundaries animate without skipping', () => {
  const page = setup({ tall: true });
  assert.equal(page.emit('wheel').defaultPrevented, undefined);
  page.position(900);
  assert.equal(page.emit('wheel').defaultPrevented, true);
  assert.equal(page.scroll, 1724);
  page.cleanup();
});
test('protected controls, reduced motion and first boundary remain native', () => {
  const page = setup();
  page.sections[0].interactive = true;
  assert.equal(page.emit('wheel').defaultPrevented, undefined);
  page.sections[0].interactive = false;
  assert.equal(page.emit('wheel', { deltaY: -10 }).defaultPrevented, undefined);
  page.cleanup();
  const reduced = setup({ reduced: true });
  assert.equal(reduced.emit('wheel').defaultPrevented, undefined);
  assert.equal(reduced.emit('keydown', { key: 'PageDown' }).defaultPrevented, undefined);
  reduced.cleanup();
});
test('one touch swipe navigates once and resize releases the scroll lock', () => {
  const page = setup({ width: 375 });
  page.emit('touchstart', { touches: [{ clientX: 100, clientY: 500 }] });
  assert.equal(page.emit('touchmove', { touches: [{ clientX: 101, clientY: 490 }] }).defaultPrevented, true);
  assert.equal(page.timeline, undefined);
  page.emit('touchmove', { touches: [{ clientX: 101, clientY: 400 }] });
  page.finish();
  page.emit('touchmove', { touches: [{ clientX: 101, clientY: 100 }] });
  assert.equal(page.scroll, 824);
  page.emit('touchend');
  page.advance(300);
  page.emit('wheel');
  page.emit('resize');
  assert.equal(page.held, false);
  assert.equal(page.root.dataset.storyTransition, undefined);
  page.cleanup();
});

test('held keyboard input cannot repeat transitions; conventional key repeats remain native', () => {
  const page = setup();
  page.emit('keydown', { key: 'PageDown' });
  page.finish();
  page.advance(1500);
  assert.equal(page.emit('keydown', { key: 'PageDown', repeat: true }).defaultPrevented, true);
  assert.equal(page.scroll, 824);
  page.emit('keyup', { key: 'PageDown' });
  page.emit('keydown', { key: 'PageUp' });
  assert.equal(page.scroll, 0);
  page.cleanup();
  const tall = setup({ tall: true });
  assert.equal(tall.emit('keydown', { key: 'PageDown', repeat: true }).defaultPrevented, undefined);
  tall.cleanup();
});
test('anchor navigation cancels the timeline and restores all sections', () => {
  const page = setup();
  page.emit('wheel');
  page.sections[0].interactive = true;
  page.emit('click');
  assert.equal(page.held, false);
  assert.equal(page.timeline, undefined);
  assert.equal(page.root.dataset.storyTransition, undefined);
  page.cleanup();
});
