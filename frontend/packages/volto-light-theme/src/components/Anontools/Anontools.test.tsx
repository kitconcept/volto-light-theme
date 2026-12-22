import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import configureStore from 'redux-mock-store';
import { Provider } from 'react-intl-redux';
import { MemoryRouter } from 'react-router-dom';
import type { Content } from '@plone/types';

import Anontools from './Anontools';

const mockStore = configureStore();

const login = { user: [{ id: 'login', title: 'Log in' }] };
const logout = { user: [{ id: 'logout', title: 'Log out' }] };
const noActions = { user: [] };

function renderAnontools(
  content: Partial<Content> | null,
  actions: object,
  errorContext: object,
) {
  const store = mockStore({
    intl: { locale: 'en', messages: {} },
    content: { data: content },
    actions: { actions },
    errorContext,
  });
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/page']}>
        <Anontools />
      </MemoryRouter>
    </Provider>,
  );
}

describe('Anontools', () => {
  it('shows the login link of the content', () => {
    renderAnontools({ '@id': '/page' }, login, {});
    expect(screen.getByRole('link', { name: 'Log in' })).toHaveAttribute(
      'href',
      '/login?return_url=/page',
    );
  });

  it('shows the login link that came with the error of a page that is not found', () => {
    renderAnontools(null, noActions, { '@components': { actions: login } });
    expect(screen.getByRole('link', { name: 'Log in' })).toHaveAttribute(
      'href',
      '/login',
    );
  });

  it('uses the actions of the error, not those of the page before it', () => {
    renderAnontools(null, login, { '@components': { actions: logout } });
    expect(screen.getByRole('link', { name: 'Log out' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Log in' })).toBeNull();
  });

  it('keeps the known actions when the error has none', () => {
    renderAnontools(null, login, {});
    expect(screen.getByRole('link', { name: 'Log in' })).toBeInTheDocument();
  });
});
