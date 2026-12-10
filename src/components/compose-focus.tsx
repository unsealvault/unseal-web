'use client';

import { useEffect } from 'react';

import { scrollToForm } from '@/lib/scroll-to-form';

/**
 * Focuses the letter textarea when the home page opens with ?write=1
 * (used by the pricing calculator and post-login redirects).
 */
export default function ComposeFocus() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('write') !== '1') return;

    // Remove the param from the URL after running once, so a refresh doesn't repeat it
    params.delete('write');
    const qs = params.toString();
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`,
    );

    // The form may render late, so retry a few times
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (scrollToForm() || tries >= 20) window.clearInterval(timer);
    }, 150);

    return () => window.clearInterval(timer);
  }, []);

  return null;
}
