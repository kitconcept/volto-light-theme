import { useRef } from 'react';
import { useSelector, shallowEqual } from 'react-redux';
import type { Content } from '@plone/types';

type FormState = {
  content: {
    data: Content | null;
    get?: { error?: unknown };
  };
};

/**
 * Returns `state.content.data`, but keeps the last loaded content while
 * Volto resets it to `null` before fetching a new page (e.g. when leaving
 * the control panel, contents, sharing or history views). This avoids the
 * header, footer and logo falling back to their defaults for a moment.
 * When the content request failed, `null` is returned as usual, so error
 * pages keep using `errorContext`, and the last content is forgotten.
 *
 * Only data with an `@id` counts as loaded content: the response of unlocking
 * the page after leaving the edit form can arrive between the reset and the
 * new content, and it leaves just `{ lock }` in the store.
 */
export function useStickyContent(): Content {
  const content = useSelector<FormState, Content | null>(
    (state) => state.content.data,
    shallowEqual,
  );
  const hasError = useSelector<FormState, boolean>(
    (state) => !!state.content.get?.error,
  );
  const lastContent = useRef<Content | null>(null);

  if (content?.['@id']) {
    lastContent.current = content;
  } else if (hasError) {
    lastContent.current = null;
  }

  return lastContent.current as Content;
}
