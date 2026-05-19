import { expect, test } from '@playwright/test';

const swapButtonName = 'Swap foreground and background colours';

test.describe('WCAG Contrast Checker UI', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      globalThis.__copiedCssSnippet = '';

      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async text => {
            globalThis.__copiedCssSnippet = text;
          }
        }
      });
    });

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

  test('opens copy dialog with CSS preview, copies on confirm', async ({ page }) => {
    const fg = page.locator('#foreground-hex');
    const bg = page.locator('#background-hex');
    const copyButton = page.getByRole('button', { name: 'Copy CSS' });
    const copyDialog = page.locator('#copy-css-dialog');
    const confirmButton = page.locator('#copy-css-confirm');
    const feedback = page.locator('#copy-feedback');

    await expect(copyDialog).not.toBeVisible();

    await fg.fill('#000000');
    await bg.fill('#ff0000');
    await copyButton.click();

    await expect(copyDialog).toBeVisible();
    await expect(page.locator('#css-preview')).toContainText('--colour-foreground: #000000;');
    await expect(page.locator('#css-preview')).toContainText('--colour-background: #ff0000;');
    await expect(page.locator('#css-preview')).toContainText('@media (prefers-color-scheme: dark)');
    await expect(page.locator('#css-preview')).toContainText('--colour-foreground: #ff0000;');
    await expect(page.locator('#css-preview')).toContainText('--colour-background: #000000;');

    await confirmButton.click();

    await expect(copyDialog).not.toBeVisible();
    await expect(feedback).toContainText('Copied CSS snippet to clipboard.');

    const copiedText = await page.evaluate(() => globalThis.__copiedCssSnippet);
    expect(copiedText).toContain('--colour-foreground: #000000;');
    expect(copiedText).toContain('--colour-background: #ff0000;');
    expect(copiedText).toContain('@media (prefers-color-scheme: dark)');
  });

  test('cancel in copy dialog does not write clipboard', async ({ page }) => {
    const copyButton = page.getByRole('button', { name: 'Copy CSS' });
    const copyDialog = page.locator('#copy-css-dialog');
    const cancelButton = copyDialog.getByRole('button', { name: 'Cancel' });
    const feedback = page.locator('#copy-feedback');

    await copyButton.click();
    await expect(copyDialog).toBeVisible();
    await cancelButton.click();

    await expect(copyDialog).not.toBeVisible();
    await expect(feedback).not.toContainText('Copied');

    const copiedText = await page.evaluate(() => globalThis.__copiedCssSnippet);
    expect(copiedText).toBe('');
  });

  test('resets both colours from export action reset button', async ({ page }) => {
    const fg = page.locator('#foreground-hex');
    const bg = page.locator('#background-hex');
    const copyButton = page.getByRole('button', { name: 'Copy CSS' });
    const resetButton = page.getByRole('button', { name: 'Reset both colours to defaults' });
    const resetDialog = page.locator('#reset-confirm-dialog');
    const confirmResetButton = page.locator('#reset-confirm-accept');
    const copyDialog = page.locator('#copy-css-dialog');
    const confirmCopyButton = page.locator('#copy-css-confirm');
    const feedback = page.locator('#copy-feedback');

    await fg.fill('#112233');
    await bg.fill('#ddeeff');
    await copyButton.click();
    await expect(copyDialog).toBeVisible();
    await confirmCopyButton.click();
    await expect(copyDialog).not.toBeVisible();

    await resetButton.click();
    await expect(resetDialog).toBeVisible();
    await confirmResetButton.click();

    await expect(fg).toHaveValue('#000000');
    await expect(bg).toHaveValue('#ffffff');
    await expect(feedback).toContainText('Colours reset to defaults.');
  });
});
