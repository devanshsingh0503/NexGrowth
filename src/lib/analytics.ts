/**
 * Safely pushes a custom conversion or engagement event to Google Analytics 4 (gtag).
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === 'undefined') return;
  const w = window as typeof window & {
    gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
  };
  if (typeof w.gtag === 'function') {
    w.gtag('event', eventName, params);
  }
}
