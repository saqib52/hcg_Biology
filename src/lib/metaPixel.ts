const DEFAULT_META_PIXEL_ID = '2065028627747597';

export const META_PIXEL_ID = (
  process.env.NEXT_PUBLIC_META_PIXEL_ID !== undefined
    ? process.env.NEXT_PUBLIC_META_PIXEL_ID
    : DEFAULT_META_PIXEL_ID
).trim();

export const IS_VALID_PIXEL_ID = /^\d+$/.test(META_PIXEL_ID);

export type MetaStandardEvent =
  | 'PageView'
  | 'ViewContent'
  | 'Lead'
  | 'SubmitApplication'
  | 'Contact';

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      push?: (...args: unknown[]) => void;
      loaded?: boolean;
      version?: string;
    };
    _fbq?: Window['fbq'];
  }
}

export function trackMetaEvent(
  eventName: MetaStandardEvent,
  params?: Record<string, string | number | boolean>
) {
  if (!IS_VALID_PIXEL_ID || typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return;
  }

  if (params) {
    window.fbq('track', eventName, params);
  } else {
    window.fbq('track', eventName);
  }
}
