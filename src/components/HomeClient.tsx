"use client";

import { useEffect, useState } from "react";
import type {
  BookingPrefill,
  EventModeId,
  Locale,
  LocalizedText,
} from "@/types/event";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingQuickActions } from "@/components/layout/FloatingQuickActions";
import { StageHero } from "@/components/sections/StageHero";
import { OccasionTabsSection } from "@/components/sections/OccasionTabsSection";
import { SetupPlannerSection } from "@/components/sections/SetupPlannerSection";
import { CraftComparisonSection } from "@/components/sections/CraftComparisonSection";
import { WorkShowcaseSection } from "@/components/sections/WorkShowcaseSection";
import { MarwarTrustSection } from "@/components/sections/MarwarTrustSection";
import { QuickBookSection } from "@/components/sections/QuickBookSection";

export function HomeClient() {
  useScrollReveal();

  const [locale, setLocale] = useState<Locale>("en");
  const [plannerMode, setPlannerMode] = useState<EventModeId>("shadi");
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(
    null
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const smoothScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  const handleJumpToPlanner = (mode: EventModeId) => {
    setPlannerMode(mode);
    smoothScrollTo("planner");
  };

  const handleBookPackage = (mode: EventModeId) => {
    setPlannerMode(mode);
    setBookingPrefill((prev) => ({
      nonce: (prev?.nonce ?? 0) + 1,
      mode,
    }));
    smoothScrollTo("book");
  };

  const handleApplyEstimate = (payload: {
    mode: EventModeId;
    guestsCount: number;
    notes: LocalizedText;
  }) => {
    setBookingPrefill((prev) => ({
      nonce: (prev?.nonce ?? 0) + 1,
      mode: payload.mode,
      guestsCount: payload.guestsCount,
      notes: payload.notes,
    }));
    smoothScrollTo("book");
  };

  return (
    <>
      <Navbar locale={locale} onLocaleChange={setLocale} />
      <main id="main-content">
        <StageHero
          locale={locale}
          onLocaleChange={setLocale}
          onJumpToPlanner={handleJumpToPlanner}
        />
        <OccasionTabsSection
          locale={locale}
          onJumpToPlanner={handleJumpToPlanner}
          onBookPackage={handleBookPackage}
        />
        <SetupPlannerSection
          locale={locale}
          activeMode={plannerMode}
          onModeChange={setPlannerMode}
          onApplyEstimateToBooking={handleApplyEstimate}
        />
        <CraftComparisonSection locale={locale} />
        <WorkShowcaseSection locale={locale} />
        <MarwarTrustSection locale={locale} />
        <QuickBookSection locale={locale} prefill={bookingPrefill} />
      </main>
      <Footer locale={locale} />
      <FloatingQuickActions locale={locale} />
    </>
  );
}
