"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, MapPin } from "lucide-react";
import type { Locale } from "@/types/event";
import { GALLERY_PHOTOS } from "@/data/mahadev";
import { ModalDialog } from "@/components/ui/ModalDialog";

interface WorkShowcaseSectionProps {
  locale: Locale;
}

export function WorkShowcaseSection({ locale }: WorkShowcaseSectionProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const activePhoto =
    lightboxIdx !== null ? GALLERY_PHOTOS[lightboxIdx] : null;

  const stepLightbox = (delta: -1 | 1) => {
    setLightboxIdx((prev) => {
      if (prev === null) return null;
      return (prev + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    });
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepLightbox(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx]);

  return (
    <section id="work" className="bg-ivory-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-saffron">
              {locale === "hi" ? "सेटअप व कार्यक्रमों की झलक" : "Stage & Rig Showcase"}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-velvet-950 sm:text-4xl">
              {locale === "hi"
                ? "ट्रस, बारात पिकअप, भजन संध्या और कथा पांडाल सेटअप"
                : "See Our Wedding Stages, Baraat Pickup & Devotional Rigs"}
            </h2>
          </div>

          <p className="text-sm text-ink-muted">
            {locale === "hi"
              ? "बड़ा फोटो देखने के लिए किसी भी तस्वीर पर टैप करें"
              : "Tap any photo to open full-screen view"}
          </p>
        </div>

        {/* Asymmetric 5-Photo Bento Mosaic (balanced 12-col outer rectangle on desktop) */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
          {GALLERY_PHOTOS.map((photo, idx) => {
            const isHeroTile = idx === 0;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={
                  locale === "hi"
                    ? `${photo.caption.hi} की बड़ी तस्वीर देखें`
                    : `Open full view of ${photo.caption.en}`
                }
                className={`group relative overflow-hidden rounded-3xl border border-ivory-200 bg-velvet-950 text-left shadow-card transition hover:shadow-elevated ${
                  isHeroTile
                    ? "min-h-[280px] sm:col-span-2 lg:col-span-6 lg:row-span-2 lg:min-h-[460px]"
                    : "min-h-[220px] lg:col-span-3"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt[locale]}
                  fill
                  loading="lazy"
                  sizes={
                    isHeroTile
                      ? "(min-width: 1024px) 620px, 96vw"
                      : "(min-width: 1024px) 300px, 48vw"
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-velvet-950/90 via-velvet-950/20 to-transparent" />

                <span className="absolute left-3.5 top-3.5 rounded-full bg-velvet-950/80 px-3 py-1 text-[11px] font-semibold text-marigold-light backdrop-blur-sm">
                  {photo.tag[locale]}
                </span>

                <span className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-velvet-950/70 text-ivory-50 opacity-0 backdrop-blur-sm transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-marigold-light">
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{photo.location[locale]}</span>
                  </p>
                  <p
                    className={`mt-1 font-display font-semibold text-ivory-50 ${
                      isHeroTile ? "text-2xl sm:text-3xl" : "text-lg"
                    }`}
                  >
                    {photo.caption[locale]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Native <dialog> Photo Lightbox */}
      <ModalDialog
        open={activePhoto !== null}
        onClose={() => setLightboxIdx(null)}
        title={
          activePhoto?.caption[locale] ??
          (locale === "hi" ? "सेटअप फोटो" : "Setup Photo")
        }
        subtitle={activePhoto?.location[locale]}
        closeLabel={locale === "hi" ? "फोटो बंद करें" : "Close photo"}
        maxWidthClass="max-w-4xl"
      >
        {activePhoto && (
          <div className="space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-velvet-950">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt[locale]}
                fill
                sizes="(min-width: 1024px) 840px, 92vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-ink-muted">{activePhoto.alt[locale]}</p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label={locale === "hi" ? "पिछली तस्वीर" : "Previous photo"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300 bg-white text-velvet-950 transition hover:bg-saffron-soft"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="text-xs font-semibold tabular-nums text-ink-muted">
                  {(lightboxIdx ?? 0) + 1} / {GALLERY_PHOTOS.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label={locale === "hi" ? "अगली तस्वीर" : "Next photo"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300 bg-white text-velvet-950 transition hover:bg-saffron-soft"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
