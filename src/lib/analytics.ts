"use client";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrName: string | Date,
      params?: Record<string, unknown>
    ) => void;
  }
}

export type TrackEventName =
  | "generate_lead"
  | "demo_class_request"
  | "phone_click"
  | "gbp_click";

export function trackEvent(
  eventName: TrackEventName,
  params?: Record<string, string | number | boolean | undefined>
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("event", eventName, params);
}
