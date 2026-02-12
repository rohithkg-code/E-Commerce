import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './features',
    timeout: 30000,
    use: {
        baseURL: 'http://localhost:3000',
        headless: false,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },
    webServer: {
        command: 'npm run dev',
        port: 3000,
        timeout: 120000,
        reuseExistingServer: !process.env.CI,
    },
});
