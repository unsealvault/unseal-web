// হোমপেজের চিঠির ফর্ম (textarea)-তে কার্সর নেওয়ার হেল্পার।
// অন্য পেজ/লগইন থেকে ফর্মে আনতে COMPOSE_URL ব্যবহার করুন: হোমপেজ ?write=1 দেখলে নিজেই ফোকাস করে (compose-focus.tsx)।

export const COMPOSE_URL = '/?write=1';

export const scrollToForm = (): boolean => {
  const formElement = document.querySelector('textarea');
  if (!formElement) return false;
  formElement.focus();
  formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
  return true;
};

// লগইন না থাকলে এই URL-এ যেতে হয়; লগইনের পর COMPOSE_URL-এ ফিরে ফর্মে ফোকাস হয়
export const LOGIN_THEN_COMPOSE_URL = `/login?redirect=${encodeURIComponent(COMPOSE_URL)}`;
