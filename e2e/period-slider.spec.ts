import { openPeriodSelector } from './open-period-selector'
import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { useLocalBasemap } from './local-basemap'
import registry from '../data/periods.json' with { type: 'json' }

for (const locale of ['es', 'en'] as const) {
  test(`snaps by keyboard and announces the year and coverage in ${locale}`, async ({ page }) => {
    await useLocalBasemap(page)
    await page.goto(`?lang=${locale}`)
    await openPeriodSelector(page)
    const slider = page.getByRole('slider', { name: locale === 'en' ? 'Historical period' : 'Periodo histórico' })
    await expect(slider).toHaveValue('1')
    const canvas = page.locator('.maplibregl-canvas')
    await expect(canvas).toBeAttached()
    const originalCanvas = await canvas.elementHandle()
    const last = registry.periods.length - 1
    for (const [key, index] of [['Home', 0], ['ArrowRight', 1], ['ArrowUp', 2], ['End', last], ['ArrowLeft', last - 1], ['ArrowDown', last - 2]] as const) {
      await slider.press(key)
      const period = registry.periods[index]
      await expect(slider).toBeFocused()
      await expect(slider).toHaveValue(String(index))
      await expect(slider).toHaveAttribute('aria-valuetext',
        `${locale === 'en' ? 'Circa' : 'Hacia'} ${period.representative_year}. ${period.coverage[locale]}`)
      await expect(page.getByText(period.coverage[locale], { exact: true })).toBeVisible()
      await expect(page.getByRole('button', { name: period.short_label[locale], exact: true })).toHaveAttribute('aria-pressed', 'true')
    }
    expect(await canvas.evaluate((current, original) => current === original, originalCanvas)).toBe(true)
    await expect(page.locator('.map-status')).toHaveCount(0)
    const audit = await new AxeBuilder({ page }).analyze()
    expect(audit.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([])
  })
}

test.describe('touch selection', () => {
  test.use({ hasTouch: true, viewport: { width: 360, height: 780 } })

  test('selects by year label and track and snaps the thumb after dragging', async ({ page, browserName }) => {
    await page.goto('?lang=en')
    const toggle = page.getByRole('button', { name: /^Historical period,/ })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await expect(page.getByRole('slider')).toHaveCount(0)
    await openPeriodSelector(page)
    const slider = page.getByRole('slider', { name: 'Historical period' })
    await page.getByRole('button', { name: 'c. 1800', exact: true }).tap()
    await expect(slider).toHaveValue('3')
    await toggle.tap()
    await expect(toggle).toHaveAccessibleName('Historical period, c. 1800')
    await expect(slider).toHaveCount(0)
    await toggle.tap()
    await expect(slider).toHaveValue('3')
    const rect = await slider.boundingBox()
    if (!rect) throw new Error('The year slider has no touch target.')
    const x = rect.x + 8
    const y = rect.y + rect.height / 2
    await page.touchscreen.tap(x, y)
    await expect(slider).toHaveValue('0')
    if (browserName === 'chromium') {
      const session = await page.context().newCDPSession(page)
      await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] })
      for (const fraction of [0.2, 0.4, 0.6, 0.8]) {
        await session.send('Input.dispatchTouchEvent', {
          type: 'touchMove', touchPoints: [{ x: x + fraction * (rect.width - 16), y }],
        })
      }
      await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
      const draggedIndex = String(Math.round(0.8 * (registry.periods.length - 1)))
      await expect(slider).toHaveValue(draggedIndex)
      await page.goBack()
      await expect(slider).toHaveValue('0')
      await page.goForward()
      await expect(slider).toHaveValue(draggedIndex)
    }
  })
})
