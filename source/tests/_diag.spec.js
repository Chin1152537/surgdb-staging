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
  const m0 = await page.evaluate(() => (() => { const a = document.querySelectorAll('aside'); const ss = [...document.styleSheets].map(x => { try { return x.cssRules.length } catch (e) { return 'ERR ' + e.name } })
    return { asides: a.length, aCls: a[0] ? a[0].className.slice(0, 60) : null, aDisp: a[0] ? getComputedStyle(a[0]).display : null, sheets: ss, styleTags: document.querySelectorAll('style').length,
      styleLen: [...document.querySelectorAll('style')].map(x => x.textContent.length), hid: (() => { const d = document.createElement('div'); d.className = 'hidden'; document.body.appendChild(d); const v = getComputedStyle(d).display; d.remove(); return v })(),
      html: document.documentElement.className.slice(0, 80), font: getComputedStyle(document.body).fontFamily.slice(0, 60) } })())
  await page.evaluate(DBN => new Promise(res => { const r = indexedDB.open(DBN, 1); r.onsuccess = () => { const st = r.result.transaction('kv', 'readwrite').objectStore('kv'), g = st.get('device'); g.onsuccess = () => { const d = g.result; d.gdrive = { ...(d.gdrive || {}), enabled: true, email: 'ci@example.com' }; st.put(d, 'device').onsuccess = res } } }), DBN)
  await page.reload()
  const pw = page.getByPlaceholder('รหัสผ่าน', { exact: true }); await pw.fill(PASS); await pw.press('Enter')
  await page.getByRole('alert').waitFor()
  await page.waitForTimeout(500)
  const d = await page.evaluate(() => (() => { const a = document.querySelectorAll('aside'); const ss = [...document.styleSheets].map(x => { try { return x.cssRules.length } catch (e) { return 'ERR ' + e.name } })
    return { asides: a.length, aCls: a[0] ? a[0].className.slice(0, 60) : null, aDisp: a[0] ? getComputedStyle(a[0]).display : null, sheets: ss, styleTags: document.querySelectorAll('style').length,
      styleLen: [...document.querySelectorAll('style')].map(x => x.textContent.length), hid: (() => { const d = document.createElement('div'); d.className = 'hidden'; document.body.appendChild(d); const v = getComputedStyle(d).display; d.remove(); return v })(),
      html: document.documentElement.className.slice(0, 80), font: getComputedStyle(document.body).fontFamily.slice(0, 60) } })())
  throw new Error('DIAG ' + info.project.name + ' before=' + JSON.stringify(m0) + ' after=' + JSON.stringify(d))
})
