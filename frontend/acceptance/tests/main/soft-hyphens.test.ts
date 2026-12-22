import type { Locator, Page } from '@playwright/test';
import { save } from '../blocks';
import { createContent } from '../content';
import { login } from '../login';
import { expect, test } from '../test';

// U+00AD SOFT HYPHEN: invisible unless the browser breaks the line there,
// in which case it renders a hyphen.
const SHY = '\u00AD';

// A long German compound with a soft hyphen at every syllable boundary.
const SYLLABLES =
  'Rind fleisch eti ket tie rungs über wa chungs auf ga ben über tra gungs ge setz'.split(
    ' ',
  );
const WORD = SYLLABLES.join(SHY);
const PLAIN_WORD = SYLLABLES.join('');
const SHY_COUNT = SYLLABLES.length - 1;

const countShy = (text: string) => text.split(SHY).length - 1;

const textOf = (locator: Locator) =>
  locator.evaluate((el) => el.textContent ?? '');

// The text before each line break the browser made inside the element.
const textBeforeLineBreaks = (locator: Locator) =>
  locator.evaluate((el, shy) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const breaks: string[] = [];
    let before = '';
    let lineTop: number | undefined;
    while (walker.nextNode()) {
      const node = walker.currentNode as Text;
      for (let i = 0; i < node.data.length; i++) {
        // A soft hyphen has no box of its own unless the line breaks there.
        if (node.data[i] !== shy) {
          range.setStart(node, i);
          range.setEnd(node, i + 1);
          // After a break, the first rectangle can belong to the hyphen on the
          // previous line, so use the last one.
          const { top, height } = Array.from(range.getClientRects()).at(-1)!;
          if (lineTop !== undefined && top > lineTop + height / 2) {
            breaks.push(before);
          }
          lineTop = top;
        }
        before += node.data[i];
      }
    }
    return breaks;
  }, SHY);

const hyphensOf = (locator: Locator) =>
  locator.evaluate((el) => getComputedStyle(el).hyphens);

const slate = (type: string, text: string) => ({
  '@type': 'slate',
  value: [{ type, children: [{ text }] }],
  plaintext: text,
});

async function createSoftHyphenPage(page: Page) {
  await createContent(page, {
    contentType: 'Document',
    contentId: 'soft-hyphens',
    contentTitle: WORD,
    contentDescription: WORD,
    transition: 'publish',
    bodyModifier: (body) => ({
      ...body,
      blocks: {
        title: { '@type': 'title' },
        description: { '@type': 'description' },
        paragraph: slate('p', WORD),
        h2: slate('h2', WORD),
        heading: { '@type': 'heading', heading: WORD, tag: 'h2' },
        teaser: {
          '@type': 'teaser',
          overwrite: true,
          title: WORD,
          description: WORD,
          href: [{ '@id': '/soft-hyphens', title: WORD }],
          styles: { align: 'left' },
        },
      },
      blocks_layout: {
        items: ['title', 'description', 'paragraph', 'h2', 'heading', 'teaser'],
      },
    }),
  });
}

// Where the page above renders the word in view mode.
const viewLocations = (page: Page): Record<string, Locator> => ({
  title: page.locator('h1.documentFirstHeading'),
  description: page.locator('.documentDescription'),
  'Text block paragraph': page
    .locator('#page-document p', { hasText: 'Rind' })
    .first(),
  // The Text block's h2 comes before the Heading block's h2.
  'Text block heading': page
    .locator('#page-document h2', { hasText: 'Rind' })
    .first(),
  'Heading block': page.locator('.block.heading h2'),
  'Teaser title': page.locator('.block.teaser .card-summary .title'),
  'Teaser description': page.locator('.block.teaser .card-summary p'),
});

// Puts the data on the system clipboard and pastes it with the keyboard, so
// the browser goes through its real paste path, as it does for a user.
async function paste(
  editor: Locator,
  clipboard: { 'text/html'?: string; 'text/plain'?: string },
) {
  await editor
    .page()
    .context()
    .grantPermissions(['clipboard-read', 'clipboard-write']);
  await editor.page().evaluate(async (items) => {
    await navigator.clipboard.write([
      new ClipboardItem(
        Object.fromEntries(
          Object.entries(items).map(([type, data]) => [
            type,
            new Blob([data], { type }),
          ]),
        ),
      ),
    ]);
  }, clipboard);
  await editor.press('ControlOrMeta+v');
}

test.describe('Soft hyphens in view mode', () => {
  test.use({ viewport: { width: 375, height: 800 } });

  test.beforeEach(async ({ page }) => {
    await createSoftHyphenPage(page);
    await page.goto('/soft-hyphens');
  });

  test('Soft hyphens are rendered in titles, text, headings and teasers', async ({
    page,
  }) => {
    for (const [name, locator] of Object.entries(viewLocations(page))) {
      await expect(locator, name).toBeVisible();
      expect(countShy(await textOf(locator)), name).toBe(SHY_COUNT);
    }
  });

  test('Long words break at soft hyphens without overflowing', async ({
    page,
  }) => {
    for (const [name, locator] of Object.entries(viewLocations(page))) {
      const overflows = await locator.evaluate(
        (el) => el.scrollWidth > el.clientWidth + 1,
      );
      expect(overflows, `${name} overflows`).toBe(false);

      const breaks = await textBeforeLineBreaks(locator);
      const atSoftHyphen = breaks.filter((text) => text.endsWith(SHY));
      expect(atSoftHyphen.length, `${name} breaks`).toBeGreaterThan(0);
      // Where `hyphens: auto` applies, the browser may add its own breaks.
      if ((await hyphensOf(locator)) === 'manual') {
        expect(atSoftHyphen, `${name} breaks`).toEqual(breaks);
      }
    }
  });

  test('Headings and paragraphs use automatic hyphenation', async ({
    page,
  }) => {
    const { title, 'Text block paragraph': paragraph } = viewLocations(page);
    for (const locator of [title, paragraph]) {
      await expect(locator).toHaveCSS('hyphens', 'auto');
    }
  });

  test('The browser tab title has no soft hyphens', async ({ page }) => {
    await expect(page).toHaveTitle(new RegExp(`^${PLAIN_WORD}`));
  });
});

test.describe('Soft hyphens in edit mode', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test('Existing soft hyphens survive editing and saving', async ({ page }) => {
    await createSoftHyphenPage(page);
    await page.goto('/soft-hyphens/edit');
    await expect(page.locator('#toolbar-save')).toBeVisible();

    // The form only sends modified fields, so change the title, the
    // description, and the blocks to have all of them saved again.
    for (const editor of [
      page.locator('.block.title [contenteditable=true]'),
      page.locator('.block.description [contenteditable=true]'),
      page.locator('.block-editor-slate [contenteditable=true]').first(),
    ]) {
      await editor.click();
      await editor.press('End');
      await page.keyboard.insertText('!');
      await expect(editor).toContainText('!');
    }

    await save(page);
    await page.reload();

    const locations = viewLocations(page);
    for (const [name, locator] of Object.entries(locations)) {
      expect(countShy(await textOf(locator)), name).toBe(SHY_COUNT);
    }
    for (const name of ['title', 'description', 'Text block paragraph']) {
      await expect(locations[name], name).toContainText('!');
    }
  });

  test.describe('Entering soft hyphens', () => {
    test.beforeEach(async ({ page }) => {
      await createContent(page, {
        contentType: 'Document',
        contentId: 'my-page',
        contentTitle: 'My Page',
      });
      await page.goto('/my-page/edit');
      await expect(page.locator('#toolbar-save')).toBeVisible();
    });

    const textEditor = (page: Page) =>
      page.locator('.block-editor-slate [contenteditable=true]').first();

    test('A soft hyphen typed in a Text block is saved', async ({ page }) => {
      const editor = textEditor(page);
      await editor.click();
      await page.keyboard.insertText(`Syl${SHY}la${SHY}ble`);

      await save(page);

      const paragraph = page.locator('#page-document p', {
        hasText: 'Syl',
      });
      expect(await textOf(paragraph)).toBe(`Syl${SHY}la${SHY}ble`);
    });

    test('&shy; pasted as HTML into a Text block is saved as a soft hyphen', async ({
      page,
    }) => {
      const editor = textEditor(page);
      await editor.click();
      await paste(editor, {
        'text/html': '<meta charset="utf-8"><p>Syl&shy;la&shy;ble</p>',
        'text/plain': `Syl${SHY}la${SHY}ble`,
      });
      await expect(editor).toContainText('Syl');

      await save(page);

      const paragraph = page.locator('#page-document p', {
        hasText: 'Syl',
      });
      expect(await textOf(paragraph)).toBe(`Syl${SHY}la${SHY}ble`);
    });

    test('&shy; typed as text stays literal text', async ({ page }) => {
      const editor = textEditor(page);
      await editor.click();
      await page.keyboard.insertText('Syl&shy;la');

      await save(page);

      const paragraph = page.locator('#page-document p', {
        hasText: 'Syl',
      });
      expect(await textOf(paragraph)).toBe('Syl&shy;la');
    });

    test('A soft hyphen pasted into the Title block is saved', async ({
      page,
    }) => {
      const title = page.locator('.block.title [contenteditable=true]');
      await title.click();
      await title.press('End');
      await paste(title, { 'text/plain': ` Syl${SHY}la${SHY}ble` });
      await expect(title).toContainText('Syl');

      await save(page);

      const heading = page.locator('h1.documentFirstHeading');
      expect(await textOf(heading)).toBe(`My Page Syl${SHY}la${SHY}ble`);
      await expect(page).toHaveTitle(/^My Page Syllable/);
    });
  });
});
