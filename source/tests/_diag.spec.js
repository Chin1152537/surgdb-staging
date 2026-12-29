import { test } from '@playwright/test'
test('diag viewport', async ({ page }, info) => {
  test.skip(!info.project.name.endsWith('iphone'))
  await page.goto('/')
  const d = await page.evaluate(() => ({ w: innerWidth, h: innerHeight, dw: document.documentElement.clientWidth, md: matchMedia('(min-width: 768px)').matches, dpr: devicePixelRatio, ua: navigator.userAgent.slice(0, 90),
    aside: (() => { const a = document.querySelector('aside'); return a ? getComputedStyle(a).display : 'none-in-dom' })() }))
  throw new Error(`DIAG ${info.project.name} ${JSON.stringify(d)}`)
})
