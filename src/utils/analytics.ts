declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() ?? '';
const VALID_GA_ID_PATTERN = /^G-[A-Z0-9]{4,20}$/i;

let initialized = false;

export function isAnalyticsConfigured(): boolean {
  return (
    (typeof window !== 'undefined' && typeof window.gtag === 'function') ||
    VALID_GA_ID_PATTERN.test(GA_MEASUREMENT_ID)
  );
}

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') {
    return;
  }

  initialized = true;

  // Ensure dataLayer and gtag exist even if blocked by an ad-blocker
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
  }

  // Optionally configure an explicit GA4 Measurement ID if provided via env
  if (VALID_GA_ID_PATTERN.test(GA_MEASUREMENT_ID)) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_title: document.title,
      page_location: window.location.href,
    });
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', eventName, params);
}
