import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './__checks__',
  testMatch: '*.spec.ts',
  timeout: 30000,
  use: {
    baseURL: 'http://localhost:8080',
    viewport: { width: 1280, height: 720 },
  },
})
