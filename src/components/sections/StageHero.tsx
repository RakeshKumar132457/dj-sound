"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Languages,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { EventModeId, Locale } from "@/types/event";
import {
  DJ_CONFIG,
  HERO_TRUST_FACTS,
  STAGE_SCENES,
  UI_COPY,
} from "@/data/mahadev";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface StageHeroProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onJumpToPlanner: (mode: EventModeId) => void;
}

export function StageHero({
  locale,
  onLocaleChange,
  onJumpToPlanner,
}: StageHeroProps) {
  const [activeSceneId, setActiveSceneId] = useState<EventModeId>("shadi");
  const currentScene =
    STAGE_SCENES.find((scene) => scene.id === activeSceneId) ?? STAGE_SCENES[0];

  const waUrl = buildWhatsAppUrl(
    DJ_CONFIG.whatsappNumber,
    locale === "hi"
      ? `नमस्ते महादेव डीजे साउंड! मुझे "${currentScene.title.hi}" के लिए रेट और तारीख की उपलब्धता जाननी है।`
      : `Namaste Mahadev DJ Sound! Please share rates & availability for "${currentScene.title.en}".`
  );

  return (
    <section
      id="top"
      className="marwar-canvas relative border-b border-ivory-200 py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Warm Editorial Copy & Effortless Contact Actions */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-saffron/30 bg-saffron-soft px-3.5 py-1.5 text-xs font-semibold text-saffron">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{DJ_CONFIG.auspiciousPrefix[locale]}</span>
              </span>

              <button
                type="button"
                onClick={() => onLocaleChange(locale === "en" ? "hi" : "en")}
                className="inline-flex items-center gap-1.5 rounded-full border border-ivory-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-velvet-950 shadow-sm transition hover:border-saffron hover:text-saffron"
              >
                <Languages className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
                <span>
                  {locale === "en" ? "हिन्दी में पढ़ें" : "Read in English"}
                </span>
              </button>
            </div>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-velvet-950 sm:text-5xl lg:text-[3.25rem]">
              {locale === "hi"
                ? "बारात के धमाके से जागरण की मधुर आवाज़ तक — हर शुभ अवसर का भरोसेमंद साउंड"
                : "From Wedding Baraat to All-Night Jagran — Sound Every Family Trusts"}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {locale === "hi"
                ? "कोई शोर-शराबे वाला क्लब डीजे नहीं — भद्राजून, जसोल, बालोतरा और जोधपुर में शादी-संगीत स्टेज, बोलेरो बारात पिकअप और बिना सीटी साफ भजन संध्या व भागवत कथा साउंड।"
                : "Not a noisy club DJ — authentic Rajasthani Shadi stages, Bolero Baraat pickups, and zero-whistle Bhajan Sandhya & Bhagwat Katha PA systems across Bhadrajun, Jasol, Balotra, and Jodhpur."}
            </p>

            {/* Primary Unmistakable Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-emerald-500 sm:text-base"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>{UI_COPY.askOnWhatsApp[locale]}</span>
              </a>

              <button
                type="button"
                onClick={() => onJumpToPlanner(activeSceneId)}
                className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl border-2 border-velvet-950 bg-white px-5 py-3 text-sm font-semibold text-velvet-950 transition hover:bg-velvet-950 hover:text-ivory-50 sm:text-base"
              >
                <Calculator className="h-4 w-4 text-saffron group-hover:text-marigold-light" aria-hidden="true" />
                <span>{UI_COPY.planBudget[locale]}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="mt-4">
              <a
                href={`tel:${DJ_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-velvet-950 underline decoration-saffron/60 decoration-2 underline-offset-4 transition hover:text-saffron"
              >
                <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
                <span>
                  {locale === "hi"
                    ? `सीधे फोन पर बात करें: ${DJ_CONFIG.phoneDisplay}`
                    : `Or call directly: ${DJ_CONFIG.phoneDisplay}`}
                </span>
              </a>
            </div>

            {/* Clean Inline Marwar Trust Strip (replaces cloned overlapping StatsBar) */}
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-ivory-200 pt-6 sm:grid-cols-4">
              {HERO_TRUST_FACTS.map((fact) => (
                <div key={fact.label.en}>
                  <dt className="text-xs font-medium text-ink-muted">
                    {fact.label[locale]}
                  </dt>
                  <dd className="mt-0.5 font-display text-2xl font-bold text-velvet-950">
                    {fact.value[locale]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* RIGHT: Framed Interactive 4-Occasion Stage Showcase */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[1.75rem] border border-velvet-800 bg-velvet-950 p-3 text-ivory-50 shadow-elevated sm:p-4">
              {/* Main Stage Photo Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-velvet-900">
                {STAGE_SCENES.map((scene, idx) => {
                  const isCurrent = scene.id === activeSceneId;
                  const isLcp = idx === 0;
                  return (
                    <div
                      key={scene.id}
                      aria-hidden={!isCurrent}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isCurrent ? "opacity-100" : "pointer-events-none opacity-0"
                      }`}
                    >
                      <Image
                        src={scene.image}
                        alt={scene.imageAlt[locale]}
                        fill
                        priority={isLcp}
                        fetchPriority={isLcp ? "high" : "low"}
                        loading={isLcp ? undefined : "lazy"}
                        sizes="(min-width: 1024px) 580px, 95vw"
                        className="object-cover"
                      />
                    </div>
                  );
                })}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-velvet-950/90 via-velvet-950/20 to-transparent"
                />

                {/* Real Countable Equipment Stamp Overlay (NO fake bar graph) */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="font-display text-xl font-semibold text-ivory-50 sm:text-2xl">
                    {currentScene.title[locale]}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-ivory-200/90 sm:text-sm">
                    {currentScene.caption[locale]}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-marigold-light/35 bg-velvet-950/85 px-3 py-1.5 text-xs font-semibold text-marigold-light backdrop-blur-sm">
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-marigold-light"
                      aria-hidden="true"
                    />
                    <span>{currentScene.equipmentStamp[locale]}</span>
                  </div>
                </div>
              </div>

              {/* Clean 4-Occasion Scene Switcher Rail Directly Beneath Photo */}
              <div
                role="group"
                aria-label={
                  locale === "hi"
                    ? "कार्यक्रम की झलक चुनें"
                    : "Preview setup by occasion"
                }
                className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {STAGE_SCENES.map((scene) => {
                  const active = scene.id === activeSceneId;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveSceneId(scene.id)}
                      className={`min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs font-semibold transition sm:text-center ${
                        active
                          ? "border-marigold-light bg-saffron text-white shadow-sm"
                          : "border-white/15 bg-velvet-900/90 text-ivory-200/85 hover:border-marigold-light/50 hover:text-ivory-50"
                      }`}
                    >
                      {scene.shortLabel[locale]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
