export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === 'function') {
    w.gtag('event', name, params ?? {});
  }
}

export function trackConsultationSubmit(formSource: 'contact' | 'group_sat', subject: string) {
  trackEvent('consultation_submit', { form_source: formSource, subject });
}
