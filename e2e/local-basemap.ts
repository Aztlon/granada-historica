import { test, type Page } from '@playwright/test'

// Keep the real atlas layers and map interactions, with no external tile requests.
export async function useLocalBasemap(page: Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  if (test.info().config.metadata.liveAtlas) return
  await page.route('https://tiles.openfreemap.org/styles/liberty', route => route.fulfill({
    json: { version: 8, sources: {}, layers: [{ id: 'paper', type: 'background' }],
      glyphs: 'https://tiles.openfreemap.org/test/{fontstack}/{range}.pbf' },
  }))
  await page.route('https://tiles.openfreemap.org/test/**', route => route.fulfill({ body: Buffer.alloc(0) }))
}
