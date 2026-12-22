declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    va?: (...args: unknown[]) => void;
  }
}

export type ConversionEvent = 'call_click' | 'whatsapp_click' | 'review_click';

/**
 * Lightweight conversion event hook.
 * Automatically forwards to GA4 (gtag) or Vercel Web Analytics (va) when connected.
 */
export function trackEvent(event: ConversionEvent, location: string) {
  try {
    window.gtag?.('event', event, { event_category: 'lead', event_label: location });
    window.va?.('event', { name: event, data: { location } });
  } catch {
    // Analytics must never interrupt navigation or dialing
  }
}

