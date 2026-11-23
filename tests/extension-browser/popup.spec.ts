import { test, expect, chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { resolve } from 'node:path';


test('installed popup reviews supplied tab metadata and copies only approved fields', async ({}, testInfo) => {
  const context = await chromium.launchPersistentContext('', { channel: 'chromium', headless: testInfo.project.use.headless ?? true, ignoreDefaultArgs: ['--disable-extensions'], args: ['--enable-unsafe-extension-debugging', `--disable-extensions-except=${resolve('extensions/chrome')}`, `--load-extension=${resolve('extensions/chrome')}`] });
  try {
    const browserClient = await context.browser()!.newBrowserCDPSession();
    const { id } = await browserClient.send('Extensions.loadUnpacked', { path: resolve('extensions/chrome') });
    async function openPopup(url: string) {
      const popup = await context.newPage();
      // Supply the active-tab result while exercising the packaged UI and browser clipboard.
      await popup.addInitScript(tabUrl => {
        Object.defineProperty((globalThis as any).chrome.tabs, 'query', {
          value: async () => [{url: tabUrl, title: 'Synthetic revision page'}]
        });
      }, url);
      await popup.goto(`chrome-extension://${id}/popup.html`);
      return popup;
    }
    for (const host of ['cad', 'issue-tracker']) {
      const popup = await openPopup(`https://${host}.example.invalid/revision?secret=omit-this#private-fragment`);
      await expect(popup.getByLabel('Page reference', { exact: true })).toHaveValue(`https://${host}.example.invalid/revision`);
      await expect(popup.getByLabel('Page label')).toHaveValue('Synthetic revision page');
      await popup.getByLabel('Component', { exact: true }).fill('Camera');
      await popup.getByLabel('Field name').fill('Calibration revision');
      await popup.getByLabel('Stable field ID').fill('camera.calibration');
      await popup.getByLabel('Recorded version or value').fill('C18');
      await popup.getByLabel('Your name').fill('Synthetic reviewer');
      await popup.getByLabel('Record type').selectOption('synthetic');
      await popup.getByRole('checkbox').check();
      await popup.getByLabel('Recorded version or value').fill('C19');
      await expect(popup.getByRole('checkbox')).not.toBeChecked();
      await popup.getByRole('checkbox').check();
      expect((await new AxeBuilder({ page: popup }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
      await popup.screenshot({ path: `test-results/extension-browser/popup-${host}.png`, fullPage: true });
      await popup.getByRole('button', { name: 'Copy approved capture' }).click();
      await expect(popup.getByRole('status')).toContainText('Copied.');
      const destination = await context.newPage();
      await destination.setContent('<textarea aria-label="Paste destination"></textarea>');
      const paste = destination.getByRole('textbox');
      await paste.focus();
      await paste.press('ControlOrMeta+v');
      const raw = await paste.inputValue(), capture = JSON.parse(raw);
      await destination.close();
      expect(capture.field.value).toBe('C19');
      expect(capture.source.url).toBe(`https://${host}.example.invalid/revision`);
      expect(raw).not.toMatch(/omit-this|private-fragment|never-capture-this/);

      await popup.close();
    }
    const popup = await openPopup('chrome://version');
    await expect(popup.getByRole('alert')).toContainText('not supported');
    await expect(popup.getByRole('button', { name: 'Copy approved capture' })).toBeDisabled();
  } finally { await context.close(); }
});
