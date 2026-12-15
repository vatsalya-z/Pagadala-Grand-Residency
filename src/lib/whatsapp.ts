import { businessConfig } from "@/config/business";
import { formatReadableDate } from "@/lib/utils";

export interface BookingEnquiryParams {
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  roomName?: string;
}

/**
 * Formats a clear WhatsApp / front-desk enquiry message without claiming live room availability.
 */
export function buildEnquiryMessage({
  checkIn,
  checkOut,
  guests,
  roomName,
}: BookingEnquiryParams): string {
  const lines = [
    `Hello ${businessConfig.name}, I would like to enquire about room availability.`,
  ];

  if (roomName) {
    lines.push(`Room Preference: ${roomName}`);
  }
  if (checkIn) {
    lines.push(`Check-in Date: ${formatReadableDate(checkIn)}`);
  }
  if (checkOut) {
    lines.push(`Check-out Date: ${formatReadableDate(checkOut)}`);
  }
  if (guests) {
    lines.push(`Guests: ${guests}`);
  }

  lines.push("Please share availability and tariff details. Thank you.");
  return lines.join("\n");
}

/**
 * Returns a https://wa.me/... URL if a verified WhatsApp number is configured, otherwise null.
 */
export function buildWhatsAppUrl(message: string): string | null {
  const raw = businessConfig.contact.whatsappNumber;
  if (!raw) return null;

  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Returns a tel: URL if a verified phone number is configured, otherwise null.
 */
export function buildPhoneHref(): string | null {
  const raw = businessConfig.contact.phone;
  if (!raw) return null;

  const cleaned = raw.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : null;
}
