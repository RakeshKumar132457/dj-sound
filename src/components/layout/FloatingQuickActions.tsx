import { MessageCircle, Phone } from "lucide-react";
import type { Locale } from "@/types/event";
import { DJ_CONFIG } from "@/data/mahadev";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface FloatingQuickActionsProps {
  locale: Locale;
}

/**
 * Compact 1-tap Call & WhatsApp dock for effortless contact from any section.
 */
export function FloatingQuickActions({ locale }: FloatingQuickActionsProps) {
  const waUrl = buildWhatsAppUrl(
    DJ_CONFIG.whatsappNumber,
    locale === "hi"
      ? "नमस्ते महादेव डीजे साउंड! मुझे बुकिंग और रेट की जानकारी चाहिए।"
      : "Namaste Mahadev DJ Sound! I'd like to inquire about booking & rates."
  );

  return (
    <aside
      aria-label={locale === "hi" ? "त्वरित संपर्क बटन" : "Quick contact shortcuts"}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 flex items-center gap-2 rounded-full border border-marigold-light/30 bg-velvet-950/95 p-1.5 shadow-elevated backdrop-blur-md"
    >
      <a
        href={`tel:${DJ_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-ivory-50 transition hover:bg-marigold-light hover:text-velvet-950"
      >
        <Phone className="h-3.5 w-3.5 text-marigold-light" aria-hidden="true" />
        <span>{locale === "hi" ? "कॉल करें" : "Call"}</span>
      </a>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
      >
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{locale === "hi" ? "व्हाट्सएप" : "WhatsApp"}</span>
      </a>
    </aside>
  );
}
