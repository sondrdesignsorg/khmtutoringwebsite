export const GOOGLE_ANALYTICS_ID = 'G-3EZ821DHXC';
export const GOOGLE_ADS_ID = 'AW-17881935420';

export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === 'function') {
    w.gtag('event', name, params ?? {});
  }
}

export function trackFormSubmission(formSource: 'contact' | 'group_sat', subject: string) {
  const name = formSource === 'contact' ? 'consultation_submit' : 'group_sat_fit_submit';
  trackEvent(name, { send_to: GOOGLE_ANALYTICS_ID, form_source: formSource, subject });
}
