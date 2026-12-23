/* Browser regression checks, no external application changes.
   npm install --prefix /tmp/apple-design-craft-qa playwright@1.66.1
   /tmp/apple-design-craft-qa/node_modules/.bin/playwright install chromium --only-shell
   NODE_PATH=/tmp/apple-design-craft-qa/node_modules node tests/kit.browser.cjs
   Optional: KIT_FILE=/absolute/path/kit.html KIT_ARTIFACTS=/tmp/kit-artifacts
*/
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const kit = pathToFileURL(process.env.KIT_FILE || path.resolve(__dirname, '../skills/apple-design-craft/assets/kit.html')).href;
const artifacts = process.env.KIT_ARTIFACTS;
let checks = 0;
const check = (value, message) => { assert.ok(value, message); checks++; };
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(kit);
    const first = page.locator('#rows .open').first();
    await first.focus(); await page.keyboard.press('Enter');
    check(await first.evaluate(el => el === document.activeElement), 'Keyboard row selection preserves the row button focus');
    check(await page.locator('#i-title').textContent() === 'Brompton C Line', 'Selected row populates the inspector');
    await page.locator('#inspector [name=notify]').uncheck();
    await page.locator('#rows .open').nth(1).click(); await first.click();
    check(!(await page.locator('#inspector [name=notify]').isChecked()), 'Notification preference belongs to its repair');
    await page.locator('#inspector [name=bike]').fill('');
    check(await page.locator('#detail-bike-error').isVisible(), 'Empty edit is explained without saving an unnamed repair');
    check(await first.textContent() === 'Brompton C Line', 'Invalid empty name preserves saved repair name');
    await page.locator('#inspector [name=who]').fill('Changed while name invalid');
    check(await page.locator('#saved').textContent() === 'Name not saved', 'Saving another field does not conceal invalid unsaved name');
    await page.locator('#inspector [name=bike]').fill('Brompton C Line');
    await page.locator('#more').click(); await page.keyboard.press('Escape');
    check(await page.locator('#more').evaluate(el => el === document.activeElement), 'Escape returns popover focus to its trigger');
    check(await page.locator('.sidebar [aria-disabled=true]').count() === 3, 'Unimplemented demo sections are explicitly unavailable');
    await page.locator('#close').click();
    await first.focus(); await page.keyboard.press('Enter');
    check(await first.evaluate(el => el === document.activeElement), 'Opening a closed desktop inspector preserves row focus');
    await page.locator('#close').click();
    await page.locator('.toolbar [data-search]').fill('Brompton');
    await page.setViewportSize({ width: 390, height: 844 });
    check(await page.locator('.page [data-search]').inputValue() === 'Brompton', 'Search query follows responsive search field');
    await page.locator('.page [data-search]').fill('Trek');
    check(await page.locator('#rows tr').count() === 1, 'Responsive search is not concatenated with hidden field');
    await page.locator('#rows .open').click();
    check(await page.locator('#inspector').evaluate(el => el.matches(':modal')), 'Phone inspector uses a native modal dialog');
    await page.locator('#new').evaluate(el => el.focus());
    check(await page.evaluate(() => document.activeElement.closest('#inspector') !== null), 'Background actions cannot receive focus through modal inspector');
    // Native dialogs may let Tab reach browser chrome (reported as body), never background app controls.
    for (let i = 0; i < 12; i++) { await page.keyboard.press('Tab'); check(await page.evaluate(() => document.activeElement === document.body || document.activeElement.closest('#inspector') !== null), 'Tab never reaches background application controls'); }
    await page.keyboard.press('Escape');
    check(!(await page.locator('#inspector').isVisible()), 'Escape closes phone inspector');
    check(await page.locator('#rows .open').evaluate(el => el === document.activeElement), 'Escape restores row focus');
    await page.locator('.page [data-search]').fill('');
    await page.locator('#new').click(); await page.locator('#sheet button[aria-label=Add]').click();
    check(await page.locator('#form [name=bike]').getAttribute('aria-invalid') === 'true', 'Empty submission exposes invalid field');
    check(await page.locator('#bike-error').isVisible(), 'Empty submission exposes error message');
    await page.locator('#sheet button[aria-label=Cancel]').click(); await page.locator('#new').click();
    check(await page.locator('#form [name=bike]').getAttribute('aria-invalid') === 'false', 'Reopening clears stale invalid state');
    await page.locator('#form [name=bike]').fill('New demo bike'); await page.locator('#sheet button[aria-label=Add]').click();
    check(await page.locator('#rows tr').count() === 6, 'New repair is created');
    await page.locator('#rows .open').first().click(); await page.locator('#delete').click();
    await page.locator('#confirm').click();
    check(await page.locator('#rows tr').count() === 5, 'Confirmed deletion removes repair');
    // Later operations must survive undoing an earlier deletion.
    await page.locator('#rows .open').first().click();
    await page.locator('#inspector [name=who]').fill('Edited after deletion');
    await page.locator('#close').click(); await page.locator('#new').click();
    await page.locator('#form [name=bike]').fill('Added after deletion'); await page.locator('#sheet button[aria-label=Add]').click();
    await page.locator('#undo').click();
    check(await page.locator('#rows tr').count() === 7, 'Undo restores only deleted repair, retaining later addition');
    check(await page.locator('#rows').textContent().then(t => t.includes('Edited after deletion') && t.includes('Added after deletion')), 'Undo preserves later edits and additions');
    check(await page.locator('#rows .open').filter({ hasText: 'New demo bike' }).evaluate(el => el === document.activeElement), 'Undo restores focus to restored repair');
    for (const colorScheme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme });
      for (const width of [320, 390, 760, 761, 900, 1100, 1101, 1280]) {
        await page.setViewportSize({ width, height: 900 }); await page.reload();
        check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `No document overflow at ${width}px ${colorScheme}`);
        check(await page.locator('.main').evaluate(el => el.scrollWidth <= el.clientWidth), `No hidden main overflow at ${width}px ${colorScheme}`);
        if (width > 760 && width <= 1100) {
          await page.locator('#rows .open').first().click();
          check(await page.locator('#inspector').evaluate(el => el.matches(':modal')), `Intermediate ${width}px inspector is modal rather than squeezing table`);
          await page.keyboard.press('Escape');
        }
        if (artifacts && [390, 900, 1280].includes(width)) {
          fs.mkdirSync(artifacts, { recursive: true }); await page.screenshot({ path: path.join(artifacts, `kit-${width}-${colorScheme}.png`), fullPage: true });
        }
      }
    }
    await page.setViewportSize({ width: 390, height: 844 }); await page.reload();
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Phone layout has no document overflow at 200% text');
    check(await page.locator('.main').evaluate(el => el.scrollWidth <= el.clientWidth), 'Phone content has no hidden overflow at 200% text');
    await page.setViewportSize({ width: 1280, height: 900 }); await page.reload();
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Desktop layout has no document overflow at 200% text');
    check(await page.locator('.main').evaluate(el => el.scrollWidth <= el.clientWidth), 'Desktop content has no hidden overflow at 200% text');
    await page.emulateMedia({ reducedMotion: 'no-preference' }); await page.reload();
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Entrance animation does not create horizontal document overflow');
    check(errors.length === 0, `No browser runtime errors: ${errors.join('; ')}`);
    console.log(`PASS ${checks} browser assertions (Chromium ${browser.version()})`);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
