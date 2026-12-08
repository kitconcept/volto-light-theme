import { expect, test } from '../test';

// VLT's own navigation markup. The shared part of these checks (the
// hamburger menu) is in common/basic/navigation.test.ts.
test.describe('Mobile navigation', () => {
  for (const { name, width, height } of [
    { name: 'iphone-xr', width: 414, height: 896 },
    { name: 'ipad-mini', width: 768, height: 1024 },
  ]) {
    test(`marks Home as the active item (${name})`, async ({ page }) => {
      await page.goto('/');
      await page.setViewportSize({ width, height });
      await page
        .locator('.mobile-nav')
        .getByRole('button', { name: 'Open menu', exact: true })
        .click();
      await expect(page.locator('nav.navigation li .item.active')).toHaveText(
        'Home',
      );
    });
  }
});
