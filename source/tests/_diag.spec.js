import { test, expect } from '@playwright/test'
const PASS = 'CI-test passphrase 2026'
const DBN = process.env.STAGING === '1' ? 'surgical-db-staging' : 'surgical-db'
async function signUp(page, start /* 'demo' | 'empty' */) {
  await page.goto('/')
  await page.getByRole('button', { name: /สมัครใช้งานใหม่/ }).click()
  await page.getByPlaceholder(/^เช่น นพ\./).fill('CI Tester')
  await page.getByRole('button', { name: 'ถัดไป', exact: true }).click()
  const pw = page.locator('input[type=password]')
  await pw.nth(0).fill(PASS); await pw.nth(1).fill(PASS)
  await page.getByRole('button', { name: /เข้ารหัสและสร้าง Recovery key/ }).click()
  const rk = (await page.locator('.print-kit .font-mono').first().innerText({ timeout: 30_000 })).trim()
  await page.getByPlaceholder('••••').fill(rk.slice(-4))
  await page.getByRole('button', { name: /บันทึกเก็บไว้แล้ว/ }).click()
  await page.getByRole('button', { name: start === 'demo' ? /ลองด้วยข้อมูลตัวอย่างก่อน/ : /เริ่มจากศูนย์/ }).click()
  await expect(page.locator('main')).toBeVisible()
}


test('diag overflow with reconnect banner', async ({ page }, info) => {
  test.skip(!info.project.name.endsWith('iphone'))
  await signUp(page, 'empty')
  const m0 = await page.evaluate(() => ({ w: innerWidth, sw: document.documentElement.scrollWidth }))
  await page.evaluate(DBN => new Promise(res => { const r = indexedDB.open(DBN, 1); r.onsuccess = () => { const st = r.result.transaction('kv', 'readwrite').objectStore('kv'), g = st.get('device'); g.onsuccess = () => { const d = g.result; d.gdrive = { ...(d.gdrive || {}), enabled: true, email: 'ci@example.com' }; st.put(d, 'device').onsuccess = res } } }), DBN)
  await page.reload()
  const pw = page.getByPlaceholder('รหัสผ่าน', { exact: true }); await pw.fill(PASS); await pw.press('Enter')
  await page.getByRole('alert').waitFor()
  await page.waitForTimeout(500)
  const d = await page.evaluate(() => { const W = 390, out = []
    for (const el of document.querySelectorAll('body *')) { const r = el.getBoundingClientRect(); if (r.right > W + 1 && r.width > 0) out.push({ t: el.tagName, c: (el.className?.baseVal ?? el.className ?? '').toString().slice(0, 70), x: Math.round(r.left), w: Math.round(r.width), s: (el.textContent || '').trim().slice(0, 40) }) }
    out.sort((a, b) => b.w - a.w)
    return { w: innerWidth, sw: document.documentElement.scrollWidth, aside: getComputedStyle(document.querySelector('aside')).display, wide: out.slice(0, 6) } })
  throw new Error('DIAG ' + info.project.name + ' before=' + JSON.stringify(m0) + ' after=' + JSON.stringify(d))
})
