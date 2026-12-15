import { describe, expect, it } from 'vitest';
import { GET_CONTENT } from '@plone/volto/constants/ActionTypes';
import errorContext from './errorContext';

const notFound = {
  '@components': { inherit: { 'voltolighttheme.theme': { data: {} } } },
  type: 'NotFound',
};
const fail = {
  type: `${GET_CONTENT}_FAIL`,
  error: { response: { body: notFound } },
};

describe('errorContext reducer', () => {
  it('keeps the body of a failed content request', () => {
    expect(errorContext({}, fail)).toEqual(notFound);
  });

  it('keeps it while the content is requested again', () => {
    expect(errorContext(notFound, { type: `${GET_CONTENT}_PENDING` })).toBe(
      notFound,
    );
  });

  it('clears it when content is found', () => {
    expect(errorContext(notFound, { type: `${GET_CONTENT}_SUCCESS` })).toEqual(
      {},
    );
  });

  it('ignores subrequests', () => {
    expect(
      errorContext(notFound, {
        type: `${GET_CONTENT}_SUCCESS`,
        subrequest: 'x',
      }),
    ).toBe(notFound);
    expect(errorContext({}, { ...fail, subrequest: 'x' })).toEqual({});
  });

  it('is empty when a failed request has no body', () => {
    expect(
      errorContext(notFound, { type: `${GET_CONTENT}_FAIL`, error: {} }),
    ).toEqual({});
  });
});
