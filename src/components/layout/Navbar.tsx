"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import type { Locale } from "@/types/event";
import { DJ_CONFIG, NAV_ITEMS, UI_COPY } from "@/data/mahadev";
import { withBasePath } from "@/lib/assetPath";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useDialogBehavior } from "@/hooks/useDialogBehavior";

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function Navbar({ locale, onLocaleChange }: NavbarProps) {
  const headerRef = useRef<HTMLElement>(null);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const mobileTitleId = useId();
  const [mobileOpen, setMobileOpen] = useState(false);

  useDialogBehavior(mobileDialogRef, () => setMobileOpen(false));

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;
    if (mobileOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileOpen]);

  // JS fallback for browsers without CSS scroll-state container queries
  useEffect(() => {
    const bar = headerRef.current;
    if (!bar) return;
    if (
      typeof CSS !== "undefined" &&
      CSS.supports("container-type", "scroll-state")
    ) {
      return;
    }

    let lastY = window.scrollY;
    const onScroll = () => {
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const y = Math.max(0, Math.min(window.scrollY, maxScroll));
      if (y === lastY) return;
      bar.classList.toggle("is-hidden", y > lastY && y > bar.offsetHeight);
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    DJ_CONFIG.whatsappNumber,
    locale === "hi"
      ? "नमस्ते महादेव डीजे साउंड! मुझे अपने कार्यक्रम के लिए साउंड/डीजे की जानकारी चाहिए।"
      : "Namaste Mahadev DJ Sound! I'd like to check availability & rates for an upcoming event."
  );

  const closedByProps = { closedby: "any" } as Record<string, string>;

  return (
    <>
      <header
        ref={headerRef}
        className="smart-topbar border-b border-marigold/25 bg-velvet-950/95 text-ivory-50 backdrop-blur-md"
      >
        <div className="marwar-band" aria-hidden="true" />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Brand Emblem */}
          <a
            href="#top"
            className="group inline-flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-offset-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-velvet-900 ring-1 ring-marigold-light/35 transition-transform duration-300 group-hover:scale-105">
              <Image
                src={withBasePath("/images/logo.svg")}
                alt=""
                width={30}
                height={30}
                className="h-7 w-7"
              />
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate font-display text-base font-bold tracking-tight text-ivory-50 sm:text-lg">
                {DJ_CONFIG.brandName[locale]}
              </span>
              <span className="truncate text-[11px] font-medium text-marigold-light/90">
                {locale === "hi" ? "भद्राजून · जसोल" : "Bhadrajun · Jasol"}
              </span>
            </span>
          </a>

          {/* Primary Navigation */}
          <nav
            aria-label={locale === "hi" ? "मुख्य नेविगेशन" : "Primary navigation"}
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ivory-100/85 transition hover:text-marigold-light"
              >
                {item.label[locale]}
              </a>
            ))}
          </nav>

          {/* Right Controls: Clear EN / हिन्दी Toggle + Direct Call */}
          <div className="flex shrink-0 items-center gap-2.5">
            <div
              role="group"
              aria-label={locale === "hi" ? "भाषा चुनें" : "Language switch"}
              className="inline-flex items-center rounded-full border border-marigold-light/35 bg-velvet-900 p-0.5 text-xs font-semibold sm:text-sm"
            >
              <button
                type="button"
                aria-pressed={locale === "en"}
                onClick={() => onLocaleChange("en")}
                className={`rounded-full px-3 py-1 transition ${
                  locale === "en"
                    ? "bg-marigold-light text-velvet-950"
                    : "text-ivory-200/80 hover:text-ivory-50"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                aria-pressed={locale === "hi"}
                onClick={() => onLocaleChange("hi")}
                className={`rounded-full px-3 py-1 transition ${
                  locale === "hi"
                    ? "bg-marigold-light text-velvet-950"
                    : "text-ivory-200/80 hover:text-ivory-50"
                }`}
              >
                हिन्दी
              </button>
            </div>

            <a
              href={`tel:${DJ_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
              className="hidden items-center gap-1.5 rounded-full bg-saffron px-4 py-2 text-sm font-semibold text-white transition hover:bg-marigold-light hover:text-velvet-950 lg:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{DJ_CONFIG.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={
                locale === "hi" ? "नेविगेशन मेनू खोलें" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-ivory-50 transition hover:border-marigold-light hover:text-marigold-light lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={mobileDialogRef}
        aria-labelledby={mobileTitleId}
        className="mahadev-dialog max-w-sm"
        {...closedByProps}
      >
        <div className="flex items-center justify-between border-b border-ivory-200 px-6 py-4">
          <h1
            id={mobileTitleId}
            className="font-display text-xl font-bold text-velvet-950"
          >
            {DJ_CONFIG.brandName[locale]}
          </h1>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label={
              locale === "hi" ? "नेविगेशन मेनू बंद करें" : "Close navigation menu"
            }
            autoFocus
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory-200 bg-white text-velvet-950"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label={locale === "hi" ? "मोबाइल मेनू" : "Mobile navigation"}
          className="flex flex-col gap-1 p-4"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-3 text-base font-medium text-velvet-950 transition hover:bg-ivory-100"
            >
              {item.label[locale]}
            </a>
          ))}

          <div className="mt-4 flex flex-col gap-2.5 border-t border-ivory-200 pt-4">
            <a
              href={`tel:${DJ_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron px-5 py-3 text-sm font-semibold text-white transition hover:bg-velvet-950"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>
                {UI_COPY.callDirect[locale]} · {DJ_CONFIG.phoneDisplay}
              </span>
            </a>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{UI_COPY.askOnWhatsApp[locale]}</span>
            </a>
          </div>
        </nav>
      </dialog>
    </>
  );
}
