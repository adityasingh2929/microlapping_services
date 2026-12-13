// Run against a local preview with PLAYWRIGHT_MODULE pointing to playwright if
// it isn't installed locally. This script never sends an enquiry.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const url = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';
try {
  for (const [width, height, reducedMotion] of [[1440, 900, 'no-preference'], [390, 844, 'no-preference'], [390, 844, 'reduce']]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion });
    const errors = [];
    page.on('pageerror', error => { errors.push(error.message); console.error('PAGE ERROR', error.message); });
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    page.setDefaultTimeout(12000);
    await page.waitForFunction(() => document.querySelector('.product-window')?.style.getPropertyValue('--columns') === (innerWidth >= 1100 ? '4' : '1'));
    await page.waitForFunction(() => !!document.querySelector('.hero-machine model-viewer[src]'));
    // A short wheel input should move the document by its native amount.
    await page.mouse.move(40, 250);
    await page.mouse.wheel(0, 95);
    await page.waitForFunction(() => scrollY > 0);
    assert.ok(await page.evaluate(() => scrollY < 160 && !document.querySelector('#home').inert));
    await page.evaluate(() => scrollTo({top: 0, behavior: 'instant'}));
    for (const row of await page.locator('.product-row').all()) {
      const pause = row.locator('.product-controls button').nth(1);
      await pause.click();
      await row.locator('button[aria-pressed=true]').waitFor();
      const cards = row.locator('article');
      const count = await cards.count();
      const names = new Set();
      for (let i = 0; i < (width === 1440 ? count : 1); i++) {
        await row.locator('.product-track[data-moving=false]').waitFor();
        const card = row.locator('article:is([style*="order: 0"],[style*="order:0"])');
        const name = await card.getAttribute('aria-label');
        names.add(name);
        const source = card.locator('.machine-demo-source');
        await source.evaluate((el,y) => scrollTo({top: scrollY + el.getBoundingClientRect().top - y, behavior:'instant'}), i%2 ? 120 : 185);
        await card.locator('.machine-demo-trigger:enabled').waitFor();
        const model = { 'Micro MLP 42 - Grey': 'micro-mlp42.glb', 'Micro MLP 42 - Blue': 'micro-blue.glb' }[name];
        if (model) {
          const viewer = source.locator('model-viewer');
          await page.waitForFunction(el => el.loaded && el.modelIsVisible, await viewer.elementHandle(), { timeout: 30000 });
          assert.equal(await viewer.evaluate(el => new URL(el.src, location.href).pathname), '/showcase/' + model);
          const angle = await viewer.evaluate(el => el.getCameraOrbit().theta);
          const box = await viewer.boundingBox();
          await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
          await page.mouse.down();
          await page.mouse.move(box.x + box.width * .75, box.y + box.height / 2, { steps: 12 });
          await page.mouse.up();
          await page.waitForFunction(({el, angle}) => Math.abs(el.getCameraOrbit().theta - angle) > .05,
            { el: await viewer.elementHandle(), angle });
          assert.equal(await card.locator('dialog').isVisible(), false);
          await viewer.evaluate(async el => {
            // Let the viewer's drag inertia settle before sampling the orbit.
            let last = el.getCameraOrbit().theta;
            for (let stable = 0, frame = 0; stable < 4 && frame < 120; frame++) {
              await new Promise(resolve => requestAnimationFrame(resolve));
              const next = el.getCameraOrbit().theta;
              stable = Math.abs(last - next) < .0001 ? stable + 1 : 0;
              last = next;
            }
            window.rotated = { viewer: el, angle: el.getCameraOrbit().theta };
          });
        }
        await source.evaluate(async el => {
          await el.querySelector('img[data-product-photo]')?.decode();
          window.before = {visual:el.firstElementChild, y:scrollY, top:el.getBoundingClientRect().top};
        });
        const dialog = card.locator('dialog');
        if (i === 1) await card.locator('.machine-demo-trigger').press('Enter');
        else if (i % 2) await card.locator('.product-copy > p').first().click();
        else if (model) await card.locator('.product-kind').click();
        else await source.click();
        await dialog.waitFor();
        assert.equal(await dialog.locator('h2').textContent(),name);
        assert.equal(await dialog.evaluate(d => d.querySelector('.product-visual') === window.before.visual),true);
        if (reducedMotion !== 'reduce') {
          const frames = await dialog.evaluate(el => {
            const timeline = el.productTimeline.pause();
            const samples = [0.0001, .15, .3, .5, .75, 1].map(progress => {
              timeline.progress(progress);
              const width = selector => el.querySelector(selector).getBoundingClientRect().width;
              return [width('.machine-detail-surface') / el.clientWidth, width('.product-visual')];
            });
            return samples;
          });
          console.log(name,frames);
          assert.ok(frames[1][1] > frames[0][1] * 1.05);
          assert.ok(frames[1][0] < frames[2][0] && frames[2][0] < frames[3][0] && frames[3][0] < 1);
          assert.ok(frames[4][0] === 1 && frames[5][1] > frames[0][1]);
        }
        await card.locator('dialog[data-phase=open]').waitFor();
        if (model) assert.ok(await dialog.evaluate(el => el.querySelector('model-viewer') === window.rotated.viewer &&
          Math.abs(window.rotated.viewer.getCameraOrbit().theta - window.rotated.angle) < .01));
        if (i === 0) {
          await dialog.locator('.machine-detail-quote').click();
          await page.keyboard.press('Escape');
        } else if (i === 1) await page.goBack();
        else await dialog.locator('.machine-detail-close').click();
        if (reducedMotion !== 'reduce') {
          await card.locator('dialog[data-phase=closing]').waitFor();
          const widths = await dialog.evaluate(el => {
            const timeline = el.productTimeline.pause();
            return [.85, .7, .5, .25, 0].map(progress => {
              timeline.progress(progress);
              return el.querySelector('.machine-detail-surface').getBoundingClientRect().width;
            });
          });
          assert.ok(widths[1] > widths[2] && widths[2] > widths[3]);
        }
        await dialog.waitFor({state:'hidden'});
        if (model) assert.ok(await source.evaluate(el => el.querySelector('model-viewer') === window.rotated.viewer &&
          Math.abs(window.rotated.viewer.getCameraOrbit().theta - window.rotated.angle) < .01));
        assert.ok(await source.evaluate(el=>el.firstElementChild===window.before.visual && scrollY===window.before.y && Math.abs(el.getBoundingClientRect().top-window.before.top)<1 && !document.body.style.position && document.documentElement.scrollWidth<=innerWidth));
        if (i===0) assert.match(await card.locator('.product-add').textContent(),/Added/);
        if (width===1440 && i+1<count) {
          await row.locator('.product-controls button').last().click();
          await row.locator('.product-track[data-moving=true]').waitFor();
        }
      }
      if(width===1440) assert.equal(names.size,count);
    }
    assert.deepEqual(errors,[]);
    console.log('PASS',width,reducedMotion);
    await page.close();
  }
} finally { await browser.close(); }
