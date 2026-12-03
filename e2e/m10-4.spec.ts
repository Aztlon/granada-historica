import { openPeriodSelector } from './open-period-selector'
import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe.configure({ mode: 'serial' })
test.setTimeout(45_000)

test('offers an accessible discrete period selector with durable URLs', async ({ page, browserName }) => {
  await page.goto('?period=c1492&lang=en')

  await openPeriodSelector(page)
  const slider = page.getByRole('slider', { name: 'Historical period' })
  await expect(slider).toBeVisible()
  await expect(page.getByText('Internal review · not for publication')).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,nofollow')

  if (browserName !== 'webkit') {
    await slider.press('ArrowRight')
    await expect(slider).toHaveValue('2')
    await expect(page).toHaveURL(/period=c1550/)
    await expect(slider).toHaveAttribute('aria-valuetext', /^Circa 1550\./)
  }

  if (browserName !== 'webkit') {
    const selectorBox = await page.locator('.period-selector').boundingBox()
    const viewport = page.viewportSize()
    expect(selectorBox).not.toBeNull()
    expect(viewport).not.toBeNull()
    expect(selectorBox!.x).toBeGreaterThanOrEqual(0)
    expect(selectorBox!.x + selectorBox!.width).toBeLessThanOrEqual(viewport!.width)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    const results = await new AxeBuilder({ page })
      .include('.period-selector')
      .analyze()
    expect(seriousViolations(results.violations)).toEqual([])
  }
})

test('shows unfinished state, sources and cartographic ambiguity without a finished footprint', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Detailed internal-data interactions run in Chromium; WebKit retains the mobile shell smoke test.')
  await page.goto('?period=c1550&feature=royal.palace-charles-v&lang=en')

  await expect(page.getByRole('heading', { name: 'Palace of Charles V' }))
    .toBeVisible({ timeout: browserName === 'webkit' ? 30_000 : 5_000 })
  await expect(page.getByText('Newly built')).toBeVisible()
  await expect(page.getByText('Under construction', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Sources' })).toBeVisible()
  await expect(page.getByText(/use of the completed footprint is rejected/i)).toBeVisible()
  await expect(page.getByText(/without erasing continuity of the Nasrid enclosure/i)).toBeVisible()
  await expect(page.getByText(/6 of 6 sign-offs pending/i)).toBeVisible()

  if (browserName !== 'webkit') {
    const results = await new AxeBuilder({ page }).include('.feature-drawer').analyze()
    expect(seriousViolations(results.violations)).toEqual([])
  }
})

test('never turns a review-slice omission into historical absence', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Detailed internal-data interactions run in Chromium; WebKit retains the mobile shell smoke test.')
  await page.goto('?period=c1492&feature=gate.mawrur&lang=en')
  await expect(page.getByRole('heading', { name: 'Puerta del Mauror' })).toBeVisible()

  if (browserName === 'webkit') {
    await page.goto('?period=c1550&feature=gate.mawrur&lang=en')
  } else {
    await page.getByRole('combobox', { name: 'Period for this place' }).selectOption('c1550')
  }
  await expect(page.getByText('Not represented in this review slice'))
    .toBeVisible({ timeout: browserName === 'webkit' ? 30_000 : 5_000 })
  await expect(page.getByText(/must not be interpreted as historically absent/)).toBeVisible()
  await expect(page.getByText('You are still viewing c. 1550.')).toBeVisible()
  await expect(page).toHaveURL(/period=c1550/)
  await expect(page).toHaveURL(/feature=gate.mawrur/)
})

test('uses the internal review point when the Madraza also has a public marker', async ({ page }) => {
  await page.goto('?period=c1550&lang=en')
  const search = page.locator('.search-shell input')
  if (!await search.isVisible()) await page.locator('.mobile-search-button').click()
  await search.fill('Chapter House')
  await page.getByRole('option', { name: /Chapter House \(former Yusufiyya Madrasa\)/ }).click()
  await expect(page.getByRole('heading', { name: 'Chapter House (former Yusufiyya Madrasa)' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Relationships around 1550' })).toBeVisible()
})

test('shows an added M10.5 entity with relationship and phase limits', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Detailed internal-data interactions run in Chromium; WebKit retains the mobile shell smoke test.')
  await page.goto('?period=c1550&feature=civic.real-chancilleria&lang=en')

  await expect(page.getByText(/M10.5 candidate · 39 research features/))
    .toBeVisible({ timeout: browserName === 'webkit' ? 30_000 : 5_000 })
  await expect(page.getByRole('heading', { name: 'Royal Chancery' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Relationships around 1550' })).toBeVisible()
  await expect(page.getByText(/square formed a new civic frontage/i)).toBeVisible()
  await expect(page.getByText(/exclude the façade of 1587/i)).toBeVisible()
})

function seriousViolations(violations: {
  impact?: string | null
  id: string
  nodes: unknown[]
}[]) {
  return violations
    .filter(({ impact }) => impact === 'serious' || impact === 'critical')
    .map(({ id, impact, nodes }) => ({ id, impact, nodes: nodes.length }))
}
