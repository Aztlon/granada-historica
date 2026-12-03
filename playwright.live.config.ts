import { defineConfig } from '@playwright/test'
import local from './playwright.config'

export default defineConfig({
  ...local,
  use: { ...local.use, baseURL: 'https://aztlon.github.io/granada-historica/' },
  metadata: { liveAtlas: true },
  grep: /@release\b/,
  workers: 1,
})
