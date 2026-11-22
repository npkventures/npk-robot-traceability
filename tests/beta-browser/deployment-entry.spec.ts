import { test, expect } from '@playwright/test';

const booking = 'https://cal.com/npk-cnesstkcp/15min';

for (const width of [320, 1440]) test(`product build keeps booking and account entry at ${width}px`, async ({ page, request }) => {
  await page.setViewportSize({ width, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const heroBooking = page.locator('.t-hero').getByRole('link', { name: 'Book a demo' });
  await expect(heroBooking).toBeVisible();
  await expect(heroBooking).toHaveAttribute('href', booking);
  await expect(page.locator('.t-card-account').getByRole('link', { name: /Sign in/ })).toBeVisible();
  await expect(page.locator('.t-hero').getByRole('link', { name: 'Get started' })).toBeVisible();
  await expect(page.locator('.t-invitation').getByRole('link', { name: 'Book a demo' })).toHaveAttribute('href', booking);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: `test-results/deployment-booking-${width}.png` });
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(nav.getByRole('button', { name: 'Menu', exact: true })).toBeVisible();
  if (width < 700) await nav.getByRole('button', { name: 'Menu', exact: true }).click();
  await expect(nav.locator('.card-nav__cta')).toBeVisible();
  await expect(nav.locator('.card-nav__cta')).toHaveAttribute('href', booking);
  await expect(nav.locator('.card-nav__cta')).toHaveText('Book a demo');
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
  await expect(page.getByText('This standalone preview', { exact: false })).toHaveCount(0);
  const status = await request.get('/api/status');
  expect([200, 503]).toContain(status.status());
  expect(status.headers()['content-type']).toContain('application/json');
  const session = await request.get('/api/session');
  expect([401, 503]).toContain(session.status());
  expect(session.headers()['content-type']).toContain('application/json');
});
