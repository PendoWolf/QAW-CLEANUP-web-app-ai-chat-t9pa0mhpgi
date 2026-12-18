// Pendo Track Events. The Pendo agent attaches the visitor and account to every event,
// so callers pass only event-specific properties.
type TrackProperties = Record<string, string | number | boolean>;

declare global {
  interface Window {
    pendo?: {
      track: (event: string, properties?: TrackProperties) => void;
    };
  }
}

/** Sends a Pendo Track Event. Does nothing when the Pendo agent isn't loaded, and never throws. */
export function trackEvent(event: string, properties?: TrackProperties): void {
  try {
    window.pendo?.track(event, properties);
  } catch (e) {
    console.warn("Pendo track failed", e);
  }
}

/** The number of days a trip covers, counting both the start and end dates. */
export function tripLengthDays(startDate: string, endDate: string): number {
  const days = Math.round((Date.parse(endDate) - Date.parse(startDate)) / 86_400_000) + 1;
  return Number.isFinite(days) ? days : 0;
}
