import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ headless: true });
const base = process.env.SITE_URL || 'http://localhost:4322';

try {
  const page = await browser.newPage({ colorScheme: 'dark' });
  const icons = () => page.evaluate(() => ({
    svg: document.querySelector('link[rel=icon][type="image/svg+xml"]').href,
    png: document.querySelector('link[rel=icon][type="image/png"]').href,
    touch: document.querySelector('link[rel=apple-touch-icon]').href,
  }));
  const selectStyle = async style => {
    await page.locator('.dp-btn').click();
    await page.locator(`input[name=dp-style][value="${style}"]`).check();
    await page.keyboard.press('Escape');
  };
  await page.goto(base);
  const original = await icons();
  assert.equal(await page.locator('html').getAttribute('data-style'), 'fairground');
  await selectStyle('cyanotype');
  await page.waitForFunction(() => getComputedStyle(document.body).backgroundColor === 'rgb(16, 45, 70)');
  assert.equal(await page.locator('[data-logo=standard]:visible').count(), 0);

  const cyanotype = await icons();
  assert.match(cyanotype.svg, /cyanotype-icon.*\.svg/);
  assert.match(cyanotype.png, /cyanotype-icon.*\.png/);
  assert.equal(cyanotype.touch, cyanotype.png);
  for (const href of new Set(Object.values(cyanotype))) {
    await page.evaluate(async url => {
      const img = new Image();
      img.src = url;
      await img.decode();
    }, href);
  }

  // Compare rendered frames so a static wheel cannot pass as the animated mark.
  for (const region of ['header', '.hero', 'footer']) {
    const wheel = page.locator(`${region} [data-logo=cyanotype]`);
    assert.match(await wheel.getAttribute('src'), /cyanotype-wheel.*\.svg/);
    const firstFrame = await wheel.screenshot();
    await page.waitForTimeout(500);
    assert.ok(!firstFrame.equals(await wheel.screenshot()), `Expected rotation in ${region}`);
  }

  await page.reload();
  assert.ok(await page.locator('[value=cyanotype]').isChecked());
  assert.deepEqual(await icons(), cyanotype);
  await page.locator('.nav [data-theme-choice=light]:visible').click();
  await page.waitForFunction(() => getComputedStyle(document.body).backgroundColor === 'rgb(244, 246, 239)');
  await selectStyle('fairground');
  assert.deepEqual(await icons(), original);
  assert.equal(await page.locator('[data-logo=standard]:visible').count(), 2);
  assert.equal(await page.locator('[data-logo=cyanotype]:visible').count(), 0);
  await page.waitForFunction(() => getComputedStyle(document.body).backgroundColor === 'rgb(255, 255, 255)');

  await page.goto(new URL('/?style=cyanotype', base).href);
  assert.ok(await page.locator('[value=cyanotype]').isChecked());
  assert.deepEqual(await icons(), cyanotype);
} finally {
  await browser.close();
}
