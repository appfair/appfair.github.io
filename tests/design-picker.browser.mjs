import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const { chromium, webkit } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.SITE_URL || 'http://localhost:4322';

async function checkPicker(browser) {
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
  assert.equal(await page.locator('#appfair-wheel').count(), 1);
  assert.equal(await page.locator('.appfair-orbit > g[transform*="translate(120 0)"]').count(), 8);
  const hero = page.locator('.hero [data-logo]');
  const header = page.locator('header [data-logo]');
  for (const style of ['fairground', 'midnight', 'editorial', 'civic', 'cyanotype']) {
    await selectStyle(style);
    assert.equal(await hero.isVisible(), style === 'cyanotype');
    for (const theme of ['light', 'dark']) {
      await page.locator(`.nav [data-theme-choice=${theme}]:visible`).click();
      const accent = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim());
      // Sample the solid background above the wheel, including the SVG <use> instance.
      const frame = await header.screenshot();
      const pixel = await sharp(frame).extract({ left: 15, top: 1, width: 1, height: 1 }).removeAlpha().raw().toBuffer();
      const expected = Buffer.from(style === 'cyanotype' ? '154a76' : accent.slice(1), 'hex');
      // Allow for color rounding when the browser rasterizes the SVG.
      assert.ok(pixel.every((v, i) => Math.abs(v - expected[i]) <= 2),
        `${style} ${theme}: got #${pixel.toString('hex')}, expected #${expected.toString('hex')}`);
    }
    const frame = await header.screenshot();
    await page.waitForTimeout(500);
    assert.ok(!frame.equals(await header.screenshot()), `Expected rotation in ${style}`);
  }
  await page.waitForFunction(() => getComputedStyle(document.body).backgroundColor === 'rgb(16, 45, 70)');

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

  // Sample several frames after startup to catch a wheel that starts and then freezes.
  let previous = await hero.screenshot();
  for (let i = 0; i < 6; i++) {
    await page.waitForTimeout(950);
    const current = await hero.screenshot();
    assert.ok(!previous.equals(current), `Hero stopped moving at sample ${i + 1}`);
    previous = current;
  }
  const footer = page.locator('footer [data-logo]');
  const firstFrame = await footer.screenshot();
  await page.waitForTimeout(500);
  assert.ok(!firstFrame.equals(await footer.screenshot()), 'Expected rotation in footer');

  await page.reload();
  assert.ok(await page.locator('[value=cyanotype]').isChecked());
  assert.deepEqual(await icons(), cyanotype);
  await page.locator('.nav [data-theme-choice=light]:visible').click();
  await page.waitForFunction(() => getComputedStyle(document.body).backgroundColor === 'rgb(244, 246, 239)');
  await selectStyle('fairground');
  assert.deepEqual(await icons(), original);
  assert.equal(await page.locator('[data-logo]:visible').count(), 2);
  await page.waitForFunction(() => getComputedStyle(document.body).backgroundColor === 'rgb(255, 255, 255)');

  await page.goto(new URL('/?style=cyanotype', base).href);
  assert.ok(await page.locator('[value=cyanotype]').isChecked());
  assert.deepEqual(await icons(), cyanotype);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const still = await hero.screenshot();
  await page.waitForTimeout(500);
  assert.ok(still.equals(await hero.screenshot()), 'Reduce Motion should stop the wheel');
}

for (const engine of [chromium, webkit]) {
  console.log(`Testing design picker in ${engine.name()}`);
  const browser = await engine.launch({ headless: true });
  try {
    await checkPicker(browser);
  } finally {
    await browser.close();
  }
}
