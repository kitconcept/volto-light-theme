import { expect, test } from '../test';
import { save } from '../blocks';
import { openBlockEditor } from '../common/blocks/editor';
import {
  expectBlockStyle,
  pickSidebarButton,
  routeExternalMedia,
  uploadImage,
} from '../common/blocks/media';

// VLT's own width rule for floating images. Distributions may choose another
// one (kitconcept.intranet gives every floating image the default width), so
// this test is not in common/.
test.describe('Image blocks', () => {
  test.beforeEach(async ({ page }) => {
    await routeExternalMedia(page);
    await openBlockEditor(page);
  });

  test('A small floating image gets the narrow container width', async ({
    page,
  }) => {
    await uploadImage(page);
    await pickSidebarButton(page, 'Left');
    const small = page.getByRole('button', { name: 'Small', exact: true });
    await expect(small).toBeEnabled();
    await small.click();
    await save(page);
    await expectBlockStyle(
      page.locator('.block.image'),
      'var(--align-left)',
      'var(--narrow-container-width)',
    );
  });
});
