import { GET_CONTENT } from '@plone/volto/constants/ActionTypes';

const initialState = {};

export default function errorContext(state = initialState, action: any = {}) {
  // A subrequest, such as the content of a listing, is not the page itself.
  if (action.subrequest) {
    return state;
  }
  switch (action.type) {
    // Cleared when content is found, not when it is requested: a page that is not
    // found is fetched again in the browser after the server rendered it, and in
    // between it keeps its colours and footer.
    case `${GET_CONTENT}_SUCCESS`:
      return {};
    case `${GET_CONTENT}_FAIL`:
      return action.error?.response?.body ?? {};
    default:
      return state;
  }
}
