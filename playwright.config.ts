import { tr } from '@faker-js/faker'
import { defineConfig, devices } from '@playwright/test'
import fs from 'fs/promises'
import path from 'path'

export default defineConfig({
  //testDir: './QuestionType',
  snapshotPathTemplate:
    '{testDir}/{testFileDir}/{testFileName}-snapshots/{arg}{ext}',
  testDir: './src',
  timeout: 60 * 1000,
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  globalSetup: './src/session/global-setup.ts',
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['json', { outputFile: 'playwright-report.json' }],
    [
      'monocart-reporter',
      {
        name: 'PharmacyPro Test Report',
        outputFile: './test-results/report.html',
        onEnd: async (reportData, helper) => {
          const keysToExtract = [
            'tests',
            'passed',
            'failed',
            'flaky',
            'skipped'
          ]
          const obj = JSON.parse(
            await fs.readFile(path.resolve(reportData.jsonPath), 'utf8')
          )

          const filteredJson = Object.fromEntries(
            Object.entries(obj['summary']).filter(([key]) =>
              keysToExtract.includes(key)
            )
          )
        }
      }
    ]
  ],
  use: {
    headless: true,
    video: 'retain-on-failure',
    launchOptions: {
      args: ['--window-position=0,0']
    },
    trace: 'retain-on-failure'
  },
  projects: [
    {
      name: 'Google Chrome',
      testMatch: [/.*\.spec\.ts/],
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        viewport: { width: 1324, height: 620 }
      }
    }
  ]
})
