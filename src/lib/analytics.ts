const isDev = import.meta.env.DEV;

/**
 * Canonical analytics event names. Backend/analytics wiring lands in a later
 * milestone; for now `track` is a no-op that logs in development only.
 */
export type AnalyticsEvent =
  | 'cta_click'
  | 'chat_started'
  | 'chat_message_sent'
  | 'booking_reached'
  | 'lead_submitted'
  | 'pricing_toggle';

export function track(event: AnalyticsEvent, properties?: Record<string, unknown>): void {
  if (isDev) {
    console.debug(`[analytics] ${event}`, properties ?? {});
  }
}
