'use client';

import { useEffect } from 'react';

import { scrollToForm } from '@/lib/scroll-to-form';

/**
 * হোমপেজ ?write=1 দিয়ে খুললে চিঠির ফর্মের textarea-তে কার্সর নিয়ে যায়
 * (pricing ক্যালকুলেটর বা লগইনের পর রিডাইরেক্ট থেকে আসার জন্য)।
 */
export default function ComposeFocus() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('write') !== '1') return;

    // একবার কাজ করলে URL থেকে প্যারামিটার সরিয়ে দিই, যেন রিফ্রেশে আবার না হয়
    params.delete('write');
    const qs = params.toString();
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`,
    );

    // ফর্ম রেন্ডার হতে একটু সময় লাগতে পারে, তাই কয়েকবার চেষ্টা
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (scrollToForm() || tries >= 20) window.clearInterval(timer);
    }, 150);

    return () => window.clearInterval(timer);
  }, []);

  return null;
}
