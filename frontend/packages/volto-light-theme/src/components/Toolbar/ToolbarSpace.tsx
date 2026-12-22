import { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import BodyClass from '@plone/volto/helpers/BodyClass/BodyClass';

type FormState = {
  userSession: {
    token: string | null;
  };
  content: {
    get?: { error?: unknown; loading?: boolean };
  };
};

// Volto routes that never render a toolbar (see `@plone/volto/routes`).
// Their space is given back at once, without waiting for `RELEASE_DELAY`.
const NO_TOOLBAR_ROUTES =
  /(^|\/)(login|logout|sitemap|register|personal-information|passwordreset(\/.*)?)\/?$/;

// How long an empty toolbar keeps its space, in milliseconds.
export const RELEASE_DELAY = 2000;

/**
 * Returns `true` once the toolbar has been empty for `RELEASE_DELAY`, which
 * means that the page has no toolbar (e.g. add-on routes or error screens).
 */
function useToolbarIsMissing() {
  const [isMissing, setIsMissing] = useState(false);

  useEffect(() => {
    const toolbar = document.getElementById('toolbar');
    if (!toolbar) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const update = () => {
      clearTimeout(timer);
      if (toolbar.hasChildNodes()) {
        setIsMissing(false);
      } else {
        timer = setTimeout(() => setIsMissing(true), RELEASE_DELAY);
      }
    };

    update();
    const observer = new MutationObserver(update);
    observer.observe(toolbar, { childList: true });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return isMissing;
}

/**
 * Keeps the toolbar's space for authenticated users while the toolbar is
 * temporarily empty, so the page doesn't shift while Volto unmounts and mounts
 * the toolbar between routes (e.g. going to or from the control panel).
 * The space is given back if no toolbar shows up. Anonymous users, pages
 * without a toolbar (sitemap, login, ...) and error pages (unauthorized, not
 * found, ...) are not affected.
 */
const ToolbarSpace = () => {
  const { pathname } = useLocation();
  // The toolbar reads its initial state from this cookie too. The Redux state
  // is not set until the toolbar mounts.
  const [cookies] = useCookies(['toolbar_expanded']);
  const expanded = String(cookies.toolbar_expanded) !== 'false';
  const token = useSelector<FormState, string | null>(
    (state) => state.userSession.token,
  );
  const hasError = useSelector<FormState, boolean>(
    (state) => !!state.content.get?.error,
  );
  const isLoading = useSelector<FormState, boolean>(
    (state) => !!state.content.get?.loading,
  );
  const isMissing = useToolbarIsMissing();

  if (
    !token ||
    hasError ||
    (isMissing && !isLoading) ||
    NO_TOOLBAR_ROUTES.test(pathname)
  ) {
    return null;
  }

  return (
    <BodyClass
      className={expanded ? 'vlt-toolbar-expanded' : 'vlt-toolbar-collapsed'}
    />
  );
};

export default ToolbarSpace;
