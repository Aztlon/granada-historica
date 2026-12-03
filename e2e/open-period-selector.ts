import type { Page } from '@playwright/test'

export async function openPeriodSelector(page: Page) {
  if ((page.viewportSize()?.width ?? Infinity) <= 720) {
    await page.getByRole('button', { name: /^(Historical period|Periodo histórico),/, expanded: false }).click()
  }
}
