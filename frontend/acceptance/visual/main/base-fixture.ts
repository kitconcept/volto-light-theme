import { test as base, expect } from '@playwright/test';

type Fixtures = {
  page: {
    hideStickyMenu: () => Promise<void>;
  };
};

export const VIEWPORTS = [
  { name: 'mobile', width: 375, height: 667 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1280, height: 720 },
  { name: 'bigdesktop', width: 1536, height: 960 },
] as const;

// The footer shows the current year. The screenshots keep this one, so that they
// don't need an update every January.
const COPYRIGHT_YEAR = 2026;

export const test = base.extend<Fixtures>({
  page: async ({ page }, use) => {
    page.hideStickyMenu = async () => {
      await page.addStyleTag({
        content: '.sticky-menu{display:none !important;}',
      });
    };

    const goto = page.goto.bind(page);
    page.goto = async (...args) => {
      const response = await goto(...args);
      await page.locator('.footer-message').evaluateAll((elements, year) => {
        for (const element of elements) {
          const walker = document.createTreeWalker(
            element,
            NodeFilter.SHOW_TEXT,
          );
          while (walker.nextNode()) {
            const text = walker.currentNode;
            text.nodeValue = text.nodeValue!.replace(
              /2000-\d{4}/,
              `2000-${year}`,
            );
          }
        }
      }, COPYRIGHT_YEAR);
      return response;
    };

    await use(page);
  },
});

export { expect };
