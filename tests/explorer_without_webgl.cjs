const assert = require('node:assert/strict');
const {chromium} = require('playwright');

async function main() {
  const browser = await chromium.launch({args:['--disable-webgl']});
  try {
    for (const viewport of [{width:1440,height:900},{width:390,height:844}]) {
      const page = await browser.newPage({viewport});
      await page.goto('http://127.0.0.1:8182/globe/?lang=ru');
      await page.getByText('Карта недоступна. Записи доступны через поиск.').waitFor();
      await page.goto('http://127.0.0.1:8182/globe/?lang=ru&item=catalog:wikidata:Q83125&start=1894&end=1894');
      if (viewport.width < 640) await page.locator('#open-details').click();
      await page.locator('#selection-title').waitFor();
      assert(await page.locator('#view-map').isDisabled());
      assert(await page.locator('#focus-selection').isHidden());
      await page.locator('#sources-disclosure > summary').click();
      const citation = page.locator('#historical-citations a').first();
      assert(await citation.isVisible());
      assert.match(await citation.getAttribute('href'),/^https?:/);
      const search = page.locator('#record-search');
      const selected = page.url();
      await search.fill('Q83125');
      await search.press('Enter');
      assert.equal(await page.evaluate(() => document.activeElement.id),'record-select');
      await page.keyboard.press('Escape');
      assert.equal(await page.evaluate(() => document.activeElement.id),'record-search');
      await search.fill('no matching title or QID');
      await search.press('Enter');
      assert(await page.locator('#record-select').isDisabled());
      if (viewport.width < 640) await search.press('Escape'); // dismiss the compact panel
      await search.press('Escape');
      assert.equal(await search.inputValue(),'');
      assert(await page.locator('#record-select').isEnabled());
      assert.equal(await page.evaluate(() => document.activeElement.id),'record-search');
      assert.equal(page.url(),selected);
      assert(await page.locator('#selection-title').isVisible());
      await page.locator('#close-details').click();
      if (viewport.width < 640) await page.locator('#mobile-records').click();
      await search.fill('Q83125');
      await page.locator('#record-select').selectOption('catalog:wikidata:Q83125');
      if (viewport.width < 640) await page.locator('#open-details').click();
      await page.locator('#selection-title').waitFor();
      assert(await page.locator('#fatal-error').isHidden());
      const link = page.url();
      const data = '**/unified-bundle.json*';
      await page.route(data, route => route.fulfill({status:503,body:'Synthetic local failure'}));
      await page.reload();
      const retry = page.getByRole('button',{name:'Повторить загрузку'});
      await retry.waitFor();
      assert.equal(page.url(),link);
      assert(await page.locator('#startup-status').isHidden());
      assert(await page.locator('#startup-diagnostic').isHidden());
      assert.match(await page.locator('#startup-diagnostic').textContent(),/HTTP 503/);
      assert.equal(await page.evaluate(() => document.activeElement.id),'startup-retry');
      await page.unroute(data);
      await retry.press('Enter');
      await page.locator('html[data-artemis-boot="ready"]').waitFor();
      assert.equal(new URL(page.url()).searchParams.get('item'),'catalog:wikidata:Q83125');
      assert.equal(await page.locator('html').getAttribute('lang'),'ru');
      assert(await page.locator('#fatal-error').isHidden());
      await page.close();
    }
  } finally { await browser.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
