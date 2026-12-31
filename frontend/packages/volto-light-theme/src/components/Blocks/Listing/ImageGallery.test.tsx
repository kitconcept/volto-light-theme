import React from 'react';
import { render } from '@testing-library/react';
import { describe, it, expect, beforeAll } from 'vitest';
import config from '@plone/volto/registry';

import ImageGalleryTemplate from './ImageGallery';

const items = [
  {
    '@id': 'http://localhost:3000/photos/one',
    '@type': 'Image',
    image_field: 'image',
    title: 'First photo',
    description: 'A description of the first photo',
    copyright_and_sources: 'Photo: Someone',
  },
];

describe('ImageGallery listing template', () => {
  beforeAll(() => {
    config.settings.imageObjects = ['Image'];
  });

  it('renders the image description as a paragraph', async () => {
    const { container, findByText } = render(
      <ImageGalleryTemplate items={items} />,
    );
    const description = await findByText('A description of the first photo');
    expect(description.tagName).toBe('P');
    expect(description).toHaveClass('description');
    expect(container.querySelector('div.description')).toBeNull();
  });

  it('keeps the title and credits next to the description', async () => {
    const { findByText } = render(<ImageGalleryTemplate items={items} />);
    expect(
      await findByText('First photo', { selector: '.title' }),
    ).toBeTruthy();
    expect(await findByText('Photo: Someone')).toHaveClass('credits');
  });
});
