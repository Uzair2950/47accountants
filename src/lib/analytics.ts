export type ConversionName =
  | "whatsapp_click"
  | "email_click"
  | "phone_click"
  | "report_download"
  | "quote_request"
  | "contact_message"
  | "consultation_request"
  | "newsletter_subscription"
  | "outsourcing_enquiry"
  | "calendly_booking";

interface ConversionDetail {
  name: ConversionName;
  path: string;
}

type DataLayerWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

/**
 * Emits a privacy-safe conversion signal without collecting form contents.
 * If a consent-managed tag manager has already created dataLayer, the same
 * event is made available there. GA4 delivery separately requires consent.
 */
export const trackConversion = (name: ConversionName, dimensions: { service_slug?: string; audience_type?: string; report_name?: string } = {}): void => {
  if (typeof window === "undefined") return;

  const detail: ConversionDetail = { name, path: window.location.pathname };
  window.dispatchEvent(new CustomEvent<ConversionDetail>("47a:conversion", { detail }));

  if (enabled) send(name, { page_path: detail.path, ...dimensions });
  const analyticsWindow = window as DataLayerWindow;
  if (loaded && !enabled) return;
  analyticsWindow.dataLayer?.push({
    event: "website_conversion",
    conversion_name: name,
    page_path: detail.path,
  });
};

// Public web stream ID. Builds may override it or set an empty value to disable GA4.
const id = import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim() ?? "G-Y63KT4SFT6";
export const measurementId = /^G-[A-Z0-9]+$/.test(id) ? id : "";
let enabled = false;
let loaded = false;
let lastPath = "";

function send(name: string, params: Record<string, string>) {
  (window as DataLayerWindow).gtag?.("event", name, {
    ...params, send_to: measurementId, page_location: location.origin + location.pathname,
  });
}

export function setMeasurement(allow: boolean) {
  if (!measurementId || enabled === allow) return;
  const w = window as DataLayerWindow;
  enabled = allow;
  Reflect.set(w, "ga-disable-" + measurementId, !allow);
  if (!allow) {
    lastPath = "";
    return;
  }
  if (loaded) return;
  loaded = true;
  w.dataLayer ??= [];
  w.gtag ??= function () {
    // Google's queue consumes the arguments object, including before script load.
    w.dataLayer?.push(arguments);
  };
  w.gtag("js", new Date());
  // The tag owns the initial view. React Router reports subsequent path changes.
  lastPath = location.pathname;
  w.gtag("config", measurementId, {
    send_page_view: true, allow_google_signals: false, allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.appendChild(script);
}

export function trackJourney(name: "calculator_complete" | "quote_intent" | "quote_start" | "quote_verification" | "quote_failed", audience?: "firm" | "business") {
  if (enabled) send(name, { page_path: location.pathname, ...(audience ? { audience_type: audience } : {}) });
}

export function recordPage(path: string) {
  if (!enabled || lastPath === path) return;
  send("page_view", {
    page_title: document.title,
    page_referrer: lastPath ? location.origin + lastPath : document.referrer.split(/[?#]/)[0],
  });
  lastPath = path;
}
