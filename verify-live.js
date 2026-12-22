import { chromium } from 'playwright-core'
import { mkdir, writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

const url = new URL(process.argv[2]).origin
const browser = await chromium.launch(process.env.LAB_BROWSER
  ? { executablePath: process.env.LAB_BROWSER }
  : { channel: 'msedge' }).catch(() => chromium.launch({ channel: 'chrome' }))
try {
  const p = await browser.newPage({ viewport: { width: 1050, height: 850 } })
  p.setDefaultTimeout(15000)
  const dir = 'evidence/' + Date.now()
  await mkdir(dir, { recursive: true })
  const shot = async name => {
    await p.mouse.move(0,0)
    await p.screenshot({ path: dir + '/' + name + '.png', fullPage: true })
  }
  for (const route of ['/checkout', '/cart']) {
    await p.goto(url + route)
    await p.waitForURL(url + '/login')
    await p.getByText('Log in to continue to ' + route + '.').waitFor()
  }
  await shot('1-login')
  await p.getByRole('link', {name:'Products'}).click()
  await p.getByText('Wireless Mouse').waitFor()
  assert.equal(await p.locator('tbody tr').count(), 6)
  await shot('2-products')
  const add = p.getByText('Add to Cart').first()
  await add.click()
  await add.click()
  await p.getByText('Cart (2)').click()
  await p.getByLabel('Email').fill('student@example.com')
  await p.getByLabel('Password').fill('Lab123')
  await p.locator('form button').click()
  await p.waitForURL(url + '/cart')
  await p.getByText('Total Rs. 3600').waitFor()
  await shot('3-cart')
  await p.getByText('Go to checkout').click()
  await p.getByText('Place Order (Mock Payment)').waitFor()
  await shot('4-checkout')
  await p.getByText('Place Order (Mock Payment)').click()
  await p.getByText(/Order confirmed/).waitFor()
  await p.getByText('Cart (0)').waitFor()
  await shot('5-confirmed')
  await writeFile(dir + '/result.txt', url + '\nPassed: routes, products, cart and mock checkout.')
  console.log('Passed:', url, 'Screenshots:', dir)
} finally {
  await browser.close()
}
