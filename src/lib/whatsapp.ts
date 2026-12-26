import type { BookingInquiry } from "@/types/event";

/**
 * Formats a clean, structured WhatsApp booking inquiry in English or Hindi.
 */
export function formatDjInquiryMessage(inquiry: BookingInquiry): string {
  const isHindi = inquiry.locale === "hi";
  const header = isHindi
    ? "नमस्ते महादेव डीजे साउंड! मुझे अपने कार्यक्रम के लिए बुकिंग जानकारी चाहिए:"
    : "Namaste Mahadev DJ Sound! I'd like to inquire about booking for an event:";

  const lines = [
    header,
    "",
    isHindi
      ? `• नाम: ${inquiry.name.trim()}`
      : `• Name: ${inquiry.name.trim()}`,
    isHindi
      ? `• मोबाइल नंबर: ${inquiry.phone.trim()}`
      : `• Phone / WhatsApp: ${inquiry.phone.trim()}`,
    isHindi
      ? `• गांव / शहर: ${inquiry.village.trim()}`
      : `• Village / City: ${inquiry.village.trim()}`,
    isHindi
      ? `• कार्यक्रम: ${inquiry.eventType}`
      : `• Event Type: ${inquiry.eventType}`,
    isHindi
      ? `• तारीख: ${inquiry.date || "लचीली / अभी तय नहीं"}`
      : `• Preferred Date: ${inquiry.date || "Flexible"}`,
    isHindi
      ? `• अनुमानित मेहमान: ${inquiry.guests}`
      : `• Estimated Guests: ${inquiry.guests}`,
  ];

  if (inquiry.notes.trim()) {
    lines.push(
      isHindi
        ? `• सेटअप व विवरण: ${inquiry.notes.trim()}`
        : `• Setup & Notes: ${inquiry.notes.trim()}`
    );
  }

  return lines.join("\n");
}

/**
 * Builds an official wa.me deep link with clean digits and URL-encoded message.
 */
export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
