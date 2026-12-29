// Run with Node and Playwright. Uses an isolated browser and local files.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { pathToFileURL, fileURLToPath } = require('node:url')
const { existsSync } = require('node:fs')
const path = require('node:path')

async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: 'reduce' })
  page.setDefaultTimeout(3500)
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  const pages = ['index.html', 'language.html', 'review.html', 'finora.html', 'orbitline.html', 'maxbank.html',
    'bakersbites.html', 'finora/index.html', 'orbitline/index.html', 'maxbank/index.html',
    'bakersbites/index.html', 'review/index.html','loom/index.html']
  for (const file of pages) {
    await page.goto(pathToFileURL(path.join(__dirname,file)).href)
    const links = await page.locator('a[href]').evaluateAll(nodes => nodes.map(a => a.href))
    for (const link of links) {
      if (link.startsWith('file:')) assert.ok(existsSync(fileURLToPath(link)), link)
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    if (overflow > 1) errors.push(file + ' overflows by ' + overflow)
    if (file === 'index.html') {
      await page.locator('a[href="#contributions"]').click()
      const merged = page.locator('#contributions .merged')
      assert.equal(await merged.locator('.merge-label').count(), 3)
      assert.deepEqual(await merged.locator('a').evaluateAll(nodes => nodes.map(a => a.href)), [
        new URL('language.html', page.url()).href,
        'https://github.com/Sharif899/voicehelpdesk/pull/2',
        'https://github.com/nenuadrian/smollerGraph/pull/33',
        'https://github.com/sruja-ai/sruja/pull/1226'
      ])
    }
    if (file === 'language.html') {
      assert.equal(await page.locator('details').count(), 3)
      await page.locator('summary').first().press('Enter')
      assert.ok(await page.locator('details p').first().isVisible())
      assert.equal(await page.locator('[lang="yo"]').count(), 6)
      assert.equal(await page.locator('[lang="pcm"]').count(), 3)
    }
    if (file === 'finora/index.html') {
      await page.locator('a[data-view="Invoices"]').click()
      await page.locator('table').waitFor()
    }
    if (file === 'orbitline/index.html') {
      await page.locator('.plus button').click()
      await page.locator('#area').selectOption('Lekki')
      await page.locator('#area').evaluate(el => el.form.requestSubmit())
      await page.getByText('Demo coverage available in Lekki.').waitFor()
    }
    if (file === 'maxbank/index.html') {
      await page.getByRole('button', { name: 'Read more about High Interest Rates' }).click()
      await page.locator('dialog[open]').waitFor()
      await page.keyboard.press('Escape')
    }
    if (file === 'bakersbites/index.html') {
      await page.getByRole('button', { name: 'Drinks', exact:true }).click()
      const count = await page.locator('.ItemList:visible').count()
      assert.ok(count > 0 && count < 15)
      assert.equal(await page.locator('.ItemList:visible:not([data-kind="Drinks"])').count(),0)
      assert.ok((await page.locator('#menu-count').innerText()).includes(String(count)))
      await page.getByRole('button', { name: 'All', exact:true }).click()
      assert.equal(await page.locator('.ItemList:visible').count(),15)
      if (await page.locator('.menu-toggle').isVisible()) await page.locator('.menu-toggle').click()
      await page.locator('a[data-book]').click()
      await page.locator('dialog[open]').waitFor()
      await page.keyboard.press('Escape')
    }
    if (file === 'review/index.html') {
      await page.locator('.A .qty select').selectOption('2')
      await page.locator('.B .step button').last().click()
      assert.equal(await page.locator('.A label select').evaluate(el => [...el.options].some(o => o.text.includes('20:00') && o.disabled)),true)
      assert.ok(await page.locator('.B input[value="20:00"]').isDisabled())
      for (const time of ['18:00','16:00']) {
        await page.locator('.A label select').selectOption(time)
        await page.locator('.B .times label').filter({hasText:time}).click()
        for (const key of ['A','B']) {
          const box = page.locator('article.'+key)
          assert.equal(await box.locator('.sum span').textContent(),time+' · 2 tickets')
          assert.equal(await box.locator('.sum strong').textContent(),'₦9,000')
          await box.locator('.primary').click()
          assert.ok(await box.locator('.done').isVisible())
          await box.locator('.primary').click()
          assert.ok(await box.locator('.choices :focus').count())
        }
      }
    }
  }
  await page.close()
  assert.deepEqual(errors,[])
  console.log(width + 'px passed: 13 pages and 5 demo flows')
}
async function main() {
  const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || undefined})
  try {
    for (const width of [390,1280]) await check(browser,width)
  } finally { await browser.close() }
}
main().catch(e => {console.error(e);process.exitCode=1})
