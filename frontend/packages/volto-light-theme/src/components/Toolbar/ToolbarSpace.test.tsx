import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import { Cookies, CookiesProvider } from 'react-cookie';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import configureStore from 'redux-mock-store';

import ToolbarSpace, { RELEASE_DELAY } from './ToolbarSpace';

const mockStore = configureStore();

function renderSpace({
  token = 'token',
  get = {},
  pathname = '/page',
  cookie,
}: {
  token?: string | null;
  get?: { error?: unknown; loading?: boolean };
  pathname?: string;
  cookie?: string;
} = {}) {
  const store = mockStore({ userSession: { token }, content: { get } });
  const cookies = new Cookies(cookie ? { toolbar_expanded: cookie } : {});
  return render(
    <CookiesProvider cookies={cookies}>
      <Provider store={store}>
        <MemoryRouter initialEntries={[pathname]}>
          <ToolbarSpace />
        </MemoryRouter>
      </Provider>
    </CookiesProvider>,
  );
}

const wait = (ms: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });

describe('ToolbarSpace', () => {
  let toolbar: HTMLElement;

  beforeEach(() => {
    vi.useFakeTimers();
    toolbar = document.createElement('div');
    toolbar.id = 'toolbar';
    document.body.appendChild(toolbar);
  });

  afterEach(() => {
    toolbar.remove();
    vi.useRealTimers();
  });

  it('keeps the expanded space by default', () => {
    renderSpace();
    expect(document.body.className).toBe('vlt-toolbar-expanded');
  });

  it('keeps the collapsed space when the cookie says so', () => {
    renderSpace({ cookie: 'false' });
    expect(document.body.className).toBe('vlt-toolbar-collapsed');
  });

  it.each([
    ['anonymous users', { token: null }],
    ['error pages', { get: { error: { status: 404 } } }],
    ['routes without a toolbar', { pathname: '/en/sitemap' }],
    ['password reset links', { pathname: '/passwordreset/abc' }],
  ])('keeps no space for %s', (_, options) => {
    renderSpace(options);
    expect(document.body.className).toBe('');
  });

  it('gives the space back when no toolbar shows up', async () => {
    renderSpace();
    await wait(RELEASE_DELAY - 1);
    expect(document.body.className).toBe('vlt-toolbar-expanded');
    await wait(1);
    expect(document.body.className).toBe('');
  });

  it('keeps the space while the content is loading', async () => {
    renderSpace({ get: { loading: true } });
    await wait(RELEASE_DELAY * 2);
    expect(document.body.className).toBe('vlt-toolbar-expanded');
  });

  it('keeps the space again when the toolbar is swapped', async () => {
    renderSpace();
    toolbar.appendChild(document.createElement('div'));
    await wait(RELEASE_DELAY * 2);
    expect(document.body.className).toBe('vlt-toolbar-expanded');

    toolbar.replaceChildren();
    await wait(RELEASE_DELAY - 1);
    expect(document.body.className).toBe('vlt-toolbar-expanded');
    await wait(1);
    expect(document.body.className).toBe('');

    toolbar.appendChild(document.createElement('div'));
    await wait(0);
    expect(document.body.className).toBe('vlt-toolbar-expanded');
  });
});
