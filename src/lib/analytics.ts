export type GaContactMethod = "phone" | "whatsapp" | "maps";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getGaMeasurementId(): string | null {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  return id || null;
}

function sendGtagEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  const measurementId = getGaMeasurementId();
  if (measurementId && typeof window.gtag === "function") {
    window.gtag("event", eventName, {
      ...params,
      send_to: measurementId,
    });
    return;
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...params,
    });
  }
}

export function trackPageView(pagePath: string, pageTitle?: string) {
  if (typeof window === "undefined") return;
  const measurementId = getGaMeasurementId();
  if (!measurementId || typeof window.gtag !== "function") return;

  window.gtag("event", "page_view", {
    page_path: pagePath,
    page_location: window.location.href,
    page_title: pageTitle ?? document.title,
    send_to: measurementId,
  });
}

export function trackContactClick({
  method,
  location,
  label,
}: {
  method: GaContactMethod;
  location: string;
  label?: string;
}) {
  sendGtagEvent("contact_click", {
    contact_method: method,
    ui_location: location,
    ...(label ? { item_label: label } : {}),
  });
}

export function trackBookingEnquiry({
  checkIn,
  checkOut,
  guests,
  source,
}: {
  checkIn: string;
  checkOut: string;
  guests: number;
  source: string;
}) {
  sendGtagEvent("generate_lead", {
    lead_source: source,
    check_in_date: checkIn,
    check_out_date: checkOut,
    guest_count: guests,
  });
}

export function trackRoomView({
  roomId,
  roomName,
}: {
  roomId: string;
  roomName: string;
}) {
  sendGtagEvent("view_item", {
    item_id: roomId,
    item_name: roomName,
    item_category: "Hotel Room",
  });
}

export function trackNewsletterSubmit({
  status,
}: {
  status: "subscribed" | "unconfigured" | "error";
}) {
  sendGtagEvent("form_submit", {
    form_name: "blog_newsletter",
    submission_status: status,
  });
}
