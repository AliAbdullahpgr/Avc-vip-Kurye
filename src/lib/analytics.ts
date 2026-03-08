export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";

export type LeadEventName = "click_phone" | "click_whatsapp";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function hasAnalytics() {
  return Boolean(GA_MEASUREMENT_ID);
}

export function trackPageView(url: string) {
  if (!hasAnalytics() || typeof window === "undefined" || !window.gtag) {
    return;
  }

  window.gtag("config", GA_MEASUREMENT_ID, {
    page_path: url,
  });
}

export function trackLeadEvent(name: LeadEventName, location: string, href?: string) {
  if (!hasAnalytics() || typeof window === "undefined" || !window.gtag) {
    return;
  }

  window.gtag("event", name, {
    event_category: "lead",
    event_label: location,
    location,
    link_url: href,
  });
}
