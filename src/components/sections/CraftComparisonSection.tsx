import Image from "next/image";
import { CheckCircle2, Flame, Music2, ShieldCheck } from "lucide-react";
import type { Locale } from "@/types/event";
import { CRAFT_COMPARISON, EVENT_DAY_STEPS } from "@/data/mahadev";
import { withBasePath } from "@/lib/assetPath";

interface CraftComparisonSectionProps {
  locale: Locale;
}

export function CraftComparisonSection({
  locale,
}: CraftComparisonSectionProps) {
  return (
    <section
      id="craft"
      className="border-y border-ivory-200 bg-ivory-100/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Banner: Live Digital Console Feature */}
        <div
          data-reveal
          className="overflow-hidden rounded-3xl border border-ivory-200 bg-white shadow-card"
        >
          <div className="grid items-center lg:grid-cols-12">
            <div className="p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-saffron">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === "hi"
                    ? "क्लब डीजे नहीं — पारिवारिक व धार्मिक साउंड विशेषज्ञ"
                    : "Built for Rajasthani Families — Not Loud Nightclubs"}
                </span>
              </p>

              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-velvet-950 sm:text-4xl">
                {locale === "hi"
                  ? "शादी का दमदार माहौल भी, भजन संध्या की मधुर शांति भी"
                  : "Two Different Worlds of Sound — Tuned Right for Both"}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {locale === "hi"
                  ? "बहुत से डीजे वाले जागरण और कथा में भी शादी जैसा तेज बेस चला देते हैं जिससे माइक में सीटी बजती है। हम हर कार्यक्रम के लिए अलग डिजिटल मिक्सर सेटिंग, सही स्पीकर पोजिशन और अनुभवी ऑपरेटर लाते हैं।"
                  : "Many DJ setups blast harsh bass even during a Jagran or Katha — causing screeching mics and tired ears. We bring dedicated live digital mixing, singer stage monitors, and trained operators tailored to each ceremony."}
              </p>
            </div>

            <div className="relative aspect-[16/10] w-full bg-velvet-950 lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[320px]">
              <Image
                src={withBasePath("/images/mahadev/sound-console.webp")}
                alt={
                  locale === "hi"
                    ? "राजस्थानी कार्यक्रम के लिए तैयार डिजिटल लाइव साउंड मिक्सर और दो कॉर्डलेस माइक"
                    : "Digital live audio mixing console and wireless microphones prepared before an evening Rajasthan program"
                }
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 620px, 96vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-velvet-950/80 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 text-xs font-semibold text-marigold-light sm:text-sm">
                {locale === "hi"
                  ? "लाइव डिजिटल मिक्सर व कॉर्डलेस माइक — हर भजन, हर प्रवचन एकदम साफ"
                  : "Live Digital Mixer & Wireless Mics — Every Bhajan & Katha Word Clear"}
              </p>
            </div>
          </div>

          {/* Side-by-Side Shadi vs Devotional Craft Split */}
          <div className="grid border-t border-ivory-200 md:grid-cols-2">
            <div className="border-b border-ivory-200 p-6 sm:p-8 md:border-b-0 md:border-r">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-crimson-soft px-3 py-1 text-xs font-bold text-crimson">
                <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{CRAFT_COMPARISON.shadi.badge[locale]}</span>
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-velvet-950">
                {CRAFT_COMPARISON.shadi.title[locale]}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-ink">
                {CRAFT_COMPARISON.shadi.points.map((pt) => (
                  <li key={pt.en} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                      aria-hidden="true"
                    />
                    <span>{pt[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-saffron-soft/35 p-6 sm:p-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-saffron-soft px-3 py-1 text-xs font-bold text-saffron">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{CRAFT_COMPARISON.devotional.badge[locale]}</span>
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-velvet-950">
                {CRAFT_COMPARISON.devotional.title[locale]}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-ink">
                {CRAFT_COMPARISON.devotional.points.map((pt) => (
                  <li key={pt.en} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                      aria-hidden="true"
                    />
                    <span>{pt[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 4-Step Event-Day Promise Timeline */}
        <div className="mt-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-saffron">
            {locale === "hi"
              ? "बुकिंग से विदाई / आरती तक हमारी ज़िम्मेदारी"
              : "How Your Event Day Runs With Us"}
          </p>
          <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EVENT_DAY_STEPS.map((item) => (
              <li
                key={item.step}
                data-reveal
                className="rounded-2xl border border-ivory-200 bg-white p-5 shadow-sm"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-velvet-950 font-display text-sm font-bold text-marigold-light tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-velvet-950">
                  {item.title[locale]}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.detail[locale]}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
