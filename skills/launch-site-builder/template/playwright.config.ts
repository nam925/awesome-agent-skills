import { defineConfig, devices } from '@playwright/test';

// Runs against the test build (production code + window.__tkm hooks + test API helpers).
const PORT = 4174;
const gpu = ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'];

export default defineConfig({
  testDir: 'tests/e2e',
  outputDir: 'reports/test-results',
  snapshotPathTemplate: '{testDir}/__screenshots__/{projectName}/{testFilePath}/{arg}{ext}',
  fullyParallel: false,
  workers: 2,
  retries: 0,
  timeout: 90_000,
  expect: { timeout: 15_000, toHaveScreenshot: { maxDiffPixelRatio: 0.02, animations: 'disabled' } },
  reporter: [['list'], ['html', { outputFolder: 'reports/playwright', open: 'never' }], ['json', { outputFile: 'reports/playwright.json' }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run build:test && npm run preview:test',
    url: `http://localhost:${PORT}`,
    reuseExistingServer: true,
    timeout: 180_000,
    env: { VITE_CONFIG_NATIVE_IGNORE_WARNING: 'true' },
  },
  projects: [
    {
      name: 'desktop-chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, launchOptions: { args: gpu } },
    },
    {
      name: 'tablet',
      use: { ...devices['Desktop Chrome'], viewport: { width: 768, height: 1024 }, launchOptions: { args: gpu } },
      grep: /@layout|@visual|@journey/,
    },
    {
      name: 'mobile-chromium',
      use: { ...devices['Pixel 7'], launchOptions: { args: gpu } },
      grepInvert: /@desktop-only/,
    },
    {
      name: 'mobile-webkit',
      use: { ...devices['iPhone 14'] },
      grepInvert: /@desktop-only|@chromium-only/,
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 900 } },
      grep: /@smoke/,
    },
    {
      name: 'reduced-motion',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', launchOptions: { args: gpu } },
      grep: /@reduced|@smoke/,
    },
    {
      name: 'no-webgl',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, launchOptions: { args: ['--disable-3d-apis', '--disable-webgl', '--disable-webgl2'] } },
      grep: /@nowebgl|@smoke/,
    },
  ],
});
