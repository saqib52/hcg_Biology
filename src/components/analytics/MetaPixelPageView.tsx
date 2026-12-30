'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { trackMetaEvent } from '@/lib/metaPixel';

export function MetaPixelPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedUrlRef = useRef<string | null>(null);

  useEffect(() => {
    const query = searchParams?.toString();
    const url = query ? `${pathname}?${query}` : pathname;

    // Initial PageView is already fired by the base <Script> snippet.
    if (lastTrackedUrlRef.current === null) {
      lastTrackedUrlRef.current = url;
      return;
    }

    if (lastTrackedUrlRef.current !== url) {
      lastTrackedUrlRef.current = url;
      trackMetaEvent('PageView');
    }
  }, [pathname, searchParams]);

  // Global delegated listener for all WhatsApp link clicks across the site.
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com/"]');
      if (!anchor) return;

      const label = (anchor.getAttribute('aria-label') || anchor.textContent || '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 60);

      trackMetaEvent('Contact', {
        content_name: 'WhatsApp Click',
        button_label: label || 'WhatsApp',
        page_path: window.location.pathname,
      });
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}
