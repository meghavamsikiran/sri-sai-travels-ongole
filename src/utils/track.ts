import { track } from '@vercel/analytics';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConversionEvent = 'call_click' | 'whatsapp_click' | 'quote_draft_open' | 'review_click' | 'search_select';

/**
 * Lightweight conversion event hook.
 * Automatically forwards to GA4 (gtag) or Vercel Web Analytics (va) when connected.
 */
export function trackEvent(event: ConversionEvent, location: string) {
  try {
    window.gtag?.('event', event, { event_category: 'lead', event_label: location });
  } catch {
    // Analytics must never interrupt navigation or dialing
  }
  try {
    track(event, { location });
  } catch {
    // A blocked analytics script must not interrupt the customer's action.
  }
}

