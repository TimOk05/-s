import { defineConfig } from '@playwright/test';
import os from 'node:os';
import path from 'node:path';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  timeout: 30000,
  outputDir: path.join(os.tmpdir(), 'ruby-g-tattooer-review', 'test-results'),
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4187/-s/', browserName: 'chromium', trace: 'retain-on-failure' },
  webServer: { command: 'npm run dev', url: 'http://127.0.0.1:4187/-s/', reuseExistingServer: false, timeout: 15000 }
});
