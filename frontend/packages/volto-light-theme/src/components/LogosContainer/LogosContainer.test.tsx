import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-intl-redux';
import configureStore from 'redux-mock-store';
import '@testing-library/jest-dom';
import LogosContainer from './LogosContainer';

const store = configureStore()({
  userSession: { token: null },
  intl: { locale: 'en', messages: {} },
});

const image = {
  '@id': '/logo.png',
  image_field: 'image',
  image_scales: { image: [{ download: '@@images/image-200-abc.png' }] },
};

const renderLogo = (logo: Record<string, unknown>) =>
  render(
    <Provider store={store}>
      <MemoryRouter>
        <LogosContainer
          logos={[{ '@id': 'one', alt: 'Plone', ...logo }] as any}
          logos_size="s"
          logos_container_width="default"
        />
      </MemoryRouter>
    </Provider>,
  );

describe('LogosContainer', () => {
  it('opens an internal link in a new tab if the editor asks for it', () => {
    renderLogo({
      logo: [image],
      href: [{ '@id': '/page', title: 'Page' }],
      openLinkInNewTab: true,
    });
    expect(screen.getByRole('link')).toHaveAttribute('href', '/page');
    expect(screen.getByRole('link')).toHaveAttribute('target', '_blank');
  });

  it('opens an internal link in the same tab by default', () => {
    renderLogo({
      logo: [image],
      href: [{ '@id': '/page', title: 'Page' }],
    });
    expect(screen.getByRole('link')).not.toHaveAttribute('target', '_blank');
  });

  it('shows the scale of the image', () => {
    renderLogo({ logo: [image] });
    expect(screen.getByAltText('Plone')).toHaveAttribute(
      'src',
      '/logo.png/@@images/image-200-abc.png',
    );
  });

  it.each([
    ['has no image field', { ...image, image_field: undefined }],
    ['has no scale for its image field', { ...image, image_scales: {} }],
    ['has no scales', { '@id': '/logo.png' }],
  ])('shows the original image if the logo %s', (_, logo) => {
    renderLogo({ logo: [logo] });
    expect(screen.getByAltText('Plone')).toHaveAttribute(
      'src',
      '/logo.png/@@images/image',
    );
  });
});
