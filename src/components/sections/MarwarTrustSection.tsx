import { useId } from "react";
import { MapPin, MessageCircle, Phone, Star, Truck } from "lucide-react";
import type { Locale } from "@/types/event";
import { DJ_CONFIG, FAQS, TESTIMONIALS } from "@/data/mahadev";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface MarwarTrustSectionProps {
  locale: Locale;
}

export function MarwarTrustSection({ locale }: MarwarTrustSectionProps) {
  const faqHeadingId = useId();

  const waUrl = buildWhatsAppUrl(
    DJ_CONFIG.whatsappNumber,
    locale === "hi"
      ? "नमस्ते महादेव डीजे साउंड! मेरे गांव में कार्यक्रम के लिए एक सवाल पूछना है।"
      : "Namaste Mahadev DJ Sound! I have a quick question about an event in our village."
  );

  return (
    <section
      id="trust"
      className="border-t border-ivory-200 bg-ivory-100/75 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* TOP BAND: Marwar Service Villages + Compact Horizontal Family Reviews */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 5 cols: Local Marwar Belt Coverage Card */}
          <div
            data-reveal
            className="rounded-3xl border border-velvet-800 bg-velvet-950 p-6 text-ivory-50 shadow-elevated sm:p-8 lg:col-span-5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-saffron/20 px-3 py-1 text-xs font-bold text-marigold-light">
              <Truck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === "hi"
                  ? "हमारा मुख्य सेवा क्षेत्र"
                  : "Our Regular Marwar Route"}
              </span>
            </span>

            <h2 className="mt-3 font-display text-2xl font-semibold leading-snug text-ivory-50 sm:text-3xl">
              {locale === "hi"
                ? "भद्राजून से जसोल, बालोतरा और जोधपुर — हर गांव में समय पर पहुँच"
                : "Serving Bhadrajun, Jasol, Balotra, Jodhpur & Nearby Villages"}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-ivory-200/80">
              {locale === "hi"
                ? "हमारी गाड़ियां शादी के सावे, माताजी जागरण और 7-दिवसीय कथाओं के लिए पूरे क्षेत्र में जाती हैं। आसपास के गांवों में पहले पहुंचकर पूरा सेटअप तैयार किया जाता है।"
                : "Our sound trucks and Baraat Bolero pickup regularly cover town gardens and village courtyards across the Balotra–Jalore–Jodhpur belt."}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {DJ_CONFIG.serviceAreas.map((area) => (
                <li
                  key={area.en}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-ivory-50"
                >
                  <MapPin
                    className="h-3.5 w-3.5 text-marigold-light"
                    aria-hidden="true"
                  />
                  <span>{area[locale]}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 border-t border-white/10 pt-4 text-xs text-marigold-light/90">
              {locale === "hi"
                ? "+ बड़े कार्यक्रमों के लिए पश्चिमी राजस्थान के अन्य गांवों व शहरों में भी सेवा उपलब्ध।"
                : "+ Also available across Western Rajasthan for weddings, Jagrans & multi-day Kathas."}
            </p>
          </div>

          {/* Right 7 cols: Stacked Family Reviews (NOT a cloned 3-col centered card grid!) */}
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-saffron">
              {locale === "hi"
                ? "क्षेत्र के परिवारों का अनुभव"
                : "Trusted by Local Families & Organizers"}
            </p>

            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                data-reveal
                className="rounded-2xl border border-ivory-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <figcaption className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="font-display text-lg font-semibold text-velvet-950">
                      {item.name}
                    </span>
                    <span className="rounded-full bg-saffron-soft px-2.5 py-0.5 text-xs font-semibold text-saffron">
                      {item.village[locale]}
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      · {item.eventType[locale]}
                    </span>
                  </figcaption>

                  <div
                    className="flex items-center gap-0.5 text-marigold"
                    aria-label={
                      locale === "hi"
                        ? `5 में से ${item.rating} स्टार`
                        : `${item.rating} out of 5 stars`
                    }
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-marigold text-marigold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="mt-3 text-sm leading-relaxed text-ink">
                  &ldquo;{item.quote[locale]}&rdquo;
                </blockquote>
              </figure>
            ))}
          </div>
        </div>

        {/* BOTTOM BAND: Split Bilingual Q&A Help Desk */}
        <div
          id="faq"
          className="faq-accordion mt-16 grid gap-8 border-t border-ivory-200 pt-14 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-saffron">
              {locale === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "Quick Answers"}
            </p>
            <h2
              id={faqHeadingId}
              className="mt-2 font-display text-3xl font-semibold leading-tight text-velvet-950"
            >
              {locale === "hi"
                ? "बुकिंग से पहले मन के सवाल"
                : "Common Questions Before Booking"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {locale === "hi"
                ? "कोई और बात पूछनी हो तो बेझिझक सीधे फोन या व्हाट्सएप करें — हम हिंदी व मारवाड़ी दोनों में बात करते हैं।"
                : "Still unsure about speakers, power backup, or combo pricing? Call or WhatsApp directly — happy to guide you in Hindi, Marwari, or English."}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={`tel:${DJ_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-velvet-950 px-4 py-2 text-xs font-semibold text-ivory-50 transition hover:bg-saffron sm:text-sm"
              >
                <Phone className="h-3.5 w-3.5 text-marigold-light" aria-hidden="true" />
                <span>{DJ_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500 sm:text-sm"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === "hi" ? "व्हाट्सएप पूछें" : "Ask on WhatsApp"}</span>
              </a>
            </div>
          </div>

          <section
            aria-labelledby={faqHeadingId}
            className="space-y-3 lg:col-span-8"
          >
            {FAQS.map((faq, idx) => (
              <details
                key={faq.question.en}
                open={idx === 0}
                className="rounded-2xl border border-ivory-200 bg-white px-5 py-4 shadow-sm transition open:border-saffron/40 open:shadow-card"
              >
                <summary className="font-display text-base font-semibold text-velvet-950 sm:text-lg">
                  {faq.question[locale]}
                </summary>
                <p className="mt-3 border-t border-ivory-100 pt-3 pl-7 text-sm leading-relaxed text-ink-muted">
                  {faq.answer[locale]}
                </p>
              </details>
            ))}
          </section>
        </div>
      </div>
    </section>
  );
}
