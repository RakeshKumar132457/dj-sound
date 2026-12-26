"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Clock,
  Flame,
  Lightbulb,
  MessageCircle,
  Mic,
  Minus,
  Plus,
  Sparkles,
  Truck,
  Users,
  Volume2,
  Zap,
} from "lucide-react";
import type { EventModeId, Locale, LocalizedText } from "@/types/event";
import {
  DJ_CONFIG,
  RIG_ADDONS,
  SERVICE_PACKAGES,
  VENUE_TIERS,
} from "@/data/mahadev";
import { calculateRigEstimate } from "@/lib/estimator";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface SetupPlannerSectionProps {
  locale: Locale;
  activeMode: EventModeId;
  onModeChange: (mode: EventModeId) => void;
  onApplyEstimateToBooking: (payload: {
    mode: EventModeId;
    guestsCount: number;
    notes: LocalizedText;
  }) => void;
}

const EVENT_MODES: {
  id: EventModeId;
  label: LocalizedText;
  sub: LocalizedText;
}[] = [
  {
    id: "shadi",
    label: { en: "Shadi & Sangeet", hi: "शादी व संगीत" },
    sub: { en: "Stage & Dance Floor", hi: "स्टेज व डांस फ्लोर" },
  },
  {
    id: "baraat",
    label: { en: "Baraat Pickup", hi: "बारात पिकअप" },
    sub: { en: "Mobile Bolero Rig", hi: "बोलेरो डीजे गाड़ी" },
  },
  {
    id: "jagran",
    label: { en: "Bhajan / Jagran", hi: "भजन / जागरण" },
    sub: { en: "Live Singers & Mics", hi: "लाइव गायक व माइक" },
  },
  {
    id: "satsang",
    label: { en: "Satsang / Katha", hi: "सत्संग / कथा" },
    sub: { en: "Clear Pandal Speech", hi: "पांडाल प्रवचन PA" },
  },
];

const ADDON_ICONS: Record<string, React.ReactNode> = {
  "truss-sharpy": <Sparkles className="h-4 w-4" aria-hidden="true" />,
  "live-singer-pack": <Mic className="h-4 w-4" aria-hidden="true" />,
  "silent-dg": <Zap className="h-4 w-4" aria-hidden="true" />,
  "cold-pyro-fog": <Flame className="h-4 w-4" aria-hidden="true" />,
  "baraat-combo": <Truck className="h-4 w-4" aria-hidden="true" />,
};

export function SetupPlannerSection({
  locale,
  activeMode,
  onModeChange,
  onApplyEstimateToBooking,
}: SetupPlannerSectionProps) {
  const prevModeRef = useRef<EventModeId>(activeMode);
  const [guests, setGuests] = useState(600);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(() =>
    RIG_ADDONS.filter((a) => a.defaultFor.includes(activeMode)).map((a) => a.id)
  );

  // Keep default add-ons aligned even when activeMode changes externally (from Hero / Packages)
  useEffect(() => {
    if (prevModeRef.current === activeMode) return;
    prevModeRef.current = activeMode;
    const defaults = RIG_ADDONS.filter((a) =>
      a.defaultFor.includes(activeMode)
    ).map((a) => a.id);
    setSelectedAddons(defaults);
  }, [activeMode]);

  const handleSelectMode = (mode: EventModeId) => {
    onModeChange(mode);
  };

  const visibleAddons = useMemo(
    () =>
      activeMode === "baraat"
        ? RIG_ADDONS.filter((a) => a.id !== "baraat-combo")
        : RIG_ADDONS,
    [activeMode]
  );

  const toggleAddon = (addonId: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const adjustGuests = (delta: number) => {
    setGuests((prev) => Math.max(100, Math.min(1500, prev + delta)));
  };

  const estimate = useMemo(
    () =>
      calculateRigEstimate(
        { eventMode: activeMode, guests, addonIds: selectedAddons },
        RIG_ADDONS
      ),
    [activeMode, guests, selectedAddons]
  );

  const currentModeMeta =
    EVENT_MODES.find((m) => m.id === activeMode) ?? EVENT_MODES[0];

  const hasBeams = selectedAddons.includes("truss-sharpy");
  const hasPyro = selectedAddons.includes("cold-pyro-fog");
  const hasDg = selectedAddons.includes("silent-dg");

  const chosenAddons = visibleAddons.filter((a) =>
    selectedAddons.includes(a.id)
  );
  const chosenAddonNamesEn = chosenAddons.map((a) => a.label.en);
  const chosenAddonNamesHi = chosenAddons.map((a) => a.label.hi);

  const formattedSummaryByLocale: LocalizedText = {
    en: `Event: ${currentModeMeta.label.en} | Guests: ~${guests} | Speakers: ${estimate.speakerConfig.en} | Mics: ${estimate.packing.micsKit.en} | Add-ons: ${chosenAddonNamesEn.length ? chosenAddonNamesEn.join(", ") : "Standard"} | Est. Budget: ₹${estimate.minPrice.toLocaleString("en-IN")} – ₹${estimate.maxPrice.toLocaleString("en-IN")}`,
    hi: `कार्यक्रम: ${currentModeMeta.label.hi} | मेहमान: ~${guests} | स्पीकर: ${estimate.speakerConfig.hi} | माइक: ${estimate.packing.micsKit.hi} | अतिरिक्त: ${chosenAddonNamesHi.length ? chosenAddonNamesHi.join(", ") : "स्टैंडर्ड"} | अनुमानित बजट: ₹${estimate.minPrice.toLocaleString("en-IN")} – ₹${estimate.maxPrice.toLocaleString("en-IN")}`,
  };
  const formattedSummary = formattedSummaryByLocale[locale];

  const directWhatsAppUrl = buildWhatsAppUrl(
    DJ_CONFIG.whatsappNumber,
    locale === "hi"
      ? `नमस्ते महादेव डीजे साउंड! मैंने वेबसाइट पर यह सामान व बजट हिसाब बनाया है:\n\n${formattedSummary}\n\nकृपया तारीख की उपलब्धता और फाइनल रेट बताएं।`
      : `Namaste Mahadev DJ Sound! I built this equipment & budget estimate on your website:\n\n${formattedSummary}\n\nPlease share date availability & final quote.`
  );

  const handleApplyToForm = () => {
    onApplyEstimateToBooking({
      mode: activeMode,
      guestsCount: guests,
      notes: formattedSummaryByLocale,
    });
  };

  return (
    <section
      id="planner"
      className="relative overflow-x-clip bg-velvet-950 py-16 text-ivory-50 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clear Centered-Left Heading */}
        <div data-reveal className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-marigold-light">
            {locale === "hi"
              ? "सामान व खर्च का सीधा हिसाब"
              : "Vehicle Packing List & Budget Estimator"}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ivory-50 sm:text-4xl">
            {locale === "hi"
              ? "अपना कार्यक्रम व मेहमान चुनें — जानें गाड़ी में क्या-क्या सामान आएगा"
              : "Pick Your Venue Size & Gear — See Exactly What Arrives"}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ivory-200/80">
            {locale === "hi"
              ? "कोई उलझाऊ टेक्निकल ग्राफ नहीं — सीधे देखें कितने स्पीकर बॉक्स, कितने माइक, कौनसी लाइट, कितने ऑपरेटर और कितना अनुमानित खर्च होगा।"
              : "No confusing audio charts — get a plain checklist of speaker boxes, mics, lights, power backup, operator crew, and an honest budget range."}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT: 3 Easy Visual Steps */}
          <div className="space-y-6 lg:col-span-7">
            {/* STEP 1: Choose Celebration */}
            <div className="rounded-3xl border border-white/15 bg-velvet-900/90 p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-marigold-light">
                {locale === "hi"
                  ? "कदम 1 · किस अवसर का कार्यक्रम है?"
                  : "Step 1 · Select Your Occasion"}
              </p>

              <div className="mt-3.5 grid grid-cols-2 gap-3">
                {EVENT_MODES.map((mode) => {
                  const isActive = mode.id === activeMode;
                  const pkg = SERVICE_PACKAGES.find(
                    (p) => p.category === mode.id
                  );
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleSelectMode(mode.id)}
                      className={`flex min-h-[64px] items-center gap-3 rounded-2xl border p-2.5 text-left transition sm:p-3 ${
                        isActive
                          ? "border-marigold-light bg-saffron/25 text-ivory-50 shadow-glow"
                          : "border-white/10 bg-white/[0.04] text-ivory-200/85 hover:border-white/25 hover:bg-white/[0.08]"
                      }`}
                    >
                      {pkg && (
                        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                          <Image
                            src={pkg.image}
                            alt=""
                            fill
                            loading="lazy"
                            sizes="56px"
                            className="object-cover"
                          />
                        </span>
                      )}
                      <span className="min-w-0">
                        <span className="block font-display text-sm font-semibold leading-tight sm:text-base">
                          {mode.label[locale]}
                        </span>
                        <span className="mt-0.5 block truncate text-[11px] text-marigold-light/85">
                          {mode.sub[locale]}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: Venue & Crowd Size (3 Plain Cards + Simple -/+ Stepper) */}
            <div className="rounded-3xl border border-white/15 bg-velvet-900/90 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-marigold-light">
                  {locale === "hi"
                    ? "कदम 2 · जगह और मेहमानों की संख्या चुनें"
                    : "Step 2 · Venue Space & Guest Count"}
                </p>

                {/* Accessible Fine-Tune Stepper */}
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-velvet-950/90 px-2 py-1">
                  <button
                    type="button"
                    onClick={() => adjustGuests(-100)}
                    disabled={guests <= 100}
                    aria-label={
                      locale === "hi" ? "100 मेहमान कम करें" : "Decrease by 100 guests"
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-ivory-50 transition hover:bg-saffron disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="inline-flex min-w-[105px] items-center justify-center gap-1.5 px-1 text-xs font-bold text-marigold-light tabular-nums sm:text-sm">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {guests >= 1500
                        ? "1,500+"
                        : guests.toLocaleString("en-IN")}{" "}
                      {locale === "hi" ? "लोग" : "Guests"}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustGuests(100)}
                    disabled={guests >= 1500}
                    aria-label={
                      locale === "hi" ? "100 मेहमान बढ़ाएं" : "Increase by 100 guests"
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-ivory-50 transition hover:bg-saffron disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
                {VENUE_TIERS.map((tier) => {
                  const isActive =
                    (tier.guests === 200 && guests <= 250) ||
                    (tier.guests === 600 && guests > 250 && guests <= 900) ||
                    (tier.guests === 1200 && guests > 900);
                  return (
                    <button
                      key={tier.guests}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setGuests(tier.guests)}
                      className={`rounded-2xl border p-3.5 text-left transition ${
                        isActive
                          ? "border-marigold-light bg-saffron/20 text-ivory-50"
                          : "border-white/10 bg-white/[0.03] text-ivory-200/80 hover:border-white/25"
                      }`}
                    >
                      <span className="block text-sm font-semibold text-ivory-50">
                        {tier.title[locale]}
                      </span>
                      <span className="mt-1 block text-xs font-bold text-marigold-light">
                        {tier.crowd[locale]}
                      </span>
                      <span className="mt-1 block text-[11px] text-ivory-200/70">
                        {tier.venue[locale]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 3: Tap-to-Add Lighting, Mics, Power & Extras */}
            <div className="rounded-3xl border border-white/15 bg-velvet-900/90 p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-marigold-light">
                {locale === "hi"
                  ? "कदम 3 · ज़रूरत के अनुसार लाइट, माइक व जनरेटर जोड़ें"
                  : "Step 3 · Tap to Include Lights, Mics, Generator & Extras"}
              </p>

              <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                {visibleAddons.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex items-start justify-between gap-3 rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? "border-marigold-light bg-saffron/20 text-ivory-50"
                          : "border-white/10 bg-white/[0.03] text-ivory-200/85 hover:border-white/25 hover:bg-white/[0.07]"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 text-sm font-semibold text-ivory-50">
                          <span
                            className={
                              active
                                ? "text-marigold-light"
                                : "text-saffron-bright"
                            }
                          >
                            {ADDON_ICONS[addon.id]}
                          </span>
                          <span>{addon.label[locale]}</span>
                        </span>
                        <span className="mt-1 block text-xs leading-snug text-ivory-200/75">
                          {addon.detail[locale]}
                        </span>
                        <span className="mt-1.5 inline-block text-xs font-bold text-marigold-light tabular-nums">
                          +₹{addon.priceDelta.toLocaleString("en-IN")}
                        </span>
                      </span>

                      <span
                        className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${
                          active
                            ? "border-marigold-light bg-marigold-light text-velvet-950"
                            : "border-white/25 bg-velvet-950/60 text-ivory-200"
                        }`}
                      >
                        {active ? (
                          <Check className="h-4 w-4 stroke-[2.6]" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Live Stage Preview + HONEST PHYSICAL PACKING SLIP (ZERO fake bar graphs!) */}
          <div className="overflow-hidden rounded-3xl border border-marigold-light/35 bg-velvet-900 shadow-elevated lg:sticky lg:top-20 lg:col-span-5">
            {/* Stage Preview with Live Sharpy & Cold Pyro Lighting Toggles */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-velvet-950">
              {SERVICE_PACKAGES.map((pkg) => {
                const isMatch = pkg.category === activeMode;
                return (
                  <div
                    key={pkg.id}
                    aria-hidden={!isMatch}
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                      isMatch ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Image
                      src={pkg.image}
                      alt={pkg.imageAlt[locale]}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 480px, 95vw"
                      className="object-cover"
                    />
                  </div>
                );
              })}

              {hasBeams && (
                <div aria-hidden="true">
                  <div className="stage-beam-left" />
                  <div className="stage-beam-right" />
                </div>
              )}
              {hasPyro && <div aria-hidden="true" className="stage-pyro-glow" />}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-velvet-900 via-velvet-950/20 to-transparent" />

              <div className="absolute left-3.5 right-3.5 top-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-velvet-950/85 px-3 py-1 text-xs font-semibold text-marigold-light backdrop-blur-md">
                  <Truck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{currentModeMeta.label[locale]}</span>
                </span>
                {hasDg && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-950/90 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/35">
                    <Zap className="h-3 w-3" aria-hidden="true" />
                    <span>
                      {locale === "hi" ? "जनरेटर शामिल" : "DG Backup Included"}
                    </span>
                  </span>
                )}
              </div>

              {(hasBeams || hasPyro) && (
                <div className="absolute bottom-3 left-3.5 right-3.5 flex flex-wrap gap-1.5 text-[11px] font-semibold">
                  {hasBeams && (
                    <span className="rounded-full bg-marigold-light px-2.5 py-0.5 text-velvet-950">
                      {locale === "hi" ? "शार्पी लाइट्स ऑन" : "Sharpy Beams On"}
                    </span>
                  )}
                  {hasPyro && (
                    <span className="rounded-full bg-saffron px-2.5 py-0.5 text-white">
                      {locale === "hi" ? "कोल्ड पायरो ऑन" : "Cold Pyro On"}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Honest Physical Equipment Packing Slip */}
            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="font-display text-lg font-semibold text-ivory-50">
                  {locale === "hi"
                    ? "गाड़ी में क्या-क्या सामान आएगा"
                    : "What Arrives in Our Vehicle"}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-marigold-light">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  <span>
                    {estimate.setupHours}{" "}
                    {locale === "hi" ? "घंटे पहले तैयार" : "hrs early"}
                  </span>
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-xs sm:text-sm">
                <div className="flex items-start gap-3 rounded-2xl bg-velvet-950/70 p-3">
                  <Volume2
                    className="mt-0.5 h-4 w-4 shrink-0 text-marigold-light"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory-200/65">
                      {locale === "hi" ? "स्पीकर सेटअप" : "Speakers"}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-ivory-50">
                      {estimate.speakerConfig[locale]}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-velvet-950/70 p-3">
                  <Mic
                    className="mt-0.5 h-4 w-4 shrink-0 text-marigold-light"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory-200/65">
                      {locale === "hi" ? "माइक और मिक्सर" : "Mics & Mixing"}
                    </dt>
                    <dd className="mt-0.5 text-ivory-100">
                      {estimate.packing.micsKit[locale]}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-velvet-950/70 p-3">
                  <Lightbulb
                    className="mt-0.5 h-4 w-4 shrink-0 text-marigold-light"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory-200/65">
                      {locale === "hi" ? "स्टेज लाइट व इफेक्ट्स" : "Stage Lighting"}
                    </dt>
                    <dd className="mt-0.5 text-ivory-100">
                      {estimate.packing.lightingSummary[locale]}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-velvet-950/70 p-3">
                  <Zap
                    className="mt-0.5 h-4 w-4 shrink-0 text-marigold-light"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory-200/65">
                      {locale === "hi" ? "बिजली व बैकअप" : "Power Backup"}
                    </dt>
                    <dd className="mt-0.5 text-ivory-100">
                      {estimate.packing.powerSummary[locale]}
                    </dd>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs">
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                    <dt className="text-ivory-200/65">
                      {locale === "hi" ? "हमारी टीम" : "On-Site Crew"}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-ivory-50">
                      {estimate.crewSize}{" "}
                      {locale === "hi" ? "ऑपरेटर साथ रहेंगे" : "Operators"}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                    <dt className="text-ivory-200/65">
                      {locale === "hi" ? "कवरेज दायरा" : "Venue Fit"}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-ivory-50">
                      {estimate.packing.coverageSummary[locale]}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Transparent Indicative Budget */}
              <div className="mt-5 border-t border-white/15 pt-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-marigold-light">
                  {locale === "hi" ? "अनुमानित खर्च" : "Approx. Budget Range"}
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-ivory-50 tabular-nums sm:text-3xl">
                  ₹{estimate.minPrice.toLocaleString("en-IN")} – ₹
                  {estimate.maxPrice.toLocaleString("en-IN")}
                </p>
                <p className="mt-1 text-[11px] text-ivory-200/65">
                  {estimate.packing.vehicleNote[locale]} ·{" "}
                  {locale === "hi"
                    ? "फाइनल रेट गांव की दूरी व समय पर तय होगा"
                    : "Final quote confirmed on WhatsApp by village distance & duration"}
                </p>
              </div>

              <div className="mt-5 space-y-2.5">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === "hi"
                      ? "यह पूरा हिसाब व्हाट्सएप पर भेजें"
                      : "Send This Checklist on WhatsApp"}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleApplyToForm}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-2xl border border-white/20 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-ivory-100 transition hover:border-marigold-light hover:text-marigold-light"
                >
                  <span>
                    {locale === "hi"
                      ? "तारीख व गांव के साथ नीचे फॉर्म में भरें"
                      : "Or Add Date & Village in Booking Form Below"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
