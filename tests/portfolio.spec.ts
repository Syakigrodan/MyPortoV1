import { expect, test } from '@playwright/test'

test('homepage renders Syakirana identity with valid assets and no console/network errors', async ({ page }) => {
  const consoleErrors: string[] = []
  const badResponses: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })
  page.on('pageerror', (err) => consoleErrors.push(err.message))
  page.on('response', (res) => {
    if (res.status() >= 400) badResponses.push(`${res.status()} ${res.url()}`)
  })

  await page.goto('/')
  await page.getByRole('heading', { name: /FULL-STACK/i }).waitFor()
  await expect(page.getByText('Syakirana Aurieli Pasa').first()).toBeVisible()
  await expect(page.getByText('TanyaMateri').first()).toBeVisible()
  await expect(page.getByText('SiagaKU').first()).toBeVisible()

  // Scroll through the entire page to trigger lazy-loaded screenshots.
  const height = await page.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < height; y += 600) {
    await page.evaluate((pos) => window.scrollTo(0, pos), y)
    await page.waitForTimeout(60)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForFunction(
    () =>
      Array.from(document.images)
        .filter((img) => img.loading !== 'lazy')
        .every((img) => img.complete && img.naturalWidth > 0),
    undefined,
    { timeout: 20_000 },
  )

  // Lazy images in the horizontally pinned showcase may stay pending until scrolled into view;
  // assert no completed-but-broken image and verify every local screenshot asset responds 200.
  const broken = await page.locator('img').evaluateAll((imgs) =>
    imgs
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.getAttribute('src')),
  )
  expect(broken).toEqual([])
  for (const src of [
    '/portrait.jpg',
    '/screenshots/TanyaMateri-landing-desktop.png',
    '/screenshots/TanyaMateri-dashboard-desktop.png',
    '/screenshots/TanyaMateri-workspace-ringkasan.png',
    '/screenshots/TanyaMateri-workspace-kuis.png',
    '/screenshots/TanyaMateri-workspace-flashcard.png',
    '/screenshots/TanyaMateri-workspace-tutor.png',
    '/screenshots/TanyaMateri-profile-desktop.png',
    '/screenshots/coffeshop-landing-page.png',
    '/screenshots/coffeshop-admin-dashboard.png',
    '/screenshots/coffeshop-manager-dashboard.png',
    '/screenshots/coffeshop-cashier-pos.png',
    '/screenshots/coffeshop-login-page.png',
    '/screenshots/MatsiGerbangLogika-desktop-off.png',
    '/screenshots/MatsiGerbangLogika-desktop-on.png',
    '/screenshots/SiagaKU-landing.png',
    '/screenshots/SiagaKU-peta.png',
    '/screenshots/SiagaKU-wilayah.png',
  ]) {
    const res = await page.request.get(src)
    expect(res.status(), src).toBe(200)
    expect(res.headers()['content-type'], src).toMatch(/^image\//)
  }
  expect(consoleErrors).toEqual([])
  expect(badResponses).toEqual([])
})

test('logic gate simulator matches truth table for all 7 gates', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /GERBANG LOGIKA|LOGIC GATES/i }).click()
  await expect(page.locator('[data-testid="gate-output"]')).toBeVisible()

  const cases: [string, (a: boolean, b: boolean) => boolean][] = [
    ['AND', (a, b) => a && b],
    ['OR', (a, b) => a || b],
    ['NOT', (a) => !a],
    ['NAND', (a, b) => !(a && b)],
    ['NOR', (a, b) => !(a || b)],
    ['XOR', (a, b) => a !== b],
    ['XNOR', (a, b) => a === b],
  ]

  const toggleA = page.getByRole('button', { name: /Toggle input A|Ubah input A/i })
  const toggleB = page.getByRole('button', { name: /Toggle input B|Ubah input B/i })
  const output = page.locator('[data-testid="gate-output"]')

  for (const [gate, fn] of cases) {
    await page.locator(`[data-gate="${gate}"]`).click()
    for (const a of [false, true]) {
      for (const b of [false, true]) {
        if ((await toggleA.getAttribute('aria-pressed')) !== String(a)) await toggleA.click()
        if ((await toggleB.getAttribute('aria-pressed')) !== String(b)) await toggleB.click()
        await expect(output).toHaveText(fn(a, b) ? 'ON' : 'OFF')
      }
    }
  }
})

test('TanyaMateri flow mode, language toggle, and command palette work as expected', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /ALUR TANYAMATERI|TANYAMATERI FLOW/i }).click()
  await expect(page.getByText(/UNGGAH MATERI|UPLOAD MATERIALS/i).first()).toBeVisible()
  await expect(page.getByText(/GEMINI \+ GROQ FALLBACK/i).first()).toBeVisible()

  // Test language switch in TopBar
  await page.locator('[data-lang-switch] button', { hasText: 'en' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('button', { name: /ABOUT/i }).first()).toBeVisible()

  await page.locator('[data-lang-switch] button', { hasText: 'id' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'id')
  await expect(page.getByRole('button', { name: /TENTANG/i }).first()).toBeVisible()

  await page.keyboard.press('Control+k')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByText(/Buka CV & Resume|Open CV & Resume/i)).toBeVisible()
  await expect(dialog.getByText(/Buka Ringkasan Profil|Open Profile Summary/i)).toBeVisible()
  await expect(dialog.getByText(/Download Full-Stack Resume/i)).toHaveCount(0)
  await expect(dialog.getByText(/Copy Email/i)).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('CV modal shows resume, inline PDF viewer, download/new-tab actions, and back-to-top works', async ({ page }) => {
  await page.goto('/')
  const cv = await page.request.get('/CV_Syakirana.pdf')
  expect(cv.status()).toBe(200)
  expect(cv.headers()['content-type']).toMatch(/^application\/pdf/)

  const about = page.locator('#about')
  await expect(about.getByText(/CATATAN PRIBADI|PERSONAL NOTE/i)).toBeVisible()
  await expect(about.getByText('Sertifikasi', { exact: true })).toHaveCount(0)
  await expect(about.getByText('Certifications', { exact: true })).toHaveCount(0)
  await expect(about.getByText(/Sedang dipelajari|Currently learning/i)).toHaveCount(0)

  await page.getByRole('button', { name: /^Lihat CV$|^View CV$/i }).first().click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('heading', { name: /^PENGALAMAN$|^EXPERIENCE$/i })).toBeVisible()
  await expect(dialog.getByRole('heading', { name: /^PROYEK UNGGULAN$|^FLAGSHIP PROJECTS$/i })).toBeVisible()
  const download = dialog.getByRole('link', { name: /Unduh CV|Download CV/i })
  await expect(download).toHaveAttribute('download', 'CV_Syakirana.pdf')
  const newTab = dialog.getByRole('link', { name: /Buka Tab Baru|Open in New Tab/i })
  await expect(newTab).toHaveAttribute('target', '_blank')

  await dialog.getByRole('button', { name: /Resume PDF/i }).click()
  await expect(dialog.locator('iframe')).toHaveAttribute('src', '/CV_Syakirana.pdf')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()

  await expect(page.getByText('Dipakai', { exact: true })).toHaveCount(0)
  await expect(page.getByText('Dipelajari', { exact: true })).toHaveCount(0)

  await expect(page.getByTestId('back-to-top')).toHaveCount(0)
  await page.evaluate(() => window.scrollTo(0, 1800))
  await expect(page.getByTestId('back-to-top')).toBeVisible()
  await page.getByTestId('back-to-top').click()
  await page.waitForFunction(() => window.scrollY < 50, undefined, { timeout: 10_000 })
})
