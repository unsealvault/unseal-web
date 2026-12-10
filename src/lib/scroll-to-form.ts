// Helper to put the cursor in the home-page letter form (textarea).
// From other pages/login use COMPOSE_URL: the home page focuses the form on ?write=1 (compose-focus.tsx).

export const COMPOSE_URL = '/?write=1';

export const scrollToForm = (): boolean => {
  const formElement = document.querySelector('textarea');
  if (!formElement) return false;
  formElement.focus();
  formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
  return true;
};

// If not logged in, go to this URL; after login return to COMPOSE_URL to focus the form
export const LOGIN_THEN_COMPOSE_URL = `/login?redirect=${encodeURIComponent(COMPOSE_URL)}`;
