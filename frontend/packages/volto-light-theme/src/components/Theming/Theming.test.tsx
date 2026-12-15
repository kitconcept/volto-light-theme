import React from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import configureStore from 'redux-mock-store';
import { Provider } from 'react-intl-redux';
import { MemoryRouter } from 'react-router-dom';
import Helmet from '@plone/volto/helpers/Helmet/Helmet';
import type { Content } from '@plone/types';

import Theming from './Theming';

const mockStore = configureStore();

const withColors = {
  '@components': {
    inherit: {
      'voltolighttheme.theme': {
        data: { secondary_color: '#002330' },
        from: { '@id': 'http://localhost:3000/' },
      },
    },
  },
} as unknown as Content;

function renderTheming(content: Content | null, errorContext: object) {
  const store = mockStore({
    intl: { locale: 'en', messages: {} },
    form: { global: {} },
    schema: { schema: null },
    errorContext,
  });
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/page']}>
        <Theming content={content as Content} />
      </MemoryRouter>
    </Provider>,
  );
  return Helmet.peek()
    .styleTags.map((tag: any) => tag.cssText)
    .join('');
}

describe('Theming', () => {
  it('sets the colours of the content', () => {
    expect(renderTheming(withColors, {})).toContain(
      '--secondary-color: #002330;',
    );
  });

  it('sets the colours that came with the error of a page that is not found', () => {
    expect(renderTheming(null, withColors)).toContain(
      '--secondary-color: #002330;',
    );
  });
});
