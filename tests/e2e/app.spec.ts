import { test, expect } from '@playwright/test';

test.describe('Myleage core flows', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/');
		await page.evaluate(() => localStorage.clear());
		await page.reload();
	});

	test('onboarding creates vehicle and navigates to dashboard', async ({ page }) => {
		await expect(page).toHaveURL(/onboarding/);

		await page.getByLabel('Make').fill('Toyota');
		await page.getByLabel('Model').fill('Camry');
		await page.getByLabel('Starting odometer').fill('45000');
		await page.getByRole('button', { name: 'Get Started' }).click();

		await expect(page).toHaveURL(/Myleage\/?$/);
		await expect(page.getByText('Toyota Camry')).toBeVisible();
	});

	test('add maintenance item and log service', async ({ page }) => {
		await page.getByLabel('Make').fill('Honda');
		await page.getByLabel('Model').fill('Civic');
		await page.getByLabel('Starting odometer').fill('30000');
		await page.getByRole('button', { name: 'Get Started' }).click();

		await page.getByRole('link', { name: 'Settings' }).click();
		await page.getByRole('button', { name: 'Add Item' }).click();
		await page.getByLabel('Name', { exact: true }).fill('Oil Change');
		await page.getByLabel('Mileage interval (optional)').fill('5000');
		await page.getByLabel('Month interval (optional)').fill('6');
		await page.getByRole('dialog').getByRole('button', { name: 'Save', exact: true }).click();

		await page.getByRole('link', { name: 'Services' }).click();
		await page.getByRole('button', { name: /Oil Change/ }).click();
		await page.getByLabel('Cost ($)').fill('50');
		await page.getByLabel('Shop / Location').fill('DIY');
		await page.getByRole('dialog').getByRole('button', { name: 'Save', exact: true }).click();

		await page.getByRole('link', { name: 'History' }).click();
		await expect(page.getByLabel('All records').getByText('$50.00')).toBeVisible();
	});

	test('export and import data', async ({ page }) => {
		page.on('dialog', (dialog) => dialog.accept());

		await page.getByLabel('Make').fill('Ford');
		await page.getByLabel('Model').fill('Focus');
		await page.getByLabel('Starting odometer').fill('20000');
		await page.getByRole('button', { name: 'Get Started' }).click();

		await page.getByRole('link', { name: 'Settings' }).click();

		const downloadPromise = page.waitForEvent('download');
		await page.getByRole('button', { name: 'Export All Data' }).click();
		const download = await downloadPromise;

		await page.evaluate(() => localStorage.clear());
		await page.reload();
		await expect(page).toHaveURL(/onboarding/);

		const fileInput = page.locator('input[type="file"]');
		await fileInput.setInputFiles(await download.path());

		await expect(page.getByText('Ford')).toBeVisible({ timeout: 5000 });
	});
});
