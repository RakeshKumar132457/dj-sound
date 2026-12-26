"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Clock,
  Lightbulb,
  MessageCircle,
  Mic,
  Sparkles,
  Volume2,
  Zap,
} from "lucide-react";
import type {
  EventModeId,
  Locale,
  ServiceCategory,
  ServicePackage,
} from "@/types/event";
import {
  DJ_CONFIG,
  SERVICE_CATEGORIES,
  SERVICE_PACKAGES,
  UI_COPY,
} from "@/data/mahadev";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ModalDialog } from "@/components/ui/ModalDialog";

interface OccasionTabsSectionProps {
  locale: Locale;
  onJumpToPlanner: (mode: EventModeId) => void;
  onBookPackage: (mode: EventModeId) => void;
}

export function OccasionTabsSection({
  locale,
  onJumpToPlanner,
  onBookPackage,
}: OccasionTabsSectionProps) {
  const idPrefix = useId();
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("all");
  const [selectedPkg, setSelectedPkg] = useState<ServicePackage | null>(null);

  // Fallback scrollability edge-fade classes for browsers without scroll-driven animation
  useEffect(() => {
    const scroller = tablistRef.current;
    if (!scroller) return;
    if (
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline", "scroll()")
    ) {
      return;
    }

    const first = scroller.firstElementChild;
    const last = scroller.lastElementChild;
    if (!first || !last) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          scroller.classList.toggle(
            entry.target === first ? "more-start" : "more-end",
            entry.intersectionRatio < 1
          );
        }
      },
      { root: scroller, threshold: 1, rootMargin: "1px" }
    );

    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, []);

  // Sync hidden="until-found" and handle browser Find-in-Page `beforematch`
  useEffect(() => {
    const cleanups: (() => void)[] = [];

    SERVICE_CATEGORIES.forEach((cat, idx) => {
      const panel = panelRefs.current[idx];
      if (!panel) return;

      if (cat.id === activeCategory) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "until-found");
      }

      const handleBeforeMatch = () => {
        setActiveCategory(cat.id);
        const btn = tabRefs.current[idx];
        btn?.scrollIntoView({
          block: "nearest",
          inline: "nearest",
          container: "nearest",
        } as ScrollIntoViewOptions);
      };
      panel.addEventListener("beforematch", handleBeforeMatch);
      cleanups.push(() =>
        panel.removeEventListener("beforematch", handleBeforeMatch)
      );
    });

    return () => cleanups.forEach((fn) => fn());
  }, [activeCategory, locale]);

  const selectTabAt = (idx: number, shouldFocus: boolean) => {
    const target = SERVICE_CATEGORIES[idx];
    if (!target) return;
    setActiveCategory(target.id);
    const btn = tabRefs.current[idx];
    if (btn) {
      if (shouldFocus) btn.focus();
      btn.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        container: "nearest",
      } as ScrollIntoViewOptions);
    }
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const count = SERVICE_CATEGORIES.length;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectTabAt((idx + 1) % count, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectTabAt((idx - 1 + count) % count, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTabAt(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectTabAt(count - 1, true);
    }
  };

  const buildPkgWhatsApp = (pkg: ServicePackage) =>
    buildWhatsAppUrl(
      DJ_CONFIG.whatsappNumber,
      locale === "hi"
        ? `नमस्ते महादेव डीजे साउंड! मुझे "${pkg.title.hi}" (${pkg.startingPrice}) के लिए बुकिंग व रेट की जानकारी चाहिए।`
        : `Namaste Mahadev DJ Sound! Please share availability & rate for "${pkg.title.en}" (${pkg.startingPrice}).`
    );

  return (
    <section id="occasions" className="bg-ivory-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Full-Width Stacked Section Header (never competes horizontally with tabs) */}
        <div data-reveal className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-saffron">
            {locale === "hi" ? "कार्यक्रम के अनुसार पैकेज" : "Occasion-Wise Packages"}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-velvet-950 sm:text-4xl">
            {locale === "hi"
              ? "अपना कार्यक्रम चुनें और देखें क्या-क्या सामान आता है"
              : "Pick Your Occasion — See Exact Gear & Starting Rates"}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {locale === "hi"
              ? "नीचे टैब पर क्लिक करें — हर पैकेज में स्पीकर, माइक, लाइटिंग और जनरेटर की साफ-सुथरी जानकारी दी गई है।"
              : "Switch tabs below to compare all packages side-by-side or inspect the complete vehicle checklist for a specific ceremony."}
          </p>
        </div>

        {/* Dedicated Single-Row Non-Wrapping Accessible Tablist (modern-web-guidance: tabs) */}
        <div className="mt-8">
          <div
            ref={tablistRef}
            role="tablist"
            aria-label={
              locale === "hi"
                ? "कार्यक्रम के प्रकार चुनें"
                : "Choose event package category"
            }
            className="occasion-tablist"
          >
            {SERVICE_CATEGORIES.map((cat, idx) => {
              const isSelected = activeCategory === cat.id;
              const tabId = `${idPrefix}-tab-${cat.id}`;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={tabId}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectTabAt(idx, false)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className="occasion-tab"
                >
                  {cat.label[locale]}
                </button>
              );
            })}
          </div>

          {/* Tab Panels in Single Grid Cell (zero padding on panel element itself for hidden=until-found) */}
          <div className="occasion-panels">
            {SERVICE_CATEGORIES.map((cat, idx) => {
              const isSelected = activeCategory === cat.id;
              const tabId = `${idPrefix}-tab-${cat.id}`;
              const specificPkg =
                cat.id === "all"
                  ? null
                  : SERVICE_PACKAGES.find((p) => p.category === cat.id) ?? null;

              return (
                <div
                  key={cat.id}
                  ref={(el) => {
                    panelRefs.current[idx] = el;
                  }}
                  role="tabpanel"
                  aria-labelledby={tabId}
                  hidden={!isSelected}
                  className="occasion-panel"
                >
                  {/* Inner wrapper holds all spacing so hidden="until-found" renders zero empty strip */}
                  <div className="pt-8">
                    {cat.id === "all" ? (
                      /* ALL TAB: Horizontal Ledger Rows (clean, scannable, distinct from 2x2 white cards) */
                      <div className="space-y-5">
                        {SERVICE_PACKAGES.map((pkg) => (
                          <article
                            key={pkg.id}
                            className="overflow-hidden rounded-3xl border border-ivory-200 bg-white shadow-card transition hover:border-saffron/40 hover:shadow-elevated"
                          >
                            <div className="grid lg:grid-cols-12">
                              <button
                                type="button"
                                onClick={() => setSelectedPkg(pkg)}
                                aria-label={
                                  locale === "hi"
                                    ? `${pkg.title.hi} की पूरी सामान लिस्ट देखें`
                                    : `Inspect checklist for ${pkg.title.en}`
                                }
                                className="group relative aspect-[16/10] w-full overflow-hidden bg-velvet-900 text-left lg:col-span-4 lg:aspect-auto lg:min-h-[250px]"
                              >
                                <Image
                                  src={pkg.image}
                                  alt={pkg.imageAlt[locale]}
                                  fill
                                  loading="lazy"
                                  sizes="(min-width: 1024px) 380px, 96vw"
                                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-velvet-950/70 via-transparent to-transparent" />
                                <span className="absolute bottom-3 left-3 rounded-full bg-velvet-950/85 px-3 py-1 text-xs font-bold text-marigold-light backdrop-blur-sm tabular-nums">
                                  {locale === "hi" ? "शुरुआत: " : "From "}
                                  {pkg.startingPrice}
                                </span>
                              </button>

                              <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-8">
                                <div>
                                  <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div>
                                      <p className="text-xs font-semibold text-saffron">
                                        {pkg.subtitle[locale]}
                                      </p>
                                      <h3 className="mt-1 font-display text-2xl font-semibold text-velvet-950">
                                        {pkg.title[locale]}
                                      </h3>
                                    </div>
                                    <span className="hidden rounded-xl bg-saffron-soft px-3.5 py-1.5 text-sm font-bold text-saffron tabular-nums sm:inline-block">
                                      {pkg.startingPrice}
                                    </span>
                                  </div>

                                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                                    {pkg.teaser[locale]}
                                  </p>

                                  {/* Real Countable Hardware Chips (no wattage/bar-graph gimmicks) */}
                                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                                    <div className="flex items-center gap-2 rounded-xl bg-ivory-50 px-3 py-2 text-xs font-medium text-velvet-950">
                                      <Volume2
                                        className="h-4 w-4 shrink-0 text-saffron"
                                        aria-hidden="true"
                                      />
                                      <span>{pkg.speakersLabel[locale]}</span>
                                    </div>
                                    <div className="flex items-center gap-2 rounded-xl bg-ivory-50 px-3 py-2 text-xs font-medium text-velvet-950">
                                      <Mic
                                        className="h-4 w-4 shrink-0 text-saffron"
                                        aria-hidden="true"
                                      />
                                      <span>{pkg.micsLabel[locale]}</span>
                                    </div>
                                    <div className="flex items-center gap-2 rounded-xl bg-ivory-50 px-3 py-2 text-xs font-medium text-velvet-950">
                                      <Lightbulb
                                        className="h-4 w-4 shrink-0 text-saffron"
                                        aria-hidden="true"
                                      />
                                      <span>{pkg.lightingLabel[locale]}</span>
                                    </div>
                                    <div className="flex items-center gap-2 rounded-xl bg-ivory-50 px-3 py-2 text-xs font-medium text-velvet-950">
                                      <Zap
                                        className="h-4 w-4 shrink-0 text-saffron"
                                        aria-hidden="true"
                                      />
                                      <span>{pkg.powerLabel[locale]}</span>
                                    </div>
                                  </div>
                                </div>

                                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-ivory-100 pt-4">
                                  <button
                                    type="button"
                                    onClick={() => onJumpToPlanner(pkg.category)}
                                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-velvet-950 px-5 py-2 text-sm font-semibold text-ivory-50 transition hover:bg-saffron"
                                  >
                                    <span>
                                      {locale === "hi"
                                        ? "बजट व सामान देखें"
                                        : "Customize & See Budget"}
                                    </span>
                                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                  </button>

                                  <a
                                    href={buildPkgWhatsApp(pkg)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-600 hover:text-white"
                                  >
                                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                                    <span>{UI_COPY.whatsappChat[locale]}</span>
                                  </a>

                                  <button
                                    type="button"
                                    onClick={() => setSelectedPkg(pkg)}
                                    className="inline-flex min-h-[42px] items-center rounded-full border border-ivory-300 bg-white px-4 py-2 text-sm font-semibold text-velvet-950 transition hover:border-saffron hover:text-saffron"
                                  >
                                    {UI_COPY.viewChecklist[locale]}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    ) : (
                      specificPkg && (
                        /* SPECIFIC OCCASION TAB: Full In-Place Event Blueprint Card */
                        <div className="overflow-hidden rounded-3xl border border-ivory-200 bg-white shadow-elevated">
                          <div className="grid lg:grid-cols-12">
                            <div className="relative aspect-[16/10] w-full bg-velvet-950 lg:col-span-5 lg:aspect-auto lg:min-h-[380px]">
                              <Image
                                src={specificPkg.image}
                                alt={specificPkg.imageAlt[locale]}
                                fill
                                loading="lazy"
                                sizes="(min-width: 1024px) 500px, 96vw"
                                className="object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-velvet-950/85 via-transparent to-transparent" />
                              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-ivory-50">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-velvet-950/80 px-3 py-1 text-xs font-semibold text-marigold-light backdrop-blur-sm">
                                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{specificPkg.setupTime[locale]}</span>
                                </span>
                                <span className="rounded-full bg-saffron px-3.5 py-1 text-sm font-bold text-white tabular-nums">
                                  {specificPkg.startingPrice}
                                </span>
                              </div>
                            </div>

                            <div className="p-6 sm:p-8 lg:col-span-7">
                              <p className="text-xs font-bold uppercase tracking-[0.14em] text-saffron">
                                {specificPkg.subtitle[locale]}
                              </p>
                              <h3 className="mt-1 font-display text-3xl font-semibold text-velvet-950">
                                {specificPkg.title[locale]}
                              </h3>
                              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                                {specificPkg.teaser[locale]}
                              </p>

                              {/* Complete Vehicle Checklist */}
                              <div className="mt-6 rounded-2xl border border-ivory-200 bg-ivory-50/70 p-5">
                                <p className="flex items-center gap-2 text-sm font-bold text-velvet-950">
                                  <Sparkles
                                    className="h-4 w-4 text-saffron"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    {locale === "hi"
                                      ? "इस पैकेज में हमारी गाड़ी के साथ क्या-क्या आता है:"
                                      : "What Arrives in Our Vehicle With This Package:"}
                                  </span>
                                </p>
                                <ul className="mt-3 space-y-2.5 text-sm text-ink">
                                  {specificPkg.includes.map((item) => (
                                    <li
                                      key={item.en}
                                      className="flex items-start gap-2.5"
                                    >
                                      <Check
                                        className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                                        aria-hidden="true"
                                      />
                                      <span>{item[locale]}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Ideal For Tags */}
                              <div className="mt-5 flex flex-wrap items-center gap-2">
                                <span className="text-xs font-semibold text-ink-muted">
                                  {locale === "hi" ? "किन अवसरों के लिए:" : "Ideal for:"}
                                </span>
                                {specificPkg.idealFor.map((tag) => (
                                  <span
                                    key={tag.en}
                                    className="rounded-full bg-saffron-soft px-3 py-1 text-xs font-semibold text-velvet-950"
                                  >
                                    {tag[locale]}
                                  </span>
                                ))}
                              </div>

                              <div className="mt-6 flex flex-wrap gap-3 border-t border-ivory-100 pt-5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onJumpToPlanner(specificPkg.category)
                                  }
                                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-velvet-950 px-6 py-2.5 text-sm font-semibold text-ivory-50 transition hover:bg-saffron"
                                >
                                  <span>
                                    {locale === "hi"
                                      ? "मेहमानों के हिसाब से बजट निकालें"
                                      : "Calculate Budget for Your Guests"}
                                  </span>
                                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onBookPackage(specificPkg.category)
                                  }
                                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-saffron bg-saffron-soft px-5 py-2.5 text-sm font-semibold text-saffron transition hover:bg-saffron hover:text-white"
                                >
                                  <span>
                                    {locale === "hi"
                                      ? "यह तारीख बुक करें"
                                      : "Book This Package"}
                                  </span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* On-Demand Full Gear Checklist Modal */}
      <ModalDialog
        open={selectedPkg !== null}
        onClose={() => setSelectedPkg(null)}
        title={
          selectedPkg?.title[locale] ??
          (locale === "hi" ? "पैकेज सामान लिस्ट" : "Package Gear List")
        }
        subtitle={selectedPkg?.subtitle[locale]}
        closeLabel={locale === "hi" ? "बंद करें" : "Close dialog"}
        maxWidthClass="max-w-2xl"
      >
        {selectedPkg && (
          <div className="space-y-5">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
              <Image
                src={selectedPkg.image}
                alt={selectedPkg.imageAlt[locale]}
                fill
                sizes="(min-width: 768px) 620px, 92vw"
                className="object-cover"
              />
            </div>

            <div className="grid gap-3 rounded-2xl border border-ivory-200 bg-white p-4 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                  {locale === "hi" ? "स्पीकर सेटअप" : "Speakers"}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-velvet-950">
                  {selectedPkg.speakersLabel[locale]}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                  {locale === "hi" ? "शुरुआती पैकेज" : "Starting Rate"}
                </p>
                <p className="mt-0.5 text-sm font-bold text-saffron tabular-nums">
                  {selectedPkg.startingPrice}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                  {locale === "hi" ? "सेटअप समय" : "Arrival"}
                </p>
                <p className="mt-0.5 text-xs font-medium text-velvet-950">
                  {selectedPkg.setupTime[locale]}
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-lg font-semibold text-velvet-950">
                {locale === "hi"
                  ? "गाड़ी में क्या-क्या सामान आता है"
                  : "Complete Gear Included"}
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-ink">
                {selectedPkg.includes.map((line) => (
                  <li key={line.en} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                      aria-hidden="true"
                    />
                    <span>{line[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-ivory-200 pt-4">
              <button
                type="button"
                onClick={() => setSelectedPkg(null)}
                className="rounded-full border border-ivory-300 px-5 py-2.5 text-sm font-semibold text-velvet-950 transition hover:bg-ivory-100"
              >
                {locale === "hi" ? "बंद करें" : "Close"}
              </button>
              <button
                type="button"
                onClick={() => {
                  const pkg = selectedPkg;
                  setSelectedPkg(null);
                  onBookPackage(pkg.category);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-velvet-950"
              >
                <span>
                  {locale === "hi" ? "यह पैकेज बुक करें" : "Book This Package"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
