import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:4173/Myleage';

export default defineConfig({
	testDir: 'tests/e2e',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 2 : 0,
	workers: process.env.CI ? 1 : undefined,
	reporter: 'html',
	use: {
		baseURL,
		trace: 'on-first-retry'
	},
	projects: [
		{
			name: 'chromium',
			use: { ...devices['Pixel 5'] }
		}
	],
	webServer: {
		command: 'NODE_ENV=production npm run build && npm run preview -- --port 4173',
		url: baseURL,
		reuseExistingServer: !process.env.CI,
		timeout: 180_000
	}
});
