import { expect, test } from '@playwright/test';

const swapButtonName = 'Swap foreground and background colours';

test.describe('WCAG Contrast Checker UI', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('renders baseline ratio and WCAG levels for default colours', async ({ page }) => {
    await expect(page.locator('output')).toContainText('Contrast ratio');
    await expect(page.locator('output')).toContainText('21:1');
    await expect(page.locator('output')).toContainText('Normal text');
    await expect(page.locator('output')).toContainText('Large text');

    const levels = page.locator('output dd a');
    await expect(levels).toHaveCount(2);
    await expect(levels.nth(0)).toHaveText('AAA');
    await expect(levels.nth(1)).toHaveText('AAA');
  });

  test('swaps foreground and background values', async ({ page }) => {
    const fg = page.locator('#foreground-hex');
    const bg = page.locator('#background-hex');

    await fg.fill('#112233');
    await bg.fill('#ddeeff');

    await page.getByRole('button', { name: swapButtonName }).click();

    await expect(fg).toHaveValue('#ddeeff');
    await expect(bg).toHaveValue('#112233');
  });

  test('updates result levels when colour inputs change', async ({ page }) => {
    const fg = page.locator('#foreground-hex');
    const bg = page.locator('#background-hex');

    await fg.fill('#777777');
    await bg.fill('#ffffff');

    await expect(page.locator('output')).toContainText('4.48:1');
    const levels = page.locator('output dd a');
    await expect(levels.nth(0)).toHaveText('Fail');
    await expect(levels.nth(1)).toHaveText('AA');
  });

  test('applies dark and high contrast themes from radio controls', async ({ page }) => {
    const body = page.locator('body');

    await page.locator('label[for="theme-dark"]').click();
    await expect(page.locator('#theme-dark')).toBeChecked();
    await expect(body).toHaveCSS('background-color', 'rgb(18, 18, 18)');

    await page.locator('label[for="theme-contrast"]').click();
    await expect(page.locator('#theme-contrast')).toBeChecked();
    await expect(body).toHaveCSS('background-color', 'rgb(12, 15, 16)');
    await expect(page.locator('.contrast-checker .title')).toHaveCSS('color', 'rgb(255, 215, 0)');
  });
});
