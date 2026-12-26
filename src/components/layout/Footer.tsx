import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Locale } from "@/types/event";
import { DJ_CONFIG, NAV_ITEMS, UI_COPY } from "@/data/mahadev";
import { withBasePath } from "@/lib/assetPath";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    DJ_CONFIG.whatsappNumber,
    locale === "hi"
      ? "नमस्ते महादेव डीजे साउंड! मुझे अपने कार्यक्रम के लिए बुकिंग की जानकारी चाहिए।"
      : "Namaste Mahadev DJ Sound! I'd like to inquire about sound & DJ booking."
  );

  return (
    <footer className="bg-velvet-950 pb-20 text-ivory-100">
      <div className="marwar-band" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Service Area Column */}
          <div className="lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-velvet-900 ring-1 ring-marigold-light/30">
                <Image
                  src={withBasePath("/images/logo.svg")}
                  alt=""
                  width={34}
                  height={34}
                  loading="lazy"
                />
              </span>
              <div>
                <p className="font-display text-2xl font-semibold text-ivory-50">
                  {DJ_CONFIG.brandName[locale]}
                </p>
                <p className="text-xs text-marigold-light">
                  {DJ_CONFIG.region[locale]}
                </p>
              </div>
            </a>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory-200/80">
              {locale === "hi"
                ? "भद्राजून, जसोल, बालोतरा और जोधपुर में शादी, बारात पिकअप, भजन संध्या, माताजी जागरण और भागवत कथा के लिए भरोसेमंद साउंड, ट्रस लाइटिंग और अनुभवी ऑपरेटर टीम।"
                : "Trusted Marwar wedding DJ stages, Bolero Baraat pickups, and clear devotional PA setups for Bhajan Sandhya, Jagran & Bhagwat Katha across Bhadrajun, Jasol, Balotra, and Jodhpur."}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.whatsappChat[locale]}</span>
              </a>
              <a
                href={`tel:${DJ_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-ivory-50 transition hover:border-marigold-light hover:text-marigold-light"
              >
                <Phone className="h-4 w-4 text-marigold-light" aria-hidden="true" />
                <span>{DJ_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-lg font-semibold text-ivory-50">
              {locale === "hi" ? "सीधा संपर्क" : "Direct Contact"}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory-200/80">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-marigold-light"
                  aria-hidden="true"
                />
                <span>{DJ_CONFIG.address[locale]}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-marigold-light"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${DJ_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                  className="transition hover:text-marigold-light"
                >
                  {DJ_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-marigold-light"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${DJ_CONFIG.email}`}
                  className="transition hover:text-marigold-light"
                >
                  {DJ_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock
                  className="h-4 w-4 shrink-0 text-marigold-light"
                  aria-hidden="true"
                />
                <span>{DJ_CONFIG.hours[locale]}</span>
              </li>
            </ul>
          </div>

          {/* Sections */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-lg font-semibold text-ivory-50">
              {locale === "hi" ? "पेज के हिस्से" : "Sections"}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory-200/80">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition hover:text-marigold-light"
                  >
                    {item.label[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-ivory-200/65 sm:flex-row">
          <p>
            &copy; {year} {DJ_CONFIG.brandName[locale]}.{" "}
            {locale === "hi"
              ? "मारवाड़ के हर शुभ अवसर की विश्वसनीय आवाज़।"
              : "Serving Weddings, Jagrans & Satsangs across Marwar."}
          </p>
          <p>{DJ_CONFIG.tagline[locale]}</p>
        </div>
      </div>
    </footer>
  );
}
