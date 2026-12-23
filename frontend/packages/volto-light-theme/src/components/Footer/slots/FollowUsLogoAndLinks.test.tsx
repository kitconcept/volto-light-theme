import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import configureStore from 'redux-mock-store';
import { Provider } from 'react-intl-redux';
import { MemoryRouter } from 'react-router-dom';
import type { Content } from '@plone/types';

import FollowUsLogoAndLinks from './FollowUsLogoAndLinks';

vi.mock('@plone/volto/components/theme/SlotRenderer/SlotRenderer', () => ({
  __esModule: true,
  default: () => null,
}));

vi.mock('../../../primitives/LinkList', () => ({
  __esModule: true,
  default: ({ links }: { links: { title: string }[] }) => (
    <ul>
      {links.map((link) => (
        <li key={link.title}>{link.title}</li>
      ))}
    </ul>
  ),
}));

const mockStore = configureStore();

const withFooterLinks = {
  '@components': {
    inherit: {
      'voltolighttheme.footer': {
        data: { footer_links: [{ '@id': '1', title: 'Contact', href: [] }] },
      },
    },
  },
} as unknown as Content;

function renderLinks(content: Content | null, errorContext: object) {
  const store = mockStore({
    intl: { locale: 'en', messages: {} },
    form: { global: {} },
    errorContext,
  });
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/page']}>
        <FollowUsLogoAndLinks content={content as Content} />
      </MemoryRouter>
    </Provider>,
  );
}

describe('FollowUsLogoAndLinks', () => {
  it('shows the footer links of the content', () => {
    renderLinks(withFooterLinks, {});
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('shows the footer links that came with the error of a page that is not found', () => {
    renderLinks(null, withFooterLinks);
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('shows nothing without content and without an error', () => {
    const { container } = renderLinks(null, {});
    expect(container).toBeEmptyDOMElement();
  });
});
